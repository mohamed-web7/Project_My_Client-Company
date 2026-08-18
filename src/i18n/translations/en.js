/* English translations. The primary language. */

const en = {
  common: {
    requestQuote: 'Request a Quote',
    getQuote: 'Get a Quote',
    exploreProducts: 'Explore Products',
    exploreMore: 'Explore more',
    learnMore: 'Learn more',
    viewSpecs: 'View specifications',
    viewDetails: 'View details',
    contactUs: 'Contact us',
    discussProject: 'Discuss your project',
    askCustomization: 'Ask about customization',
    comingSoon: 'Coming soon',
    available: 'Available',
    all: 'All',
    category: 'Category',
    status: 'Status',
    categories: 'Categories',
    backToProducts: 'Back to all products',
    readMore: 'Read more',
    showLess: 'Show less',
    download: 'Download',
    send: 'Send',
    sending: 'Sending…',
    required: 'Required',
    optional: 'Optional',
    search: 'Search',
    menu: 'Menu',
    close: 'Close',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    language: 'Language',
    skipToContent: 'Skip to content',
    loading: 'Loading…',
    error: 'Something went wrong.',
    notFoundTitle: 'Page not found',
    notFoundBody: 'The page you are looking for does not exist or has been moved.',
    goHome: 'Go to home',
    ourProducts: 'Our products',
    products: 'Products',
    specifications: 'Specifications',
    variants: 'Variants',
    features: 'Features',
    applications: 'Applications',
    relatedProducts: 'Related products',
    gallery: 'Gallery',
    overview: 'Overview',
    filters: 'Filters',
    apply: 'Apply',
    clearAll: 'Clear all',
    results: 'Results',
    sortBy: 'Sort by',
    productCode: 'Product code',
    keyFacts: 'Key facts',
    technicalData: 'Technical data',
    availability: 'Availability',
    viewAll: 'View all products',
    next: 'Next',
    previous: 'Previous',
  },

  /* Screen-reader and assistive-technology strings. These are never visible
     but must still be translated — they are the only labelling some visitors
     receive. */
  a11y: {
    primaryNav: 'Primary navigation',
    mobileNav: 'Main sections',
    breadcrumb: 'Breadcrumb',
    gallery: 'Product images',
    previousImage: 'Previous image',
    nextImage: 'Next image',
    imageCounter: 'Image {{current}} of {{total}}',
    selectImage: 'Show image {{index}}',
    filterPanel: 'Product filters',
    capabilityStrip: 'Manufacturing capability at a glance',
  },

  nav: {
    home: 'Home',
    about: 'About Us',
    products: 'Products',
    applications: 'Applications',
    service: 'Service & Support',
    quality: 'Quality Control',
    contact: 'Contact Us',
    more: 'More',
    quote: 'Request a Quote',
    /* Short forms for the five-item mobile bottom bar, where a full label
       would truncate. Same destinations, tighter wording (§13). */
    applicationsTab: 'Uses',
    aboutTab: 'Company',
    contactTab: 'Contact',
  },

  meta: {
    siteName: 'FEIYU INDUSTRIE',
    siteTagline: 'Engineered Rubber Flooring',
    siteDescription:
      'FEIYU INDUSTRIE is an international manufacturer of rubber flooring and rubber products for gyms, playgrounds, sports facilities and industrial applications. Request a quote for your project.',
  },

  home: {
    /* Editorial labels for the homepage movements. These used to be hardcoded
       English inside HomePage.jsx, so they stayed English in French and
       Arabic. */
    sections: {
      manufacturing: 'Manufacturing integrity',
      library: 'Product library',
      applications: 'Application environments',
      quality: 'Quality as a system',
      facility: 'Inside the facility',
      partnership: 'B2B coordination',
      conversion: 'Start a project discussion',
    },
    hero: {
      eyebrow: 'International rubber flooring manufacturer',
      title: 'Engineered rubber flooring for demanding environments',
      lede: 'FEIYU INDUSTRIE manufactures rubber flooring, mats, sound-proof rolls and EPDM granules for B2B projects worldwide — from fitness facilities and sports venues to playgrounds and industrial sites.',
      primaryCta: 'Request a Quote',
      secondaryCta: 'Explore Products',
      trust1: 'Direct from the manufacturer',
      trust2: 'Multiple product categories',
      trust3: 'Export-ready supply chain',
    },
    credibility: {
      eyebrow: 'Manufacturing, not reselling',
      title: 'A manufacturer with production control at every step',
      lede: 'From raw material selection to finished product inspection, FEIYU controls the process on its own production lines. The result is consistent quality, dependable lead times and the ability to support project specifications, OEM and private-label requirements.',
      captionTitle: 'Production halls',
      captionBody: 'Mixing, calendering, vulcanizing, cutting and finishing on FEIYU-controlled lines.',
      action: 'See the production process',
      pillars: [
        {
          title: 'In-house production',
          body: 'Mixing, calendering, vulcanizing, cutting and finishing are carried out on FEIYU-controlled production lines.',
        },
        {
          title: 'Engineering support',
          body: 'Our team works with project buyers and OEM partners on thickness, density, color, dimensions and packaging specifications.',
        },
        {
          title: 'Export-ready supply',
          body: 'Packaging, palletization, container loading and documentation are organized for international shipment.',
        },
      ],
    },
    categories: {
      eyebrow: 'Product range',
      title: 'Engineered for each application',
      lede: 'Rubber flooring, mats, rolls and granules for commercial, sports, playground and industrial use cases.',
      cta: 'Browse the catalog',
      heroCta: 'Explore the category',
    },
    applications: {
      eyebrow: 'Where FEIYU flooring is used',
      title: 'Built for real projects, not showrooms',
      lede: 'Our products are installed in commercial gyms, weight rooms, playgrounds, sports halls, shooting ranges, soundproofed spaces and industrial facilities.',
      cta: 'See applications',
      exploreCta: 'Explore the environment',
      envTag: 'Environment',
    },
    why: {
      eyebrow: 'Why FEIYU',
      title: 'Reliable supply. Engineering depth. Project mindset.',
      items: [
        {
          title: 'Project-scale capacity',
          body: 'Production lines and warehouse operations structured to fulfil container-load orders for international projects.',
        },
        {
          title: 'Specification flexibility',
          body: 'Thickness, density, color, dimensions and packaging can be aligned with project and OEM requirements.',
        },
        {
          title: 'Multi-stage quality control',
          body: 'Raw material inspection, in-process checks, finished-good testing and lab verification are part of every order.',
        },
        {
          title: 'B2B communication',
          body: 'Quote requests, technical questions and order coordination are handled by an experienced project team.',
        },
      ],
    },
    quality: {
      eyebrow: 'Quality Control',
      title: 'A process designed to reduce risk on every shipment',
      body: 'Quality is treated as a process, not a final step. Each production run passes through documented checks before it leaves the facility.',
      cta: 'Learn about our QC process',
      badge: 'In-house lab',
      /* Rendered as the check list beside the quality visual. Previously
         hardcoded English in HomePage.jsx. */
      checks: [
        'Raw material inspection',
        'In-process production review',
        'Finished-goods inspection',
      ],
      steps: {
        a: { label: 'Raw material', body: 'Compounds, EPDM and additives checked against spec.' },
        b: { label: 'In-process', body: 'Thickness, density, weight and finish verified.' },
        c: { label: 'Finished-good', body: 'Dimensions, color and edge on every batch.' },
        d: { label: 'Pre-shipment', body: 'Final review before container loading.' },
      },
    },
    factory: {
      eyebrow: 'Factory',
      title: 'See the production environment',
      body: 'Production halls, mixing lines, vulcanizing presses, finished-goods warehouse and lab testing are part of the same facility.',
      labelA: 'Production',
      labelB: 'Rolls line',
      labelC: 'Facility',
      cta: 'Visit the facility story',
    },
    global: {
      eyebrow: 'Global',
      title: 'Working with international B2B partners',
      body: 'FEIYU supplies distributors, wholesalers, contractors, project buyers and OEM partners across multiple regions. Our team is set up to coordinate international orders end-to-end.',
      cta: 'Discuss your project',
      items: [
        { title: 'Distributors & wholesalers', body: 'Program supply, packaging options and consolidated container loading for stockists.' },
        { title: 'Contractors & project buyers', body: 'Specification alignment, sample validation and lead-time planning for installation projects.' },
        { title: 'OEM & private label', body: 'Co-engineering on color, dimensions, density and packaging for OEM programs.' },
        { title: 'International logistics', body: 'Export documentation, Incoterms and shipment coordination handled by our project team.' },
      ],
    },
    cta: {
      tag: 'Next step',
      title: 'Have a project in mind? Let’s discuss specifications.',
      body: 'Tell us about your application, quantities and target specifications. Our team will get back with pricing, lead time and engineering notes.',
      primary: 'Request a Quote',
      secondary: 'Talk to engineering',
    },
    stats: {
      eyebrow: '04 / At a glance',
      title: 'How FEIYU operates',
      lede: 'Operating attributes of FEIYU. Concrete figures and certified counts are provided on request — each inquiry is treated as a separate engineering project.',
      items: [
        { value: 'ISO 9001',     label: 'Documented quality management across the production chain' },
        { value: 'OEM / ODM',    label: 'Private-label manufacturing, spec customization, engineering support' },
        { value: 'Export-ready', label: 'Regular shipments to international destinations with full documentation' },
        { value: 'B2B-only',     label: 'Exclusively distributors, contractors and project procurement' },
      ],
    },
  },

  about: {
    sections: {
      identity: 'Manufacturing identity',
      process: 'Controlled process',
      shipment: 'Factory to shipment',
      principles: 'Operating principles',
      contact: 'Work with our team',
    },
    plateCaption: 'Integrated production environment',
    signature: 'B2B manufacturing',
    hero: {
      eyebrow: 'About FEIYU INDUSTRIE',
      title: 'A rubber flooring manufacturer built around engineering and reliability',
      lede: 'FEIYU INDUSTRIE designs, manufactures and supplies rubber flooring and rubber products for B2B customers. Our focus is on consistent quality, specification flexibility and the operational reliability that project buyers need.',
    },
    story: {
      title: 'How we work',
      body: 'From the first sample request to a recurring supply relationship, we work in close coordination with distributors, contractors, project buyers and OEM partners. Our team supports specification alignment, sample validation and on-time delivery.',
    },
    capability: {
      title: 'Manufacturing capability',
      lede: 'Six controlled stages — from raw rubber compounding to finished pallet — handled under one integrated facility and one documentation chain.',
      items: [
        { title: 'Mixing and compounding', body: 'In-house rubber compounding to control material performance.' },
        { title: 'Calendering and extrusion', body: 'Roll and sheet forming lines for consistent thickness and finish.' },
        { title: 'Vulcanizing and pressing', body: 'Press lines for tiles, mats and molded parts.' },
        { title: 'Cutting and finishing', body: 'CNC and die cutting for precise dimensions and edge finish.' },
        { title: 'Lab and testing', body: 'Density, hardness, tensile, fire and ageing tests on every batch.' },
        { title: 'Warehouse and logistics', body: 'Packing, palletization and container loading for export orders.' },
      ],
    },
    mission: {
      title: 'Our commitment to B2B partners',
      body: 'We work with the assumption that our partners have a project to deliver. Our commitment is to provide consistent product quality, transparent communication, and engineering support across the project lifecycle.',
    },
    values: {
      title: 'How we operate with B2B partners',
      items: [
        { title: 'Specification first', body: 'We align on technical specs before tooling and material are committed, not after.' },
        { title: 'Documented batches', body: 'Every production run carries a batch record with material, dimensions and lab results.' },
        { title: 'Direct engineering contact', body: 'Your project goes through an engineer, not a call centre. Decisions stay close to the factory.' },
        { title: 'Export discipline', body: 'Palletization, marking and container loading follow export norms, not domestic shortcuts.' },
      ],
    },
    cta: {
      title: 'Bring us a specification or a sample',
      body: 'Send us the application, the surface conditions and the target performance. Our team will return with a proposal, samples and a realistic lead time.',
    },
  },

  products: {
    pageTitle: 'Products',
    pageLede: 'Rubber flooring, mats, rolls and granules manufactured for commercial, sports, playground and industrial projects.',
    countLabel: 'of',

    /* Catalog controls */
    search: {
      label: 'Search products',
      placeholder: 'Search by name or product code',
      clear: 'Clear search',
    },
    sort: {
      label: 'Sort',
      featured: 'Featured',
      nameAsc: 'Name (A–Z)',
      nameDesc: 'Name (Z–A)',
      category: 'Category',
    },
    resultsShowing: 'Showing {{visible}} of {{total}} products',
    noResultsTitle: 'No products match those filters',
    noResultsBody: 'Try clearing a filter or searching for a different term. Our team can also source or develop a product to your specification.',

    filters: {
      title: 'Filter products',
      all: 'All products',
      allCategories: 'All categories',
      allStatuses: 'All statuses',
      category: 'Category',
      status: 'Availability',
      application: 'Application',
      allApplications: 'All applications',
      clear: 'Clear all',
      clearSearch: 'Clear search',
      open: 'Filters',
      apply: 'Show results',
      availableOnly: 'Available only',
      activeCount: '{{count}} active',
      search: 'Search',
      searchPlaceholder: 'Search by product or keyword',
    },

    /* Product detail page sections */
    detail: {
      overviewTitle: 'Overview',
      featuresTitle: 'Key features',
      applicationsTitle: 'Suitable applications',
      applicationsLede: 'This product is specified for the following environments. Each links through to the full application brief.',
      specsTitle: 'Technical specifications',
      specsLede: 'Values are typical production ranges. Project-specific tolerances are confirmed at quotation.',
      galleryTitle: 'Product detail',
      galleryLede: 'Construction, surface and installation detail from production and reference installations.',
      relatedTitle: 'Related products',
      relatedLede: 'Frequently specified alongside this product.',
      quoteTitle: 'Request a quote for this product',
      quoteLede: 'Tell us the quantity, thickness and destination. Our team responds with pricing, lead time and engineering notes.',
      variantsTitle: 'Available colours',
      variantsNote: 'Custom colours are available for project quantities.',
    },

    mosaic: {
      title: 'Browse by application',
      lede: 'Five application families. Each one engineered with a different performance profile and tested against its own use-case.',
    },
    listTitle: 'The full catalogue',
    listLede: 'Every FEIYU product, ready for project specification. Filter by category or availability to narrow the view.',
    cta: {
      eyebrow: 'Talk to engineering',
      title: 'Need a product that is not listed here?',
      body: 'We develop custom compounds, dimensions and finishes for B2B projects. Send us your specification and our engineering team will respond.',
    },
    empty: 'No products match the current filters.',
    details: {
      structure: 'Structure',
      fireTest: 'Fire behaviour',
      waterproof: 'Waterproof',
      shockAbsorption: 'Shock absorption',
      application: 'Application',
      parameters: 'Parameters',
      buckles: 'Interlocking edges',
      colors: 'Color options',
      install: 'Installation',
      flexibility: 'Flexibility',
      elasticity: 'Elasticity',
      assembly: 'Assembly',
      gymScene: 'Application scene',
    },
    requestQuoteFor: 'Request a quote for this product',
  },

  /* Per-product content. Each block has: name, shortDescription, longDescription,
     metaDescription, alt (for images), specs (per-product values), features, status. */
  products_gymFloorMat: {
    name: 'Gym Rubber Floor Mat',
    shortDescription: 'Heavy-duty solid rubber tile for free-weight areas, performance gyms and commercial fitness facilities.',
    longDescription:
      'The Gym Rubber Floor Mat is a dense, vulcanized rubber tile designed for the impact and abrasion of free-weight areas, performance gyms and commercial fitness facilities. It is engineered for noise reduction, slip resistance and long-term dimensional stability under heavy equipment.',
    metaDescription:
      'Dense vulcanized rubber gym floor tile for free-weight areas, performance gyms and commercial fitness facilities. Impact, slip and noise performance.',
    alt: {
      main: 'FEIYU Gym Rubber Floor Mat — main view',
      variant1: 'Gym rubber floor mat — color option 1',
      variant2: 'Gym rubber floor mat — color option 2',
      variant3: 'Gym rubber floor mat — color option 3',
      variant4: 'Gym rubber floor mat — color option 4',
      variant5: 'Gym rubber floor mat — color option 5',
    },
    specs: {
      material: 'Recycled rubber / EPDM blend',
      thickness: '15 mm – 50 mm',
      dimensions: '500 × 500 mm · 1000 × 1000 mm',
      density: '950 – 1100 kg/m³',
      hardness: '60 – 75 Shore A',
      tensile: '≥ 2.5 MPa',
      fireRating: 'Class B1 (on request)',
      application: 'Gym, fitness, free-weight area',
    },
    features: [
      'High-density vulcanized rubber for heavy free-weight areas',
      'Designed for impact absorption and noise reduction',
      'Slip-resistant surface finish',
      'Available in multiple thicknesses and color blends',
      'Easy tile-by-tile installation and replacement',
    ],
  },

  products_gymFoamMat: {
    name: 'Gym Foam Rubber Floor Mat',
    shortDescription: 'Foam-backed rubber mat with edge / corner pieces for home gyms, light commercial fitness and functional training areas.',
    longDescription:
      'The Gym Foam Rubber Floor Mat combines a foam-rubber backing with a durable rubber top layer, providing a softer feel underfoot while still offering the impact absorption and slip resistance expected in functional training areas.',
    metaDescription:
      'Foam-backed rubber floor mat for home gyms, light commercial fitness and functional training areas. Softer feel, durable surface.',
    alt: {
      main: 'FEIYU Gym Foam Rubber Floor Mat — main view',
      variant1: 'Gym foam mat — edge / corner 1',
      variant2: 'Gym foam mat — edge / corner 2',
      variant3: 'Gym foam mat — edge / corner 3',
      variant4: 'Gym foam mat — edge / corner 4',
      variant5: 'Gym foam mat — edge / corner 5',
    },
    specs: {
      material: 'EPDM / SBR rubber top, foam-rubber backing',
      thickness: '15 mm – 25 mm',
      dimensions: '600 × 600 mm (with edge / corner pieces)',
      density: '650 – 850 kg/m³',
      hardness: '45 – 60 Shore A',
      tensile: '≥ 1.5 MPa',
      fireRating: 'Class B2',
      application: 'Home gym, functional training, light commercial',
    },
    features: [
      'Foam-rubber backing for a softer feel underfoot',
      'Edge and corner pieces available for clean perimeters',
      'Interlocking design for tool-free installation',
      'Suitable for home gyms and functional training zones',
      'Reduces noise and vibration from dropped equipment',
    ],
  },

  products_imitationWood: {
    name: 'Imitation Wood Grain Floor Tile',
    shortDescription: 'Rubber floor tile with a printed wood-grain surface for gyms, studios and commercial interiors that want a warmer look.',
    longDescription:
      'The Imitation Wood Grain Floor Tile pairs a vulcanized rubber base with a printed wood-grain surface finish, giving commercial interiors the warmth of wood with the durability, slip resistance and acoustic performance of rubber flooring.',
    metaDescription:
      'Rubber floor tile with a wood-grain printed surface for gyms, studios and commercial interiors. The look of wood with the performance of rubber.',
    alt: {
      main: 'Imitation Wood Grain Floor Tile — main view',
      variant1: 'Wood grain floor tile — color option 1',
      variant2: 'Wood grain floor tile — color option 2',
    },
    specs: {
      material: 'Recycled rubber base with printed PVC wear layer',
      thickness: '8 mm – 15 mm',
      dimensions: '150 × 900 mm · 200 × 1200 mm',
      density: '900 – 1050 kg/m³',
      hardness: '70 – 80 Shore A',
      tensile: '≥ 3.0 MPa',
      fireRating: 'Class B1 (on request)',
      application: 'Gym, fitness studio, commercial interior',
    },
    features: [
      'Wood-grain look with the durability of rubber',
      'Slip-resistant surface finish',
      'Good acoustic performance',
      'Easy to clean and maintain',
      'Available in multiple wood tones',
    ],
  },

  products_playground: {
    name: 'Playground Rubber Floor Mat',
    shortDescription: 'Safety rubber mat designed for children\'s playgrounds, kindergartens and recreational areas.',
    longDescription:
      'The Playground Rubber Floor Mat is a safety-oriented rubber tile designed to absorb impact and reduce injury risk in children\'s playgrounds, kindergartens and recreational areas. It is engineered for outdoor durability and consistent impact performance.',
    metaDescription:
      'Safety rubber mat for children\'s playgrounds, kindergartens and recreational areas. Impact absorption, outdoor durability.',
    alt: { main: 'Playground Rubber Floor Mat — main view' },
    specs: {
      material: 'Recycled rubber with EPDM top layer',
      thickness: '20 mm – 60 mm',
      dimensions: '500 × 500 mm',
      density: '700 – 900 kg/m³',
      hardness: '55 – 70 Shore A',
      tensile: '≥ 1.5 MPa',
      fireRating: 'Class B2',
      application: 'Playground, kindergarten, recreational area',
    },
    features: [
      'Impact-absorbing surface for playground safety',
      'EPDM top layer for color and UV resistance',
      'Slip-resistant in wet and dry conditions',
      'Suitable for outdoor installation',
      'Drainage channels on the underside',
    ],
  },

  products_puzzleMat: {
    name: 'Puzzle Rubber Mat',
    shortDescription: 'Interlocking puzzle-edge rubber mat for gyms, workshops, garages and playrooms.',
    longDescription:
      'The Puzzle Rubber Mat is an interlocking rubber tile with puzzle-style edges that connect without adhesive. It is designed for fast installation, easy replacement and a clean finish in home gyms, workshops, garages and playrooms.',
    metaDescription:
      'Interlocking puzzle-edge rubber mat for home gyms, workshops, garages and playrooms. Fast installation, no adhesive required.',
    alt: {
      main: 'Puzzle Rubber Mat — main view',
      buckles: 'Puzzle rubber mat — interlocking edges',
      colors: 'Puzzle rubber mat — color options',
      install: 'Puzzle rubber mat — installation',
    },
    specs: {
      material: 'EVA / rubber blend',
      thickness: '10 mm – 20 mm',
      dimensions: '600 × 600 mm',
      density: '500 – 700 kg/m³',
      hardness: '40 – 55 Shore A',
      tensile: '≥ 1.0 MPa',
      fireRating: 'Class B2',
      application: 'Home gym, workshop, garage, playroom',
    },
    features: [
      'Puzzle-edge design for tool-free installation',
      'Easy to cut and fit around edges and corners',
      'Easy to replace a single tile if damaged',
      'Reduces noise and vibration',
      'Available in multiple colors',
    ],
  },

  products_shootingRange: {
    name: 'Shooting Range Rubber Mat',
    shortDescription: 'Engineered rubber mat for shooting ranges, baffle walls and bullet-trap installations.',
    longDescription:
      'The Shooting Range Rubber Mat is engineered for the demanding environment of indoor and outdoor shooting ranges. It is designed for impact absorption, dimensional stability and clean integration with baffle walls and bullet-trap systems.',
    metaDescription:
      'Engineered rubber mat for shooting ranges, baffle walls and bullet-trap installations. Impact, stability and clean integration.',
    alt: {
      main: 'Shooting Range Rubber Mat — main view',
      variant1: 'Shooting range mat — ramp option 1',
      variant2: 'Shooting range mat — ramp option 2',
    },
    specs: {
      material: 'Recycled SBR rubber',
      thickness: '25 mm – 50 mm',
      dimensions: 'Custom cut-to-size',
      density: '950 – 1100 kg/m³',
      hardness: '65 – 80 Shore A',
      tensile: '≥ 2.5 MPa',
      fireRating: 'Class B2',
      application: 'Indoor and outdoor shooting range',
    },
    features: [
      'Designed for shooting-range impact and abrasion',
      'Compatible with baffle wall and bullet-trap systems',
      'Ramp pieces available for safe transitions',
      'Cut-to-size for project dimensions',
      'Stable under heavy equipment',
    ],
  },

  products_soundProofRolls: {
    name: 'Sound-Proof Rubber Rolls',
    shortDescription: 'Acoustic rubber flooring rolls for gyms, music studios, offices and residential buildings.',
    longDescription:
      'The Sound-Proof Rubber Rolls are dense acoustic flooring rolls designed to reduce impact and airborne noise transmission. They are used under floor finishes in gyms, music studios, offices, residential buildings and renovation projects.',
    metaDescription:
      'Acoustic rubber flooring rolls for gyms, music studios, offices and residential buildings. Impact and airborne noise reduction.',
    alt: {
      main: 'Sound-Proof Rubber Rolls — main view',
      variant1: 'Sound-proof rubber rolls — color option 1',
      variant2: 'Sound-proof rubber rolls — color option 2',
      variant3: 'Sound-proof rubber rolls — color option 3',
    },
    specs: {
      material: 'Recycled SBR rubber',
      thickness: '3 mm – 10 mm',
      dimensions: '1.0 m × 10 m · 1.2 m × 10 m',
      density: '900 – 1050 kg/m³',
      hardness: '65 – 80 Shore A',
      tensile: '≥ 2.0 MPa',
      fireRating: 'Class B1 (on request)',
      application: 'Gym, music studio, office, residential',
    },
    features: [
      'Reduces impact and airborne noise transmission',
      'Compatible with a wide range of floor finishes',
      'Easy to cut and install on site',
      'Recycled rubber composition',
      'Available in multiple thicknesses',
    ],
  },

  products_starrySky: {
    name: 'Starry Sky Rubber Floor Mat',
    shortDescription: 'Decorative rubber floor mat with a starry-sky speckled finish for gyms, kids\' rooms and feature areas.',
    longDescription:
      'The Starry Sky Rubber Floor Mat is a decorative rubber mat with a speckled, starry-sky surface finish. It is designed for gyms, kids\' rooms, playrooms and feature areas where a more distinctive look is desired without sacrificing rubber\'s durability and acoustic performance.',
    metaDescription:
      'Decorative rubber floor mat with a starry-sky speckled finish for gyms, kids\' rooms and feature areas.',
    alt: {
      main: 'Starry Sky Rubber Floor Mat — main view',
      variant1: 'Starry sky rubber mat — colorway 1',
      variant2: 'Starry sky rubber mat — colorway 2',
      variant3: 'Starry sky rubber mat — colorway 3',
      variant4: 'Starry sky rubber mat — colorway 4',
      variant5: 'Starry sky rubber mat — colorway 5',
    },
    specs: {
      material: 'EPDM / SBR rubber blend with color speckles',
      thickness: '6 mm – 15 mm',
      dimensions: '500 × 500 mm · 1000 × 1000 mm',
      density: '900 – 1050 kg/m³',
      hardness: '60 – 75 Shore A',
      tensile: '≥ 2.0 MPa',
      fireRating: 'Class B2',
      application: 'Gym, kids\' room, playroom, feature area',
    },
    features: [
      'Distinctive starry-sky speckled finish',
      'Multiple colorways available',
      'Same rubber durability and acoustic performance',
      'Easy tile-by-tile installation',
      'Suitable for commercial and residential use',
    ],
  },

  products_artificialTurf: {
    name: 'Artificial Turf Rubber Mat',
    shortDescription: 'Rubber underlay / backing mat for artificial turf installations in landscaping and sports fields.',
    longDescription:
      'The Artificial Turf Rubber Mat is a rubber underlay / backing mat designed to sit beneath artificial turf, providing shock absorption, drainage and dimensional stability for landscaping and sports-field installations.',
    metaDescription:
      'Rubber underlay / backing mat for artificial turf installations in landscaping and sports fields. Shock absorption and drainage.',
    alt: { main: 'Artificial Turf Rubber Mat — main view' },
    specs: {
      material: 'Recycled SBR rubber',
      thickness: '10 mm – 25 mm',
      dimensions: '1.0 m × 1.0 m · 1.5 m × 2.0 m',
      density: '700 – 900 kg/m³',
      hardness: '55 – 70 Shore A',
      tensile: '≥ 1.5 MPa',
      fireRating: 'Class B2',
      application: 'Artificial turf underlay, sports field, landscaping',
    },
    features: [
      'Designed as a backing layer for artificial turf',
      'Improves shock absorption and drainage',
      'Suitable for landscaping and sports fields',
      'Recycled rubber composition',
      'Easy to cut and install on site',
    ],
  },

  products_epdmGranules: {
    name: 'EPDM Rubber Granules',
    shortDescription: 'Colored EPDM rubber granules for running tracks, playgrounds, sports surfaces and infill.',
    longDescription:
      'EPDM Rubber Granules are colored EPDM granules used as a surface layer or infill for running tracks, playgrounds, sports surfaces and landscaping. They are produced in a range of colors and grades to support different performance and aesthetic requirements.',
    metaDescription:
      'Colored EPDM rubber granules for running tracks, playgrounds, sports surfaces and infill. Multiple colors and grades.',
    alt: { main: 'EPDM Rubber Granules — main view' },
    specs: {
      material: 'EPDM rubber',
      thickness: '0.5 mm – 4.0 mm (granule size)',
      dimensions: '25 kg bag · 1000 kg big-bag',
      density: '600 – 800 kg/m³',
      hardness: '55 – 70 Shore A',
      tensile: '≥ 1.0 MPa',
      fireRating: 'Class B2',
      application: 'Running track, playground, sports surface, infill',
    },
    features: [
      'UV-stable EPDM rubber',
      'Multiple colors and granule sizes available',
      'Suitable for bound and unbound applications',
      'Used on running tracks, playgrounds and sports surfaces',
      'Bulk packaging for project orders',
    ],
  },

  applications: {
    pageTitle: 'Applications',
    pageLede: 'Where FEIYU rubber flooring is installed — and which product suits each environment.',
    envLabel: 'Environment',
    needLabel: 'What the environment demands',
    productsLabel: 'Suitable products',
    viewProduct: 'View product',
    exploreAll: 'See all products',
    cta: {
      eyebrow: 'Next step',
      title: 'Not sure which product fits your environment?',
      body: 'Describe the space, the traffic and the performance you need. Our engineering team will recommend a specification and send samples.',
    },
    items: {
      gym: {
        title: 'Gyms & fitness',
        summary: 'Heavy-duty gym flooring for commercial fitness and weight rooms.',
        body: 'Heavy-duty gym flooring, foam-backed mats and decorative options for commercial fitness, weight rooms and home gyms.',
      },
      playground: {
        title: 'Playgrounds & recreation',
        summary: 'Safety rubber mats for children\'s play areas and kindergartens.',
        body: 'Safety rubber mats and EPDM surfaces for children\'s playgrounds, kindergartens and recreational areas.',
      },
      sports: {
        title: 'Sports facilities',
        summary: 'Flooring for sports halls, courts and shooting ranges.',
        body: 'Rubber flooring for sports halls, multi-purpose courts, weight rooms and shooting ranges.',
      },
      industrial: {
        title: 'Industrial & commercial',
        summary: 'Slip-resistant flooring for warehouses, workshops and commercial interiors.',
        body: 'Slip-resistant, durable rubber flooring for warehouses, workshops, manufacturing and commercial interiors.',
      },
      acoustic: {
        title: 'Acoustic & sound-proofing',
        summary: 'Sound-proof rolls for studios, offices and residential projects.',
        body: 'Sound-proof rubber rolls for music studios, offices, residential buildings and renovation projects.',
      },
      landscaping: {
        title: 'Landscaping & turf',
        summary: 'Underlay mats and granules for turf installations and tracks.',
        body: 'Rubber underlay mats and EPDM granules for landscaping, artificial-turf installations and running tracks.',
      },
    },
  },

  service: {
    pageTitle: 'Service & Support',
    pageLede: 'How a FEIYU order actually runs — from the first specification question to after-sales support.',

    /* The eight-stage operational journey (§40).
       The page previously read these from `service.journey.stepN.label`, which
       did not exist — so every step rendered as the humanised fallback
       "Label" / "Text". This is the real content. */
    journey: {
      eyebrow: 'Project journey',
      title: 'Eight stages, one accountable team',
      lede: 'Each stage has a named owner and a document trail. You always know which stage your order is in.',
      steps: [
        {
          label: 'Specification',
          text: 'We start from the application, not the catalogue. Surface conditions, traffic, impact loads and acoustic targets determine thickness, density and compound before anything is quoted.',
        },
        {
          label: 'Customization & OEM',
          text: 'Colour, dimensions, density, thickness, surface pattern, packaging and branding are aligned with your project or OEM programme.',
        },
        {
          label: 'Samples',
          text: 'Physical samples are prepared so material, colour and finish can be validated on site before any production commitment.',
        },
        {
          label: 'Production planning',
          text: 'The confirmed specification is scheduled against line capacity. You receive the production window and the loading date together.',
        },
        {
          label: 'Quality control',
          text: 'Raw material, in-process and finished-goods checks are recorded against the batch. Lab data is available on request.',
        },
        {
          label: 'Packing',
          text: 'Packing is chosen for the destination and the handling chain — palletized, wrapped and marked for the receiving warehouse.',
        },
        {
          label: 'Export & documentation',
          text: 'Container loading, export documentation and Incoterms are handled by the project team. Standard terms are FOB; others on request.',
        },
        {
          label: 'After-sales support',
          text: 'Technical questions, warranty matters and follow-on orders stay with the same team that ran the original project.',
        },
      ],
    },

    oem: {
      eyebrow: 'Customization & OEM',
      title: 'Customization aligned with your project',
      dimensions: 'Dimensions',
      thickness: 'Thickness',
      colors: 'Colors',
      packaging: 'Packaging',
      branding: 'Branding',
    },

    cta: {
      eyebrow: 'Next step',
      title: 'Bring us a project, not just a part number',
      body: 'Send the application and the quantities. We will come back with a specification, samples and a realistic lead time.',
    },

    sections: [
      {
        title: 'Customization & OEM',
        body: 'Color, dimensions, density, thickness, packaging and branding can be aligned with project and OEM requirements. Our engineering team supports sample validation and specification alignment.',
      },
      {
        title: 'Sample support',
        body: 'Project buyers and distributors can request physical samples to evaluate material, color and finish before placing an order.',
      },
      {
        title: 'Lead time & planning',
        body: 'Production schedules and container loading are coordinated with the buyer. Order status updates are provided throughout the production cycle.',
      },
      {
        title: 'Logistics & export',
        body: 'Packing, palletization, container loading and export documentation are organized for international shipment. Standard terms include FOB; other Incoterms are available on request.',
      },
      {
        title: 'After-sales',
        body: 'Our team supports warranty, technical questions and replacement-parts requests after delivery.',
      },
    ],
  },

  quality: {
    pageTitle: 'Quality Control',
    pageLede: 'Quality is a process here, not a final inspection. Every run carries a document trail before it leaves the facility.',
    sections: {
      process: 'Process',
      stages: 'Control stages',
      lab: 'Lab capability',
      facility: 'Production environment',
    },
    process: {
      title: 'Multi-stage QC process',
      body: 'Each production run is checked at every step — from raw material through finished goods and pre-shipment review.',
    },
    stages: [
      { title: 'Raw material inspection', body: 'Incoming rubber compounds, EPDM and additives are checked against specification before use.' },
      { title: 'In-process checks', body: 'Thickness, density, weight and surface finish are checked during production.' },
      { title: 'Finished-good testing', body: 'Dimensions, color, edge finish and visual appearance are checked on every batch.' },
      { title: 'Pre-shipment review', body: 'A final sample is reviewed against the buyer\'s specification before container loading.' },
    ],
    tests: {
      title: 'In-house lab capability',
      intro: 'Our lab supports the parameters that matter most to project buyers — density, hardness, tensile, elongation, fire behaviour and accelerated ageing. Specific test reports and lab data can be provided on request.',
      items: [
        { title: 'Density & hardness', body: 'Material density and Shore-A hardness on every production batch.' },
        { title: 'Tensile & elongation', body: 'Strength and elongation behavior of the finished rubber.' },
        { title: 'Fire behaviour', body: 'Behaviour under heat and flame for safety-sensitive applications.' },
        { title: 'Accelerated ageing', body: 'Long-term performance under heat, UV and humidity.' },
      ],
    },
  },

  contact: {
    pageTitle: 'Start a project conversation',
    pageLede: 'Send the application, the quantities and the destination. Our team replies with pricing, lead time and engineering notes.',
    eyebrow: 'Request a quote',
    infoEyebrow: 'Reach the team',
    formEyebrow: 'Project enquiry',
    responseTitle: 'What happens next',
    responseSteps: [
      'An engineer reviews your application and specification.',
      'You receive pricing, lead time and any technical notes.',
      'Samples are prepared if the specification needs validating.',
    ],
    info: {
      title: 'Reach the FEIYU team',
      address: 'Address',
      phone: 'Phone',
      email: 'Email',
      hours: 'Working hours',
      hoursValue: 'Monday – Friday · 09:00 – 18:00 (UTC+8)',
    },
    form: {
      title: 'Request a quote',
      lede: 'Provide a few details about your project and we will get back to you.',
      fields: {
        name: 'Full name',
        company: 'Company',
        country: 'Country / region',
        email: 'Email',
        phone: 'Phone (optional)',
        product: 'Product of interest',
        productPlaceholder: 'Select a product (optional)',
        noPreference: 'No preference / multiple products',
        message: 'Project details',
        messagePlaceholder: 'Application, target specifications, estimated quantity, destination, …',
      },
      validation: {
        nameRequired: 'Please enter your name.',
        companyRequired: 'Please enter your company name.',
        emailRequired: 'Please enter your email.',
        emailInvalid: 'Please enter a valid email address.',
        messageRequired: 'Please describe your project.',
      },
      submit: 'Send quote request',
      success: {
        title: 'Thank you for your request.',
        body: 'Our team has received your details and will get back to you shortly. For urgent enquiries, please contact us by email or phone.',
      },
    },
  },

  forms: {
    required: 'Required',
    optional: 'Optional',
  },

  quoteForm: {
    eyebrow: 'Request a Quote',
    title: 'Tell us about your project',
    lede: 'Share a few details and our team will follow up with specifications, samples, and pricing options.',
    fields: {
      name: 'Full name',
      company: 'Company',
      country: 'Country / region',
      email: 'Email',
      phone: 'Phone (optional)',
      product: 'Product interest',
      message: 'Your project',
      messageHelp: 'Include quantity, dimensions, intended use, and any deadlines.',
    },
    placeholders: {
      name: 'Your name',
      company: 'Company name',
      country: 'e.g. United States',
      email: 'you@company.com',
      phone: '+1 555 000 0000',
      product: 'Select a product (optional)',
      message: 'Tell us about volume, dimensions, application, deadlines…',
    },
    errors: {
      name: 'Please enter your name.',
      company: 'Please enter your company.',
      country: 'Please enter your country or region.',
      email: 'Please enter a valid email address.',
      phone: 'Please enter a valid phone number.',
      product: 'Please select a product.',
      message: 'Please describe your project.',
      consent: 'Please confirm you would like us to contact you.',
    },
    consent: 'I agree to be contacted by FEIYU INDUSTRIE about my enquiry.',
    consentOptional: 'Optional — we will only use your information to respond to your enquiry.',
    submit: 'Send enquiry',
    submitting: 'Sending…',
    successTitle: 'Thank you',
    successBody: 'Your enquiry has been received. A member of our team will be in touch shortly.',
    successRetry: 'Send another enquiry',
    productInterestNone: 'Not sure yet',
  },

  footer: {
    tagline: 'Engineered rubber flooring for demanding environments — from sports halls and playgrounds to industrial and acoustic applications.',
    company: 'Company',
    explore: 'Explore',
    resources: 'Resources',
    contact: 'Contact',
    address: 'Address',
    rights: 'All rights reserved.',
    legal: 'Legal',
    privacy: 'Privacy',
    story: 'Our story',
    statement: 'Engineered for industry. Built for global B2B partnership.',
    statementLead: 'Talk to our team about specifications, applications and supply for your project.',
  },

  errors: {
    notFoundTitle: 'Page not found',
    notFoundBody: 'The page you are looking for does not exist or has been moved.',
    boundaryTitle: 'Something went wrong',
    boundaryBody: 'Please try again, or go back to the home page.',
    retry: 'Try again',
  },

  legal: {
    privacyTitle: 'Privacy Policy',
    privacyIntro:
      'This page is a placeholder. A complete privacy policy will be published here before launch. For questions about how FEIYU INDUSTRIE handles personal data submitted through this website, please contact us.',
    items: [
      { title: 'Information collected', body: 'Information you submit through the Quote form (name, company, country, email, phone, project details, product of interest) is collected for the purpose of responding to your enquiry.' },
      { title: 'Use of information', body: 'Information submitted is used only to respond to your enquiry and provide the requested quote, samples or technical support. We do not sell or share your data with third parties.' },
      { title: 'Retention', body: 'Enquiry records are retained for a reasonable period to support the relationship and then archived or deleted in line with applicable regulations.' },
      { title: 'Contact', body: 'For any privacy-related request, please use the contact details on the site. Our team will respond to your request.' },
    ],
  },

  /* GLOBAL spec labels — used by every product's specifications table.
     Keep these short and consistent across languages. */
  specs: {
    material: 'Material',
    thickness: 'Thickness',
    dimensions: 'Dimensions',
    density: 'Density',
    hardness: 'Hardness',
    tensile: 'Tensile strength',
    fireRating: 'Fire rating',
    application: 'Application',
  },

  variants: {
    colorBlack: 'Black',
    colorBlue: 'Blue',
    colorGrey: 'Grey',
    colorRed: 'Red',
    colorGreen: 'Green',
    colorYellow: 'Yellow',
  },

  status: {
    available: 'Available',
    comingSoon: 'Coming soon',
  },

  categories: {
    all: 'All categories',
    gymFitness: 'Gym & fitness',
    gymFitnessDesc: 'Heavy-duty gym flooring, foam mats, decorative options and sound-proof rolls for fitness facilities.',
    playground: 'Playground & recreation',
    playgroundDesc: 'Safety rubber mats and EPDM products for playgrounds, kindergartens and recreational areas.',
    industrial: 'Industrial & commercial',
    industrialDesc: 'Durable rubber flooring for warehouses, workshops, manufacturing and commercial interiors.',
    sports: 'Sports & ranges',
    sportsDesc: 'Rubber flooring for sports halls, multi-purpose courts, weight rooms and shooting ranges.',
    flooringSystems: 'Acoustic & underlay',
    flooringSystemsDesc: 'Sound-proof rolls, turf underlay and EPDM granules for acoustic and landscaping projects.',
  },

  sections: {
    catalog: 'The catalog',
    detail: 'Technical dossier',
    app: 'Environments',
    service: 'Project journey',
    contact: 'Project discussion',
    quality: 'Quality engineering',
    company: 'Company profile',
  },
};

export default en;
