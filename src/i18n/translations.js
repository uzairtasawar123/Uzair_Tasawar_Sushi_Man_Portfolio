/**
 * All display copy, in French (primary) and English.
 * Access with the `t('section.key')` helper from `useLanguage()`.
 */

export const translations = {
  fr: {
    meta: {
      langLabel: 'FR',
      switchTo: 'Passer en anglais',
      themeLight: 'Passer en thème clair',
      themeDark: 'Passer en thème sombre',
      menu: 'Menu',
      close: 'Fermer',
      skipToContent: 'Aller au contenu principal',
    },

    nav: {
      home: 'Accueil',
      about: 'À propos',
      specialties: 'Spécialités',
      experience: 'Expérience',
      skills: 'Compétences',
      education: 'Formation',
      contact: 'Contact',
    },

    hero: {
      kicker: 'Commis de cuisine · Sushiman',
      titleLine1: 'La précision',
      titleLine2: 'dans chaque',
      titleLine3: 'bouchée',
      jp: '寿司',
      subtitle:
        'Je prépare sushis, poké bowls, gyozas et donburi chez Côté Sushi à Lyon. Rapide, propre, organisé — du riz assaisonné au dressage final.',
      ctaPrimary: 'Me contacter',
      ctaSecondary: 'Voir mes spécialités',
      availability: 'Actuellement chez Côté Sushi, Lyon',
      scroll: 'Défiler',
      badgeRole: 'Sushiman',
      badgeSince: 'Depuis nov. 2025',
    },

    about: {
      eyebrow: 'À propos',
      title: 'Je me présente',
      lead:
        'Je travaille actuellement chez Côté Sushi, où je prépare des sushis, des poké bowls et d’autres plats selon les commandes.',
      body1:
        'Je m’occupe de la préparation des ingrédients, y compris la découpe des légumes, et je maintiens la propreté et l’hygiène en cuisine. Je suis à l’aise dans un environnement rapide tout en restant organisé et efficace.',
      body2:
        'En parallèle, je poursuis un Master en Data and Intelligence for Smart Systems à l’Université Claude Bernard Lyon 1. Cette double casquette m’apporte de la rigueur, de la méthode et le goût du détail — en cuisine comme ailleurs.',
      quote: 'Le riz d’abord. Tout le reste en découle.',
      cards: {
        precision: {
          title: 'Précision',
          text: 'Découpe régulière, portions constantes, dressage propre à chaque commande.',
        },
        speed: {
          title: 'Rapidité',
          text: 'Service en rush maîtrisé sans perdre en qualité ni en propreté.',
        },
        hygiene: {
          title: 'Hygiène',
          text: 'Respect strict des normes HACCP, poste et matériel toujours nets.',
        },
        team: {
          title: 'Esprit d’équipe',
          text: 'Communication claire en cuisine, entraide pendant les pics d’activité.',
        },
      },
      details: {
        title: 'Informations',
        birth: 'Date de naissance',
        location: 'Localisation',
        role: 'Poste actuel',
        roleValue: 'Commis de cuisine — Côté Sushi Lyon',
        languagesLabel: 'Langues',
      },
    },

    stats: {
      dishes: 'Plats maîtrisés',
      rolls: 'Rouleaux préparés',
      hygiene: 'Normes d’hygiène',
      team: 'Esprit d’équipe',
    },

    specialties: {
      eyebrow: 'Le comptoir',
      title: 'Mes spécialités',
      subtitle: 'Une sélection des plats que je prépare chaque jour, du poisson cru aux plats chauds.',
      filters: {
        all: 'Tout',
        sushi: 'Sushi',
        bowl: 'Bowls',
        chaud: 'Plats chauds',
        base: 'Bases',
      },
      items: {
        california: {
          name: 'California saumon avocat',
          jp: 'カリフォルニア',
          description:
            'Rouleau inversé, riz vinaigré, saumon frais et avocat. Également en version saumon cheese ou avocat cheese.',
        },
        maki: {
          name: 'Maki saumon & thon',
          jp: '巻き寿司',
          description: 'Makis roulés à la feuille de nori, coupe régulière au couteau humide, saumon ou thon.',
        },
        poke: {
          name: 'Poké bowl saumon',
          jp: 'ポキ丼',
          description: 'Base de riz, saumon, légumes frais et sauce — assemblé et dressé à la commande.',
        },
        pokeMaracuja: {
          name: 'Poké saumon maracuja',
          jp: 'パッションフルーツ',
          description: 'Le poké signature : saumon, sauce fruit de la passion, notes sucrées-acidulées.',
        },
        gyoza: {
          name: 'Gyozas',
          jp: '餃子',
          description: 'Cuisson de gyozas poulet, bœuf et végétariens — dorés à la poêle puis vapeur.',
        },
        donburi: {
          name: 'Donburi',
          jp: '丼物',
          description: 'Bols chauds garnis : saumon, poulet croustillant, gyoza, sur riz assaisonné.',
        },
        rice: {
          name: 'Riz à sushi',
          jp: '酢飯',
          description: 'Cuisson à la machine, assaisonnement au vinaigre de riz, refroidissement et texture contrôlés.',
        },
        veggies: {
          name: 'Légumes & salades',
          jp: '野菜',
          description: 'Découpe des légumes et préparation des salades pour le service du jour.',
        },
      },
      ticker: [
        'California saumon avocat',
        'Maki saumon',
        'Maki thon',
        'Saumon cheese',
        'Avocat cheese',
        'Poké saumon',
        'Poké poulet',
        'Poké végétarien',
        'Poké saumon maracuja',
        'Gyoza poulet',
        'Gyoza bœuf',
        'Gyoza végétarien',
        'Donburi saumon',
        'Donburi poulet croustillant',
        'Riz vinaigré',
      ],
    },

    experience: {
      eyebrow: 'Parcours',
      title: 'Expérience professionnelle',
      subtitle: 'En cuisine, au poste sushi et poké.',
      present: 'En cours',
      current: 'Poste actuel',
      viewMap: 'Voir sur la carte',
      jobs: {
        coteSushi: {
          role: 'Commis de cuisine',
          company: 'Côté Sushi — Lyon, France',
          period: '01/11/2025 — En cours',
          summary:
            'Préparation complète du poste sushi et poké dans un service rapide, avec respect strict des normes d’hygiène.',
          tasks: [
            'Préparation de différents sushis (California saumon avocat, saumon cheese, maki saumon, thon, avocat cheese, etc.).',
            'Préparation de différents poké bowls (saumon, poulet, végétarien, saumon maracuja, etc.).',
            'Cuisson de divers gyozas (poulet, bœuf, végétarien).',
            'Préparation de plats donburi (saumon, poulet croustillant, gyoza, etc.).',
            'Cuisson et assaisonnement du riz à l’aide d’une machine, avec ajout de vinaigre.',
            'Préparation des légumes et des salades pour le service.',
            'Nettoyage de la vaisselle et respect strict des normes d’hygiène.',
            'Travail en équipe dans un environnement rapide et dynamique.',
          ],
        },
      },
    },

    skills: {
      eyebrow: 'Savoir-faire',
      title: 'Compétences',
      subtitle: 'Ce que je maîtrise au poste, et les langues que je parle.',
      craftTitle: 'En cuisine',
      languagesTitle: 'Langues',
      toolsTitle: 'Poste & matériel',
      items: {
        sushiRolling: 'Roulage sushi & maki',
        knifeWork: 'Travail du couteau',
        riceCooking: 'Cuisson & assaisonnement du riz',
        pokeAssembly: 'Assemblage poké bowls',
        hygiene: 'Hygiène & HACCP',
        speed: 'Rapidité en rush',
        teamwork: 'Travail en équipe',
        organisation: 'Organisation du poste',
      },
      langs: {
        urdu: 'Ourdou — langue maternelle',
        english: 'Anglais — courant',
        french: 'Français — professionnel',
        punjabi: 'Pendjabi — langue maternelle',
      },
      tools: [
        'Makisu (natte à rouler)',
        'Couteau yanagiba',
        'Machine à riz',
        'Vinaigre de riz',
        'Feuilles de nori',
        'Poêle à gyoza',
        'Mise en place',
        'Plonge & nettoyage',
      ],
    },

    education: {
      eyebrow: 'Formation',
      title: 'Éducation et formation',
      subtitle: 'Un parcours en informatique et en data, à côté de la cuisine.',
      ongoing: 'En cours',
      items: {
        master: {
          degree: 'Master Data and Intelligence for Smart Systems',
          school: 'Université Claude Bernard Lyon 1',
          location: 'Villeurbanne, France',
          period: '08/09/2025 — En cours',
          field: 'Data & Intelligence Artificielle',
        },
        bachelor: {
          degree: 'Bachelor of Computer Science',
          school: 'University of Engineering and Technology (UET), Lahore',
          location: 'Lahore, Pakistan',
          period: '15/10/2019 — 25/05/2023',
          field: 'Computer Science',
        },
      },
    },

    contact: {
      eyebrow: 'Contact',
      title: 'Travaillons ensemble',
      subtitle: 'Disponible pour échanger — appel, WhatsApp ou e-mail, au choix.',
      phone: 'Téléphone',
      whatsapp: 'WhatsApp',
      email: 'E-mail',
      location: 'Localisation',
      copy: 'Copier',
      copied: 'Copié !',
      call: 'Appeler',
      write: 'Écrire',
      chat: 'Discuter',
      formTitle: 'Envoyer un message',
      formName: 'Votre nom',
      formEmail: 'Votre e-mail',
      formMessage: 'Votre message',
      formNamePlaceholder: 'Jean Dupont',
      formEmailPlaceholder: 'jean.dupont@exemple.fr',
      formMessagePlaceholder: 'Bonjour Uzair, …',
      formSubmit: 'Envoyer le message',
      formNote: 'Ce bouton ouvre votre application e-mail avec le message pré-rempli.',
      formErrorName: 'Merci d’indiquer votre nom.',
      formErrorEmail: 'Merci d’indiquer une adresse e-mail valide.',
      formErrorMessage: 'Votre message est un peu court.',
      formSuccess: 'Votre application e-mail vient de s’ouvrir. À très vite !',
    },

    footer: {
      tagline: 'Sushiman & commis de cuisine à Lyon',
      rights: 'Tous droits réservés.',
      builtWith: 'Site réalisé avec React & Tailwind CSS',
      backToTop: 'Haut de page',
    },
  },

  en: {
    meta: {
      langLabel: 'EN',
      switchTo: 'Switch to French',
      themeLight: 'Switch to light theme',
      themeDark: 'Switch to dark theme',
      menu: 'Menu',
      close: 'Close',
      skipToContent: 'Skip to main content',
    },

    nav: {
      home: 'Home',
      about: 'About',
      specialties: 'Specialties',
      experience: 'Experience',
      skills: 'Skills',
      education: 'Education',
      contact: 'Contact',
    },

    hero: {
      kicker: 'Kitchen Commis · Sushi Chef',
      titleLine1: 'Precision',
      titleLine2: 'in every',
      titleLine3: 'single bite',
      jp: '寿司',
      subtitle:
        'I prepare sushi, poké bowls, gyoza and donburi at Côté Sushi in Lyon. Fast, clean, organised — from seasoned rice to the final plating.',
      ctaPrimary: 'Get in touch',
      ctaSecondary: 'See my specialties',
      availability: 'Currently at Côté Sushi, Lyon',
      scroll: 'Scroll',
      badgeRole: 'Sushi Chef',
      badgeSince: 'Since Nov. 2025',
    },

    about: {
      eyebrow: 'About',
      title: 'A little about me',
      lead:
        'I currently work at Côté Sushi, where I prepare sushi, poké bowls and other dishes to order.',
      body1:
        'I handle ingredient prep, including vegetable cutting, and keep the kitchen clean and hygienic. I am comfortable in a fast-paced environment while staying organised and efficient.',
      body2:
        'Alongside this, I am studying for a Master’s in Data and Intelligence for Smart Systems at Université Claude Bernard Lyon 1. That mix gives me method, rigour and an eye for detail — in the kitchen and beyond.',
      quote: 'Rice first. Everything else follows.',
      cards: {
        precision: {
          title: 'Precision',
          text: 'Even cuts, consistent portions and clean plating on every single order.',
        },
        speed: {
          title: 'Speed',
          text: 'Rush service handled without losing quality or cleanliness.',
        },
        hygiene: {
          title: 'Hygiene',
          text: 'Strict HACCP standards, station and equipment always spotless.',
        },
        team: {
          title: 'Teamwork',
          text: 'Clear communication on the line and support during peak hours.',
        },
      },
      details: {
        title: 'Details',
        birth: 'Date of birth',
        location: 'Location',
        role: 'Current role',
        roleValue: 'Kitchen Commis — Côté Sushi Lyon',
        languagesLabel: 'Languages',
      },
    },

    stats: {
      dishes: 'Dishes mastered',
      rolls: 'Rolls prepared',
      hygiene: 'Hygiene standards',
      team: 'Team player',
    },

    specialties: {
      eyebrow: 'The counter',
      title: 'My specialties',
      subtitle: 'A selection of what I prepare every day, from raw fish to hot dishes.',
      filters: {
        all: 'All',
        sushi: 'Sushi',
        bowl: 'Bowls',
        chaud: 'Hot dishes',
        base: 'Basics',
      },
      items: {
        california: {
          name: 'California salmon avocado',
          jp: 'カリフォルニア',
          description:
            'Inside-out roll with seasoned rice, fresh salmon and avocado. Also made as salmon cheese or avocado cheese.',
        },
        maki: {
          name: 'Salmon & tuna maki',
          jp: '巻き寿司',
          description: 'Nori-rolled maki, cut evenly with a damp blade, salmon or tuna.',
        },
        poke: {
          name: 'Salmon poké bowl',
          jp: 'ポキ丼',
          description: 'Rice base, salmon, fresh vegetables and sauce — assembled and plated to order.',
        },
        pokeMaracuja: {
          name: 'Salmon maracuja poké',
          jp: 'パッションフルーツ',
          description: 'The signature poké: salmon with passion-fruit sauce, sweet and tangy.',
        },
        gyoza: {
          name: 'Gyoza',
          jp: '餃子',
          description: 'Chicken, beef and vegetarian gyoza — pan-seared golden, then steamed.',
        },
        donburi: {
          name: 'Donburi',
          jp: '丼物',
          description: 'Warm rice bowls topped with salmon, crispy chicken or gyoza.',
        },
        rice: {
          name: 'Sushi rice',
          jp: '酢飯',
          description: 'Machine-cooked, seasoned with rice vinegar, cooled to a controlled texture.',
        },
        veggies: {
          name: 'Vegetables & salads',
          jp: '野菜',
          description: 'Cutting vegetables and prepping the salads for the day’s service.',
        },
      },
      ticker: [
        'California salmon avocado',
        'Salmon maki',
        'Tuna maki',
        'Salmon cheese',
        'Avocado cheese',
        'Salmon poké',
        'Chicken poké',
        'Vegetarian poké',
        'Salmon maracuja poké',
        'Chicken gyoza',
        'Beef gyoza',
        'Vegetarian gyoza',
        'Salmon donburi',
        'Crispy chicken donburi',
        'Seasoned rice',
      ],
    },

    experience: {
      eyebrow: 'Career',
      title: 'Work experience',
      subtitle: 'On the line, at the sushi and poké station.',
      present: 'Present',
      current: 'Current role',
      viewMap: 'View on map',
      jobs: {
        coteSushi: {
          role: 'Kitchen Commis',
          company: 'Côté Sushi — Lyon, France',
          period: '01/11/2025 — Present',
          summary:
            'Full ownership of the sushi and poké station during fast service, with strict hygiene standards.',
          tasks: [
            'Preparing a range of sushi (California salmon avocado, salmon cheese, salmon maki, tuna, avocado cheese, etc.).',
            'Preparing a range of poké bowls (salmon, chicken, vegetarian, salmon maracuja, etc.).',
            'Cooking various gyoza (chicken, beef, vegetarian).',
            'Preparing donburi dishes (salmon, crispy chicken, gyoza, etc.).',
            'Cooking and seasoning rice with a rice machine, adding vinegar.',
            'Prepping vegetables and salads for service.',
            'Washing dishes and following strict hygiene standards.',
            'Working as a team in a fast, dynamic environment.',
          ],
        },
      },
    },

    skills: {
      eyebrow: 'Craft',
      title: 'Skills',
      subtitle: 'What I handle on the station, and the languages I speak.',
      craftTitle: 'In the kitchen',
      languagesTitle: 'Languages',
      toolsTitle: 'Station & tools',
      items: {
        sushiRolling: 'Sushi & maki rolling',
        knifeWork: 'Knife work',
        riceCooking: 'Rice cooking & seasoning',
        pokeAssembly: 'Poké bowl assembly',
        hygiene: 'Hygiene & HACCP',
        speed: 'Speed under rush',
        teamwork: 'Teamwork',
        organisation: 'Station organisation',
      },
      langs: {
        urdu: 'Urdu — native',
        english: 'English — fluent',
        french: 'French — professional',
        punjabi: 'Punjabi — native',
      },
      tools: [
        'Makisu (rolling mat)',
        'Yanagiba knife',
        'Rice machine',
        'Rice vinegar',
        'Nori sheets',
        'Gyoza pan',
        'Mise en place',
        'Dishwashing & cleaning',
      ],
    },

    education: {
      eyebrow: 'Education',
      title: 'Education & training',
      subtitle: 'A computer science and data background alongside the kitchen.',
      ongoing: 'Ongoing',
      items: {
        master: {
          degree: 'MSc Data and Intelligence for Smart Systems',
          school: 'Université Claude Bernard Lyon 1',
          location: 'Villeurbanne, France',
          period: '08/09/2025 — Present',
          field: 'Data & Artificial Intelligence',
        },
        bachelor: {
          degree: 'Bachelor of Computer Science',
          school: 'University of Engineering and Technology (UET), Lahore',
          location: 'Lahore, Pakistan',
          period: '15/10/2019 — 25/05/2023',
          field: 'Computer Science',
        },
      },
    },

    contact: {
      eyebrow: 'Contact',
      title: 'Let’s work together',
      subtitle: 'Happy to talk — call, WhatsApp or email, whichever suits you.',
      phone: 'Phone',
      whatsapp: 'WhatsApp',
      email: 'Email',
      location: 'Location',
      copy: 'Copy',
      copied: 'Copied!',
      call: 'Call',
      write: 'Write',
      chat: 'Chat',
      formTitle: 'Send a message',
      formName: 'Your name',
      formEmail: 'Your email',
      formMessage: 'Your message',
      formNamePlaceholder: 'Jane Doe',
      formEmailPlaceholder: 'jane.doe@example.com',
      formMessagePlaceholder: 'Hi Uzair, …',
      formSubmit: 'Send message',
      formNote: 'This button opens your email app with the message pre-filled.',
      formErrorName: 'Please enter your name.',
      formErrorEmail: 'Please enter a valid email address.',
      formErrorMessage: 'Your message is a little short.',
      formSuccess: 'Your email app just opened. Talk soon!',
    },

    footer: {
      tagline: 'Sushi chef & kitchen commis in Lyon',
      rights: 'All rights reserved.',
      builtWith: 'Built with React & Tailwind CSS',
      backToTop: 'Back to top',
    },
  },
}
