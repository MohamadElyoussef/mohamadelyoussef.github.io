# Mohamad Elyoussef · Portfolio

[Visit the portfolio](https://mohamadelyoussef.github.io/) · [Site source](artifacts/portfolio/src/) · [Deployment workflow](.github/workflows/deploy.yml)

A personal site for projects in networking, security and software engineering. The React frontend includes an interactive skills grid, project cards, a certification carousel and a contact form.

[![Portfolio preview with the animated star field and project navigation](screenshots/portfolio-replit-preview.jpg)](https://mohamadelyoussef.github.io/)

## Selected work

| Project | What to explore |
| --- | --- |
| [NetGuard](https://github.com/MohamadElyoussef/NetGuard) | From network flows to explainable alerts and incident reports |
| [Uniclass Scheduler](https://github.com/MohamadElyoussef/capstone_project) | Constraint-based timetabling for a university department |
| [Local RAG chatbot](https://github.com/MohamadElyoussef/RAG-Chatbot) | Compare semantic and hybrid retrieval on the same document |
| [CarCare](https://github.com/MohamadElyoussef/CarCare) | A bilingual vehicle inspection tracker built with Kotlin/JS |

## Run the site

Use Node.js 22.12+ and pnpm 10. Run these commands from the repository root in a POSIX shell.

```bash
pnpm install --frozen-lockfile
export PORT=3000 BASE_PATH=/
pnpm --filter @workspace/portfolio run dev
```

In PowerShell, set `$env:PORT="3000"` and `$env:BASE_PATH="/"` in place of the export command. Open [localhost:3000](http://localhost:3000). The [Vite configuration](artifacts/portfolio/vite.config.ts) reads both variables at startup.

## Build and publish

With the same environment variables set, run `pnpm --filter @workspace/portfolio run build`. GitHub Pages publishes the static files in `artifacts/portfolio/dist/public`. Other workspaces, including the Express API and database library, are separate from the Pages deployment.

The contact form uses `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID` and `VITE_EMAILJS_PUBLIC_KEY`. Values prefixed with `VITE_` are visible in the client bundle. Keep private credentials out of those variables.

Review files in [public](artifacts/portfolio/public/) before publishing. Vite copies them into the deployed site.

## License

MIT
