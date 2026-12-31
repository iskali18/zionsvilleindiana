import Link from 'next/link'

export default function Home() {
  // -------- CUISINES (3 live, 3 coming soon) --------
  const cuisines = [
    {
      name: 'Filipino',
      slug: 'filipino',
      emoji: '🇵🇭',
      blurb:
        'Bold and savory food shaped by indigenous, Chinese, Spanish, and American influences — with rice as the everyday anchor.',
      status: 'live' as const,
    },
    {
      name: 'Korean',
      slug: 'korean',
      emoji: '🇰🇷',
      blurb:
        'Grilled meats, fermented stews, and a constant rotation of small side dishes called banchan.',
      status: 'live' as const,
    },
    {
      name: 'Thai',
      slug: 'thai',
      emoji: '🇹🇭',
      blurb:
        'Built on the four-flavor balance — sweet, sour, salty, and spicy — across every dish.',
      status: 'live' as const,
    },
    {
      name: 'Chinese',
      slug: 'chinese',
      emoji: '🇨🇳',
      blurb:
        'Sub-guides for Cantonese, Sichuan, and Beijing cooking in development.',
      status: 'coming-soon' as const,
    },
    {
      name: 'Japanese',
      slug: 'japanese',
      emoji: '🇯🇵',
      blurb:
        'A cuisine built on respect for ingredients and quiet precision — from sushi to ramen to grilled skewers.',
      status: 'coming-soon' as const,
    },
    {
      name: 'Vietnamese',
      slug: 'vietnamese',
      emoji: '🇻🇳',
      blurb:
        'Fresh herbs at the table and bright, balanced flavors — diners build each bite themselves.',
      status: 'coming-soon' as const,
    },
  ]

  // -------- DISH SHOWCASE (vertical, alternating layout) --------
  // Replace placeholderColor with actual <img src> when photos are ready.
  const showcaseDishes = [
    {
      name: 'Lumpia Shanghai',
      cuisine: 'Filipino',
      href: '/cuisines/filipino#lumpia-shanghai',
      image: '/images/filipino/filipino-lumpia-shanghai.jpg',
      blurb:
        'Small, crispy fried spring rolls filled with seasoned ground pork — closer to a finger-food appetizer than a main.',
    },
    {
      name: 'Bibimbap',
      cuisine: 'Korean',
      href: '/cuisines/korean#bibimbap',
      image: '/images/korean/korean-bibimbap.jpg',
      blurb:
        'A rice bowl topped with seasoned vegetables, a protein, and a fried egg — mixed together with sweet-spicy chili paste.',
    },
    {
      name: 'Pad Thai',
      cuisine: 'Thai',
      href: '/cuisines/thai#pad-thai',
      image: '/images/thai/thai-pad-thai.jpg',
      blurb:
        'Stir-fried thin rice noodles in a tamarind sauce, finished with crushed peanuts and a wedge of lime.',
    },
    {
      name: 'Chicken Adobo',
      cuisine: 'Filipino',
      href: '/cuisines/filipino#chicken-adobo',
      image: '/images/filipino/filipino-chicken-adobo.jpg',
      blurb:
        'Chicken slow-cooked in vinegar, garlic, bay leaves, and peppercorns until the sauce reduces to a thick, dark coating.',
    },
    {
      name: 'Tteokbokki',
      cuisine: 'Korean',
      href: '/cuisines/korean#tteokbokki',
      image: '/images/korean/korean-tteokbokki.jpg',
      blurb:
        'Chewy rice cakes simmered in a sweet-spicy gochujang sauce — soft, elastic, and bold in flavor.',
    },
    {
      name: 'Khao Soi',
      cuisine: 'Thai',
      href: '/cuisines/thai#khao-soi',
      image: '/images/thai/thai-khao-soi.jpg',
      blurb:
        'A northern Thai coconut curry noodle soup with both boiled and crispy fried egg noodles in the same bowl.',
    },
  ]

  // -------- EXPLORE FOODS --------
  const exploreFoods = [
    {
      name: 'Curries Around the World',
      slug: 'curries',
      emoji: '🍛',
      blurb:
        'Compare curry traditions across cultures and see how ingredients and flavor structure change.',
    },
    {
      name: 'Noodles & Pasta',
      slug: 'noodles',
      emoji: '🍜',
      blurb:
        'From ramen to pho to pasta, explore how cultures build meals around noodles.',
    },
    {
      name: 'Soups & Stews',
      slug: 'soups',
      emoji: '🍲',
      blurb:
        'From light broths to slow-simmered classics, understand what makes each style distinct.',
    },
    {
      name: 'Sandwiches Worldwide',
      slug: 'sandwiches',
      emoji: '🥪',
      blurb:
        'Banh mi, tortas, gyros, and more — global sandwiches with very different identities.',
    },
  ]

  return (
    <>
      {/* ========== HERO ========== */}
      <section className="section-dark relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 30% 20%, rgba(193, 122, 74, 0.10) 0%, transparent 55%), radial-gradient(circle at 70% 80%, rgba(193, 122, 74, 0.06) 0%, transparent 55%)',
          }}
        />

        <div className="section-inner relative py-12 text-center sm:py-14 lg:py-16">
          <p className="section-kicker-dark mb-6">A Guide to Global Cuisines</p>
          <h1
            className="font-script mb-5"
            style={{
              color: 'var(--text-inverse)',
              fontSize: 'clamp(56px, 9vw, 104px)',
              lineHeight: 0.95,
            }}
          >
            Get Nom
          </h1>
          <p
            className="mx-auto max-w-xl text-base leading-7 sm:text-lg"
            style={{ color: 'var(--text-inverse-soft)' }}
          >
            Understand cuisines, dishes, and food styles so trying something new
            feels easier, more informed, and more fun.
          </p>
        </div>
      </section>

      {/* ========== CUISINES GRID (3 live + 3 coming soon) ========== */}
      <section className="section-warm py-16 sm:py-20">
        <div className="section-inner">
          <div className="mb-10 text-center">
            <p className="section-kicker">Start with cuisines</p>
            <h2
              className="mt-3 text-4xl sm:text-5xl"
              style={{ color: 'var(--text)' }}
            >
              Explore Cuisines
            </h2>
            <p
              className="mx-auto mt-4 max-w-2xl text-base sm:text-lg"
              style={{ color: 'var(--text-soft)' }}
            >
              Learn what dishes to expect, how flavors differ, and what to try
              first.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {cuisines.map((cuisine) => {
              const isLive = cuisine.status === 'live'

              const cardInner = (
                <>
                  <div className="mb-3 flex items-center justify-between">
                    <div
                      className="pill-brand flex h-10 w-10 items-center justify-center rounded-md text-xl"
                      style={!isLive ? { filter: 'grayscale(1)' } : undefined}
                    >
                      {cuisine.emoji}
                    </div>
                    {!isLive && (
                      <span
                        className="text-[11px] font-semibold uppercase tracking-[0.16em]"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        Coming Soon
                      </span>
                    )}
                  </div>
                  <h3
                    className="text-xl font-semibold"
                    style={{ color: 'var(--text)' }}
                  >
                    {cuisine.name}
                  </h3>
                  <p
                    className="mt-2 text-sm leading-6 sm:text-[15px]"
                    style={{ color: 'var(--text-soft)' }}
                  >
                    {cuisine.blurb}
                  </p>
                  {isLive && (
                    <div className="card-cta">Explore {cuisine.name} →</div>
                  )}
                </>
              )

              if (isLive) {
                return (
                  <Link
                    key={cuisine.slug}
                    href={`/cuisines/${cuisine.slug}`}
                    className="card-editorial card-compact group"
                  >
                    {cardInner}
                  </Link>
                )
              }

              return (
                <div
                  key={cuisine.slug}
                  aria-disabled="true"
                  className="card-editorial card-compact"
                  style={{
                    opacity: 0.7,
                    cursor: 'default',
                    pointerEvents: 'none',
                  }}
                >
                  {cardInner}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ========== SHARED INGREDIENTS ========== */}
      <section className="section-alt py-16 sm:py-20">
        <div className="section-inner-narrow">
          <div className="mb-8">
            <p className="section-kicker">Shared Ingredients</p>
            <h2
              className="mt-3 text-4xl sm:text-5xl"
              style={{ color: 'var(--text)' }}
            >
              Fish Sauce
            </h2>
          </div>

          <div className="space-y-5" style={{ color: 'var(--text)' }}>
            <p className="text-base leading-7 sm:text-lg">
              One of the most recognizable threads through Asian cooking is fish
              sauce — a clear, amber liquid made by salting small fish or
              anchovies and letting them ferment for months. The result is
              intensely savory and pungent on its own, but disappears into
              dishes as a deep, salty backbone. Across coastal Asia, nearly
              every cuisine developed its own version, each with its own name,
              strength, and role at the table.
            </p>

            <p className="text-base leading-7 sm:text-lg">
              The thing that surprises most diners is what fish sauce actually
              <em> does</em> in these cuisines. It is not a flavoring poured on
              top — it is the foundational source of salt. Where Western
              cooking reaches for table salt, Southeast Asian cooking reaches
              for fish sauce. That is why the same liquid that smells alarming
              from the bottle vanishes into balanced, savory dishes once
              cooked.
            </p>

            <p className="text-base leading-7 sm:text-lg">
              The pattern is older and broader than Asia. Ancient Romans made{' '}
              <em>garum</em> — a fermented fish sauce traded across the
              Mediterranean and used the same way modern cooks use fish sauce
              today. Worcestershire sauce, the British condiment found on
              steaks and in Bloody Marys, is a direct descendant: anchovies
              fermented in vinegar with spices. The technique is one of the
              oldest in human cooking, and it never went away.
            </p>
          </div>

          {/* Fish sauce photo placeholder — 4:3, centered */}
          <div className="mx-auto mt-10 max-w-2xl">
            <div
              className="relative w-full overflow-hidden rounded-md"
              style={{
                background:
                  'linear-gradient(135deg, var(--bg-warm) 0%, var(--brand-soft) 100%)',
                aspectRatio: '4 / 3',
                border: '1px solid var(--border)',
              }}
            >
              <div
                className="absolute inset-0 flex items-center justify-center"
                style={{ color: 'var(--text-muted)' }}
              >
                <span className="text-sm font-medium uppercase tracking-[0.18em]">
                  Photo: Fish Sauce
                </span>
              </div>
            </div>
          </div>

          <div className="mt-10 overflow-x-auto">
            <table
              className="w-full border-collapse text-sm sm:text-base"
              style={{ color: 'var(--text)' }}
            >
              <thead>
                <tr style={{ background: 'var(--bg-warm)' }}>
                  <th
                    className="border p-3 text-left font-semibold"
                    style={{ borderColor: 'var(--border-strong)' }}
                  >
                    Cuisine
                  </th>
                  <th
                    className="border p-3 text-left font-semibold"
                    style={{ borderColor: 'var(--border-strong)' }}
                  >
                    Local Name
                  </th>
                  <th
                    className="border p-3 text-left font-semibold"
                    style={{ borderColor: 'var(--border-strong)' }}
                  >
                    Where You'll See It
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td
                    className="border p-3 align-top"
                    style={{ borderColor: 'var(--border)' }}
                  >
                    Vietnamese
                  </td>
                  <td
                    className="border p-3 align-top"
                    style={{ borderColor: 'var(--border)' }}
                  >
                    <em>Nước mắm</em>
                  </td>
                  <td
                    className="border p-3 align-top"
                    style={{ borderColor: 'var(--border)' }}
                  >
                    Dipping sauces, pho broth, marinades
                  </td>
                </tr>
                <tr>
                  <td
                    className="border p-3 align-top"
                    style={{ borderColor: 'var(--border)' }}
                  >
                    Thai
                  </td>
                  <td
                    className="border p-3 align-top"
                    style={{ borderColor: 'var(--border)' }}
                  >
                    <em>Nam pla</em>
                  </td>
                  <td
                    className="border p-3 align-top"
                    style={{ borderColor: 'var(--border)' }}
                  >
                    Pad Thai, Tom Yum, the kruang prung table caddy
                  </td>
                </tr>
                <tr>
                  <td
                    className="border p-3 align-top"
                    style={{ borderColor: 'var(--border)' }}
                  >
                    Filipino
                  </td>
                  <td
                    className="border p-3 align-top"
                    style={{ borderColor: 'var(--border)' }}
                  >
                    <em>Patis</em>
                  </td>
                  <td
                    className="border p-3 align-top"
                    style={{ borderColor: 'var(--border)' }}
                  >
                    Sinigang, sawsawan dipping sauces
                  </td>
                </tr>
                <tr>
                  <td
                    className="border p-3 align-top"
                    style={{ borderColor: 'var(--border)' }}
                  >
                    Korean
                  </td>
                  <td
                    className="border p-3 align-top"
                    style={{ borderColor: 'var(--border)' }}
                  >
                    <em>Aekjeot</em>
                  </td>
                  <td
                    className="border p-3 align-top"
                    style={{ borderColor: 'var(--border)' }}
                  >
                    Kimchi fermentation, savory stews
                  </td>
                </tr>
                <tr>
                  <td
                    className="border p-3 align-top"
                    style={{ borderColor: 'var(--border)' }}
                  >
                    Ancient Roman
                  </td>
                  <td
                    className="border p-3 align-top"
                    style={{ borderColor: 'var(--border)' }}
                  >
                    <em>Garum</em>
                  </td>
                  <td
                    className="border p-3 align-top"
                    style={{ borderColor: 'var(--border)' }}
                  >
                    Traded across the Mediterranean as a savory condiment
                  </td>
                </tr>
                <tr>
                  <td
                    className="border p-3 align-top"
                    style={{ borderColor: 'var(--border)' }}
                  >
                    British
                  </td>
                  <td
                    className="border p-3 align-top"
                    style={{ borderColor: 'var(--border)' }}
                  >
                    Worcestershire sauce
                  </td>
                  <td
                    className="border p-3 align-top"
                    style={{ borderColor: 'var(--border)' }}
                  >
                    Steaks, gravies, Bloody Marys, Caesar dressing
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <p
            className="mt-8 text-sm italic"
            style={{ color: 'var(--text-muted)' }}
          >
            More shared-ingredient threads coming soon — rice across Asia,
            fermented pastes, sour soups, and more.
          </p>
        </div>
      </section>

      {/* ========== DISH SHOWCASE — vertical, alternating layout ========== */}
      <section className="section-base py-16 sm:py-20">
        <div className="section-inner">
          <div className="mb-12 text-center">
            <p className="section-kicker">A taste of what's inside</p>
            <h2
              className="mt-3 text-4xl sm:text-5xl"
              style={{ color: 'var(--text)' }}
            >
              Featured Dishes
            </h2>
            <p
              className="mx-auto mt-4 max-w-2xl text-base sm:text-lg"
              style={{ color: 'var(--text-soft)' }}
            >
              Six dishes from our launch cuisines — click through to learn what
              they are, how they're served, and how to order them.
            </p>
          </div>

          <div className="space-y-12 sm:space-y-16">
            {showcaseDishes.map((dish, idx) => {
              const isReversed = idx % 2 === 1
              return (
                <Link
                  key={dish.name}
                  href={dish.href}
                  className="block group"
                >
                  <div
                    className={`grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-10 md:items-center ${
                      isReversed ? 'md:[&>*:first-child]:order-2' : ''
                    }`}
                  >
                    {/* Photo placeholder — swap for image when ready */}
                    <div
                      className="relative w-full overflow-hidden rounded-md"
                      style={{
                        background:
                          'linear-gradient(135deg, var(--bg-warm) 0%, var(--brand-soft) 100%)',
                        aspectRatio: '4 / 3',
                        border: '1px solid var(--border)',
                      }}
                    >
                      <div
                        className="absolute inset-0 flex items-center justify-center"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        <span className="text-sm font-medium uppercase tracking-[0.18em]">
                          Photo: {dish.name}
                        </span>
                      </div>
                    </div>

                    {/* Text */}
                    <div className="px-1">
                      <p
                        className="text-xs font-semibold uppercase tracking-[0.18em]"
                        style={{ color: 'var(--brand)' }}
                      >
                        {dish.cuisine}
                      </p>
                      <h3
                        className="mt-2 text-3xl sm:text-4xl"
                        style={{ color: 'var(--text)' }}
                      >
                        {dish.name}
                      </h3>
                      <p
                        className="mt-4 text-base leading-7 sm:text-lg"
                        style={{ color: 'var(--text-soft)' }}
                      >
                        {dish.blurb}
                      </p>
                      <div
                        className="mt-5 text-sm font-semibold"
                        style={{ color: 'var(--brand)' }}
                      >
                        Read about {dish.name} →
                      </div>
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* ========== EXPLORE FOODS (DARK) ========== */}
      <section className="section-dark-alt relative overflow-hidden py-16 sm:py-20">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 20% 50%, rgba(193, 122, 74, 0.10) 0%, transparent 60%)',
          }}
        />

        <div className="section-inner relative">
          <div className="mb-10 text-center">
            <p className="section-kicker-dark">Compare dish styles</p>
            <h2
              className="mt-3 text-4xl sm:text-5xl"
              style={{ color: 'var(--text-inverse)' }}
            >
              Explore Foods
            </h2>
            <p
              className="mx-auto mt-4 max-w-2xl text-base sm:text-lg"
              style={{ color: 'var(--text-inverse-soft)' }}
            >
              See how different cultures approach similar foods, from curries to
              soups to sandwiches.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {exploreFoods.map((food) => (
              <Link
                key={food.slug}
                href={`/explore/${food.slug}`}
                className="card-dark card-tight group block"
              >
                <div className="mb-3 flex items-center gap-3">
                  <div className="pill-brand-dark flex h-10 w-10 items-center justify-center rounded-md text-xl">
                    {food.emoji}
                  </div>
                  <h3
                    className="text-xl font-semibold"
                    style={{ color: 'var(--text-inverse)' }}
                  >
                    {food.name}
                  </h3>
                </div>
                <p
                  className="text-sm leading-6 sm:text-[15px]"
                  style={{ color: 'var(--text-inverse-soft)' }}
                >
                  {food.blurb}
                </p>
                <div
                  className="mt-4 text-sm font-semibold"
                  style={{ color: 'var(--brand)' }}
                >
                  Compare food styles →
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ========== HOW GETNOM HELPS ========== */}
      <section className="section-alt py-16 sm:py-20">
        <div className="section-inner">
          <div className="mx-auto mb-10 max-w-4xl text-center">
            <p className="section-kicker">Why GetNom</p>
            <h2
              className="mt-3 text-4xl sm:text-5xl"
              style={{ color: 'var(--text)' }}
            >
              How GetNom Helps
            </h2>
          </div>

          <div className="mx-auto grid max-w-4xl grid-cols-1 gap-4 md:grid-cols-3">
            <div className="card-editorial card-tight text-center">
              <div className="mb-3 text-3xl">🎯</div>
              <h3
                className="text-lg font-semibold"
                style={{ color: 'var(--text)' }}
              >
                Know Before You Go
              </h3>
              <p
                className="mt-2 text-sm leading-6"
                style={{ color: 'var(--text-soft)' }}
              >
                Understand dishes before you step into a restaurant.
              </p>
            </div>

            <div className="card-editorial card-tight text-center">
              <div className="mb-3 text-3xl">🪜</div>
              <h3
                className="text-lg font-semibold"
                style={{ color: 'var(--text)' }}
              >
                Progress at Your Pace
              </h3>
              <p
                className="mt-2 text-sm leading-6"
                style={{ color: 'var(--text-soft)' }}
              >
                Start with approachable options and explore more when you are
                ready.
              </p>
            </div>

            <div className="card-editorial card-tight text-center">
              <div className="mb-3 text-3xl">🌍</div>
              <h3
                className="text-lg font-semibold"
                style={{ color: 'var(--text)' }}
              >
                Discover Globally
              </h3>
              <p
                className="mt-2 text-sm leading-6"
                style={{ color: 'var(--text-soft)' }}
              >
                Compare how different cultures prepare similar foods.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
