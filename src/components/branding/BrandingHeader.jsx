import CompanyLogo from './CompanyLogo';
import './BrandingHeader.css';

export function BrandingHeader({
  brandName = 'TenantOS',
  title = '',
  subtitle = '',
  logoSrc = '',
  logoAlt = 'Company logo',
  className = '',
  children,
}) {
  const classes = ['branding-header', className].filter(Boolean).join(' ');

  return (
    <header className={classes}>
      <div className="branding-header__brand">
        <CompanyLogo src={logoSrc} alt={logoAlt} name={brandName} />
        {(title || subtitle) && (
          <div className="branding-header__text">
            {title && <h1 className="branding-header__title">{title}</h1>}
            {subtitle && <p className="branding-header__subtitle">{subtitle}</p>}
          </div>
        )}
      </div>
      {children && <div className="branding-header__actions">{children}</div>}
    </header>
  );
}

export default BrandingHeader;
