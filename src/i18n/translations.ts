import type { Language } from '../utils/allocation';

export interface TranslationSchema {
  nav: {
    brand: string;
    maisonFormats: string;
    estates: string;
    aopBenefits: string;
    allocationContact: string;
    menuOpenLabel: string;
    menuCloseLabel: string;
    langLabelFr: string;
    langLabelEn: string;
  };
  hero: {
    kicker: string;
    headline: string;
    subtitle: string;
    ctaFormats: string;
    ctaAllocation: string;
    imageAlt: string;
    labelImageAlt: string;
    labelCaption: string;
    traceabilityTitle: string;
    traceabilityItems: {
      label: string;
      value: string;
    }[];
  };
  formats: {
    sectionKicker: string;
    sectionTitle: string;
    sectionSubtitle: string;
    vatNote: string;
    reserveCta: string;
    items: {
      id: '500ml' | '1l';
      name: string;
      volume: string;
      price: string;
      specLine: string;
      description: string;
      usageNote: string;
      image: string;
      imageAlt: string;
    }[];
  };
  estates: {
    sectionKicker: string;
    sectionTitle: string;
    sectionIntro: string;
    imageAlt: string;
    imageCaption: string;
    pillars: {
      index: string;
      title: string;
      description: string;
    }[];
  };
  aop: {
    sectionKicker: string;
    sectionTitle: string;
    pdoHeading: string;
    pdoBody1: string;
    pdoBody2: string;
    sensoryNotesLabel: string;
    sensoryNotes: {
      label: string;
      value: string;
    }[];
    benefitsTitle: string;
    benefits: {
      index: string;
      title: string;
      metric: string;
      description: string;
    }[];
  };
  allocation: {
    sectionKicker: string;
    sectionTitle: string;
    sectionIntro: string;
    privateTitle: string;
    privateLead: string;
    formatLabel: string;
    formatOptions: {
      value: '500ml' | '1l' | 'mixte';
      label: string;
      sublabel: string;
    }[];
    quantity500Label: string;
    quantity1000Label: string;
    decreaseQty: string;
    increaseQty: string;
    deliveryLabel: string;
    deliveryOptions: {
      value: 'lausanne' | 'shipping';
      label: string;
      detail: string;
    }[];
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    notesLabel: string;
    notesPlaceholder: string;
    totalLabel: string;
    totalSubnote: string;
    submitCta: string;
    summaryTitle: string;
    summaryReferenceLabel: string;
    summaryLead: string;
    openEmailCta: string;
    copySummaryCta: string;
    copiedFeedback: string;
    editRequestCta: string;
    tradeKicker: string;
    tradeTitle: string;
    tradeLead: string;
    tradePoints: string[];
    tradeContactLabel: string;
    tradeEmailSubject: string;
  };
  footer: {
    storageTitle: string;
    storageText: string;
    legalLine: string;
    contactLabel: string;
    copyright: string;
    originLine: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationSchema> = {
  fr: {
    nav: {
      brand: 'ELAIOS — KALAMATA',
      maisonFormats: 'La Maison & Formats',
      estates: 'Nos Domaines',
      aopBenefits: "L'AOP & Bienfaits",
      allocationContact: 'Allocation & Contact',
      menuOpenLabel: 'Ouvrir le menu de navigation',
      menuCloseLabel: 'Fermer le menu de navigation',
      langLabelFr: 'Basculer en français',
      langLabelEn: 'Switch to English',
    },
    hero: {
      kicker: 'Maison Suisse · Terroir de Messénie',
      headline: "L'Or Vert de Messénie, sélectionné à la source.",
      subtitle:
        "Huile d'olive vierge extra AOP Kalamata non coupée, issue exclusivement de la variété Koroneiki et importée directement en Suisse en quantités limitées.",
      ctaFormats: 'Découvrir les formats',
      ctaAllocation: 'Demander une allocation',
      imageAlt: 'Oliveraie en terrasses face à la mer en Messénie, Péloponnèse',
      labelImageAlt: "Étiquette officielle ELAIOS Kalamata Huile d'Olive Vierge Extra AOP",
      labelCaption: 'Étiquette · Lot L2601',
      traceabilityTitle: 'Traçabilité du Millésime',
      traceabilityItems: [
        { label: 'Millésime', value: '2026/2027' },
        { label: 'Lot', value: 'L2601' },
        { label: 'Variété', value: '100 % Koroneiki' },
        { label: 'Extraction', value: 'À froid (< 27 °C)' },
        { label: 'Origine', value: 'Messénie, Grèce' },
      ],
    },
    formats: {
      sectionKicker: 'La Maison & Formats',
      sectionTitle: 'Deux flacons, une seule récolte',
      sectionSubtitle:
        "Conditionnée en verre teinté protecteur pour préserver la vivacité des polyphénols et des arômes herbacés jusqu'à la dernière goutte.",
      vatNote: 'TTC',
      reserveCta: 'Réserver ce format',
      items: [
        {
          id: '500ml',
          name: 'Le Flacon Dégustation',
          volume: '500 ml',
          price: '18.90 CHF',
          specLine: 'Verre teinté anti-UV · Bouchon verseur anti-remplissage',
          description:
            "Pensé pour la table, l'assaisonnement à cru et les attentions gastronomiques. Son bec verseur de précision préserve l'huile de l'oxydation à chaque service.",
          usageNote: 'Idéal à cru sur légumes rôtis, poissons blancs et pains au levain',
          image: '/src/assets/images/bottle_elaios_500ml_1796821283975.jpg',
          imageAlt: "Flacon ELAIOS 500 ml en verre vert foncé avec bouchon verseur doré",
        },
        {
          id: '1l',
          name: 'Le Flacon Cuisine & Fidélité',
          volume: '1 L',
          price: '32.90 CHF',
          specLine: 'Verre teinté anti-UV · Fermeture hermétique dorée',
          description:
            'Format généreux destiné aux amateurs quotidiens et aux passionnés de cuisine méditerranéenne exigeants sur la pureté et la provenance.',
          usageNote: 'Recommandé pour les cuissons douces et les préparations quotidiennes',
          image: '/src/assets/images/bottle_elaios_1000ml_1796821283321.jpg',
          imageAlt: 'Flacon ELAIOS 1 litre en verre vert foncé et coupelle de dégustation',
        },
      ],
    },
    estates: {
      sectionKicker: 'Nos Domaines Partenaires',
      sectionTitle: 'Deux à trois oliveraies familiales, jamais davantage',
      sectionIntro:
        "ELAIOS refuse l'anonymat des huiles de négoce. Nous collaborons directement avec des familles oléicoles établies sur les coteaux calcaires de Messénie, liées par un cahier des charges exigeant.",
      imageAlt: 'Récolte manuelle des olives Koroneiki en paniers tressés en Messénie',
      imageCaption: 'Cueillette à la main à maturité précoce, coteaux de Messénie',
      pillars: [
        {
          index: '01',
          title: 'Sélection stricte (2 à 3 domaines)',
          description:
            "Nous travaillons en direct avec seulement deux à trois domaines familiaux choisis en Messénie pour la pureté de leurs terroirs et le respect séculaire de l'arbre.",
        },
        {
          index: '02',
          title: 'Zéro mélange industriel',
          description:
            "Contrairement aux huiles de grande distribution issues d'assemblages anonymes de plusieurs régions, chaque lot ELAIOS provient exclusivement d'oliveraies identifiées.",
        },
        {
          index: '03',
          title: 'Récolte manuelle & pressage immédiat',
          description:
            'Les olives sont cueillies à la main à maturité optimale puis pressées le jour même au moulin local, à froid (< 27 °C), pour préserver toute leur fraîcheur aromatique.',
        },
      ],
    },
    aop: {
      sectionKicker: "L'AOP & Bienfaits",
      sectionTitle: "Appellation d'Origine Protégée Kalamata",
      pdoHeading: 'Un microclimat marin et montagneux unique au sud du Péloponnèse',
      pdoBody1:
        "Protégée par les contreforts du Taygète et caressée par les brises du golfe de Messénie, l'aire AOP Kalamata réunit ensoleillement généreux, sols pierreux drainants et nuits tempérées.",
      pdoBody2:
        "La variété reine Koroneiki — de petits fruits d'une densité aromatique remarquable — y développe un fruité vert intense aux notes d'herbe fraîchement coupée, de feuille de tomate et d'amande verte, prolongé par une finale délicatement poivrée.",
      sensoryNotesLabel: 'Profil sensoriel du Lot L2601',
      sensoryNotes: [
        { label: 'Nez', value: 'Herbe coupée · Feuille de tomate' },
        { label: 'Bouche', value: 'Amande verte · Artichaut cru' },
        { label: 'Finale', value: 'Ardence nette et poivrée' },
      ],
      benefitsTitle: 'Bienfaits nutritionnels de la Koroneiki',
      benefits: [
        {
          index: 'I',
          title: 'Haute teneur en polyphénols',
          metric: 'Antioxydants naturels',
          description:
            'Ces composés phénoliques naturels sont responsables de la légère ardence en gorge — signature authentique d’une huile fraîche — et contribuent à la protection cellulaire.',
        },
        {
          index: 'II',
          title: 'Richesse en acide oléique (Oméga-9)',
          metric: 'Acides gras mono-insaturés',
          description:
            "La variété Koroneiki se distingue par une proportion élevée d'acide oléique, reconnu pour son rôle bénéfique dans l'équilibre cardiovasculaire.",
        },
        {
          index: 'III',
          title: 'Stabilité & pureté',
          metric: 'Vitamine E naturelle',
          description:
            'Naturellement riche en tocophérols (vitamine E), ELAIOS offre une excellente stabilité à cru comme en cuisson douce sans altérer ses qualités nutritives.',
        },
      ],
    },
    allocation: {
      sectionKicker: 'Allocation & Contact',
      sectionTitle: 'Allocation Privée — Millésime 2026/2027',
      sectionIntro:
        "ELAIOS ne fonctionne pas comme une boutique en ligne traditionnelle. Chaque allocation est préparée sur demande depuis Lausanne, avec remise en main propre ou expédition postale sécurisée en Suisse.",
      privateTitle: 'Particuliers · Demande d’allocation',
      privateLead:
        'Composez votre allocation ci-dessous pour générer un récapitulatif précis et ouvrir votre demande directe.',
      formatLabel: 'Format souhaité',
      formatOptions: [
        { value: '500ml', label: 'Flacon Dégustation 500 ml', sublabel: '18.90 CHF TTC' },
        { value: '1l', label: 'Flacon Cuisine & Fidélité 1 L', sublabel: '32.90 CHF TTC' },
        { value: 'mixte', label: 'Allocation Mixte (500 ml + 1 L)', sublabel: 'Sur mesure' },
      ],
      quantity500Label: 'Quantité — 500 ml',
      quantity1000Label: 'Quantité — 1 L',
      decreaseQty: 'Diminuer la quantité',
      increaseQty: 'Augmenter la quantité',
      deliveryLabel: 'Mode de remise en Suisse',
      deliveryOptions: [
        {
          value: 'lausanne',
          label: 'Retrait à Lausanne',
          detail: 'Remise sur rendez-vous (CH-1000)',
        },
        {
          value: 'shipping',
          label: 'Livraison Suisse',
          detail: 'Envoi postal sécurisé protégé',
        },
      ],
      nameLabel: 'Nom complet',
      namePlaceholder: 'Ex. Claire Delacroix',
      emailLabel: 'Adresse e-mail',
      emailPlaceholder: 'claire@exemple.ch',
      notesLabel: 'Précisions éventuelles (facultatif)',
      notesPlaceholder: 'Adresse postale, disponibilités pour le retrait, demande de coffret...',
      totalLabel: 'Estimation de votre allocation',
      totalSubnote: 'Prix TTC · Règlement précisé lors de la confirmation',
      submitCta: 'Préparer ma demande d’allocation',
      summaryTitle: 'Récapitulatif prêt à transmettre',
      summaryReferenceLabel: 'Référence',
      summaryLead:
        'Votre demande a été mise en forme. Envoyez-la directement via votre messagerie ou copiez le récapitulatif ci-dessous.',
      openEmailCta: 'Ouvrir l’e-mail pré-rempli (bonjour@elaios.ch)',
      copySummaryCta: 'Copier le récapitulatif',
      copiedFeedback: 'Récapitulatif copié',
      editRequestCta: 'Modifier ma sélection',
      tradeKicker: 'B2B · Suisse',
      tradeTitle: 'Épiceries fines, Restaurateurs & Cadeaux d’affaires',
      tradeLead:
        'Nous accompagnons une sélection de tables gastronomiques, d’épiceries spécialisées et d’entreprises suisses à la recherche de cadeaux clients authentiques et traçables.',
      tradePoints: [
        'Fiche technique et certificat d’analyse du Lot L2601 sur demande',
        'Conditionnements adaptés à la restauration et aux coffrets d’entreprise',
        'Approvisionnement régulier garanti sur le millésime 2026/2027',
      ],
      tradeContactLabel: 'Contacter le pôle partenaires',
      tradeEmailSubject: 'Demande professionnelle ELAIOS — Fiche technique & Conditions (Lot L2601)',
    },
    footer: {
      storageTitle: 'Conseil de conservation',
      storageText:
        "Conserver à l'abri de la lumière et de la chaleur (idéalement entre 14 °C et 18 °C). Bien refermer le flacon après chaque usage.",
      legalLine: 'ELAIOS — Importation & Distribution Suisse · CH-1000 Lausanne, Suisse',
      contactLabel: 'Contact :',
      copyright: '© 2026 ELAIOS',
      originLine: 'Lot L2601 · Messénie, Grèce · Lausanne, Suisse',
    },
  },
  en: {
    nav: {
      brand: 'ELAIOS — KALAMATA',
      maisonFormats: 'House & Formats',
      estates: 'Our Estates',
      aopBenefits: 'PDO & Benefits',
      allocationContact: 'Allocation & Contact',
      menuOpenLabel: 'Open navigation menu',
      menuCloseLabel: 'Close navigation menu',
      langLabelFr: 'Switch to French',
      langLabelEn: 'Switch to English',
    },
    hero: {
      kicker: 'Swiss House · Messenia Terroir',
      headline: 'The Green Gold of Messenia, Selected at the Source.',
      subtitle:
        'Uncut Kalamata PDO extra virgin olive oil, pressed exclusively from Koroneiki olives and imported directly into Switzerland in strictly limited quantities.',
      ctaFormats: 'Explore the formats',
      ctaAllocation: 'Request an allocation',
      imageAlt: 'Terraced olive grove overlooking the sea in Messenia, Peloponnese',
      labelImageAlt: 'Official ELAIOS Kalamata PDO Extra Virgin Olive Oil label',
      labelCaption: 'Label · Batch L2601',
      traceabilityTitle: 'Vintage Traceability',
      traceabilityItems: [
        { label: 'Vintage', value: '2026/2027' },
        { label: 'Batch', value: 'L2601' },
        { label: 'Cultivar', value: '100% Koroneiki' },
        { label: 'Extraction', value: 'Cold pressed (< 27 °C)' },
        { label: 'Origin', value: 'Messenia, Greece' },
      ],
    },
    formats: {
      sectionKicker: 'House & Formats',
      sectionTitle: 'Two bottles, one single harvest',
      sectionSubtitle:
        'Bottled in protective UV-tinted dark green glass to preserve vibrant polyphenols and green herbaceous aromas until the final drop.',
      vatNote: 'incl. VAT',
      reserveCta: 'Reserve this format',
      items: [
        {
          id: '500ml',
          name: 'The Tasting Bottle',
          volume: '500 ml',
          price: '18.90 CHF',
          specLine: 'UV-tinted glass · Non-refillable precision pourer',
          description:
            'Designed for the dining table, raw finishing, and gastronomic gifting. Its precision pourer protects the oil from oxidation with every pour.',
          usageNote: 'Ideal raw over roasted vegetables, line-caught fish, and sourdough',
          image: '/src/assets/images/bottle_elaios_500ml_1796821283975.jpg',
          imageAlt: 'ELAIOS 500 ml dark green glass bottle with brushed gold pourer cap',
        },
        {
          id: '1l',
          name: 'The Kitchen & Loyalty Bottle',
          volume: '1 L',
          price: '32.90 CHF',
          specLine: 'UV-tinted glass · Hermetic antique gold closure',
          description:
            'A generous format crafted for daily aficionados and Mediterranean cooking enthusiasts who refuse compromise on purity and provenance.',
          usageNote: 'Recommended for gentle cooking and daily Mediterranean cuisine',
          image: '/src/assets/images/bottle_elaios_1000ml_1796821283321.jpg',
          imageAlt: 'ELAIOS 1 liter dark green glass bottle beside a ceramic tasting bowl',
        },
      ],
    },
    estates: {
      sectionKicker: 'Our Partner Estates',
      sectionTitle: 'Two to three family groves, never more',
      sectionIntro:
        'ELAIOS rejects the anonymity of industrial bulk blending. We partner directly with long-established family olive growers on the limestone slopes of Messenia under an uncompromising charter.',
      imageAlt: 'Hand harvesting green Koroneiki olives into woven baskets in Messenia',
      imageCaption: 'Early-harvest hand picking on limestone terraces, Messenia',
      pillars: [
        {
          index: '01',
          title: 'Strict selection (2 to 3 estates)',
          description:
            'We work directly with only two to three family-owned estates chosen across Messenia for the purity of their micro-terroirs and enduring respect for ancient trees.',
        },
        {
          index: '02',
          title: 'Zero industrial blending',
          description:
            'Unlike supermarket oils assembled anonymously from multiple regions, every ELAIOS batch is traced to identified single-origin groves.',
        },
        {
          index: '03',
          title: 'Hand harvest & immediate pressing',
          description:
            'Olives are picked by hand at peak aromatic ripeness and cold-extracted (< 27 °C) the very same day at the local mill to lock in vibrant freshness.',
        },
      ],
    },
    aop: {
      sectionKicker: 'PDO & Benefits',
      sectionTitle: 'Kalamata Protected Designation of Origin',
      pdoHeading: 'A singular marine and mountain microclimate in the southern Peloponnese',
      pdoBody1:
        'Sheltered by the Taygetos mountains and tempered by breezes off the Messenian Gulf, the Kalamata PDO zone unites abundant sunshine, well-drained limestone soils, and mild coastal nights.',
      pdoBody2:
        'The prized Koroneiki cultivar — tiny olives of remarkable aromatic concentration — yields an intense green fruitiness evoking freshly cut grass, tomato leaf, and green almond, ending on a clean peppery finish.',
      sensoryNotesLabel: 'Tasting profile · Batch L2601',
      sensoryNotes: [
        { label: 'Aroma', value: 'Cut grass · Tomato leaf' },
        { label: 'Palate', value: 'Green almond · Raw artichoke' },
        { label: 'Finish', value: 'Crisp, lively pepperiness' },
      ],
      benefitsTitle: 'Nutritional richness of the Koroneiki olive',
      benefits: [
        {
          index: 'I',
          title: 'High polyphenol density',
          metric: 'Natural antioxidants',
          description:
            'Naturally occurring phenolic compounds create that characteristic throat pepperiness — the unmistakable hallmark of fresh extra virgin oil — while supporting cellular protection.',
        },
        {
          index: 'II',
          title: 'Rich in oleic acid (Omega-9)',
          metric: 'Monounsaturated fatty acids',
          description:
            'The Koroneiki variety is naturally distinguished by a high proportion of oleic acid, prized for supporting balanced cardiovascular health.',
        },
        {
          index: 'III',
          title: 'Stability & purity',
          metric: 'Natural Vitamin E',
          description:
            'Naturally abundant in tocopherols (vitamin E), ELAIOS delivers remarkable oxidative stability whether enjoyed raw or in gentle cooking.',
        },
      ],
    },
    allocation: {
      sectionKicker: 'Allocation & Contact',
      sectionTitle: 'Private Allocation — 2026/2027 Harvest',
      sectionIntro:
        'ELAIOS operates outside conventional e-commerce. Every private allocation is prepared to order in Switzerland, available for personal handover in Lausanne or insured Swiss postal delivery.',
      privateTitle: 'Private Clients · Allocation Request',
      privateLead:
        'Select your preferred bottles below to generate a clear allocation summary and open your pre-filled reservation.',
      formatLabel: 'Preferred format',
      formatOptions: [
        { value: '500ml', label: 'Tasting Bottle 500 ml', sublabel: '18.90 CHF incl. VAT' },
        { value: '1l', label: 'Kitchen & Loyalty Bottle 1 L', sublabel: '32.90 CHF incl. VAT' },
        { value: 'mixte', label: 'Mixed Allocation (500 ml + 1 L)', sublabel: 'Custom pairing' },
      ],
      quantity500Label: 'Quantity — 500 ml',
      quantity1000Label: 'Quantity — 1 L',
      decreaseQty: 'Decrease quantity',
      increaseQty: 'Increase quantity',
      deliveryLabel: 'Handover method in Switzerland',
      deliveryOptions: [
        {
          value: 'lausanne',
          label: 'Lausanne Pickup',
          detail: 'By appointment (CH-1000)',
        },
        {
          value: 'shipping',
          label: 'Swiss Delivery',
          detail: 'Insured protective parcel post',
        },
      ],
      nameLabel: 'Full name',
      namePlaceholder: 'e.g. Claire Delacroix',
      emailLabel: 'Email address',
      emailPlaceholder: 'claire@example.ch',
      notesLabel: 'Additional notes (optional)',
      notesPlaceholder: 'Postal address, preferred pickup window, gift request...',
      totalLabel: 'Estimated allocation total',
      totalSubnote: 'Incl. VAT · Payment instructions sent upon confirmation',
      submitCta: 'Prepare allocation request',
      summaryTitle: 'Allocation summary ready to send',
      summaryReferenceLabel: 'Reference',
      summaryLead:
        'Your request is formatted below. Open your email client to send it directly or copy the summary.',
      openEmailCta: 'Open pre-filled email (bonjour@elaios.ch)',
      copySummaryCta: 'Copy summary',
      copiedFeedback: 'Summary copied',
      editRequestCta: 'Edit selection',
      tradeKicker: 'B2B · Switzerland',
      tradeTitle: 'Fine Grocers, Chefs & Corporate Gifting',
      tradeLead:
        'We supply a curated circle of Swiss restaurants, gourmet delicatessens, and executive teams seeking authentic, single-origin corporate gifts.',
      tradePoints: [
        'Batch L2601 technical sheet and lab analysis available on request',
        'Dedicated hospitality and bespoke corporate gifting formats',
        'Guaranteed seasonal allocation throughout the 2026/2027 vintage',
      ],
      tradeContactLabel: 'Contact trade desk',
      tradeEmailSubject: 'ELAIOS Trade Inquiry — Technical Sheet & Conditions (Batch L2601)',
    },
    footer: {
      storageTitle: 'Storage advisory',
      storageText:
        'Store away from direct light and heat (ideally between 14 °C and 18 °C). Reseal the bottle tightly after each use.',
      legalLine: 'ELAIOS — Swiss Import & Distribution · CH-1000 Lausanne, Switzerland',
      contactLabel: 'Contact:',
      copyright: '© 2026 ELAIOS',
      originLine: 'Batch L2601 · Messenia, Greece · Lausanne, Switzerland',
    },
  },
};
