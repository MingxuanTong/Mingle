# RunAPP — Design System (UI/UX Pro Max)

Generated with `search.py ... --design-system -p "RunAPP"`. **Implementation uses light surfaces** for outdoor mobile readability; orange + emerald accents retained.

## Tokens

| Role | Value | Usage |
|------|-------|--------|
| Primary | `#F97316` | CTAs, active tab, key highlights |
| Primary hover | `#EA580C` | Hover states |
| Accent (success) | `#22C55E` | Check-in complete, positive metrics |
| Surface | `#FFFFFF` | Cards |
| Page bg | `#F8FAFC` → `#F1F5F9` gradient | Scroll areas |
| Text | `#0F172A` | Body (slate-900) |
| Muted | `#475569` | Secondary (slate-600) |
| Border | `slate-200/80` | Rings, dividers |

## Typography

- **Headings:** Barlow Condensed (600–700)
- **Body / UI:** Barlow (400–600)
- **Data:** Tabular nums, mono for km/pace

## Motion

- Transitions: `150–300ms`, `transition-colors`
- Respect `prefers-reduced-motion: reduce`

## Anti-patterns (from skill)

- No emoji as icons → Lucide SVG
- Clickable → `cursor-pointer` + hover feedback
- Sufficient contrast on light mode
