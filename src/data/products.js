/**
 * Structured product data.
 *
 * Every translatable string (name, description, alt, feature, spec value)
 * is referenced by translation key. The keys follow the documented
 * namespaces: products.<slug>.* and the global specs.* labels.
 *
 * Image paths are LITERAL — they preserve the actual on-disk folder names,
 * including the existing inconsistencies (`varient`, `varients`, `deatails`).
 * The build does not rename or move assets.
 */

const A = (p) => `assets/images/${p}`; // small helper for readability

const products = [
  {
    slug: 'gym-rubber-floor-mat',
    category: 'gym-fitness',
    status: 'available',
    nameKey: 'products_gymFloorMat.name',
    shortDescriptionKey: 'products_gymFloorMat.shortDescription',
    longDescriptionKey: 'products_gymFloorMat.longDescription',
    metaDescriptionKey: 'products_gymFloorMat.metaDescription',
    mainImage: A('Products/gym-rubber-floor-mat/main.jpg'),
    mainImageAltKey: 'products_gymFloorMat.alt.main',
    gallery: [
      { src: A('Products/gym-rubber-floor-mat/varient/tfg_02.jpg'), altKey: 'products_gymFloorMat.alt.variant1' },
      { src: A('Products/gym-rubber-floor-mat/varient/tfg_03.jpg'), altKey: 'products_gymFloorMat.alt.variant2' },
      { src: A('Products/gym-rubber-floor-mat/varient/tfg_04.jpg'), altKey: 'products_gymFloorMat.alt.variant3' },
      { src: A('Products/gym-rubber-floor-mat/varient/tfg_05.jpg'), altKey: 'products_gymFloorMat.alt.variant4' },
      { src: A('Products/gym-rubber-floor-mat/varient/tfg_06.jpg'), altKey: 'products_gymFloorMat.alt.variant5' },
    ],
    details: [
      { image: A('Products/gym-rubber-floor-mat/details/gym_structure.jpg'),    titleKey: 'products.details.structure' },
      { image: A('Products/gym-rubber-floor-mat/details/gym_fire_test.jpg'),    titleKey: 'products.details.fireTest' },
      { image: A('Products/gym-rubber-floor-mat/details/gym_waterproof.jpg'),   titleKey: 'products.details.waterproof' },
      { image: A('Products/gym-rubber-floor-mat/details/gym_shock_bottom.jpg'), titleKey: 'products.details.shockAbsorption' },
      { image: A('Products/gym-rubber-floor-mat/details/gym_scene.jpg'),        titleKey: 'products.details.application' },
      { image: A('Products/gym-rubber-floor-mat/details/gym_parameters.jpg'),   titleKey: 'products.details.parameters' },
    ],
    variants: [
      { id: 'black',  nameKey: 'variants.colorBlack', swatch: '#1A1A1A' },
      { id: 'blue',   nameKey: 'variants.colorBlue',  swatch: '#1677B8' },
      { id: 'grey',   nameKey: 'variants.colorGrey',  swatch: '#7B8A9A' },
      { id: 'red',    nameKey: 'variants.colorRed',   swatch: '#D64545' },
    ],
    specifications: [
      { labelKey: 'specs.material',     valueKey: 'products_gymFloorMat.specs.material' },
      { labelKey: 'specs.thickness',    valueKey: 'products_gymFloorMat.specs.thickness' },
      { labelKey: 'specs.dimensions',   valueKey: 'products_gymFloorMat.specs.dimensions' },
      { labelKey: 'specs.density',      valueKey: 'products_gymFloorMat.specs.density' },
      { labelKey: 'specs.hardness',     valueKey: 'products_gymFloorMat.specs.hardness' },
      { labelKey: 'specs.tensile',      valueKey: 'products_gymFloorMat.specs.tensile' },
      { labelKey: 'specs.fireRating',   valueKey: 'products_gymFloorMat.specs.fireRating' },
      { labelKey: 'specs.application',  valueKey: 'products_gymFloorMat.specs.application' },
    ],
    applicationIds: ['gym', 'sports'],
    features: [
      'products_gymFloorMat.features.0',
      'products_gymFloorMat.features.1',
      'products_gymFloorMat.features.2',
      'products_gymFloorMat.features.3',
      'products_gymFloorMat.features.4',
    ],
    relatedSlugs: ['gym-foam-rubber-floor-mat', 'puzzle-rubber-mat', 'imitation-wood-grain-floor-tile'],
    pdfUrl: null,
  },

  {
    slug: 'gym-foam-rubber-floor-mat',
    category: 'gym-fitness',
    status: 'available',
    nameKey: 'products_gymFoamMat.name',
    shortDescriptionKey: 'products_gymFoamMat.shortDescription',
    longDescriptionKey: 'products_gymFoamMat.longDescription',
    metaDescriptionKey: 'products_gymFoamMat.metaDescription',
    mainImage: A('Products/gym-foam-rubber-floor-mat/main.jpg'),
    mainImageAltKey: 'products_gymFoamMat.alt.main',
    gallery: [
      { src: A('Products/gym-foam-rubber-floor-mat/varients/eg_corner_02.jpg'), altKey: 'products_gymFoamMat.alt.variant1' },
      { src: A('Products/gym-foam-rubber-floor-mat/varients/eg_corner_03.jpg'), altKey: 'products_gymFoamMat.alt.variant2' },
      { src: A('Products/gym-foam-rubber-floor-mat/varients/eg_corner_04.jpg'), altKey: 'products_gymFoamMat.alt.variant3' },
      { src: A('Products/gym-foam-rubber-floor-mat/varients/eg_corner_05.jpg'), altKey: 'products_gymFoamMat.alt.variant4' },
      { src: A('Products/gym-foam-rubber-floor-mat/varients/eg_corner_06.jpg'), altKey: 'products_gymFoamMat.alt.variant5' },
    ],
    details: [],
    variants: [
      { id: 'black',  nameKey: 'variants.colorBlack', swatch: '#1A1A1A' },
      { id: 'blue',   nameKey: 'variants.colorBlue',  swatch: '#1677B8' },
      { id: 'grey',   nameKey: 'variants.colorGrey',  swatch: '#7B8A9A' },
      { id: 'red',    nameKey: 'variants.colorRed',   swatch: '#D64545' },
    ],
    specifications: [
      { labelKey: 'specs.material',     valueKey: 'products_gymFoamMat.specs.material' },
      { labelKey: 'specs.thickness',    valueKey: 'products_gymFoamMat.specs.thickness' },
      { labelKey: 'specs.dimensions',   valueKey: 'products_gymFoamMat.specs.dimensions' },
      { labelKey: 'specs.density',      valueKey: 'products_gymFoamMat.specs.density' },
      { labelKey: 'specs.hardness',     valueKey: 'products_gymFoamMat.specs.hardness' },
      { labelKey: 'specs.tensile',      valueKey: 'products_gymFoamMat.specs.tensile' },
      { labelKey: 'specs.fireRating',   valueKey: 'products_gymFoamMat.specs.fireRating' },
      { labelKey: 'specs.application',  valueKey: 'products_gymFoamMat.specs.application' },
    ],
    applicationIds: ['gym'],
    features: [
      'products_gymFoamMat.features.0',
      'products_gymFoamMat.features.1',
      'products_gymFoamMat.features.2',
      'products_gymFoamMat.features.3',
      'products_gymFoamMat.features.4',
    ],
    relatedSlugs: ['gym-rubber-floor-mat', 'puzzle-rubber-mat'],
    pdfUrl: null,
  },

  {
    slug: 'imitation-wood-grain-floor-tile',
    category: 'gym-fitness',
    status: 'available',
    nameKey: 'products_imitationWood.name',
    shortDescriptionKey: 'products_imitationWood.shortDescription',
    longDescriptionKey: 'products_imitationWood.longDescription',
    metaDescriptionKey: 'products_imitationWood.metaDescription',
    mainImage: A('Products/imitation-wood-grain-floor-tile/main.jpg'),
    mainImageAltKey: 'products_imitationWood.alt.main',
    gallery: [
      { src: A('Products/imitation-wood-grain-floor-tile/varients/wood_grain_02.jpg'), altKey: 'products_imitationWood.alt.variant1' },
      { src: A('Products/imitation-wood-grain-floor-tile/varients/wood_grain_03.jpg'), altKey: 'products_imitationWood.alt.variant2' },
    ],
    details: [
      { image: A('Products/imitation-wood-grain-floor-tile/details/wood_assembly.jpg'),  titleKey: 'products.details.assembly' },
      { image: A('Products/imitation-wood-grain-floor-tile/details/wood_elastic.jpg'),   titleKey: 'products.details.elasticity' },
      { image: A('Products/imitation-wood-grain-floor-tile/details/wood_flexibility.jpg'),titleKey: 'products.details.flexibility' },
      { image: A('Products/imitation-wood-grain-floor-tile/details/wood_gym_scene.jpg'), titleKey: 'products.details.gymScene' },
      { image: A('Products/imitation-wood-grain-floor-tile/details/wood_structure.jpg'), titleKey: 'products.details.structure' },
    ],
    variants: [
      { id: 'oak',     nameKey: 'variants.colorYellow', swatch: '#C8A45D' },
      { id: 'walnut',  nameKey: 'variants.colorRed',    swatch: '#6B3A1B' },
      { id: 'grey',    nameKey: 'variants.colorGrey',   swatch: '#8B8478' },
    ],
    specifications: [
      { labelKey: 'specs.material',     valueKey: 'products_imitationWood.specs.material' },
      { labelKey: 'specs.thickness',    valueKey: 'products_imitationWood.specs.thickness' },
      { labelKey: 'specs.dimensions',   valueKey: 'products_imitationWood.specs.dimensions' },
      { labelKey: 'specs.density',      valueKey: 'products_imitationWood.specs.density' },
      { labelKey: 'specs.hardness',     valueKey: 'products_imitationWood.specs.hardness' },
      { labelKey: 'specs.tensile',      valueKey: 'products_imitationWood.specs.tensile' },
      { labelKey: 'specs.fireRating',   valueKey: 'products_imitationWood.specs.fireRating' },
      { labelKey: 'specs.application',  valueKey: 'products_imitationWood.specs.application' },
    ],
    applicationIds: ['gym', 'industrial'],
    features: [
      'products_imitationWood.features.0',
      'products_imitationWood.features.1',
      'products_imitationWood.features.2',
      'products_imitationWood.features.3',
      'products_imitationWood.features.4',
    ],
    relatedSlugs: ['gym-rubber-floor-mat', 'starry-sky-rubber-floor-mat'],
    pdfUrl: null,
  },

  {
    slug: 'playground-rubber-floor-mat',
    category: 'playground',
    status: 'available',
    nameKey: 'products_playground.name',
    shortDescriptionKey: 'products_playground.shortDescription',
    longDescriptionKey: 'products_playground.longDescription',
    metaDescriptionKey: 'products_playground.metaDescription',
    mainImage: A('Products/playground-rubber-floor-mat/main.png'),
    mainImageAltKey: 'products_playground.alt.main',
    gallery: [],
    details: [],
    variants: [
      { id: 'red',    nameKey: 'variants.colorRed',   swatch: '#D64545' },
      { id: 'green',  nameKey: 'variants.colorGreen', swatch: '#1F8A3B' },
      { id: 'blue',   nameKey: 'variants.colorBlue',  swatch: '#1677B8' },
      { id: 'yellow', nameKey: 'variants.colorYellow',swatch: '#E8B500' },
      { id: 'black',  nameKey: 'variants.colorBlack', swatch: '#1A1A1A' },
    ],
    specifications: [
      { labelKey: 'specs.material',     valueKey: 'products_playground.specs.material' },
      { labelKey: 'specs.thickness',    valueKey: 'products_playground.specs.thickness' },
      { labelKey: 'specs.dimensions',   valueKey: 'products_playground.specs.dimensions' },
      { labelKey: 'specs.density',      valueKey: 'products_playground.specs.density' },
      { labelKey: 'specs.hardness',     valueKey: 'products_playground.specs.hardness' },
      { labelKey: 'specs.tensile',      valueKey: 'products_playground.specs.tensile' },
      { labelKey: 'specs.fireRating',   valueKey: 'products_playground.specs.fireRating' },
      { labelKey: 'specs.application',  valueKey: 'products_playground.specs.application' },
    ],
    applicationIds: ['playground'],
    features: [
      'products_playground.features.0',
      'products_playground.features.1',
      'products_playground.features.2',
      'products_playground.features.3',
      'products_playground.features.4',
    ],
    relatedSlugs: ['epdm-rubber-granules', 'puzzle-rubber-mat'],
    pdfUrl: null,
  },

  {
    slug: 'puzzle-rubber-mat',
    category: 'gym-fitness',
    status: 'available',
    nameKey: 'products_puzzleMat.name',
    shortDescriptionKey: 'products_puzzleMat.shortDescription',
    longDescriptionKey: 'products_puzzleMat.longDescription',
    metaDescriptionKey: 'products_puzzleMat.metaDescription',
    mainImage: A('Products/puzzle-rubber-mat/main.png'),
    mainImageAltKey: 'products_puzzleMat.alt.main',
    gallery: [],
    details: [
      { image: A('Products/puzzle-rubber-mat/details/puzzle_buckles.jpg'), titleKey: 'products.details.buckles' },
      { image: A('Products/puzzle-rubber-mat/details/puzzle_colors.jpg'),  titleKey: 'products.details.colors' },
      { image: A('Products/puzzle-rubber-mat/details/puzzle_install.jpg'), titleKey: 'products.details.install' },
    ],
    variants: [
      { id: 'black',  nameKey: 'variants.colorBlack', swatch: '#1A1A1A' },
      { id: 'blue',   nameKey: 'variants.colorBlue',  swatch: '#1677B8' },
      { id: 'red',    nameKey: 'variants.colorRed',   swatch: '#D64545' },
      { id: 'grey',   nameKey: 'variants.colorGrey',  swatch: '#7B8A9A' },
    ],
    specifications: [
      { labelKey: 'specs.material',     valueKey: 'products_puzzleMat.specs.material' },
      { labelKey: 'specs.thickness',    valueKey: 'products_puzzleMat.specs.thickness' },
      { labelKey: 'specs.dimensions',   valueKey: 'products_puzzleMat.specs.dimensions' },
      { labelKey: 'specs.density',      valueKey: 'products_puzzleMat.specs.density' },
      { labelKey: 'specs.hardness',     valueKey: 'products_puzzleMat.specs.hardness' },
      { labelKey: 'specs.tensile',      valueKey: 'products_puzzleMat.specs.tensile' },
      { labelKey: 'specs.fireRating',   valueKey: 'products_puzzleMat.specs.fireRating' },
      { labelKey: 'specs.application',  valueKey: 'products_puzzleMat.specs.application' },
    ],
    applicationIds: ['gym'],
    features: [
      'products_puzzleMat.features.0',
      'products_puzzleMat.features.1',
      'products_puzzleMat.features.2',
      'products_puzzleMat.features.3',
      'products_puzzleMat.features.4',
    ],
    relatedSlugs: ['gym-foam-rubber-floor-mat', 'gym-rubber-floor-mat'],
    pdfUrl: null,
  },

  {
    slug: 'shooting-range-rubber-mat',
    category: 'sports',
    status: 'available',
    nameKey: 'products_shootingRange.name',
    shortDescriptionKey: 'products_shootingRange.shortDescription',
    longDescriptionKey: 'products_shootingRange.longDescription',
    metaDescriptionKey: 'products_shootingRange.metaDescription',
    mainImage: A('Products/shooting-range-rubber-mat/main.jpg'),
    mainImageAltKey: 'products_shootingRange.alt.main',
    gallery: [
      { src: A('Products/shooting-range-rubber-mat/varients/eg_ramp_02.jpg'), altKey: 'products_shootingRange.alt.variant1' },
      { src: A('Products/shooting-range-rubber-mat/varients/eg_ramp_03.jpg'), altKey: 'products_shootingRange.alt.variant2' },
    ],
    details: [],
    variants: [
      { id: 'black', nameKey: 'variants.colorBlack', swatch: '#1A1A1A' },
    ],
    specifications: [
      { labelKey: 'specs.material',     valueKey: 'products_shootingRange.specs.material' },
      { labelKey: 'specs.thickness',    valueKey: 'products_shootingRange.specs.thickness' },
      { labelKey: 'specs.dimensions',   valueKey: 'products_shootingRange.specs.dimensions' },
      { labelKey: 'specs.density',      valueKey: 'products_shootingRange.specs.density' },
      { labelKey: 'specs.hardness',     valueKey: 'products_shootingRange.specs.hardness' },
      { labelKey: 'specs.tensile',      valueKey: 'products_shootingRange.specs.tensile' },
      { labelKey: 'specs.fireRating',   valueKey: 'products_shootingRange.specs.fireRating' },
      { labelKey: 'specs.application',  valueKey: 'products_shootingRange.specs.application' },
    ],
    applicationIds: ['sports', 'industrial'],
    features: [
      'products_shootingRange.features.0',
      'products_shootingRange.features.1',
      'products_shootingRange.features.2',
      'products_shootingRange.features.3',
      'products_shootingRange.features.4',
    ],
    relatedSlugs: ['gym-rubber-floor-mat', 'artificial-turf-rubber-mat'],
    pdfUrl: null,
  },

  {
    slug: 'sound-proof-rubber-rolls',
    category: 'flooring-systems',
    status: 'available',
    nameKey: 'products_soundProofRolls.name',
    shortDescriptionKey: 'products_soundProofRolls.shortDescription',
    longDescriptionKey: 'products_soundProofRolls.longDescription',
    metaDescriptionKey: 'products_soundProofRolls.metaDescription',
    mainImage: A('Products/sound-proof-rubber-rolls/main.jpg'),
    mainImageAltKey: 'products_soundProofRolls.alt.main',
    gallery: [
      { src: A('Products/sound-proof-rubber-rolls/varient/rr_02.jpg'), altKey: 'products_soundProofRolls.alt.variant1' },
      { src: A('Products/sound-proof-rubber-rolls/varient/rr_03.jpg'), altKey: 'products_soundProofRolls.alt.variant2' },
      { src: A('Products/sound-proof-rubber-rolls/varient/rr_04.jpg'), altKey: 'products_soundProofRolls.alt.variant3' },
    ],
    details: [
      // Note: this product's on-disk folder is "deatails" (typo). Preserved literally.
      { image: A('Products/sound-proof-rubber-rolls/deatails/rolls_colors.jpg'),  titleKey: 'products.details.colors' },
      { image: A('Products/sound-proof-rubber-rolls/deatails/rolls_blue.jpg'),   titleKey: 'products.details.waterproof' },
      { image: A('Products/sound-proof-rubber-rolls/deatails/rolls_display.jpg'),titleKey: 'products.details.application' },
      { image: A('Products/sound-proof-rubber-rolls/deatails/rolls_details.jpg'), titleKey: 'products.details.structure' },
      { image: A('Products/sound-proof-rubber-rolls/deatails/rolls_install.jpg'), titleKey: 'products.details.install' },
    ],
    variants: [
      { id: 'black',  nameKey: 'variants.colorBlack', swatch: '#1A1A1A' },
      { id: 'blue',   nameKey: 'variants.colorBlue',  swatch: '#1677B8' },
      { id: 'grey',   nameKey: 'variants.colorGrey',  swatch: '#7B8A9A' },
    ],
    specifications: [
      { labelKey: 'specs.material',     valueKey: 'products_soundProofRolls.specs.material' },
      { labelKey: 'specs.thickness',    valueKey: 'products_soundProofRolls.specs.thickness' },
      { labelKey: 'specs.dimensions',   valueKey: 'products_soundProofRolls.specs.dimensions' },
      { labelKey: 'specs.density',      valueKey: 'products_soundProofRolls.specs.density' },
      { labelKey: 'specs.hardness',     valueKey: 'products_soundProofRolls.specs.hardness' },
      { labelKey: 'specs.tensile',      valueKey: 'products_soundProofRolls.specs.tensile' },
      { labelKey: 'specs.fireRating',   valueKey: 'products_soundProofRolls.specs.fireRating' },
      { labelKey: 'specs.application',  valueKey: 'products_soundProofRolls.specs.application' },
    ],
    applicationIds: ['acoustic', 'gym', 'industrial'],
    features: [
      'products_soundProofRolls.features.0',
      'products_soundProofRolls.features.1',
      'products_soundProofRolls.features.2',
      'products_soundProofRolls.features.3',
      'products_soundProofRolls.features.4',
    ],
    relatedSlugs: ['gym-rubber-floor-mat', 'imitation-wood-grain-floor-tile'],
    pdfUrl: null,
  },

  {
    slug: 'starry-sky-rubber-floor-mat',
    category: 'gym-fitness',
    status: 'available',
    nameKey: 'products_starrySky.name',
    shortDescriptionKey: 'products_starrySky.shortDescription',
    longDescriptionKey: 'products_starrySky.longDescription',
    metaDescriptionKey: 'products_starrySky.metaDescription',
    mainImage: A('Products/starry-sky-rubber-floor-mat/main.jpg'),
    mainImageAltKey: 'products_starrySky.alt.main',
    gallery: [
      { src: A('Products/starry-sky-rubber-floor-mat/varients/crm_02.jpg'), altKey: 'products_starrySky.alt.variant1' },
      { src: A('Products/starry-sky-rubber-floor-mat/varients/crm_03.jpg'), altKey: 'products_starrySky.alt.variant2' },
      { src: A('Products/starry-sky-rubber-floor-mat/varients/crm_04.jpg'), altKey: 'products_starrySky.alt.variant3' },
      { src: A('Products/starry-sky-rubber-floor-mat/varients/crm_05.jpg'), altKey: 'products_starrySky.alt.variant4' },
      { src: A('Products/starry-sky-rubber-floor-mat/varients/crm_06.jpg'), altKey: 'products_starrySky.alt.variant5' },
    ],
    details: [],
    variants: [
      { id: 'blue',   nameKey: 'variants.colorBlue',   swatch: '#1677B8' },
      { id: 'grey',   nameKey: 'variants.colorGrey',   swatch: '#7B8A9A' },
      { id: 'black',  nameKey: 'variants.colorBlack',  swatch: '#1A1A1A' },
      { id: 'green',  nameKey: 'variants.colorGreen',  swatch: '#1F8A3B' },
      { id: 'red',    nameKey: 'variants.colorRed',    swatch: '#D64545' },
    ],
    specifications: [
      { labelKey: 'specs.material',     valueKey: 'products_starrySky.specs.material' },
      { labelKey: 'specs.thickness',    valueKey: 'products_starrySky.specs.thickness' },
      { labelKey: 'specs.dimensions',   valueKey: 'products_starrySky.specs.dimensions' },
      { labelKey: 'specs.density',      valueKey: 'products_starrySky.specs.density' },
      { labelKey: 'specs.hardness',     valueKey: 'products_starrySky.specs.hardness' },
      { labelKey: 'specs.tensile',      valueKey: 'products_starrySky.specs.tensile' },
      { labelKey: 'specs.fireRating',   valueKey: 'products_starrySky.specs.fireRating' },
      { labelKey: 'specs.application',  valueKey: 'products_starrySky.specs.application' },
    ],
    applicationIds: ['gym'],
    features: [
      'products_starrySky.features.0',
      'products_starrySky.features.1',
      'products_starrySky.features.2',
      'products_starrySky.features.3',
      'products_starrySky.features.4',
    ],
    relatedSlugs: ['gym-rubber-floor-mat', 'imitation-wood-grain-floor-tile'],
    pdfUrl: null,
  },

  {
    slug: 'artificial-turf-rubber-mat',
    category: 'flooring-systems',
    status: 'available',
    nameKey: 'products_artificialTurf.name',
    shortDescriptionKey: 'products_artificialTurf.shortDescription',
    longDescriptionKey: 'products_artificialTurf.longDescription',
    metaDescriptionKey: 'products_artificialTurf.metaDescription',
    mainImage: A('Products/artificial-turf-rubber-mat/main.png'),
    mainImageAltKey: 'products_artificialTurf.alt.main',
    gallery: [],
    details: [],
    variants: [
      { id: 'black', nameKey: 'variants.colorBlack', swatch: '#1A1A1A' },
    ],
    specifications: [
      { labelKey: 'specs.material',     valueKey: 'products_artificialTurf.specs.material' },
      { labelKey: 'specs.thickness',    valueKey: 'products_artificialTurf.specs.thickness' },
      { labelKey: 'specs.dimensions',   valueKey: 'products_artificialTurf.specs.dimensions' },
      { labelKey: 'specs.density',      valueKey: 'products_artificialTurf.specs.density' },
      { labelKey: 'specs.hardness',     valueKey: 'products_artificialTurf.specs.hardness' },
      { labelKey: 'specs.tensile',      valueKey: 'products_artificialTurf.specs.tensile' },
      { labelKey: 'specs.fireRating',   valueKey: 'products_artificialTurf.specs.fireRating' },
      { labelKey: 'specs.application',  valueKey: 'products_artificialTurf.specs.application' },
    ],
    applicationIds: ['landscaping', 'sports'],
    features: [
      'products_artificialTurf.features.0',
      'products_artificialTurf.features.1',
      'products_artificialTurf.features.2',
      'products_artificialTurf.features.3',
      'products_artificialTurf.features.4',
    ],
    relatedSlugs: ['epdm-rubber-granules', 'shooting-range-rubber-mat'],
    pdfUrl: null,
  },

  {
    slug: 'epdm-rubber-granules',
    category: 'flooring-systems',
    status: 'available',
    nameKey: 'products_epdmGranules.name',
    shortDescriptionKey: 'products_epdmGranules.shortDescription',
    longDescriptionKey: 'products_epdmGranules.longDescription',
    metaDescriptionKey: 'products_epdmGranules.metaDescription',
    mainImage: A('Products/epdm-rubber-granules/main.png'),
    mainImageAltKey: 'products_epdmGranules.alt.main',
    gallery: [],
    details: [],
    variants: [
      { id: 'red',    nameKey: 'variants.colorRed',    swatch: '#D64545' },
      { id: 'green',  nameKey: 'variants.colorGreen',  swatch: '#1F8A3B' },
      { id: 'blue',   nameKey: 'variants.colorBlue',   swatch: '#1677B8' },
      { id: 'yellow', nameKey: 'variants.colorYellow', swatch: '#E8B500' },
      { id: 'grey',   nameKey: 'variants.colorGrey',   swatch: '#7B8A9A' },
    ],
    specifications: [
      { labelKey: 'specs.material',     valueKey: 'products_epdmGranules.specs.material' },
      { labelKey: 'specs.thickness',    valueKey: 'products_epdmGranules.specs.thickness' },
      { labelKey: 'specs.dimensions',   valueKey: 'products_epdmGranules.specs.dimensions' },
      { labelKey: 'specs.density',      valueKey: 'products_epdmGranules.specs.density' },
      { labelKey: 'specs.hardness',     valueKey: 'products_epdmGranules.specs.hardness' },
      { labelKey: 'specs.tensile',      valueKey: 'products_epdmGranules.specs.tensile' },
      { labelKey: 'specs.fireRating',   valueKey: 'products_epdmGranules.specs.fireRating' },
      { labelKey: 'specs.application',  valueKey: 'products_epdmGranules.specs.application' },
    ],
    applicationIds: ['sports', 'playground', 'landscaping'],
    features: [
      'products_epdmGranules.features.0',
      'products_epdmGranules.features.1',
      'products_epdmGranules.features.2',
      'products_epdmGranules.features.3',
      'products_epdmGranules.features.4',
    ],
    relatedSlugs: ['artificial-turf-rubber-mat', 'playground-rubber-floor-mat'],
    pdfUrl: null,
  },
];

export default products;

/* ------------------------------------------------------------------ */
/* Selectors                                                           */
/* ------------------------------------------------------------------ */

export function getProductBySlug(slug) {
  return products.find((p) => p.slug === slug) || null;
}

export function getProductsByCategory(categoryId) {
  if (!categoryId || categoryId === 'all') return products;
  return products.filter((p) => p.category === categoryId);
}

export function getRelatedProducts(slug, max = 3) {
  const p = getProductBySlug(slug);
  if (!p) return [];
  const related = (p.relatedSlugs || [])
    .map((s) => getProductBySlug(s))
    .filter(Boolean);
  return related.slice(0, max);
}

export function getProductSlugs() {
  return products.map((p) => p.slug);
}
