import PropTypes from 'prop-types';

import { useLanguage } from '../../i18n/LanguageContext.jsx';
import Badge from '../ui/Badge.jsx';

/**
 * <ProductStatus>
 * Thin wrapper over <Badge> that maps product.status to a localized label
 * and tone (available → success, coming-soon → warning).
 */
export default function ProductStatus({ status }) {
  const { t } = useLanguage();
  if (!status) return null;
  const TONE = { available: 'success', 'coming-soon': 'warning' };
  return (
    <Badge tone={TONE[status] || 'neutral'} size="sm">
      {t(`status.${status}`)}
    </Badge>
  );
}

ProductStatus.propTypes = {
  status: PropTypes.oneOf(['available', 'coming-soon']),
};
