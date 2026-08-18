import { Link } from 'react-router-dom';

import { useLanguage } from '../i18n/LanguageContext.jsx';
import Hero from '../components/home/Hero.jsx';
import Container from '../components/layout/Container.jsx';
import Section from '../components/layout/Section.jsx';
import Button from '../components/ui/Button.jsx';
import Icon from '../components/ui/Icon.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import applications from '../data/applications.js';
import products from '../data/products.js';
import {
  aerial,
  factoryFloor,
  factoryHero,
  gymFloor,
  laboratory,
  playground,
  productionLine,
  rubberCloseup,
  warehouse,
} from '../data/visuals.js';
import TrustStats from '../components/home/TrustStats.jsx';
import './HomePage.css';

const applicationVisuals = [gymFloor, playground, factoryFloor, rubberCloseup, laboratory, warehouse];

export default function HomePage() {
  const { t, tn } = useLanguage();
  const pillars = tn('home.credibility.pillars') || [];
  const globalItems = tn('home.global.items') || [];
  const featuredProducts = products.filter((product) => product.status === 'available').slice(0, 4);

  return (
    <>
      <Hero
        imageSrc={factoryHero}
        imageAlt=""
        trustItems={[
          { icon: 'factory', label: t('home.hero.trust1') },
          { icon: 'shield', label: t('home.hero.trust2') },
          { icon: 'globe', label: t('home.hero.trust3') },
        ]}
      />

      <Section className="home-manufacturing" tone="surface">
        <Container>
          <div className="home-manufacturing__layout">
            <Reveal className="home-manufacturing__statement">
              <span className="edn">01 / Manufacturing integrity</span>
              <h2>{t('home.credibility.title')}</h2>
              <p>{t('home.credibility.lede')}</p>
              <Button to="/about" variant="outline" iconRight="arrow">
                {t('common.learnMore')}
              </Button>
            </Reveal>
            <Reveal className="home-manufacturing__media" delay={100}>
              <img src={productionLine} alt="" loading="lazy" decoding="async" />
              <span className="home-manufacturing__caption">FEIYU / Production environment</span>
            </Reveal>
          </div>
          <ol className="home-manufacturing__points">
            {pillars.map((item, index) => (
              <li key={item.title}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      <TrustStats />

      <Section className="home-products" tone="default">
        <Container>
          <div className="home-products__heading">
            <Reveal>
              <span className="edn">02 / Product library</span>
              <h2>{t('home.categories.title')}</h2>
            </Reveal>
            <Reveal delay={80}>
              <p>{t('home.categories.lede')}</p>
              <Link className="text-link" to="/products">
                {t('home.categories.cta')} <Icon name="arrow" size={17} />
              </Link>
            </Reveal>
          </div>
          <div className="home-product-stage">
            {featuredProducts.map((product, index) => (
              <Reveal key={product.slug} delay={index * 60} className={`home-product-stage__item home-product-stage__item--${index + 1}`}>
                <Link to={`/products/${product.slug}`} className="home-product-stage__link">
                  <div className="home-product-stage__image">
                    <img src={product.mainImage} alt={t(product.mainImageAltKey)} loading="lazy" decoding="async" />
                  </div>
                  <div className="home-product-stage__meta">
                    <span>{String(index + 1).padStart(2, '0')}</span>
                    <h3>{t(product.nameKey)}</h3>
                    <Icon name="arrow" size={19} />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="home-applications" tone="surface">
        <Container>
          <Reveal className="home-applications__intro">
            <div>
              <span className="edn">03 / Application environments</span>
              <h2>{t('home.applications.title')}</h2>
            </div>
            <p>{t('home.applications.lede')}</p>
          </Reveal>
          <div className="home-applications__mosaic">
            {applications.map((application, index) => (
              <Link
                key={application.id}
                to="/applications"
                className={`home-application home-application--${index + 1}`}
              >
                <img src={applicationVisuals[index]} alt="" loading="lazy" decoding="async" />
                <span>{String(index + 1).padStart(2, '0')}</span>
                <h3>{t(application.titleKey)}</h3>
                <Icon name="arrow" size={18} />
              </Link>
            ))}
          </div>
          <Link className="text-link home-applications__link" to="/applications">
            {t('home.applications.cta')} <Icon name="arrow" size={17} />
          </Link>
        </Container>
      </Section>

      <section className="home-quality" aria-labelledby="home-quality-title">
        <Container>
          <div className="home-quality__layout">
            <Reveal className="home-quality__copy">
              <span className="edn">04 / Quality as a system</span>
              <h2 id="home-quality-title">{t('home.quality.title')}</h2>
              <p>{t('home.quality.body')}</p>
              <ul>
                <li><Icon name="check" size={18} /> Material checks</li>
                <li><Icon name="check" size={18} /> Production review</li>
                <li><Icon name="check" size={18} /> Finished goods inspection</li>
              </ul>
              <Button to="/quality-control" variant="ghost-light" iconRight="arrow">
                {t('home.quality.cta')}
              </Button>
            </Reveal>
            <Reveal className="home-quality__visual" delay={100}>
              <img src={laboratory} alt="" loading="lazy" decoding="async" />
              <div className="home-quality__visual-note">
                <span>QC</span>
                <p>Every detail starts with a controlled process.</p>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <Section className="home-partnership" tone="default">
        <Container>
          <div className="home-partnership__layout">
            <Reveal className="home-partnership__media">
              <img src={aerial} alt="" loading="lazy" decoding="async" />
            </Reveal>
            <Reveal className="home-partnership__copy" delay={90}>
              <span className="edn">05 / B2B coordination</span>
              <h2>{t('home.global.title')}</h2>
              <p>{t('home.global.body')}</p>
              <dl>
                {globalItems.slice(0, 3).map((item) => (
                  <div key={item.title}>
                    <dt>{item.title}</dt>
                    <dd>{item.body}</dd>
                  </div>
                ))}
              </dl>
              <Button to="/contact" variant="outline" iconRight="arrow">
                {t('home.global.cta')}
              </Button>
            </Reveal>
          </div>
        </Container>
      </Section>

      <section className="home-conversion">
        <Container>
          <div className="home-conversion__inner">
            <span className="edn">06 / Start a project discussion</span>
            <h2>{t('home.cta.title')}</h2>
            <p>{t('home.cta.body')}</p>
            <div className="home-conversion__actions">
              <Button to="/contact" variant="primary" size="lg" iconRight="arrow">{t('home.cta.primary')}</Button>
              <Button to="/contact" variant="ghost-light" size="lg">{t('home.cta.secondary')}</Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
