/* French translations. Complete translation of en.js. */

const fr = {
  common: {
    requestQuote: 'Demander un devis',
    getQuote: 'Obtenir un devis',
    exploreProducts: 'Voir les produits',
    exploreMore: 'En savoir plus',
    learnMore: 'En savoir plus',
    viewSpecs: 'Voir les spécifications',
    viewDetails: 'Voir les détails',
    contactUs: 'Nous contacter',
    discussProject: 'Discuter de votre projet',
    askCustomization: 'Demander une personnalisation',
    comingSoon: 'Bientôt disponible',
    available: 'Disponible',
    all: 'Tous',
    category: 'Catégorie',
    status: 'Statut',
    categories: 'Catégories',
    backToProducts: 'Retour aux produits',
    readMore: 'Lire plus',
    showLess: 'Réduire',
    download: 'Télécharger',
    send: 'Envoyer',
    sending: 'Envoi…',
    required: 'Obligatoire',
    optional: 'Facultatif',
    search: 'Rechercher',
    menu: 'Menu',
    close: 'Fermer',
    openMenu: 'Ouvrir le menu',
    closeMenu: 'Fermer le menu',
    language: 'Langue',
    skipToContent: 'Aller au contenu',
    loading: 'Chargement…',
    error: 'Une erreur est survenue.',
    notFoundTitle: 'Page introuvable',
    notFoundBody: 'La page que vous cherchez n\'existe pas ou a été déplacée.',
    goHome: 'Retour à l\'accueil',
    ourProducts: 'Nos produits',
    products: 'Produits',
    specifications: 'Spécifications',
    variants: 'Variantes',
    features: 'Caractéristiques',
    applications: 'Applications',
    relatedProducts: 'Produits associés',
    gallery: 'Galerie',
    overview: 'Présentation',
    filters: 'Filtres',
    apply: 'Appliquer',
    clearAll: 'Tout effacer',
    results: 'Résultats',
    sortBy: 'Trier par',
    productCode: 'Référence produit',
    keyFacts: 'Informations clés',
    technicalData: 'Données techniques',
    availability: 'Disponibilité',
    viewAll: 'Voir tous les produits',
    next: 'Suivant',
    previous: 'Précédent',
  },

  /* Chaînes destinées aux lecteurs d'écran. Jamais visibles, mais ce sont les
     seules informations d'étiquetage que reçoivent certains visiteurs. */
  a11y: {
    primaryNav: 'Navigation principale',
    mobileNav: 'Sections principales',
    breadcrumb: 'Fil d\'Ariane',
    gallery: 'Images du produit',
    previousImage: 'Image précédente',
    nextImage: 'Image suivante',
    imageCounter: 'Image {{current}} sur {{total}}',
    selectImage: 'Afficher l\'image {{index}}',
    filterPanel: 'Filtres produits',
    capabilityStrip: 'Capacités de fabrication en un coup d\'œil',
  },

  nav: {
    home: 'Accueil',
    about: 'À propos',
    products: 'Produits',
    applications: 'Applications',
    service: 'Service & assistance',
    quality: 'Contrôle qualité',
    contact: 'Contact',
    more: 'Plus',
    quote: 'Demander un devis',
    /* Formes courtes pour la barre mobile à cinq entrées, où un libellé
       complet serait tronqué. Mêmes destinations, formulation resserrée. */
    applicationsTab: 'Usages',
    aboutTab: 'Société',
    contactTab: 'Contact',
  },

  meta: {
    siteName: 'FEIYU INDUSTRIE',
    siteTagline: 'Revêtement de sol en caoutchouc technique',
    siteDescription:
      'FEIYU INDUSTRIE est un fabricant international de revêtements de sol en caoutchouc et de produits caoutchouc pour salles de sport, aires de jeux, installations sportives et applications industrielles. Demandez un devis pour votre projet.',
  },

  home: {
    /* Libellés éditoriaux des mouvements de la page d'accueil. Ces textes
       étaient codés en dur en anglais dans HomePage.jsx. */
    sections: {
      manufacturing: 'Intégrité de fabrication',
      library: 'Catalogue produits',
      applications: 'Environnements d\'application',
      quality: 'La qualité comme système',
      facility: 'Au cœur du site',
      partnership: 'Coordination B2B',
      conversion: 'Lancer une discussion projet',
    },
    hero: {
      eyebrow: 'Fabricant international de revêtements de sol en caoutchouc',
      title: 'Revêtement de sol en caoutchouc technique pour environnements exigeants',
      lede: 'FEIYU INDUSTRIE fabrique des revêtements de sol en caoutchouc, dalles, rouleaux phoniques et granulés EPDM pour les projets B2B dans le monde entier — des salles de fitness et installations sportives aux aires de jeux et sites industriels.',
      primaryCta: 'Demander un devis',
      secondaryCta: 'Voir les produits',
      trust1: 'Direct fabricant',
      trust2: 'Plusieurs catégories de produits',
      trust3: 'Logistique internationale',
    },
    credibility: {
      eyebrow: 'Fabricant, pas revendeur',
      title: 'Un fabricant qui contrôle la production à chaque étape',
      lede: 'De la sélection des matières premières au contrôle des produits finis, FEIYU maîtrise le process sur ses propres lignes de production. Résultat : qualité constante, délais fiables et capacité à répondre aux cahiers des charges, à l\'OEM et au private label.',
      captionTitle: 'Halls de production',
      captionBody: 'Malaxage, calandrage, vulcanisation, découpe et finition sur les lignes FEIYU.',
      action: 'Voir le process de production',
      pillars: [
        {
          title: 'Production interne',
          body: 'Malaxage, calandrage, vulcanisation, découpe et finition sont réalisés sur les lignes de production FEIYU.',
        },
        {
          title: 'Support ingénierie',
          body: 'Notre équipe travaille avec les acheteurs projets et partenaires OEM sur l\'épaisseur, la densité, la couleur, les dimensions et l\'emballage.',
        },
        {
          title: 'Logistique export',
          body: 'Emballage, palettisation, chargement conteneur et documentation sont organisés pour l\'expédition internationale.',
        },
      ],
    },
    categories: {
      eyebrow: 'Gamme de produits',
      title: 'Conçue pour chaque application',
      lede: 'Revêtements, dalles, rouleaux et granulés caoutchouc pour les usages commerciaux, sportifs, aires de jeux et industriels.',
      cta: 'Parcourir le catalogue',
      heroCta: 'Explorer la catégorie',
    },
    applications: {
      eyebrow: 'Là où les sols FEIYU sont utilisés',
      title: 'Conçus pour de vrais projets, pas pour des showrooms',
      lede: 'Nos produits sont installés dans des salles de sport, salles de musculation, aires de jeux, gymnases, stands de tir, espaces à isoler acoustiquement et sites industriels.',
      cta: 'Voir les applications',
      exploreCta: 'Explorer l\'environnement',
      envTag: 'Environnement',
    },
    why: {
      eyebrow: 'Pourquoi FEIYU',
      title: 'Approvisionnement fiable. Profondeur d\'ingénierie. Esprit projet.',
      items: [
        {
          title: 'Capacité à l\'échelle du projet',
          body: 'Lignes de production et opérations d\'entrepôt structurées pour des commandes au conteneur pour les projets internationaux.',
        },
        {
          title: 'Flexibilité de spécification',
          body: 'Épaisseur, densité, couleur, dimensions et emballage peuvent être alignés sur les exigences du projet et de l\'OEM.',
        },
        {
          title: 'Contrôle qualité multi-étapes',
          body: 'Inspection des matières premières, contrôles en cours de fabrication, tests sur produits finis et vérifications en laboratoire font partie de chaque commande.',
        },
        {
          title: 'Communication B2B',
          body: 'Demandes de devis, questions techniques et coordination des commandes sont prises en charge par une équipe projet expérimentée.',
        },
      ],
    },
    quality: {
      eyebrow: 'Contrôle qualité',
      title: 'Un process conçu pour réduire le risque sur chaque expédition',
      body: 'La qualité est traitée comme un process, pas comme une étape finale. Chaque production passe par des contrôles documentés avant de quitter l\'usine.',
      cta: 'Découvrir notre processus qualité',
      badge: 'Laboratoire interne',
      /* Liste de contrôles affichée à côté du visuel qualité. Auparavant codée
         en dur en anglais dans HomePage.jsx. */
      checks: [
        'Contrôle des matières premières',
        'Revue de production en cours',
        'Contrôle des produits finis',
      ],
      steps: {
        a: { label: 'Matières premières', body: 'Compounds, EPDM et additifs contrôlés par rapport au cahier.' },
        b: { label: 'En cours', body: 'Épaisseur, densité, poids et finition vérifiés.' },
        c: { label: 'Produits finis', body: 'Dimensions, couleur et bords sur chaque lot.' },
        d: { label: 'Avant expédition', body: 'Revue finale avant chargement conteneur.' },
      },
    },
    factory: {
      eyebrow: 'Usine',
      title: 'Découvrez l\'environnement de production',
      body: 'Halls de production, lignes de malaxage, presses de vulcanisation, entrepôt de produits finis et laboratoire font partie du même site.',
      labelA: 'Production',
      labelB: 'Ligne rouleaux',
      labelC: 'Site',
      cta: 'Visite du site',
    },
    global: {
      eyebrow: 'International',
      title: 'Nous travaillons avec des partenaires B2B du monde entier',
      body: 'FEIYU fournit des distributeurs, grossistes, entrepreneurs, acheteurs projets et partenaires OEM dans plusieurs régions. Notre équipe est structurée pour coordonner les commandes internationales de bout en bout.',
      cta: 'Discuter de votre projet',
      items: [
        { title: 'Distributeurs & grossistes', body: 'Approvisionnement programmé, options d’emballage et chargement conteneur consolidé.' },
        { title: 'Installateurs & acheteurs projets', body: 'Alignement des spécifications, validation d’échantillons et planification des délais.' },
        { title: 'OEM & marque de distributeur', body: 'Co-conception couleurs, dimensions, densité et emballage pour programmes OEM.' },
        { title: 'Logistique internationale', body: 'Documents export, Incoterms et coordination des expéditions par notre équipe projet.' },
      ],
    },
    cta: {
      tag: 'Étape suivante',
      title: 'Un projet en tête ? Discutons des spécifications.',
      body: 'Parlez-nous de votre application, de vos quantités et de vos spécifications cibles. Notre équipe reviendra vers vous avec prix, délais et notes d\'ingénierie.',
      primary: 'Demander un devis',
      secondary: 'Parler à l\'ingénierie',
    },
    stats: {
      eyebrow: '04 / En un coup d\'œil',
      title: 'Comment FEIYU opère',
      lede: 'Attributs opérationnels de FEIYU. Les chiffres concrets et les comptes certifiés sont fournis sur demande — chaque demande est traitée comme un projet distinct.',
      items: [
        { value: 'ISO 9001',    label: 'Management qualité documenté sur toute la chaîne de production' },
        { value: 'OEM / ODM',   label: 'Fabrication marque blanche, spécifications personnalisées, support ingénierie' },
        { value: 'Export',      label: 'Expéditions régulières vers des destinations internationales avec documentation complète' },
        { value: 'B2B',         label: 'Exclusivement — distributeurs, entrepreneurs, acheteurs projets' },
      ],
    },
  },

  about: {
    sections: {
      identity: 'Identité industrielle',
      process: 'Process maîtrisé',
      shipment: 'De l\'usine à l\'expédition',
      principles: 'Principes de fonctionnement',
      contact: 'Travailler avec notre équipe',
    },
    plateCaption: 'Environnement de production intégré',
    signature: 'Fabrication B2B',
    hero: {
      eyebrow: 'À propos de FEIYU INDUSTRIE',
      title: 'Un fabricant de revêtements de sol caoutchouc construit autour de l\'ingénierie et de la fiabilité',
      lede: 'FEIYU INDUSTRIE conçoit, fabrique et fournit des revêtements de sol et produits caoutchouc pour les clients B2B. Notre priorité : qualité constante, flexibilité de spécification et fiabilité opérationnelle dont les acheteurs projets ont besoin.',
    },
    story: {
      title: 'Comment nous travaillons',
      body: 'De la première demande d\'échantillon à une relation d\'approvisionnement récurrente, nous travaillons en coordination étroite avec les distributeurs, entrepreneurs, acheteurs projets et partenaires OEM. Notre équipe accompagne l\'alignement des spécifications, la validation des échantillons et la livraison à temps.',
    },
    capability: {
      title: 'Capacité de fabrication',
      lede: 'Six étapes contrôlées — du compoundage du caoutchouc brut à la palette finale — sous un même toit et une même chaîne documentaire.',
      items: [
        { title: 'Malaxage et compoundage', body: 'Compoundage interne du caoutchouc pour maîtriser les performances matériau.' },
        { title: 'Calandrage et extrusion', body: 'Lignes de rouleaux et feuilles pour épaisseur et finition constantes.' },
        { title: 'Vulcanisation et pressage', body: 'Presses pour dalles, tapis et pièces moulées.' },
        { title: 'Découpe et finition', body: 'Découpe CNC et à l\'emporte-pièce pour dimensions précises et finition des bords.' },
        { title: 'Laboratoire et tests', body: 'Densité, dureté, traction, feu et vieillissement testés sur chaque lot.' },
        { title: 'Entrepôt et logistique', body: 'Conditionnement, palettisation et chargement conteneur pour les commandes export.' },
      ],
    },
    mission: {
      title: 'Notre engagement envers les partenaires B2B',
      body: 'Nous travaillons en partant du principe que nos partenaires ont un projet à livrer. Notre engagement : qualité produit constante, communication transparente et support ingénierie tout au long du cycle du projet.',
    },
    values: {
      title: 'Comment nous opérons avec nos partenaires B2B',
      items: [
        { title: 'Spécification d\'abord', body: 'Nous alignons les spécifications techniques avant tout outillage ou matière, jamais après.' },
        { title: 'Lots documentés', body: 'Chaque lot de production est accompagné d\'un dossier matière, dimensions et résultats labo.' },
        { title: 'Contact ingénierie direct', body: 'Votre projet passe par un ingénieur, pas un centre d\'appels. Les décisions restent proches de l\'usine.' },
        { title: 'Discipline export', body: 'Palettisation, marquage et chargement conteneur suivent les normes export, pas les raccourcis domestiques.' },
      ],
    },
    cta: {
      title: 'Envoyez-nous une spécification ou un échantillon',
      body: 'Indiquez l\'application, l\'état de surface et la performance visée. Notre équipe revient avec une proposition, des échantillons et un délai réaliste.',
    },
  },

  products: {
    pageTitle: 'Produits',
    pageLede: 'Revêtements de sol, dalles, rouleaux et granulés caoutchouc fabriqués pour les projets commerciaux, sportifs, ludiques et industriels.',
    countLabel: 'sur',

    /* Commandes du catalogue */
    search: {
      label: 'Rechercher un produit',
      placeholder: 'Rechercher par nom ou référence',
      clear: 'Effacer la recherche',
    },
    sort: {
      label: 'Trier',
      featured: 'Mis en avant',
      nameAsc: 'Nom (A–Z)',
      nameDesc: 'Nom (Z–A)',
      category: 'Catégorie',
    },
    resultsShowing: '{{visible}} produits affichés sur {{total}}',
    noResultsTitle: 'Aucun produit ne correspond à ces filtres',
    noResultsBody: 'Essayez de retirer un filtre ou de modifier votre recherche. Notre équipe peut également développer un produit selon votre cahier des charges.',

    filters: {
      title: 'Filtrer les produits',
      all: 'Tous les produits',
      allCategories: 'Toutes les catégories',
      allStatuses: 'Tous les statuts',
      category: 'Catégorie',
      status: 'Disponibilité',
      application: 'Application',
      allApplications: 'Toutes les applications',
      clear: 'Tout effacer',
      clearSearch: 'Effacer la recherche',
      open: 'Filtres',
      apply: 'Afficher les résultats',
      availableOnly: 'Disponibles uniquement',
      activeCount: '{{count}} actif(s)',
      search: 'Rechercher',
      searchPlaceholder: 'Rechercher par produit ou mot-clé',
    },

    /* Sections de la fiche produit */
    detail: {
      overviewTitle: 'Présentation',
      featuresTitle: 'Caractéristiques clés',
      applicationsTitle: 'Applications adaptées',
      applicationsLede: 'Ce produit est prescrit pour les environnements suivants. Chaque lien mène au dossier d\'application complet.',
      specsTitle: 'Spécifications techniques',
      specsLede: 'Les valeurs correspondent aux plages de production courantes. Les tolérances propres au projet sont confirmées au devis.',
      galleryTitle: 'Détail produit',
      galleryLede: 'Structure, surface et détails de pose issus de la production et d\'installations de référence.',
      relatedTitle: 'Produits associés',
      relatedLede: 'Fréquemment prescrits avec ce produit.',
      quoteTitle: 'Demander un devis pour ce produit',
      quoteLede: 'Indiquez la quantité, l\'épaisseur et la destination. Notre équipe répond avec un prix, un délai et des notes techniques.',
      variantsTitle: 'Coloris disponibles',
      variantsNote: 'Coloris personnalisés disponibles pour les quantités projet.',
    },

    mosaic: {
      title: 'Parcourir par application',
      lede: 'Cinq familles d\'applications. Chacune est conçue avec un profil de performance différent et testée pour son propre cas d\'usage.',
    },
    listTitle: 'Le catalogue complet',
    listLede: 'Chaque produit FEIYU, prêt pour la spécification de votre projet. Filtrez par catégorie ou disponibilité pour restreindre la liste.',
    cta: {
      eyebrow: 'Parler à l\'ingénierie',
      title: 'Besoin d\'un produit qui n\'est pas listé ici ?',
      body: 'Nous développons des compounds, dimensions et finitions sur mesure pour les projets B2B. Envoyez-nous votre spécification et notre équipe ingénierie vous répondra.',
    },
    empty: 'Aucun produit ne correspond aux filtres actuels.',
    details: {
      structure: 'Structure',
      fireTest: 'Comportement au feu',
      waterproof: 'Imperméabilité',
      shockAbsorption: 'Absorption des chocs',
      application: 'Application',
      parameters: 'Paramètres',
      buckles: 'Bords imbriquables',
      colors: 'Coloris',
      install: 'Installation',
      flexibility: 'Flexibilité',
      elasticity: 'Élasticité',
      assembly: 'Assemblage',
      gymScene: 'Scène d\'application',
    },
    requestQuoteFor: 'Demander un devis pour ce produit',
  },

  products_gymFloorMat: {
    name: 'Dalle de sol caoutchouc pour salle de sport',
    shortDescription: 'Dalle de caoutchouc massif haute densité pour zones de poids libres, salles de fitness et installations commerciales.',
    longDescription:
      'La dalle de sol caoutchouc pour salle de sport est une dalle en caoutchouc vulcanisé conçue pour l\'impact et l\'abrasion des zones de poids libres, salles de fitness et installations commerciales. Elle est conçue pour la réduction du bruit, l\'antidérapance et la stabilité dimensionnelle sous équipements lourds.',
    metaDescription:
      'Dalle en caoutchouc vulcanisé haute densité pour zones de poids libres, salles de fitness et installations commerciales. Performance d\'impact, antidérapance et acoustique.',
    alt: {
      main: 'Dalle de sol caoutchouc pour salle de sport FEIYU — vue principale',
      variant1: 'Dalle de sol pour salle de sport — option couleur 1',
      variant2: 'Dalle de sol pour salle de sport — option couleur 2',
      variant3: 'Dalle de sol pour salle de sport — option couleur 3',
      variant4: 'Dalle de sol pour salle de sport — option couleur 4',
      variant5: 'Dalle de sol pour salle de sport — option couleur 5',
    },
    specs: {
      material: 'Mélange caoutchouc recyclé / EPDM',
      thickness: '15 mm – 50 mm',
      dimensions: '500 × 500 mm · 1000 × 1000 mm',
      density: '950 – 1100 kg/m³',
      hardness: '60 – 75 Shore A',
      tensile: '≥ 2,5 MPa',
      fireRating: 'Classe B1 (sur demande)',
      application: 'Salle de sport, fitness, zone poids libres',
    },
    features: [
      'Caoutchouc vulcanisé haute densité pour zones de poids libres',
      'Conçu pour l\'absorption des chocs et la réduction du bruit',
      'Surface antidérapante',
      'Disponible en plusieurs épaisseurs et mélanges de couleurs',
      'Installation et remplacement dalle par dalle',
    ],
  },

  products_gymFoamMat: {
    name: 'Dalle de sol mousse caoutchouc pour salle de sport',
    shortDescription: 'Dalle caoutchouc à backing mousse avec pièces d\'angle et de bord pour salles de sport, fitness et entraînement fonctionnel.',
    longDescription:
      'La dalle de sol mousse caoutchouc pour salle de sport combine un backing mousse-caoutchouc et une couche de surface en caoutchouc durable, pour un confort sous le pied tout en conservant l\'absorption des chocs et l\'antidérapance attendus en entraînement fonctionnel.',
    metaDescription:
      'Dalle de sol caoutchouc à backing mousse pour salles de sport, fitness et entraînement fonctionnel. Confort et surface durable.',
    alt: {
      main: 'Dalle de sol mousse caoutchouc FEIYU — vue principale',
      variant1: 'Dalle mousse pour salle de sport — bord/angle 1',
      variant2: 'Dalle mousse pour salle de sport — bord/angle 2',
      variant3: 'Dalle mousse pour salle de sport — bord/angle 3',
      variant4: 'Dalle mousse pour salle de sport — bord/angle 4',
      variant5: 'Dalle mousse pour salle de sport — bord/angle 5',
    },
    specs: {
      material: 'Surface EPDM/SBR, backing mousse-caoutchouc',
      thickness: '15 mm – 25 mm',
      dimensions: '600 × 600 mm (avec bords et angles)',
      density: '650 – 850 kg/m³',
      hardness: '45 – 60 Shore A',
      tensile: '≥ 1,5 MPa',
      fireRating: 'Classe B2',
      application: 'Home gym, fonctionnel, fitness léger',
    },
    features: [
      'Backing mousse-caoutchouc pour plus de confort',
      'Pièces d\'angle et de bord pour des périmètres nets',
      'Système imbriquable sans outil',
      'Adapté home gym et zones d\'entraînement fonctionnel',
      'Réduit le bruit et les vibrations',
    ],
  },

  products_imitationWood: {
    name: 'Dalle imitation bois',
    shortDescription: 'Dalle de sol caoutchouc à finition imprimée imitation bois pour salles de sport, studios et intérieurs commerciaux.',
    longDescription:
      'La dalle imitation bois associe une base en caoutchouc vulcanisé à une finition imprimée imitation bois, donnant aux intérieurs commerciaux la chaleur du bois avec la durabilité, l\'antidérapance et la performance acoustique du caoutchouc.',
    metaDescription:
      'Dalle de sol caoutchouc à finition imprimée imitation bois pour salles de sport, studios et intérieurs commerciaux. L\'aspect du bois, la performance du caoutchouc.',
    alt: {
      main: 'Dalle imitation bois — vue principale',
      variant1: 'Dalle imitation bois — option couleur 1',
      variant2: 'Dalle imitation bois — option couleur 2',
    },
    specs: {
      material: 'Base caoutchouc recyclé avec couche d\'usure PVC imprimée',
      thickness: '8 mm – 15 mm',
      dimensions: '150 × 900 mm · 200 × 1200 mm',
      density: '900 – 1050 kg/m³',
      hardness: '70 – 80 Shore A',
      tensile: '≥ 3,0 MPa',
      fireRating: 'Classe B1 (sur demande)',
      application: 'Salle de sport, studio, intérieur commercial',
    },
    features: [
      'Aspect bois avec la durabilité du caoutchouc',
      'Surface antidérapante',
      'Bonne performance acoustique',
      'Facile à nettoyer et entretenir',
      'Disponible en plusieurs tons bois',
    ],
  },

  products_playground: {
    name: 'Dalle de sol caoutchouc aire de jeux',
    shortDescription: 'Dalle de sécurité pour aires de jeux enfants, maternelles et espaces de loisirs.',
    longDescription:
      'La dalle de sol caoutchouc pour aire de jeux est une dalle orientée sécurité, conçue pour absorber les chocs et réduire le risque de blessure dans les aires de jeux enfants, maternelles et espaces de loisirs. Pensée pour la durabilité extérieure et la performance d\'impact constante.',
    metaDescription:
      'Dalle de sécurité pour aires de jeux enfants, maternelles et espaces de loisirs. Absorption des chocs, durabilité extérieure.',
    alt: { main: 'Dalle de sol caoutchouc aire de jeux — vue principale' },
    specs: {
      material: 'Caoutchouc recyclé avec couche EPDM',
      thickness: '20 mm – 60 mm',
      dimensions: '500 × 500 mm',
      density: '700 – 900 kg/m³',
      hardness: '55 – 70 Shore A',
      tensile: '≥ 1,5 MPa',
      fireRating: 'Classe B2',
      application: 'Aire de jeux, maternelle, espace de loisirs',
    },
    features: [
      'Surface absorbant les chocs pour la sécurité',
      'Couche EPDM pour la couleur et la résistance UV',
      'Antidérapant en conditions sèches et humides',
      'Adapté à l\'installation en extérieur',
      'Canaux de drainage sur la sous-face',
    ],
  },

  products_puzzleMat: {
    name: 'Dalle de sol puzzle',
    shortDescription: 'Dalle de sol caoutchouc à bords puzzle pour salles de sport, ateliers, garages et salles de jeux.',
    longDescription:
      'La dalle puzzle est une dalle caoutchouc à bords imbriquables qui se connectent sans colle. Conçue pour une installation rapide, un remplacement facile et une finition nette en home gym, atelier, garage et salle de jeux.',
    metaDescription:
      'Dalle de sol caoutchouc à bords puzzle pour home gym, ateliers, garages et salles de jeux. Installation rapide, sans colle.',
    alt: {
      main: 'Dalle de sol puzzle — vue principale',
      buckles: 'Dalle puzzle — bords imbriquables',
      colors: 'Dalle puzzle — coloris',
      install: 'Dalle puzzle — installation',
    },
    specs: {
      material: 'Mélange EVA / caoutchouc',
      thickness: '10 mm – 20 mm',
      dimensions: '600 × 600 mm',
      density: '500 – 700 kg/m³',
      hardness: '40 – 55 Shore A',
      tensile: '≥ 1,0 MPa',
      fireRating: 'Classe B2',
      application: 'Home gym, atelier, garage, salle de jeux',
    },
    features: [
      'Bords puzzle pour installation sans outil',
      'Facile à découper pour ajuster les bords et angles',
      'Remplacement d\'une seule dalle possible',
      'Réduit le bruit et les vibrations',
      'Disponible en plusieurs coloris',
    ],
  },

  products_shootingRange: {
    name: 'Dalle pour stand de tir',
    shortDescription: 'Dalle de sol caoutchouc technique pour stands de tir, murs déflecteurs et pièges à balles.',
    longDescription:
      'La dalle pour stand de tir est conçue pour l\'environnement exigeant des stands de tir intérieurs et extérieurs. Pensée pour l\'absorption des chocs, la stabilité dimensionnelle et l\'intégration propre avec les murs déflecteurs et les pièges à balles.',
    metaDescription:
      'Dalle de sol caoutchouc technique pour stands de tir, murs déflecteurs et pièges à balles. Impact, stabilité et intégration propre.',
    alt: {
      main: 'Dalle pour stand de tir — vue principale',
      variant1: 'Dalle pour stand de tir — option rampe 1',
      variant2: 'Dalle pour stand de tir — option rampe 2',
    },
    specs: {
      material: 'Caoutchouc SBR recyclé',
      thickness: '25 mm – 50 mm',
      dimensions: 'Coupe sur mesure',
      density: '950 – 1100 kg/m³',
      hardness: '65 – 80 Shore A',
      tensile: '≥ 2,5 MPa',
      fireRating: 'Classe B2',
      application: 'Stand de tir intérieur et extérieur',
    },
    features: [
      'Conçu pour l\'impact et l\'abrasion en stand de tir',
      'Compatible avec murs déflecteurs et pièges à balles',
      'Pièces de rampe disponibles pour transitions sûres',
      'Coupe aux dimensions du projet',
      'Stable sous équipements lourds',
    ],
  },

  products_soundProofRolls: {
    name: 'Rouleaux phoniques en caoutchouc',
    shortDescription: 'Rouleaux de sol acoustique en caoutchouc pour salles de sport, studios de musique, bureaux et bâtiments résidentiels.',
    longDescription:
      'Les rouleaux phoniques en caoutchouc sont des rouleaux acoustiques denses conçus pour réduire la transmission des bruits d\'impact et aériens. Utilisés sous les revêtements de sol en salles de sport, studios de musique, bureaux, bâtiments résidentiels et projets de rénovation.',
    metaDescription:
      'Rouleaux de sol acoustique en caoutchouc pour salles de sport, studios de musique, bureaux et bâtiments résidentiels. Réduction des bruits d\'impact et aériens.',
    alt: {
      main: 'Rouleaux phoniques en caoutchouc — vue principale',
      variant1: 'Rouleaux phoniques — option couleur 1',
      variant2: 'Rouleaux phoniques — option couleur 2',
      variant3: 'Rouleaux phoniques — option couleur 3',
    },
    specs: {
      material: 'Caoutchouc SBR recyclé',
      thickness: '3 mm – 10 mm',
      dimensions: '1,0 m × 10 m · 1,2 m × 10 m',
      density: '900 – 1050 kg/m³',
      hardness: '65 – 80 Shore A',
      tensile: '≥ 2,0 MPa',
      fireRating: 'Classe B1 (sur demande)',
      application: 'Salle de sport, studio, bureau, résidentiel',
    },
    features: [
      'Réduit la transmission des bruits d\'impact et aériens',
      'Compatible avec de nombreux revêtements',
      'Facile à découper et installer sur site',
      'Composition en caoutchouc recyclé',
      'Disponible en plusieurs épaisseurs',
    ],
  },

  products_starrySky: {
    name: 'Dalle ciel étoilé',
    shortDescription: 'Dalle de sol caoutchouc à finition mouchetée « ciel étoilé » pour salles de sport, chambres d\'enfants et espaces de caractère.',
    longDescription:
      'La dalle ciel étoilé est une dalle de sol caoutchouc décorative avec une finition mouchetée façon ciel étoilé. Conçue pour les salles de sport, chambres d\'enfants, salles de jeux et espaces de caractère où un look plus distinctif est souhaité, sans sacrifier la durabilité et l\'acoustique du caoutchouc.',
    metaDescription:
      'Dalle de sol caoutchouc à finition mouchetée « ciel étoilé » pour salles de sport, chambres d\'enfants et espaces de caractère.',
    alt: {
      main: 'Dalle ciel étoilé — vue principale',
      variant1: 'Dalle ciel étoilé — couleur 1',
      variant2: 'Dalle ciel étoilé — couleur 2',
      variant3: 'Dalle ciel étoilé — couleur 3',
      variant4: 'Dalle ciel étoilé — couleur 4',
      variant5: 'Dalle ciel étoilé — couleur 5',
    },
    specs: {
      material: 'Mélange EPDM / SBR avec mouchetis colorés',
      thickness: '6 mm – 15 mm',
      dimensions: '500 × 500 mm · 1000 × 1000 mm',
      density: '900 – 1050 kg/m³',
      hardness: '60 – 75 Shore A',
      tensile: '≥ 2,0 MPa',
      fireRating: 'Classe B2',
      application: 'Salle de sport, chambre d\'enfant, salle de jeux, espace de caractère',
    },
    features: [
      'Finition mouchetée ciel étoilé distinctive',
      'Plusieurs déclinaisons de couleurs',
      'Même durabilité et acoustique que le caoutchouc standard',
      'Installation dalle par dalle',
      'Adapté aux usages commerciaux et résidentiels',
    ],
  },

  products_artificialTurf: {
    name: 'Dalle de gazon synthétique',
    shortDescription: 'Dalle de sous-couche / backing caoutchouc pour gazon synthétique en aménagement paysager et terrains de sport.',
    longDescription:
      'La dalle de gazon synthétique est une sous-couche / backing caoutchouc conçue pour être placée sous le gazon synthétique, apportant absorption des chocs, drainage et stabilité dimensionnelle aux installations paysagères et sportives.',
    metaDescription:
      'Dalle de sous-couche / backing caoutchouc pour gazon synthétique en aménagement paysager et terrains de sport.',
    alt: { main: 'Dalle de gazon synthétique — vue principale' },
    specs: {
      material: 'Caoutchouc SBR recyclé',
      thickness: '10 mm – 25 mm',
      dimensions: '1,0 m × 1,0 m · 1,5 m × 2,0 m',
      density: '700 – 900 kg/m³',
      hardness: '55 – 70 Shore A',
      tensile: '≥ 1,5 MPa',
      fireRating: 'Classe B2',
      application: 'Sous-couche gazon synthétique, terrain de sport, aménagement paysager',
    },
    features: [
      'Conçue comme sous-couche pour gazon synthétique',
      'Améliore l\'absorption des chocs et le drainage',
      'Adapté à l\'aménagement paysager et aux terrains de sport',
      'Composition en caoutchouc recyclé',
      'Facile à découper et installer sur site',
    ],
  },

  products_epdmGranules: {
    name: 'Granulés EPDM',
    shortDescription: 'Granulés EPDM colorés pour pistes d\'athlétisme, aires de jeux, surfaces sportives et remplissage.',
    longDescription:
      'Les granulés EPDM sont des granulés EPDM colorés utilisés comme couche de surface ou remplissage pour pistes d\'athlétisme, aires de jeux, surfaces sportives et aménagement paysager. Produits en plusieurs couleurs et granulométries pour répondre à différents besoins de performance et d\'esthétique.',
    metaDescription:
      'Granulés EPDM colorés pour pistes d\'athlétisme, aires de jeux, surfaces sportives et remplissage. Plusieurs couleurs et granulométries.',
    alt: { main: 'Granulés EPDM — vue principale' },
    specs: {
      material: 'Caoutchouc EPDM',
      thickness: '0,5 mm – 4,0 mm (granulométrie)',
      dimensions: 'Sac 25 kg · big-bag 1000 kg',
      density: '600 – 800 kg/m³',
      hardness: '55 – 70 Shore A',
      tensile: '≥ 1,0 MPa',
      fireRating: 'Classe B2',
      application: 'Piste d\'athlétisme, aire de jeux, surface sportive, remplissage',
    },
    features: [
      'Caoutchouc EPDM résistant aux UV',
      'Plusieurs couleurs et granulométries',
      'Adapté aux applications liées et non liées',
      'Utilisé sur pistes, aires de jeux et surfaces sportives',
      'Conditionnement en vrac pour les commandes projet',
    ],
  },

  applications: {
    pageTitle: 'Applications',
    pageLede: 'Où les revêtements FEIYU sont installés — et quel produit convient à chaque environnement.',
    envLabel: 'Environnement',
    needLabel: 'Ce que l\'environnement exige',
    productsLabel: 'Produits adaptés',
    viewProduct: 'Voir le produit',
    exploreAll: 'Voir tous les produits',
    cta: {
      eyebrow: 'Étape suivante',
      title: 'Vous hésitez sur le produit adapté à votre environnement ?',
      body: 'Décrivez l\'espace, le trafic et la performance attendue. Notre équipe ingénierie recommandera une spécification et enverra des échantillons.',
    },
    items: {
      gym: {
        title: 'Salles de sport & fitness',
        summary: 'Sols pour fitness commerciaux et zones de musculation.',
        body: 'Revêtements haute densité, dalles à backing mousse et options décoratives pour fitness commercial, zones de musculation et home gyms.',
      },
      playground: {
        title: 'Aires de jeux & loisirs',
        summary: 'Dalles de sécurité pour aires de jeux et maternelles.',
        body: 'Dalles de sécurité et surfaces EPDM pour aires de jeux enfants, maternelles et espaces de loisirs.',
      },
      sports: {
        title: 'Installations sportives',
        summary: 'Sols pour gymnases, terrains multi-sports et stands de tir.',
        body: 'Revêtements caoutchouc pour gymnases, terrains multi-sports, salles de musculation et stands de tir.',
      },
      industrial: {
        title: 'Industriel & commercial',
        summary: 'Revêtements antidérapants pour entrepôts et ateliers.',
        body: 'Revêtements antidérapants et durables pour entrepôts, ateliers, sites industriels et intérieurs commerciaux.',
      },
      acoustic: {
        title: 'Acoustique & isolation',
        summary: 'Rouleaux phoniques pour studios, bureaux et résidences.',
        body: 'Rouleaux phoniques pour studios de musique, bureaux, bâtiments résidentiels et projets de rénovation.',
      },
      landscaping: {
        title: 'Aménagement paysager & gazon',
        summary: 'Sous-couches et granulés pour gazons synthétiques et pistes.',
        body: 'Sous-couches caoutchouc et granulés EPDM pour aménagements paysagers, gazons synthétiques et pistes d\'athlétisme.',
      },
    },
  },

  service: {
    pageTitle: 'Service & Support',
    pageLede: 'Comment se déroule réellement une commande FEIYU — de la première question technique au support après-vente.',

    /* Parcours opérationnel en huit étapes (§40).
       La page lisait auparavant `service.journey.stepN.label`, clé
       inexistante : chaque étape s'affichait donc comme le libellé de repli
       « Label » / « Text ». Voici le contenu réel. */
    journey: {
      eyebrow: 'Parcours projet',
      title: 'Huit étapes, une équipe responsable',
      lede: 'Chaque étape a un responsable identifié et une trace documentaire. Vous savez toujours où en est votre commande.',
      steps: [
        {
          label: 'Spécification',
          text: 'Nous partons de l\'application, pas du catalogue. État de surface, trafic, charges d\'impact et objectifs acoustiques déterminent épaisseur, densité et formulation avant tout chiffrage.',
        },
        {
          label: 'Personnalisation & OEM',
          text: 'Couleur, dimensions, densité, épaisseur, motif de surface, emballage et marquage sont alignés sur votre projet ou votre programme OEM.',
        },
        {
          label: 'Échantillons',
          text: 'Des échantillons physiques sont préparés pour valider matière, couleur et finition sur site avant tout engagement de production.',
        },
        {
          label: 'Planification de production',
          text: 'La spécification validée est planifiée selon la capacité des lignes. Vous recevez la fenêtre de production et la date de chargement ensemble.',
        },
        {
          label: 'Contrôle qualité',
          text: 'Les contrôles matières premières, en cours et produits finis sont enregistrés par lot. Les données laboratoire sont disponibles sur demande.',
        },
        {
          label: 'Conditionnement',
          text: 'L\'emballage est choisi selon la destination et la chaîne de manutention — palettisé, filmé et marqué pour l\'entrepôt destinataire.',
        },
        {
          label: 'Export & documentation',
          text: 'Chargement conteneur, documents d\'export et Incoterms sont gérés par l\'équipe projet. Conditions standard FOB ; autres sur demande.',
        },
        {
          label: 'Support après-vente',
          text: 'Questions techniques, garantie et commandes suivantes restent traitées par l\'équipe qui a suivi le projet initial.',
        },
      ],
    },

    cta: {
      eyebrow: 'Étape suivante',
      title: 'Apportez-nous un projet, pas seulement une référence',
      body: 'Envoyez l\'application et les quantités. Nous revenons avec une spécification, des échantillons et un délai réaliste.',
    },

    sections: [
      { title: 'Personnalisation & OEM', body: 'Couleur, dimensions, densité, épaisseur, emballage et branding peuvent être alignés sur les exigences projet et OEM. Notre équipe ingénierie accompagne la validation des échantillons et l\'alignement des spécifications.' },
      { title: 'Échantillons', body: 'Les acheteurs projets et distributeurs peuvent demander des échantillons physiques pour évaluer matériau, couleur et finition avant commande.' },
      { title: 'Délais & planification', body: 'Les plannings de production et le chargement conteneur sont coordonnés avec l\'acheteur. Des points d\'avancement sont fournis tout au long du cycle de production.' },
      { title: 'Logistique & export', body: 'Emballage, palettisation, chargement conteneur et documents d\'export sont organisés pour l\'expédition internationale. Conditions standards FOB ; autres Incoterms sur demande.' },
      { title: 'Service après-vente', body: 'Notre équipe accompagne les demandes de garantie, questions techniques et pièces de rechange après livraison.' },
    ],
    journey: {
      eyebrow: 'Parcours projet',
      title: 'Huit étapes, une équipe responsable',
      lede: 'Chaque étape a un responsable identifié et une trace documentaire. Vous savez toujours où en est votre commande.',
      steps: [
        { label: 'Spécification', text: 'Nous partons de l\'application, pas du catalogue. État de surface, trafic, charges d\'impact et objectifs acoustiques déterminent épaisseur, densité et formulation avant tout chiffrage.' },
        { label: 'Personnalisation & OEM', text: 'Couleur, dimensions, densité, épaisseur, finition de surface, emballage et branding sont alignés sur votre projet ou programme OEM.' },
        { label: 'Échantillons', text: 'Des échantillons physiques sont préparés pour valider matériau, couleur et finition sur site avant tout engagement de production.' },
        { label: 'Planification de production', text: 'La spécification confirmée est planifiée selon la capacité des lignes. Vous recevez la fenêtre de production et la date de chargement ensemble.' },
        { label: 'Contrôle qualité', text: 'Matières premières, contrôles en cours et produits finis sont consignés par lot. Les données laboratoire sont disponibles sur demande.' },
        { label: 'Emballage', text: 'L\'emballage est choisi selon la destination et la chaîne de manutention — palettisé, filmé et marqué pour l\'entrepôt de réception.' },
        { label: 'Export & documentation', text: 'Chargement conteneur, documents d\'export et Incoterms sont gérés par l\'équipe projet. Conditions standards FOB ; autres sur demande.' },
        { label: 'Service après-vente', text: 'Questions techniques, garantie et commandes de suivi restent avec la même équipe qui a piloté le projet initial.' },
      ],
    },
    oem: {
      eyebrow: 'Personnalisation & OEM',
      title: 'Une personnalisation alignée sur votre projet',
      dimensions: 'Dimensions',
      thickness: 'Épaisseur',
      colors: 'Couleurs',
      packaging: 'Emballage',
      branding: 'Marque',
    },
  },

  quality: {
    pageTitle: 'Contrôle qualité',
    pageLede: 'Ici la qualité est un process, pas une inspection finale. Chaque production porte une traçabilité documentaire avant de quitter le site.',
    sections: {
      process: 'Process',
      stages: 'Étapes de contrôle',
      lab: 'Capacité laboratoire',
      facility: 'Environnement de production',
    },
    process: {
      title: 'Process qualité multi-étapes',
      body: 'Chaque production est contrôlée à chaque étape — des matières premières jusqu\'à la revue finale avant expédition.',
    },
    stages: [
      { title: 'Inspection matières premières', body: 'Les compounds caoutchouc, EPDM et additifs entrants sont vérifiés par rapport à la spécification avant utilisation.' },
      { title: 'Contrôles en cours de fabrication', body: 'Épaisseur, densité, poids et finition de surface sont contrôlés pendant la production.' },
      { title: 'Tests sur produits finis', body: 'Dimensions, couleur, finition de bord et aspect visuel sont contrôlés sur chaque lot.' },
      { title: 'Revue avant expédition', body: 'Un échantillon final est revu par rapport à la spécification de l\'acheteur avant chargement conteneur.' },
    ],
    tests: {
      title: 'Capacité laboratoire interne',
      intro: 'Notre laboratoire couvre les paramètres qui comptent le plus pour les acheteurs projets — densité, dureté, traction, allongement, comportement au feu et vieillissement accéléré. Rapports et données sur demande.',
      items: [
        { title: 'Densité & dureté', body: 'Densité matériau et dureté Shore-A sur chaque lot de production.' },
        { title: 'Traction & allongement', body: 'Comportement en résistance et allongement du caoutchouc fini.' },
        { title: 'Comportement au feu', body: 'Comportement sous chaleur et flamme pour applications sensibles.' },
        { title: 'Vieillissement accéléré', body: 'Performance long terme sous chaleur, UV et humidité.' },
      ],
    },
  },

  contact: {
    pageTitle: 'Lancer une discussion projet',
    pageLede: 'Envoyez l\'application, les quantités et la destination. Notre équipe répond avec prix, délai et notes d\'ingénierie.',
    eyebrow: 'Demander un devis',
    infoEyebrow: 'Joindre l\'équipe',
    formEyebrow: 'Demande projet',
    responseTitle: 'La suite',
    responseSteps: [
      'Un ingénieur examine votre application et votre spécification.',
      'Vous recevez prix, délai et les notes techniques éventuelles.',
      'Des échantillons sont préparés si la spécification doit être validée.',
    ],
    info: {
      title: 'Joindre l\'équipe FEIYU',
      address: 'Adresse',
      phone: 'Téléphone',
      email: 'Email',
      hours: 'Horaires',
      hoursValue: 'Lundi – Vendredi · 09:00 – 18:00 (UTC+8)',
    },
    form: {
      title: 'Demander un devis',
      lede: 'Donnez-nous quelques détails sur votre projet et nous reviendrons vers vous.',
      fields: {
        name: 'Nom complet',
        company: 'Société',
        country: 'Pays / région',
        email: 'Email',
        phone: 'Téléphone (facultatif)',
        product: 'Produit d\'intérêt',
        productPlaceholder: 'Sélectionnez un produit (facultatif)',
        noPreference: 'Pas de préférence / plusieurs produits',
        message: 'Détails du projet',
        messagePlaceholder: 'Application, spécifications cibles, quantité estimée, destination, …',
      },
      validation: {
        nameRequired: 'Veuillez saisir votre nom.',
        companyRequired: 'Veuillez saisir le nom de votre société.',
        emailRequired: 'Veuillez saisir votre email.',
        emailInvalid: 'Veuillez saisir une adresse email valide.',
        messageRequired: 'Veuillez décrire votre projet.',
      },
      submit: 'Envoyer la demande de devis',
      success: {
        title: 'Merci pour votre demande.',
        body: 'Notre équipe a reçu vos informations et reviendra vers vous prochainement. Pour les demandes urgentes, contactez-nous par email ou téléphone.',
      },
    },
  },

  forms: {
    required: 'Obligatoire',
    optional: 'Facultatif',
  },

  quoteForm: {
    eyebrow: 'Demander un devis',
    title: 'Parlez-nous de votre projet',
    lede: 'Partagez quelques détails et notre équipe vous recontactera avec les spécifications, échantillons et options de prix.',
    fields: {
      name: 'Nom complet',
      company: 'Société',
      country: 'Pays / région',
      email: 'E-mail',
      phone: 'Téléphone (facultatif)',
      product: 'Produit concerné',
      message: 'Votre projet',
      messageHelp: 'Indiquez la quantité, les dimensions, l’usage prévu et toute échéance.',
    },
    placeholders: {
      name: 'Votre nom',
      company: 'Nom de la société',
      country: 'ex. France',
      email: 'vous@societe.com',
      phone: '+33 1 23 45 67 89',
      product: 'Sélectionnez un produit (facultatif)',
      message: 'Décrivez volume, dimensions, application, échéances…',
    },
    errors: {
      name: 'Veuillez saisir votre nom.',
      company: 'Veuillez saisir le nom de votre société.',
      country: 'Veuillez saisir votre pays ou région.',
      email: 'Veuillez saisir une adresse e-mail valide.',
      phone: 'Veuillez saisir un numéro de téléphone valide.',
      product: 'Veuillez sélectionner un produit.',
      message: 'Veuillez décrire votre projet.',
      consent: 'Veuillez confirmer que vous acceptez d’être contacté.',
    },
    consent: 'J’accepte d’être contacté(e) par FEIYU INDUSTRIE au sujet de ma demande.',
    consentOptional: 'Facultatif — vos informations servent uniquement à répondre à votre demande.',
    submit: 'Envoyer la demande',
    submitting: 'Envoi…',
    successTitle: 'Merci',
    successBody: 'Votre demande a bien été reçue. Un membre de notre équipe vous contactera prochainement.',
    successRetry: 'Envoyer une autre demande',
    productInterestNone: 'Pas encore décidé',
  },

  footer: {
    tagline: 'Revêtements de sol en caoutchouc techniques pour environnements exigeants — du sport aux aires de jeux, en passant par l\'industrie et l\'acoustique.',
    company: 'Société',
    explore: 'Explorer',
    resources: 'Ressources',
    contact: 'Contact',
    address: 'Adresse',
    rights: 'Tous droits réservés.',
    legal: 'Mentions légales',
    privacy: 'Confidentialité',
    story: 'Notre histoire',
    statement: 'Conçu pour l\'industrie. Pensé pour le partenariat B2B mondial.',
    statementLead: 'Échangez avec notre équipe sur les spécifications, applications et approvisionnement pour votre projet.',
  },

  errors: {
    notFoundTitle: 'Page introuvable',
    notFoundBody: 'La page que vous cherchez n\'existe pas ou a été déplacée.',
    boundaryTitle: 'Une erreur est survenue',
    boundaryBody: 'Veuillez réessayer, ou revenir à l\'accueil.',
    retry: 'Réessayer',
  },

  legal: {
    privacyTitle: 'Politique de confidentialité',
    privacyIntro:
      'Cette page est un placeholder. Une politique de confidentialité complète sera publiée ici avant le lancement. Pour toute question sur la gestion des données personnelles soumises via ce site par FEIYU INDUSTRIE, veuillez nous contacter.',
    items: [
      { title: 'Informations collectées', body: 'Les informations que vous fournissez via le formulaire de devis (nom, société, pays, e-mail, téléphone, détails projet, produit concerné) sont collectées pour répondre à votre demande.' },
      { title: 'Utilisation', body: 'Les informations soumises sont utilisées uniquement pour répondre à votre demande et fournir le devis, les échantillons ou l’assistance technique. Nous ne vendons ni partageons vos données.' },
      { title: 'Conservation', body: 'Les dossiers de demande sont conservés pour une durée raisonnable puis archivés ou supprimés conformément aux réglementations applicables.' },
      { title: 'Contact', body: 'Pour toute demande relative à la confidentialité, utilisez les coordonnées du site. Notre équipe vous répondra.' },
    ],
  },

  specs: {
    material: 'Matériau',
    thickness: 'Épaisseur',
    dimensions: 'Dimensions',
    density: 'Densité',
    hardness: 'Dureté',
    tensile: 'Résistance à la traction',
    fireRating: 'Classement feu',
    application: 'Application',
  },

  variants: {
    colorBlack: 'Noir',
    colorBlue: 'Bleu',
    colorGrey: 'Gris',
    colorRed: 'Rouge',
    colorGreen: 'Vert',
    colorYellow: 'Jaune',
  },

  status: {
    available: 'Disponible',
    comingSoon: 'Bientôt disponible',
  },

  categories: {
    all: 'Toutes les catégories',
    gymFitness: 'Gym & fitness',
    gymFitnessDesc: 'Revêtements haute densité, dalles à backing mousse, options décoratives et rouleaux phoniques pour installations fitness.',
    playground: 'Aire de jeux & loisirs',
    playgroundDesc: 'Dalles de sécurité et produits EPDM pour aires de jeux, maternelles et espaces de loisirs.',
    industrial: 'Industriel & commercial',
    industrialDesc: 'Revêtements durables pour entrepôts, ateliers, sites industriels et intérieurs commerciaux.',
    sports: 'Sport & stands',
    sportsDesc: 'Revêtements pour gymnases, terrains multi-sports, salles de musculation et stands de tir.',
    flooringSystems: 'Acoustique & sous-couche',
    flooringSystemsDesc: 'Rouleaux phoniques, sous-couches gazon et granulés EPDM pour projets acoustiques et paysagers.',
  },

  sections: {
    catalog: 'Le catalogue',
    detail: 'Dossier technique',
    app: 'Environnements',
    service: 'Parcours projet',
    contact: 'Discussion projet',
    quality: 'Ingénierie qualité',
    company: 'Profil d\'entreprise',
  },
};

export default fr;
