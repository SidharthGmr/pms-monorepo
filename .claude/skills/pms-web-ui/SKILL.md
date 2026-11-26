---
name: pms-web-ui
description: Build or change any UI in apps/web (Next.js 14 + Tailwind) with shadcn/ui components and the project's theme tokens. Use whenever the user asks to create, edit or restyle a page, section, component, header, footer, form, modal, table, card, button, nav, landing/homepage block or admin screen in apps/web - including small asks like "add an icon to the button", "add logout to the top bar", "make this section look better". Covers which shadcn and common components exist, the Button asChild/icon pattern for links, theme tokens instead of hard-coded colours, lucide icons, keeping copy in src/data, how to make marketing UI not look AI-generated, and how to verify (tsc, lint, screenshot).
metadata:
  version: "1.0.0"
  tags: "nextjs, react, shadcn, radix, tailwind, ui, frontend"
---

# PMS web UI

Every piece of UI in `apps/web` is built from **shadcn/ui** (`src/components/ui`) and the
project wrappers in `src/components/common`. Do not hand-roll a control that a shadcn
component already provides, and do not bring in another component library.

## 1. Reach for an existing component first

`src/components/ui` (shadcn, configured by `apps/web/components.json`, base colour slate):

```
accordion alert-dialog aspect-ratio avatar badge breadcrumb button calendar card carousel
checkbox collapsible command dialog dropdown-menu form input-otp input label menubar
navigation-menu pagination popover progress scroll-area select separator sheet sidebar
skeleton sonner switch table tabs textarea toast toaster toggle tooltip
```

`src/components/common` holds project wrappers built on those. Use them before composing
your own: `page-header`, `list-page-header`, `list-toolbar`, `list-pagination`,
`form-section`, `field`, `select-search`, `select-search-multi`, `input-select`,
`currency-input`, `price-input`, `date-range-picker`, `data-time-picker`, `file-upload`,
`status-badge`, `status-switch`, `confirm-box`, `alert-box`, `detail-document`,
`tooltip-action-button`, `image-with-fallback`, `record-timestamps`, `view-switch`, and more.
Run `ls src/components/common` before building anything list-, form- or detail-shaped.

If a shadcn primitive is missing, add it with the CLI from `apps/web`:

```bash
npx shadcn@latest add <component>
```

Never write a native `<button>`, `<input>`, `<select>` or `<textarea>` where `Button`,
`Input`, `Select` or `Textarea` fits. Plain `<table>`, `<ul>` and `<dl>` for static content
are fine.

## 2. Buttons and links

The project `Button` (`src/components/ui/button.tsx`) adds props: `icon`, `iconPlacement`
('left' | 'right', default right), `loading` and `effect`. Variants are `default outline
ghost link secondary white light destructive outlineDestructive badge`.

A button that navigates **must** use `asChild` with a single element child:

```tsx
<Button asChild icon={UserPlus} iconPlacement="left">
  <Link href="/sign-up">Sign up</Link>
</Button>
```

Wrong, and why:

| Pattern | Problem |
|---|---|
| `<Button><Link href="/x">Go</Link></Button>` | anchor inside a button is invalid HTML |
| `<Link href="/x"><Button>Go</Button></Link>` | button inside an anchor, same problem |
| `<Button asChild>{cond ? 'A' : 'B'}</Button>` | `asChild` needs one React element; a string child crashes the whole page at runtime |
| `icon={{cond ? 'ghost' : 'default'}}` | `icon` takes an icon component (`LogIn`), not a variant name; double braces do not compile |

Actions such as logout, submit or opening a dialog are a plain
`<Button type="button" onClick={...}>`, with `loading={pending}` while the promise runs.

## 3. Theme tokens, never raw colours

Colours come from CSS variables in `src/app/globals.css`, mapped in `tailwind.config.ts`.
Use `bg-background text-foreground`, `bg-card`, `bg-muted`, `text-muted-foreground`,
`border-border`, `bg-primary text-primary-foreground`, `text-secondary`, `bg-success`,
`text-destructive`, and the `storefront-*` set for the public shop. These follow the
`.dark`, `.red` and `.green` theme classes. `bg-blue-600`, `#0f172a` or `text-white` on a
coloured block do not. Opacity modifiers are fine: `bg-primary/10`, `bg-muted/40`.

