import CompanyLogo from './CompanyLogo';
import './BrandingHeader.css';

const DEFAULT_PRIMARY_COLOR = '#2563eb';

/**
 * Clean SaaS-style header displaying a tenant's logo, name, subtitle, and
 * primary brand accent color.
 */
export function BrandingHeader({
  companyName = 'TenantOS',
  logoUrl = '',
  primaryColor = DEFAULT_PRIMARY_COLOR,
  subtitle = '',
  className = '',
  children,
}) {
  const candidateColor =
    typeof primaryColor === 'string' ? primaryColor.trim() : '';
  const isValidColor =
    Boolean(candidateColor) &&
    (typeof CSS === 'undefined' ||
      typeof CSS.supports !== 'function' ||
      CSS.supports('color', candidateColor));
  const accentColor = isValidColor ? candidateColor : DEFAULT_PRIMARY_COLOR;

  const trimmedName = typeof companyName === 'string' ? companyName.trim() : '';
  const trimmedSubtitle = typeof subtitle === 'string' ? subtitle.trim() : '';

  const classes = ['branding-header', className].filter(Boolean).join(' ');

  const headerStyle = {
    '--branding-primary-color': accentColor,
    '--company-logo-bg': accentColor,
  };

  return (
    <header className={classes} style={headerStyle}>
      <div className="branding-header__brand">
        <CompanyLogo
          logoUrl={logoUrl}
          companyName={trimmedName}
          size="medium"
        />
        {(trimmedName || trimmedSubtitle) && (
          <div className="branding-header__text">
            {trimmedName && (
              <h1 className="branding-header__title">{trimmedName}</h1>
            )}
            {trimmedSubtitle && (
              <p className="branding-header__subtitle">{trimmedSubtitle}</p>
            )}
          </div>
        )}
      </div>

      {children && <div className="branding-header__actions">{children}</div>}
    </header>
  );
}

export default BrandingHeader;
