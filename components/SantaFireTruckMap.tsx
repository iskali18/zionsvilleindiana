'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import 'leaflet/dist/leaflet.css'
import type { Map as LeafletMap, GeoJSON as LeafletGeoJSON, LayerGroup, CircleMarker } from 'leaflet'
import {
  MAP_POINTS,
  MAP_SHAPES,
  SANTA_FIRE_TRUCK_ROUTES,
  indianaTodayIso,
  shortDate,
} from '@/lib/santa-fire-truck'

const SHAPES_URL = '/data/santa-neighborhoods.geojson'

// Colors: the chosen night in amber, other upcoming nights soft green,
// nights that have passed light gray.
const STYLE_SELECTED = { color: '#b45309', weight: 2, fillColor: '#f59e0b', fillOpacity: 0.55 }
const STYLE_UPCOMING = { color: '#15803d', weight: 1, fillColor: '#86efac', fillOpacity: 0.35 }
const STYLE_PAST = { color: '#a8a29e', weight: 1, fillColor: '#e7e5e4', fillOpacity: 0.25, dashArray: '3' }

/** A key swatch that matches a map style (fill at its opacity, same outline). */
function swatch(style: { color: string; fillColor: string; fillOpacity: number; dashArray?: string }) {
  const a = Math.round(style.fillOpacity * 255).toString(16).padStart(2, '0')
  return {
    backgroundColor: `${style.fillColor}${a}`,
    border: `1px ${style.dashArray ? 'dashed' : 'solid'} ${style.color}`,
  }
}

/** Santa's Fire Truck Ride map: neighborhood shapes from Boone County data,
 *  pins for places without a shape, a night picker that highlights that
 *  night's neighborhoods, and an optional "Show my location". */
