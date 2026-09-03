---
name: Filtered portfolio installs
description: Why standalone portfolio setup should avoid installing unrelated monorepo tooling.
---

When only the portfolio is needed, install its filtered workspace dependency graph rather than the entire monorepo.

**Why:** A full frozen install can be blocked by Replit's package firewall on unrelated API code-generation tooling, while the portfolio and its direct workspace dependencies install successfully without weakening security controls.

**How to apply:** For standalone portfolio setup or recovery, use pnpm's filter with dependency inclusion for the portfolio package. Attempt the full workspace install only when API or code-generation work is actually required.