Radius comes from `rounded-md`, `rounded-lg` and `rounded-xl`, driven by `--radius`.

## 4. Icons

Use `lucide-react`. It is used in about 240 files. Check a name exists before using it:

```bash
node -e "const l=require('lucide-react');console.log(['Phone','Mail'].map(n=>n+':'+(n in l)).join(' '))"
```

`react-icons` is installed but only appears in a handful of legacy files. Do not add new
uses: `Mail` replaces `BsEnvelope` and `Phone` replaces `BsTelephone`. Size icons with
`h-4 w-4`, or `h-5 w-5` for feature icons. Inside `Button` the icon is sized for you.

## 5. Copy and config live in `src/data`

Brand values (`BRAND.name`, `phone`, `email`, `utilityMessage`), nav links and section copy
live in `src/data/theme.config.ts` and `src/data/landing.config.ts`. Components import and
map over them. They do not inline phone numbers, emails, nav arrays or marketing
paragraphs. In components, read config through `src/config/index.ts`, never `process.env`.

An `href` in data is a real route (`/sign-up`, `/contact-us`) or `/#section-id` for a
homepage anchor. Only point at an id that exists on the page. Spell `mailto:` and `tel:`
exactly that way.

## 6. Make it look designed, not AI-generated

The user rejects UI that "looks AI generated". Concretely, avoid:

- gradient text, purple-to-blue gradients, glowing blobs, `blur-[100px]` orbs, sparkle badges
- a grid of identical rounded cards, each with an icon in a coloured circle
- every section centred with eyebrow, big heading and subtitle in the same rhythm
- emoji, and copy like "Unlock", "Supercharge", "Seamless", "Revolutionise"
- `hover:-translate-y-1 hover:shadow-2xl` on everything

Do instead:

- Show the product: a realistic invoice, table or screen built from real-looking data that
  adds up (GSTIN, HSN, rupee amounts via `formatPrice` from `src/lib/format-price.ts`).
- Vary layouts between sections: split columns, vertical tabs, divided lists, a stat strip
  with `divide-x`, a pill row. Not the same card grid five times.
- Left-align most headings. Use `border-border` rules and `bg-muted/40` bands for structure.
- Write small, specific copy for Indian shopkeepers (udhaar, kirana, GST, CA).
- Use one accent colour (`secondary`) for eyebrows and checkmarks, and `primary` for the
  main call to action.

Some shadcn components have admin styling baked in. `AccordionTrigger`, for example, has a
filled grey and blue hover. For marketing pages, use the Radix primitive directly with your
own classes instead of fighting the overrides, and leave a one-line comment saying why.

## 7. Layout rules

- Containers: `mx-auto max-w-7xl px-4 sm:px-6 lg:px-8`.
- Desktop-only nav or buttons get `hidden md:flex`. Phones get the `Sheet` menu.
- Images from arbitrary CDNs use `<img>` with the eslint disable comment (see
  `storefront/sections/Hero.tsx`). Local assets in `public/` use `next/image`.
- Add `'use client'` only when there is state, effects or handlers. Static sections stay
  server components.
- Comments go once at the top of a section, never between lines of a block.

## 8. Verify before saying it is done

From `apps/web`:

```bash
npx tsc --noEmit -p tsconfig.json
npx next lint --file <changed files>
```

The build is gated on lint (`ignoreDuringBuilds: false`), so an unused import is a failed
deploy. Then, if the dev server is up on port 3000, screenshot at desktop and phone width
with headless Chrome and look at the result:

```bash
"/c/Program Files/Google/Chrome/Application/chrome.exe" --headless=new --disable-gpu \
  --hide-scrollbars --window-size=1440,1000 --virtual-time-budget=15000 \
  --screenshot="<scratchpad>/shot.png" http://localhost:3000/
```

Headless Chrome on Windows will not render narrower than about 500px. Use 520 for the phone
check, because a 390 shot looks clipped even when the layout is fine.

The user edits files while you work. If an edit's `old_string` no longer matches, re-read
the file and build on their version. Fix what is broken in it and say what you changed.
