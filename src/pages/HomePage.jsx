import { useLanguage } from '../i18n/LanguageContext.jsx';
import Hero from '../components/home/Hero.jsx';
import ManufacturingCredibility from '../components/home/ManufacturingCredibility.jsx';
import ProductCategories from '../components/home/ProductCategories.jsx';
import ApplicationsStrip from '../components/home/ApplicationsStrip.jsx';
import WhyFeiyu from '../components/home/WhyFeiyu.jsx';
import QualitySection from '../components/home/QualitySection.jsx';
import FactorySection from '../components/home/FactorySection.jsx';
import GlobalCapability from '../components/home/GlobalCapability.jsx';
import HomeCTABand from '../components/home/HomeCTABand.jsx';
import categories from '../data/categories.js';
import applications from '../data/applications.js';
import products from '../data/products.js';

/**
 * <HomePage>
 * Marketing-led home. Sections assemble from data; no fabricated numbers.
 */
export default function HomePage() {
  const { t, tn } = useLanguage();

  const homeHero = tn('meta.homeHeroImage')
    || 'assets/images/ai/hero-factory-production.png';
  const factoryImage = 'assets/images/ai/rubber-rolls-production.png';
  const qcImage = 'assets/images/Origin/origin-quality-control-lab.webp';

  const credibilityItems = tn('home.credibility.pillars') || [];
  const whyItems = tn('home.why.items') || [];
  const globalItems = tn('home.global.items') || [];

  return (
    <>
      <Hero
        imageSrc={homeHero}
        imageAlt=""
        trustItems={[
          { icon: 'factory', label: t('home.hero.trust1') },
          { icon: 'shield', label: t('home.hero.trust2') },
          { icon: 'globe', label: t('home.hero.trust3') },
        ]}
      />
      <ManufacturingCredibility pillars={credibilityItems} />
      <ProductCategories categories={categories} products={products} />
      <ApplicationsStrip applications={applications} />
      <WhyFeiyu items={whyItems} />
      <QualitySection imageSrc={qcImage} imageAlt={t('quality.pageTitle')} />
      <FactorySection imageSrc={factoryImage} imageAlt={t('home.factory.title')} />
      <GlobalCapability items={globalItems} />
      <HomeCTABand />
    </>
  );
}
