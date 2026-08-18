import { useId, useState } from 'react';
import PropTypes from 'prop-types';

import { useLanguage } from '../../i18n/LanguageContext.jsx';
import Button from '../ui/Button.jsx';
import Icon from '../ui/Icon.jsx';
import products from '../../data/products.js';
import './QuoteForm.css';

const FIELDS = ['name', 'company', 'country', 'email', 'phone', 'product', 'message', 'consent'];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[+()\d\s.-]{6,}$/;

function validate(name, value, _values) {
  switch (name) {
    case 'name':
      return value.trim().length >= 2 ? null : 'name';
    case 'company':
      return value.trim().length >= 1 ? null : 'company';
    case 'country':
      return value.trim().length >= 2 ? null : 'country';
    case 'email':
      return EMAIL_RE.test(value.trim()) ? null : 'email';
    case 'phone':
      // Optional field — empty is valid.
      if (!value || !value.trim()) return null;
      return PHONE_RE.test(value.trim()) ? null : 'phone';
    case 'message':
      return value.trim().length >= 10 ? null : 'message';
    case 'consent':
      return value ? null : 'consent';
    default:
      return null;
  }
}

/**
 * <QuoteForm>
 * Multilingual, accessible B2B enquiry form. UI-only by default — submission
 * is validated client-side and shows a localized success state. A `submitTo`
 * prop can later wire a real endpoint without rewriting the component.
 *
 * @param {object} props
 * @param {string} [props.variant]            'standard' | 'compact'
 * @param {string} [props.submitTo]          Real endpoint URL — if set, attempts fetch().
 * @param {string} [props.defaultProductSlug] Pre-select a product of interest.
 * @param {string} [props.className]
 */
