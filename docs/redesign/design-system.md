# Design System Specification — Portfolio 2027

## 1. Color Tokens

### Dark Theme (Default)
| Token | Hex / Value | Usage |
| :--- | :--- | :--- |
| `--bg` | `#0E1012` | Primary page canvas (Charcoal) |
| `--surface` | `#15181C` | Cards, panels, navbar drawer |
| `--surface-elevated` | `#1C2026` | Hover states, code blocks, inputs |
| `--text` | `#F8FAF0` | Primary headings & body text (Off-white) |
| `--text-secondary` | `#B8BFC7` | Paragraphs, descriptions |
| `--muted` | `#7E8691` | Captions, dates, secondary metadata |
| `--border` | `#232830` | Hairline dividers & card borders |
| `--border-strong` | `#343B46` | Interactive hover borders |
| `--accent` | `#C6F432` | Primary CTA fill, active dots, `ScrollHighlight` (Lime) |
| `--accent-ink` | `#0E1012` | Text on `--accent` fill (~14.5:1 contrast) |
| `--accent-soft` | `rgba(198, 244, 50, 0.12)` | Subtle badge/tag tint |
| `--focus-ring` | `#C6F432` | `:focus-visible` outline |

### Light Theme
| Token | Hex / Value | Usage |
| :--- | :--- | :--- |
| `--bg` | `#F8FAF0` | Primary page canvas (Off-white) |
| `--surface` | `#FFFFFF` | Cards, panels |
| `--surface-elevated` | `#EFF2E4` | Inputs, code blocks, subtle hover |
| `--text` | `#0E1012` | Primary headings & body text (Charcoal) |
| `--text-secondary` | `#3C424A` | Paragraphs, descriptions |
| `--muted` | `#5E6670` | Captions, dates, metadata |
| `--border` | `#DDE2CE` | Hairline dividers & borders |
| `--border-strong` | `#BCC4AA` | Interactive hover borders |
| `--accent` | `#C6F432` | Primary CTA fill & `ScrollHighlight` (paired with `#0E1012` ink) |
| `--accent-text` | `#3D5A00` | Accessible text/link accent on light backgrounds (~7.6:1 contrast) |
| `--accent-ink` | `#0E1012` | Text on `--accent` fill |
| `--accent-soft` | `rgba(198, 244, 50, 0.25)` | Subtle highlight tint |

---

## 2. Typography Scale

- **Families**:
  - `--font-display`: `"Space Grotesk", system-ui, sans-serif`
  - `--font-sans`: `"Plus Jakarta Sans", system-ui, sans-serif`
  - `--font-mono`: `"JetBrains Mono", ui-monospace, monospace`
- **Scale**:
  - `--text-xs`: `0.75rem` (12px)
  - `--text-sm`: `0.875rem` (14px)
  - `--text-base`: `1rem` (16px)
  - `--text-lg`: `1.125rem` (18px)
  - `--text-xl`: `1.25rem` (20px)
  - `--text-2xl`: `1.5rem` (24px)
  - `--text-3xl`: `clamp(1.75rem, 3vw, 2.25rem)`
  - `--text-4xl`: `clamp(2.25rem, 4.5vw, 3.25rem)`
  - `--text-hero`: `clamp(2.75rem, 6vw, 4.75rem)`
- **Reading Measure**: `max-width: 68ch` for article prose and long-form descriptions.

---

## 3. Spacing, Layout & Radius

- **Container Widths**:
  - `--container-max`: `1200px` (standard pages)
  - `--container-narrow`: `760px` (article reading column)
- **Spacing Scale**: `4px` base (`--space-1: 0.25rem` up to `--space-24: 6rem`).
- **Grid**: 12-column CSS Grid on desktop (`gap: 1.5rem`), collapsing to 1–2 columns on tablet (`<= 900px`) and 1 column on mobile (`<= 640px`).
- **Border Radius**:
  - `--radius-sm`: `6px` (badges, code inline, inputs)
  - `--radius-md`: `12px` (cards, code blocks, callouts)
  - `--radius-lg`: `18px` (featured media frames, hero portrait)
  - `--radius-full`: `9999px` (pills, status dots)

---

## 4. Components & Accessibility

- **Buttons**:
  - `primary`: `--accent` background, `--accent-ink` text, `font-weight: 600`.
  - `secondary`: `transparent` background, `1px solid var(--border-strong)`, `--text` color.
  - `ghost`: `transparent` background, `--text-secondary` color, hover `--surface-elevated`.
- **Focus States**: `outline: 2px solid var(--focus-ring); outline-offset: 3px;` on `:focus-visible`.
- **Images**: Explicit `aspect-ratio` containers, `object-fit: cover`, `loading="lazy"` below the fold, `fetchpriority="high"` on hero portrait.
- **Reduced Motion**: `@media (prefers-reduced-motion: reduce)` disables non-essential transitions and `MotionConfig reducedMotion="user"` disables Framer Motion transforms.
