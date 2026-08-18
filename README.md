# Forge & Fade — Barbershop Website

Next.js 16 + TypeScript + Tailwind CSS + shadcn/ui + Lucide icons менен курулган премиум барбершоп сайты. Кыргызча, орусча жана англисче тилдерди колдойт (next-intl).

## Иштетүү

```bash
npm install
npm run dev
```

Андан кийин браузерде ачыңыз: http://localhost:3000/ky (же /ru, /en)

## Production build

```bash
npm run build
npm start
```

## Долбоордун структурасы

```
src/
├── app/
│   ├── layout.tsx              # Root layout
│   └── [locale]/
│       ├── layout.tsx          # Locale layout (шрифттер, i18n provider)
│       └── page.tsx            # Негизги баракча
├── components/
│   ├── layout/                 # Navbar, Footer
│   ├── sections/                # Hero, Services, Barbers, Gallery, Reviews, Booking, Contact
│   ├── shared/                  # SectionHeading, ScrollReveal, StarRating, LanguageSwitcher
│   └── ui/                      # shadcn/ui компоненттери
├── i18n/                        # next-intl конфигурациясы (routing, navigation, request)
├── lib/
│   ├── data.ts                  # Статик маалымат (сүрөттөр, убакыт слоттору)
│   └── utils.ts
└── middleware.ts                # Locale routing middleware

messages/
├── ky.json                      # Кыргызча (default)
├── ru.json                      # Орусча
└── en.json                      # Англисче
```

## Тил кошуу/өзгөртүү

Жаңы тил кошуу үчүн:
1. `src/i18n/routing.ts`'деги `locales` тизмесине кошуңуз
2. `messages/<locale>.json` файлын түзүңүз (ky.json'дун структурасын кайталаңыз)

## Дизайн системасы

- **Түстөр**: `src/app/globals.css` ичинде (`--background`, `--primary` ж.б. CSS өзгөрмөлөрү)
- **Шрифттер**: Playfair Display (display/heading), DM Sans (body) — `@fontsource` аркылуу локалдуу орнотулган (интернетке көз каранды эмес)
- **Компоненттер**: `src/components/ui/` — shadcn/ui негизинде

## Кийинки кадамдар (сунуш)

- `lib/data.ts` ичиндеги Unsplash сүрөттөрдү өз сүрөттөрүңүзгө алмаштырыңыз
- `messages/*.json` ичиндеги дарек, телефон, email маалыматтарын өзгөртүңүз
- Booking форма учурда демо режиминде иштейт (backend'ге туташтырылган эмес) — чыныгы бронь системасы үчүн API route же тышкы сервис (Calendly, ошондой эле Google Calendar API) кошуу керек
