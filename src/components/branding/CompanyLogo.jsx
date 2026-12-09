import { useState } from 'react';
import './CompanyLogo.css';

const VALID_SIZES = new Set(['small', 'medium', 'large']);

/**
 * Displays a tenant's logo image with an accessible circular initial fallback
 * when the URL is missing or fails to load.
 */
export function CompanyLogo({
  logoUrl = '',
  companyName = '',
  size = 'medium',
  className = '',
}) {
  const normalizedLogoUrl = typeof logoUrl === 'string' ? logoUrl.trim() : '';
  const [failedLogoUrl, setFailedLogoUrl] = useState('');
  const hasImageError =
    Boolean(normalizedLogoUrl) && failedLogoUrl === normalizedLogoUrl;

  const trimmedName = typeof companyName === 'string' ? companyName.trim() : '';
  const firstChar = trimmedName ? Array.from(trimmedName)[0] : '';
  const initial = firstChar ? firstChar.toUpperCase() : '?';
  const altText = trimmedName ? `${trimmedName} logo` : 'Company logo';
  const resolvedSize = VALID_SIZES.has(size) ? size : 'medium';

  const classes = ['company-logo', `company-logo--${resolvedSize}`, className]
    .filter(Boolean)
    .join(' ');

  const showImage = Boolean(normalizedLogoUrl) && !hasImageError;

  return (
    <div className={classes}>
      {showImage ? (
        <img
          className="company-logo__image"
          src={normalizedLogoUrl}
          alt={altText}
          onError={() => setFailedLogoUrl(normalizedLogoUrl)}
        />
      ) : (
        <span
          className="company-logo__placeholder"
          role="img"
          aria-label={altText}
        >
          {initial}
        </span>
      )}
    </div>
  );
}

export default CompanyLogo;
