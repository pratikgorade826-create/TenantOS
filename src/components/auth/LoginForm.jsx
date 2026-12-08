import { useCallback, useId, useMemo, useState } from 'react';
import './LoginForm.css';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_PASSWORD_LENGTH = 8;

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

function validateField(name, value) {
  const stringValue = typeof value === 'string' ? value : '';

  switch (name) {
    case 'subdomain':
      if (!stringValue.trim()) {
        return 'Company subdomain is required.';
      }
      return '';

    case 'email': {
      const trimmedEmail = stringValue.trim();
      if (!trimmedEmail) {
        return 'Email is required.';
      }
      if (!EMAIL_REGEX.test(trimmedEmail)) {
        return 'Enter a valid email address.';
      }
      return '';
    }

    case 'password':
      if (!stringValue.trim()) {
        return 'Password is required.';
      }
      if (stringValue.length < MIN_PASSWORD_LENGTH) {
        return `Password must be at least ${MIN_PASSWORD_LENGTH} characters.`;
      }
      return '';

    default:
      return '';
  }
}

function validateForm(values) {
  const nextErrors = {};

  for (const { name } of LOGIN_FIELDS) {
    const error = validateField(name, values[name]);
    if (error) {
      nextErrors[name] = error;
    }
  }

  return nextErrors;
}

/**
 * Reusable controlled login form with client-side validation.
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
  const [errors, setErrors] = useState({});

  const isFormValid = useMemo(
    () => Object.keys(validateForm(formValues)).length === 0,
    [formValues]
  );

  const handleChange = useCallback((event) => {
    const { name, value } = event.target;
    setFormValues((prev) => ({
      ...prev,
      [name]: value,
    }));
    setErrors((prev) => {
      if (!prev[name]) {
        return prev;
      }
      const next = { ...prev };
      delete next[name];
      return next;
    });
  }, []);

  const handleBlur = useCallback(
    (event) => {
      const { name, value } = event.target;
      const fieldError = validateField(name, value);
      setErrors((prev) => {
        if (!fieldError) {
          if (!prev[name]) {
            return prev;
          }
          const next = { ...prev };
          delete next[name];
          return next;
        }
        return {
          ...prev,
          [name]: fieldError,
        };
      });
    },
    []
  );

  const handleSubmit = useCallback(
    (event) => {
      event.preventDefault();
      const validationErrors = validateForm(formValues);

      if (Object.keys(validationErrors).length > 0) {
        setErrors(validationErrors);
        return;
      }

      if (typeof onSubmit === 'function') {
        onSubmit({ ...formValues });
      }
    },
    [formValues, onSubmit]
  );

  const classes = ['login-form', className].filter(Boolean).join(' ');

  return (
    <form className={classes} onSubmit={handleSubmit} noValidate>
      <div className="login-form__fields">
        {LOGIN_FIELDS.map(({ name, label, type, placeholder, autoComplete }) => {
          const inputId = `${fieldIdPrefix}-${name}`;
          const errorId = `${inputId}-error`;
          const fieldError = errors[name];
          const showSuffix = name === 'subdomain' && Boolean(subdomainSuffix);
          const groupClasses = [
            'login-form__input-group',
            fieldError ? 'login-form__input-group--error' : '',
          ]
            .filter(Boolean)
            .join(' ');

          return (
            <div className="login-form__field" key={name}>
              <label className="login-form__label" htmlFor={inputId}>
                {label}
              </label>
              <div className={groupClasses}>
                <input
                  id={inputId}
                  name={name}
                  type={type}
                  className="login-form__input"
                  placeholder={placeholder}
                  autoComplete={autoComplete}
                  value={formValues[name]}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-invalid={Boolean(fieldError)}
                  aria-describedby={fieldError ? errorId : undefined}
                />
                {showSuffix && (
                  <span className="login-form__suffix">{subdomainSuffix}</span>
                )}
              </div>
              {fieldError && (
                <p id={errorId} className="login-form__error" role="alert">
                  {fieldError}
                </p>
              )}
            </div>
          );
        })}
      </div>

      <button
        type="submit"
        className="login-form__submit"
        disabled={!isFormValid}
      >
        {submitLabel}
      </button>
    </form>
  );
}

export default LoginForm;
