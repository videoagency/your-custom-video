# Project architecture

- Keep static hosting on the existing Vite root base and HashRouter; the custom domain deploys compiled dist assets through GitHub Actions.
- Keep offer terms and shared destinations in src/lib/video-offer.ts with adjacent tests so pricing, delivery and booking remain consistent across sections.
- Intercept landing-page fragment anchors with the shared section-navigation helper; scrolling must not change the hash because HashRouter treats hashes as routes.
- Keep unfinished checkout non-transactional and label missing portfolio videos and answers explicitly; no invented deliverables or customer evidence.
- GitHub Actions installs with `bun install --frozen-lockfile` because bun.lock is the lockfile the platform keeps in sync; npm ci broke deploys when package-lock.json drifted.
