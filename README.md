# Golden Cross Realty

Frontend website for Golden Cross Realty built with React, Vite, Tailwind CSS, and React Router.

## Local Development

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Image Assets

The site now uses local public image paths under `public/images`.

Current paths to fill:

- `public/images/golden-cross/hero-home.png`
- `public/images/golden-cross/interior-feature.png`
- `public/images/golden-cross/feature-marble.png`
- `public/images/properties/property-residential.png`
- `public/images/properties/property-commercial.png`
- `public/images/properties/property-land.png`
- `public/images/properties/property-luxury.png`
- `public/images/team/golden-cross-team.png`

In React components, those files are referenced as `/images/...`.

## Forms and Login

Contact and home evaluation submissions are currently saved to local browser storage by `src/lib/localSubmissions.js`.

The login, registration, forgot password, and reset password pages remain in place with a local placeholder implementation in `src/lib/authService.js`. Replace that file with the final authentication provider when production security is added.