export default function QuoteForm({
  variant = 'standard',
  submitTo,
  defaultProductSlug = '',
  className = '',
}) {
  const { t } = useLanguage();
  const isCompact = variant === 'compact';
  const initial = { name: '', company: '', country: '', email: '', phone: '', product: defaultProductSlug, message: '', consent: false };
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | success
  const formId = useId();

  // Use a single field-id pattern per field so we can wire labels for sr-only readers too.
  const fieldIds = {
    name:    `${formId}-name`,
    company: `${formId}-company`,
    country: `${formId}-country`,
    email:   `${formId}-email`,
    phone:   `${formId}-phone`,
    product: `${formId}-product`,
    message: `${formId}-message`,
    consent: `${formId}-consent`,
  };
  const errorIds = {
    name:    `${formId}-name-error`,
    company: `${formId}-company-error`,
    country: `${formId}-country-error`,
    email:   `${formId}-email-error`,
    phone:   `${formId}-phone-error`,
    message: `${formId}-message-error`,
    consent: `${formId}-consent-error`,
  };

  function handleChange(name) {
    return (e) => {
      const next = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
      setValues((v) => ({ ...v, [name]: next }));
      // Clear the error for this field on edit; re-validate live where helpful.
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    };
  }

  function handleBlur(name) {
    return () => {
      const errorKey = validate(name, values[name], values);
      setErrors((prev) => ({ ...prev, [name]: errorKey || undefined }));
    };
  }

  async function handleSubmit(e) {
    e.preventDefault();
    // Validate all required fields (and the consent box).
    const next = {};
    for (const f of FIELDS) {
      const errKey = validate(f, values[f], values);
      if (errKey) next[f] = errKey;
    }
    setErrors(next);
    if (Object.values(next).some(Boolean)) {
      // Focus the first invalid field for accessibility.
      const firstInvalidName = Object.keys(next).find((k) => next[k]);
      if (firstInvalidName) {
        const el = document.getElementById(fieldIds[firstInvalidName]);
        if (el) el.focus();
      }
      return;
    }
    setStatus('submitting');
    try {
      if (submitTo) {
        const res = await fetch(submitTo, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(values),
        });
        if (!res.ok) throw new Error('submit_failed');
      } else {
        // UI-only: simulate a brief network delay so the submitting state is visible.
        await new Promise((resolve) => setTimeout(resolve, 700));
      }
      setStatus('success');
      setValues(initial);
    } catch {
      setStatus('idle');
    }
  }

  const errorMsg = (key) => (key ? t(`quoteForm.errors.${key}`) : '');

  if (status === 'success') {
    return (
      <div className={`quote-form__success ${className}`} role="status" aria-live="polite">
        <span className="quote-form__success-icon" aria-hidden="true">
          <Icon name="check" size={28} />
        </span>
        <h3 className="quote-form__success-title">{t('quoteForm.successTitle')}</h3>
        <p className="quote-form__success-body">{t('quoteForm.successBody')}</p>
        <Button
          variant="outline"
          size="md"
          onClick={() => setStatus('idle')}
        >
          {t('quoteForm.successRetry')}
        </Button>
      </div>
    );
  }

  return (
    <form
      className={`quote-form ${className}`}
      noValidate
      onSubmit={handleSubmit}
      aria-busy={status === 'submitting'}
    >
      {!isCompact && (
        <header className="quote-form__intro">
          <div className="quote-form__eyebrow">{t('quoteForm.eyebrow')}</div>
          <h2 className="quote-form__title">{t('quoteForm.title')}</h2>
          <p className="quote-form__lede">{t('quoteForm.lede')}</p>
        </header>
      )}

      <div className="quote-form__grid">
        <Field
          id={fieldIds.name}
          label={t('quoteForm.fields.name')}
          required
          errorId={errorIds.name}
          error={errorMsg(errors.name)}
        >
          <input
            id={fieldIds.name}
            name="name"
            type="text"
            autoComplete="name"
            value={values.name}
            onChange={handleChange('name')}
            onBlur={handleBlur('name')}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? errorIds.name : undefined}
            required
            className="quote-form__input"
            placeholder={t('quoteForm.placeholders.name')}
          />
        </Field>

        <Field
          id={fieldIds.company}
          label={t('quoteForm.fields.company')}
          required
          errorId={errorIds.company}
          error={errorMsg(errors.company)}
        >
          <input
            id={fieldIds.company}
            name="company"
            type="text"
            autoComplete="organization"
            value={values.company}
            onChange={handleChange('company')}
            onBlur={handleBlur('company')}
            aria-invalid={!!errors.company}
            aria-describedby={errors.company ? errorIds.company : undefined}
            required
            className="quote-form__input"
            placeholder={t('quoteForm.placeholders.company')}
          />
        </Field>

        <Field
          id={fieldIds.country}
          label={t('quoteForm.fields.country')}
          required
          errorId={errorIds.country}
          error={errorMsg(errors.country)}
        >
          <input
            id={fieldIds.country}
            name="country"
            type="text"
            autoComplete="country-name"
            value={values.country}
            onChange={handleChange('country')}
            onBlur={handleBlur('country')}
            aria-invalid={!!errors.country}
            aria-describedby={errors.country ? errorIds.country : undefined}
            required
            className="quote-form__input"
            placeholder={t('quoteForm.placeholders.country')}
          />
        </Field>

        <Field
          id={fieldIds.email}
          label={t('quoteForm.fields.email')}
          required
          errorId={errorIds.email}
          error={errorMsg(errors.email)}
        >
          <input
            id={fieldIds.email}
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            value={values.email}
            onChange={handleChange('email')}
            onBlur={handleBlur('email')}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? errorIds.email : undefined}
            required
            className="quote-form__input"
            placeholder={t('quoteForm.placeholders.email')}
          />
        </Field>

        <Field
          id={fieldIds.phone}
          label={t('quoteForm.fields.phone')}
          errorId={errorIds.phone}
          error={errorMsg(errors.phone)}
        >
          <input
            id={fieldIds.phone}
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            value={values.phone}
            onChange={handleChange('phone')}
            onBlur={handleBlur('phone')}
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? errorIds.phone : undefined}
            className="quote-form__input"
            placeholder={t('quoteForm.placeholders.phone')}
          />
        </Field>

        <Field
          id={fieldIds.product}
          label={t('quoteForm.fields.product')}
          className="quote-form__field--full"
        >
          <select
            id={fieldIds.product}
            name="product"
            value={values.product}
            onChange={handleChange('product')}
            className="quote-form__select"
          >
            <option value="">{t('quoteForm.productInterestNone')}</option>
            {products.map((p) => (
              <option key={p.slug} value={p.slug}>
                {t(p.nameKey)}
              </option>
            ))}
          </select>
        </Field>

        <Field
          id={fieldIds.message}
          label={t('quoteForm.fields.message')}
          required
          help={t('quoteForm.fields.messageHelp')}
          errorId={errorIds.message}
          error={errorMsg(errors.message)}
          className="quote-form__field--full"
        >
          <textarea
            id={fieldIds.message}
            name="message"
            rows={5}
            value={values.message}
            onChange={handleChange('message')}
            onBlur={handleBlur('message')}
            aria-invalid={!!errors.message}
            aria-describedby={
              errors.message ? errorIds.message : `${fieldIds.message}-help`
            }
            required
            className="quote-form__textarea"
            placeholder={t('quoteForm.placeholders.message')}
          />
        </Field>

        <div className="quote-form__field quote-form__field--full">
          <label className="quote-form__consent" htmlFor={fieldIds.consent}>
            <input
              id={fieldIds.consent}
              name="consent"
              type="checkbox"
              checked={values.consent}
              onChange={handleChange('consent')}
              onBlur={handleBlur('consent')}
              aria-invalid={!!errors.consent}
              aria-describedby={errors.consent ? errorIds.consent : undefined}
              required
            />
            <span className="quote-form__consent-text">
              {t('quoteForm.consent')}
              <span className="quote-form__consent-note">
                {t('quoteForm.consentOptional')}
              </span>
            </span>
          </label>
          {errors.consent && (
            <span className="quote-form__error" id={errorIds.consent} role="alert">
              {errorMsg(errors.consent)}
            </span>
          )}
        </div>
      </div>

      <div className="quote-form__actions">
        <Button
          type="submit"
          variant="primary"
          size="lg"
          iconRight="arrow"
          disabled={status === 'submitting'}
        >
          {status === 'submitting' ? t('quoteForm.submitting') : t('quoteForm.submit')}
        </Button>
      </div>
    </form>
  );
}

// Internal helper to keep the field markup tidy and consistent.
function Field({ id, label, required, help, errorId, error, className = '', children }) {
  return (
    <div className={`quote-form__field ${className}`}>
      <label htmlFor={id} className="quote-form__label">
        {label}
        {required && <span className="quote-form__req" aria-hidden="true">*</span>}
      </label>
      {children}
      {help && !error && (
        <span className="quote-form__help" id={`${id}-help`}>{help}</span>
      )}
      {error && (
        <span className="quote-form__error" id={errorId} role="alert">{error}</span>
      )}
    </div>
  );
}

Field.propTypes = {
  id: PropTypes.string.isRequired,
  label: PropTypes.node.isRequired,
  required: PropTypes.bool,
  help: PropTypes.string,
  errorId: PropTypes.string,
  error: PropTypes.string,
  className: PropTypes.string,
  children: PropTypes.node,
};

QuoteForm.propTypes = {
  variant: PropTypes.oneOf(['standard', 'compact']),
  submitTo: PropTypes.string,
  defaultProductSlug: PropTypes.string,
  className: PropTypes.string,
};
