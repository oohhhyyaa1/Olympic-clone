# The Games | Olympic Stories

A multi-page Olympic-themed educational fan project rebuilt with Next.js App Router, React 19, strict TypeScript, Tailwind CSS v4 and accessible interactive components.

## Live site
https://oohhhyyaa1.github.io/Olympic-clone/

## Routes
- Home: /
- About: /about/
- History: /history/
- Games: /games/
- Athletes: /athletes/
- News: /news/
- Gallery: /gallery/
- Contact: /contact/
- Login: /login/
- Sign up: /signin/

## Stack
Next.js App Router, React 19, TypeScript strict mode, Tailwind CSS v4, Radix UI primitives, lucide-react, Motion, Embla Carousel, React Hook Form, Zod and Sonner.

## Development
Run npm install and npm run dev. Build with npm run build. The GitHub Pages workflow sets GITHUB_PAGES=true, applies /Olympic-clone as the base path and deploys out/.

## Continuous integration

GitHub Actions installs dependencies with npm ci, runs ESLint, builds the static export, and deploys the generated out/ directory to GitHub Pages. The workflow uses Node.js 24 and caches the Next.js build output.

## Demo forms
Contact, login, signup and newsletter interactions validate client-side and show feedback. They do not transmit, authenticate or store personal information.

## Project notice
This is an independent educational fan project and is not affiliated with or endorsed by the International Olympic Committee. Olympic properties and marks belong to their respective owners.
