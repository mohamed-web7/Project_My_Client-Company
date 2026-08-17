import { Component } from 'react';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';

import Button from './Button.jsx';
import { useLanguage } from '../../i18n/LanguageContext.jsx';

/**
 * <ErrorBoundary>
 * Catches render errors below it in the tree and renders a localized fallback.
 */
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    if (process.env.NODE_ENV !== 'production') {
      // eslint-disable-next-line no-console
      console.error('[ErrorBoundary]', error, info);
    }
  }

  render() {
    if (this.state.error) return <ErrorFallback onRetry={() => this.setState({ error: null })} />;
    return this.props.children;
  }
}

ErrorBoundary.propTypes = { children: PropTypes.node };

function ErrorFallback({ onRetry }) {
  const { t } = useLanguage();
  return (
    <div role="alert" className="error-fallback">
      <div className="error-fallback__inner container">
        <h1 className="error-fallback__title">{t('errors.boundaryTitle')}</h1>
        <p className="error-fallback__body">{t('errors.boundaryBody')}</p>
        <div className="error-fallback__actions">
          <Button variant="primary" onClick={onRetry}>{t('errors.retry')}</Button>
          <Button variant="outline" to="/">{t('common.goHome')}</Button>
        </div>
      </div>
    </div>
  );
}
ErrorFallback.propTypes = { onRetry: PropTypes.func.isRequired };
