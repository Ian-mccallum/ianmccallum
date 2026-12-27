# Asset provenance

All shipping rasters carry an `impeccable:prompt` origin note in PNG/JPEG metadata
or a same-name `.json` sidecar for WebP. The note records the existing-source
origin when no generative prompt exists.

## Current sources

- Gallery, profile, testimonial, social, and favicon images are pre-existing Ian
  Innovates repository assets selected or renamed during the migration.
- The Aero background poster is a frame derived from the pre-existing background
  video. The background MP4 is an H.264 4:2:0 re-encode of the original, which
  used a 4:4:4 profile that Safari cannot decode.
- Project screenshots in `src/assets/images/projects/` were captured on 2026-12-26
  from each project's own public site, at desktop and phone size. The Vokel image
  and logo come from Ian's own YouTube channel. Project logos come from the same
  public sites. Each file's `.json` sidecar names its source.
- `public/images/kearney.svg` is Kearney's own logo, shown beside the Kearney PERLab x
  Velocity AI Hackathon win. The mark belongs to Kearney.
- `public/media/projects/btcdemo.mp4` and its poster are kept but no longer shown.
- Project posters are the first frames of their matching demo videos, at native
  width, so playback starts without a visible jump.
- Icons are direct conversions of the 256px frame in the same-named legacy ICO
  files, not newly generated art, served at 64px (PNG) and 128px and 256px (WebP).
  The Contact icon uses `thunderbird2.ico`, because the earlier `thunderbird1.ico`
  art exists only up to 48px.
- Project MP4 files are H.264 transcodes of the pre-existing MOV demonstrations,
  re-encoded once more for size where the result kept SSIM at or above 0.99.

The original legacy files remain recoverable from the immutable pre-migration
branch and tag documented in [Deployment](DEPLOYMENT.md); unused originals are not
carried into the production build.

## Manual review required

The repository does not redistribute Segoe UI. The font stack uses the visitor's
installed Segoe UI Semilight or Segoe UI when available, then falls back to the
documented system sans-serif stack.

The repository did not contain authoritative licensing provenance for the
Microsoft/Vista-style icons. The migration preserves a small converted icon subset
to maintain the established Aero identity. This is a provenance record, not a legal
conclusion. The owner should confirm redistribution rights before public deployment
or replace them with licensed, locally controlled equivalents that preserve the
same visual world.

## Audit command

From the repository root:

```bash
node /Users/ianmccallum/.agents/skills/impeccable/scripts/embed-prompt.mjs --scan public/icons public/favicon.png public/images public/media src/assets/images/photos src/assets/images/projects
```

The command should report zero missing rasters. Generated `dist/` images are not
source assets and are intentionally excluded; optimizers may strip metadata.
