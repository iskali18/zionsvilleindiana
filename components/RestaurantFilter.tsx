'use client'

import { useEffect, useId, useRef, useState } from 'react'

interface Props {
  label: string
  options: string[]
  selected: string[]
  onChange: (selected: string[]) => void
  /** Side of the button the list lines up with below the lg breakpoint. */
  align?: 'left' | 'right'
}

/** Multi-select filter: a labeled button that opens a list of checkboxes.
 *  Tab and Space work as in any form. Escape closes the list and returns to
 *  the button; clicking or tabbing away also closes it. */
export default function RestaurantFilter({ label, options, selected, onChange, align = 'left' }: Props) {
  const [open, setOpen] = useState(false)
  const wrapRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const id = useId()

  useEffect(() => {
    if (!open) return
    const onPointerDown = (e: PointerEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('pointerdown', onPointerDown)
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [open])

  const toggle = (option: string) =>
    onChange(selected.includes(option) ? selected.filter((o) => o !== option) : [...selected, option])

  const active = selected.length > 0
  const summary = !active ? 'All' : selected.length === 1 ? selected[0] : `${selected.length} selected`

  return (
    <div
      ref={wrapRef}
      className="relative min-w-0"
      onKeyDown={(e) => {
        if (e.key === 'Escape' && open) {
          setOpen(false)
          buttonRef.current?.focus()
        }
      }}
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false)
      }}
    >
      <span id={`${id}-label`} className="mb-1 block text-sm font-medium text-stone-800">
        {label}
      </span>
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls={`${id}-list`}
        aria-labelledby={`${id}-label ${id}-summary`}
        className={`flex w-full items-center justify-between min-h-[44px] gap-2 rounded-lg border px-3 py-1.5 text-left text-base leading-snug transition-colors ${
          active
            ? 'border-amber-700 bg-amber-50 text-amber-900'
            : 'border-stone-300 bg-white text-stone-700 hover:border-stone-400 hover:text-stone-900'
        }`}
      >
        <span id={`${id}-summary`} className="min-w-0 break-words">
          {summary}
        </span>
        <svg
          aria-hidden="true"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`h-3.5 w-3.5 shrink-0 transition-transform ${open ? 'rotate-180' : ''}`}
        >
          <path d="M3.5 6 8 10.5 12.5 6" />
        </svg>
      </button>

      <div
        id={`${id}-list`}
        role="group"
        aria-labelledby={`${id}-label`}
        hidden={!open}
        className={`absolute top-full z-20 mt-1 max-h-80 w-64 max-w-[calc(100vw-2rem)] overflow-y-auto rounded-lg border border-stone-200 bg-white py-1.5 shadow-lg ${
          align === 'right' ? 'right-0 lg:left-0 lg:right-auto' : 'left-0'
        }`}
      >
        {options.map((option) => (
          <label
            key={option}
            className="flex cursor-pointer min-h-[44px] items-center gap-2.5 px-3 py-1.5 text-base md:min-h-0 md:text-sm text-stone-700 hover:bg-stone-50"
          >
            <input
              type="checkbox"
              checked={selected.includes(option)}
              onChange={() => toggle(option)}
              className="h-4 w-4 shrink-0 accent-amber-700"
            />
            {option}
          </label>
        ))}
      </div>
    </div>
  )
}
