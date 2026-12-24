# PromptEdit sales page redesign

A faster, shorter redesign of the [PromptEdit sales page](https://www.contentcreator.com/prompt-edit), made for a job application. It is a concept, not the official website.

- **Live demo:** https://promptedit-sales-page.vercel.app/
- **Source code:** https://github.com/bbaymistery/promptedit-sales-page

## The idea

PromptEdit gives access to many AI tools through one credit balance. The current page explains that in long text. This version shows it:

1. **Hero:** AI clips next to the prompts behind them, with the offer beside them.
2. **Gallery:** what visitors could make. Every picture can show its prompt.
3. **Comparison:** the price of separate subscriptions against one balance.
4. **Pricing, template library, testimonials and questions:** everything needed to decide.

The navy, white and blue come from the current PromptEdit page.

## Stack

Next.js 16 (App Router), React 19, TypeScript and Tailwind CSS 4. There is no animation or UI library.

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:3000. To check the code, run `npm run lint` and `npm run build`.

## Structure

| Path | Purpose |
| --- | --- |
| `src/app/` | Page, layout and global styles. `page.tsx` only sets the section order |
| `src/widgets/` | Page sections, one file each |
| `src/components/` | Smaller parts used inside the sections |
| `src/content/` | Text, prices and hero scenes, separate from the markup |

## Performance

- The page is static. Only the hero, gallery, counters and color preset demo have their own client-side code.
- Scroll animations are pure CSS, so scrolling causes no React renders.
- Values that change on every frame, such as the deck tilt and the color preset handle, go straight to CSS variables instead of React state.
- Videos load only when they are needed and play only while they are on screen.
- `next/image` resizes pictures, converts them to modern formats and loads them lazily.
- The page uses one self-hosted font, and its CSS is inlined.

## Accessibility

- Videos have a pause button, and everything interactive works with a keyboard.
- Visitors who prefer reduced motion get no autoplay and no animations.
- Browsers without CSS scroll animations show the finished layout.

## Content

Prices, figures and testimonials come from the current PromptEdit page. The sample images were made with ChatGPT and the videos with CapCut AI, not on PromptEdit. The buy buttons open promptedit.com, because this demo has no checkout.
