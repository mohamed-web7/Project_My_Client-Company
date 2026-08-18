import PropTypes from 'prop-types';

import Container from './Container.jsx';
import Reveal from '../ui/Reveal.jsx';
import './PageHero.css';

/**
 * <PageHero>
 * Lightweight page header with eyebrow + title + lede. No image — for
 * content pages where the Hero is text-first.
 */
export default function PageHero({
  eyebrow,
  title,
  lede,
  align = 'start',
  className = '',
  imageSrc = '',
  sequence = '01',
}) {
  return (
    <section className={`page-hero page-hero--${align} ${imageSrc ? 'page-hero--media' : ''} ${className}`}>
      {imageSrc && (
        <div className="page-hero__media" aria-hidden="true">
          <img src={imageSrc} alt="" />
        </div>
      )}
      <Container>
        <Reveal className="page-hero__inner">
          <div className="page-hero__index" aria-hidden="true">
            <span>{sequence}</span>
            <i />
          </div>
          <div className="page-hero__copy">
            {eyebrow && <div className="page-hero__eyebrow">{eyebrow}</div>}
            <h1 className="page-hero__title">{title}</h1>
            {lede && <p className="page-hero__lede">{lede}</p>}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

PageHero.propTypes = {
  eyebrow: PropTypes.node,
  title: PropTypes.node,
  lede: PropTypes.node,
  align: PropTypes.oneOf(['start', 'center']),
  className: PropTypes.string,
  imageSrc: PropTypes.string,
  sequence: PropTypes.string,
};