export default function SantaFireTruckMap() {
  const today = indianaTodayIso()
  const dates = useMemo(() => [...new Set(SANTA_FIRE_TRUCK_ROUTES.map((r) => r.date))], [])
  // Opens on tonight, or the next night with a route; after the last night, the last one.
  const [night, setNight] = useState(() => dates.find((d) => d >= today) ?? dates[dates.length - 1])
  const [locError, setLocError] = useState('')

  // Names (and their date) for each shape id and each pin.
  const dateOf = useMemo(() => {
    const m = new Map<string, string>()
    for (const r of SANTA_FIRE_TRUCK_ROUTES) for (const a of r.areas) m.set(a, r.date)
    return m
  }, [])
  const namesByShape = useMemo(() => {
    const m = new Map<string, string[]>()
    for (const [name, id] of Object.entries(MAP_SHAPES)) m.set(id, [...(m.get(id) ?? []), name])
    return m
  }, [])

  const el = useRef<HTMLDivElement>(null)
  const map = useRef<LeafletMap | null>(null)
  const shapes = useRef<LeafletGeoJSON | null>(null)
  const pins = useRef<LayerGroup | null>(null)
  const you = useRef<CircleMarker | null>(null)
  const L = useRef<typeof import('leaflet') | null>(null)

  const label = (name: string) => {
    const d = dateOf.get(name)
    if (!d) return name
    return d < today ? `${name} · Santa visited ${shortDate(d)}` : `${name} · ${shortDate(d)}`
  }

  // Build the map once.
  useEffect(() => {
    let cancelled = false
    ;(async () => {
      const leaflet = await import('leaflet')
      if (cancelled || !el.current || map.current) return
      L.current = leaflet
      const m = leaflet.map(el.current, { scrollWheelZoom: false })
      map.current = m
      leaflet
        .tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
          maxZoom: 18,
          attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        })
        .addTo(m)

      const res = await fetch(SHAPES_URL)
      const data = await res.json()
      if (cancelled) return
      shapes.current = leaflet
        .geoJSON(data, {
          onEachFeature: (feature, layer) => {
            const names = namesByShape.get(feature.properties.id) ?? []
            layer.bindPopup(names.map(label).join('<br>'))
          },
        })
        .addTo(m)
      pins.current = leaflet.layerGroup().addTo(m)
      // Open on most of the neighborhoods: centered on the middle of the
      // spread, one zoom level closer than a view of everything. People can
      // pan to the few farthest away.
      const centers: [number, number][] = Object.values(MAP_POINTS)
      shapes.current.eachLayer((layer) => {
        const c = (layer as unknown as { getBounds: () => { getCenter: () => { lat: number; lng: number } } })
          .getBounds()
          .getCenter()
        centers.push([c.lat, c.lng])
      })
      const median = (values: number[]) => [...values].sort((a, b) => a - b)[Math.floor(values.length / 2)]
      const all = shapes.current.getBounds()
      for (const point of Object.values(MAP_POINTS)) all.extend(point)
      m.setView(
        [median(centers.map((c) => c[0])), median(centers.map((c) => c[1]))],
        m.getBoundsZoom(all) + 1
      )
      restyle(false)
    })()
    return () => {
      cancelled = true
      map.current?.remove()
      map.current = null
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Recolor shapes and redraw pins when the night changes.
  const restyle = (zoomToNight = true) => {
    const leaflet = L.current
    if (!leaflet || !shapes.current || !pins.current) return
    shapes.current.eachLayer((layer) => {
      const id = (layer as LeafletGeoJSON & { feature: { properties: { id: string } } }).feature.properties.id
      const names = namesByShape.get(id) ?? []
      const d = dateOf.get(names[0] ?? '') ?? ''
      ;(layer as unknown as { setStyle: (s: object) => void }).setStyle(
        d === night ? STYLE_SELECTED : d < today ? STYLE_PAST : STYLE_UPCOMING
      )
      if (d === night) (layer as unknown as { bringToFront: () => void }).bringToFront()
    })
    // When someone picks a night, zoom to its neighborhoods and pins.
    const picked = leaflet.featureGroup()
    shapes.current.eachLayer((layer) => {
      const id = (layer as LeafletGeoJSON & { feature: { properties: { id: string } } }).feature.properties.id
      if (dateOf.get((namesByShape.get(id) ?? [])[0] ?? '') === night) picked.addLayer(layer)
    })
    for (const [name, [lat, lng]] of Object.entries(MAP_POINTS)) {
      if (dateOf.get(name) === night) picked.addLayer(leaflet.marker([lat, lng]))
    }
    if (zoomToNight && picked.getLayers().length) map.current?.fitBounds(picked.getBounds(), { padding: [40, 40], maxZoom: 15 })

    pins.current.clearLayers()
    for (const [name, [lat, lng]] of Object.entries(MAP_POINTS)) {
      const d = dateOf.get(name) ?? ''
      const style = d === night ? STYLE_SELECTED : d < today ? STYLE_PAST : STYLE_UPCOMING
      leaflet
        .circleMarker([lat, lng], { ...style, radius: d === night ? 8 : 6, weight: 2 })
        .bindPopup(label(name))
        .addTo(pins.current)
    }
  }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => restyle(), [night])

  const showLocation = () => {
    setLocError('')
    if (!navigator.geolocation) {
      setLocError('Your browser can’t share your location.')
      return
    }
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        const leaflet = L.current
        const m = map.current
        if (!leaflet || !m) return
        you.current?.remove()
        you.current = leaflet
          .circleMarker([coords.latitude, coords.longitude], {
            radius: 7,
            color: '#ffffff',
            weight: 2,
            fillColor: '#2563eb',
            fillOpacity: 1,
          })
          .bindPopup('You are here')
          .addTo(m)
        m.setView([coords.latitude, coords.longitude], 15)
      },
      () => setLocError('Your location couldn’t be found. Location access may be blocked or turned off, or your device took too long to respond. Search for your neighborhood in the schedule below the map.'),
      { enableHighAccuracy: false, maximumAge: 60000, timeout: 10000 }
    )
  }

  return (
    <section className="not-prose mt-6 mb-10">
      <div className="flex flex-wrap items-end gap-x-4 gap-y-3">
        <label className="text-sm font-semibold text-stone-800">
          Date
          <select
            value={night}
            onChange={(e) => setNight(e.target.value)}
            className="mt-1.5 block rounded-lg border border-stone-300 bg-white px-3 py-2 font-normal text-stone-900 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-200"
          >
            {dates.map((d) => (
              <option key={d} value={d}>
                {shortDate(d)}
                {d < today ? ' (Santa visited)' : d === today ? ' (tonight)' : ''}
              </option>
            ))}
          </select>
        </label>
        <button
          type="button"
          onClick={showLocation}
          className="rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm font-medium text-stone-800 hover:bg-stone-50"
        >
          Show my location
        </button>
        <ul className="flex flex-wrap items-center gap-x-4 gap-y-1 pb-2 text-xs text-stone-700" aria-label="Map key">
          <li className="inline-flex items-center gap-1.5">
            <span aria-hidden className="inline-block h-3 w-4 rounded-sm" style={swatch(STYLE_SELECTED)} />
            Santa’s route for selected date
          </li>
          <li className="inline-flex items-center gap-1.5">
            <span aria-hidden className="inline-block h-3 w-4 rounded-sm" style={swatch(STYLE_UPCOMING)} />
            Upcoming visits
          </li>
          <li className="inline-flex items-center gap-1.5">
            <span aria-hidden className="inline-block h-3 w-4 rounded-sm" style={swatch(STYLE_PAST)} />
            Past visits
          </li>
        </ul>
      </div>
      {locError && <p className="mt-2 text-sm text-stone-600">{locError}</p>}

      <div
        ref={el}
        className="relative z-0 mt-4 h-[300px] w-full overflow-hidden rounded-lg border border-stone-200 sm:h-[380px]"
        role="region"
        aria-label="Map of neighborhoods on Santa’s Fire Truck Ride"
      />
    </section>
  )
}
