import './CompanyLogo.css';

export function CompanyLogo({
  src = '',
  alt = 'Company logo',
  name = 'TenantOS',
  className = '',
}) {
  const classes = ['company-logo', className].filter(Boolean).join(' ');

  return (
    <div className={classes}>
      {src ? (
        <img className="company-logo__image" src={src} alt={alt} />
      ) : (
        <span className="company-logo__text">{name}</span>
      )}
    </div>
  );
}

export default CompanyLogo;

