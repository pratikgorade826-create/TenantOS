# TenantOS

Multi-tenant SaaS React frontend application built with Vite.

## Getting Started

```powershell
npm install
npm run dev
```

> If PowerShell blocks `npm.ps1` due to execution policy, run `npm.cmd install` and `npm.cmd run dev` (or use Command Prompt).

The dev server runs on `http://localhost:8080` (configured in `vite.config.js` to match `.vscode/launch.json`).

Available scripts:
- `npm run dev` — Start the Vite development server on port `8080`.
- `npm run build` — Build the production bundle into `dist/`.
- `npm run preview` — Preview the production build locally.

## Project Structure

```text
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── App.jsx
    ├── index.css
    ├── main.jsx
    └── components/
        ├── auth/
        │   ├── LoginForm.css
        │   └── LoginForm.jsx
        └── branding/
            ├── BrandingHeader.css
            ├── BrandingHeader.jsx
            ├── CompanyLogo.css
            └── CompanyLogo.jsx
```

## Components

### `CompanyLogo`

Displays a tenant's logo image with an accessible circular initial fallback when `logoUrl` is missing or fails to load.

**Props**
- `logoUrl` (`string`, default `""`) — URL of the company logo image.
- `companyName` (`string`, default `""`) — Company name used for `alt` text (`"<companyName> logo"`) and the fallback initial (`?` if omitted).
- `size` (`"small" | "medium" | "large"`, default `"medium"`) — Responsive size variant.
- `className` (`string`, default `""`) — Optional extra CSS class name.

**Theming CSS Variables**
- `--company-logo-bg` (default `#1e293b`)
- `--company-logo-color` (default `#ffffff`)
- `--company-logo-border` (default `rgba(148, 163, 184, 0.25)`)

### `BrandingHeader`

Responsive SaaS-style Flexbox header displaying `CompanyLogo`, company name, subtitle, and optional header actions with tenant brand accent styling.

**Props**
- `companyName` (`string`, default `"TenantOS"`) — Displayed heading and passed to `CompanyLogo`.
- `logoUrl` (`string`, default `""`) — Passed to `CompanyLogo`.
- `primaryColor` (`string`, default `"#2563eb"`) — Applied to the top accent border (`--branding-primary-color`) and fallback logo background (`--company-logo-bg`).
- `subtitle` (`string`, default `""`) — Optional secondary text rendered beneath `companyName`.
- `className` (`string`, default `""`) — Optional extra CSS class name.
- `children` (`ReactNode`) — Optional right-aligned header action elements.

**Example Usage**

```jsx
import BrandingHeader from './components/branding/BrandingHeader';

function App() {
  return (
    <BrandingHeader
      companyName="Acme Cloud"
      logoUrl="https://example.com/acme-logo.png"
      primaryColor="#0f766e"
      subtitle="Multi-Tenant Operations Portal"
    >
      <button type="button">Workspace Settings</button>
    </BrandingHeader>
  );
}

export default App;
```

### `LoginForm`

Reusable controlled login form with Company Subdomain, Email, and Password fields and client-side validation (no API integration or authentication calls yet).

**Validation Rules**
- `subdomain`: required.
- `email`: required and must be a valid email format.
- `password`: required and at least `8` characters.
- Displays inline errors below invalid fields, clears errors as the user types, and disables the `Login` button until the form is valid.

**Props**
- `initialValues` (`{ subdomain?: string, email?: string, password?: string }`, default `{}`) — Initial controlled field values.
- `onSubmit` (`(values) => void`) — Optional callback receiving `{ subdomain, email, password }` on submit.
- `submitLabel` (`string`, default `"Login"`) — Label for the submit button.
- `subdomainSuffix` (`string`, default `".tenantos.app"`) — Optional domain suffix shown beside the subdomain input (pass `""` to hide).
- `idPrefix` (`string`, default `""`) — Optional prefix for input `id` attributes (falls back to React `useId()`).
- `className` (`string`, default `""`) — Optional extra CSS class name.
