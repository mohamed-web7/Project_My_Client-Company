import PropTypes from 'prop-types';

import Container from './Container.jsx';
import Reveal from '../ui/Reveal.jsx';
import './PageHero.css';

/**
 * <PageHero>
 * Lightweight page header with eyebrow + title + lede. No image — for
 * content pages where the Hero is text-first.
 */
export default function PageHero({ eyebrow, title, lede, align = 'start', className = '' }) {
  return (
    <section className={`page-hero page-hero--${align} ${className}`}>
      <Container>
        <Reveal className="page-hero__inner">
          {eyebrow && <div className="page-hero__eyebrow">{eyebrow}</div>}
          <h1 className="page-hero__title">{title}</h1>
          {lede && <p className="page-hero__lede">{lede}</p>}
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
};
