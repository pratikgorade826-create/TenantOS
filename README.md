# TenantOS

Multi-tenant SaaS React frontend components.

## Project Structure

```text
src/
└── components/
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

Multi-tenant SaaS React frontend components.

## Project Structure

```text
src/
└── components/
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
