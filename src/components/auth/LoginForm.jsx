import { useId, useState } from 'react';
import './LoginForm.css';

const LOGIN_FIELDS = [
  {
    name: 'subdomain',
    label: 'Company Subdomain',
    type: 'text',
    placeholder: 'your-company',
    autoComplete: 'organization',
  },
  {
    name: 'email',
    label: 'Email',
    type: 'email',
    placeholder: 'name@company.com',
    autoComplete: 'email',
  },
  {
    name: 'password',
    label: 'Password',
    type: 'password',
    placeholder: 'Enter your password',
    autoComplete: 'current-password',
  },
];

/**
 * Reusable controlled login form input section for multi-tenant authentication.
 */
export function LoginForm({
  initialValues = {},
  onSubmit,
  submitLabel = 'Login',
  subdomainSuffix = '.tenantos.app',
  idPrefix = '',
  className = '',
}) {
  const generatedId = useId();
  const fieldIdPrefix =
    typeof idPrefix === 'string' && idPrefix.trim()
      ? idPrefix.trim()
      : generatedId;
  const safeInitialValues =
    initialValues && typeof initialValues === 'object' ? initialValues : {};

  const [formValues, setFormValues] = useState({
    subdomain: safeInitialValues.subdomain ?? '',
    email: safeInitialValues.email ?? '',
    password: safeInitialValues.password ?? '',
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormValues((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (typeof onSubmit === 'function') {
      onSubmit({ ...formValues });
    }
  };

  const classes = ['login-form', className].filter(Boolean).join(' ');

  return (
    <form className={classes} onSubmit={handleSubmit} noValidate>
      <div className="login-form__fields">
        {LOGIN_FIELDS.map(({ name, label, type, placeholder, autoComplete }) => {
          const inputId = `${fieldIdPrefix}-${name}`;
          const showSuffix = name === 'subdomain' && Boolean(subdomainSuffix);

          return (
            <div className="login-form__field" key={name}>
              <label className="login-form__label" htmlFor={inputId}>
                {label}
              </label>
              <div className="login-form__input-group">
                <input
                  id={inputId}
                  name={name}
                  type={type}
                  className="login-form__input"
                  placeholder={placeholder}
                  autoComplete={autoComplete}
                  value={formValues[name]}
                  onChange={handleChange}
                />
                {showSuffix && (
                  <span className="login-form__suffix">{subdomainSuffix}</span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <button type="submit" className="login-form__submit">
        {submitLabel}
      </button>
    </form>
  );
}

export default LoginForm;
