# Image Optimization

## Next.js image component (src/components/HeroQuickForm.tsx? / Image usage)
- Uses `next/image` with priority/style props.
- Hero section: `<Image src="/image.png" alt="Githena geometric brand emblem" width={320} height={240} priority style={{...}} />`.
- Feature images use picsum.photos seeds (githena-folders, githena-mermaid, etc.) — transparent/white-on-transparent brand PNGs handled by `.brand-logo-adaptive` filter (brightness(0) saturate(100%) opacity(0.88)).
- Public assets: public/namebrand.png, public/image.png, public/globe.svg, public/file.svg, public/favicon.png.

### Recommendations
- Replace static `/image.png` with dynamic generation or proper CDN paths.
- Add descriptive alt text for every image (already mostly present; check hero and feature images).

---

*Compiled 2026-12-25.*
