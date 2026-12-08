# Bun in a Million — Static Website v2 (Jabalpur)

A zero-framework, static HTML/CSS/Vanilla JS website for **Bun in a Million** (`303, Mall Rd, South Civil Lines, Jabalpur, Madhya Pradesh 482001`).

## Key Updates in v2
1. **Zero Stock Images:** Removed every external stock photo (`unsplash.com`). All menu cards, hero slides, thumbnails, and gallery tiles use local custom-crafted brand visuals in `/assets/images/`, alongside direct links to `@bun.in.a.million` on Instagram and Google Maps Photos. You can also drop downloaded photos from your Google Business Profile or Instagram straight into `/assets/images/` and update the filenames in `js/data.js`.
2. **60fps Smooth Scrolling & Motion:** Added a GPU-accelerated scroll progress bar (`scaleX`), dual-layer hero crossfade transitions, `requestAnimationFrame`-throttled parallax sparkles, and staggered `IntersectionObserver` scroll reveals (`translate3d`).
3. **Social Media Brand Color Scheme:** Styled in **Bun in a Million's** signature **Deep Charcoal (`#121110`)**, **Cheddar Gold (`#FFC72C`)**, **Peri-Peri Flame (`#E94E1B`)**, and **Toasted Bun Cream (`#FCF8F1`)**.

## Deploy to GitHub Pages or Vercel
1. Extract `bun-in-a-million-v2.zip`.
2. Upload the folder to GitHub Pages or Vercel — no build step or runtime required.
