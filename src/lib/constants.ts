export const PRACTITIONER = {
  name: "Myriam Amarir",
  title: "Ostéopathe D.O.",
  languages: ["Français", "Arabe"],
  payment: ["Espèces", "Chèques"],
  instagram: "@mylittleosteopathe",
  instagramUrl: "https://www.instagram.com/mylittleosteopathe",
  phone: "07 83 93 07 58",
  phoneHref: "tel:+33783930758",
  doctolibUrl:
    "https://www.doctolib.fr/osteopathe/nogent-sur-oise/myriam-amarir-nogent-sur-oise",
} as const;

export const ADDRESS = {
  name: "Centre de Kinésithérapie de l'Europe",
  street: "2 Avenue de l'Europe",
  city: "60100 Creil",
  note: "Rez-de-chaussée, parking gratuit",
} as const;

export const SECONDARY_LOCATION = {
  label: "Consultation à domicile",
  city: "Secteur 95 / 92",
} as const;

export const SPECIALTIES = [
  {
    id: "drainage",
    title: "Drainage lymphatique",
    description:
      "Technique manuelle douce visant à stimuler la circulation de la lymphe, réduire les gonflements et favoriser l'élimination des toxines.",
    icon: "Droplets" as const,
  },
  {
    id: "grossesse",
    title: "Femme enceinte",
    description:
      "Accompagnement personnalisé tout au long de la grossesse et en post-partum pour soulager les douleurs et préparer le corps à l'accouchement.",
    icon: "Heart" as const,
  },
  {
    id: "pediatrie",
    title: "Pédiatrie",
    description:
      "Prise en charge adaptée aux nourrissons et enfants : troubles du sommeil, coliques, plagiocéphalie, suivi de croissance.",
    icon: "Baby" as const,
  },
  {
    id: "sport",
    title: "Ostéopathie du sport",
    description:
      "Prévention et traitement des blessures sportives, amélioration de la récupération et optimisation des performances.",
    icon: "Dumbbell" as const,
  },
] as const;

export const PRICING = [
  { label: "Consultation adulte (1ère consultation)", price: "60 €" },
  { label: "Consultation adulte (suivi)", price: "60 €" },
  { label: "Consultation enfant (suivi)", price: "50 €" },
  { label: "Drainage lymphatique (1 séance)", price: "80 €" },
  { label: "Drainage lymphatique (cure 3 séances)", price: "210 €" },
] as const;

export const EDUCATION = [
  {
    year: "2022",
    title: "Drainage Lymphatique Manuel",
    details: "Maryvonne Chaudron-Bras, IPPP, Paris",
  },
  {
    year: "2021",
    title: "Ostéopathie et Fertilité",
    details: "Valérie Namer, CFPCO, Paris",
  },
  {
    year: "2021",
    title: "Cupping Therapy (ventouses)",
    details: "Kiné Formations, Paris",
  },
  {
    year: "2020",
    title: "Pédiatrie et Périnatalité",
    details: "Audrey Duchange-Desrousseaux",
  },
  {
    year: "2020",
    title: "Diplôme d'Ostéopathe (D.O.)",
    details: "Écoles Européennes d'Ostéopathie Holistéa",
    highlight: true,
  },
] as const;

export const GOOGLE_REVIEWS = {
  rating: 5,
  totalReviews: 51,
  rows: [
    // Rangée 1 — défile vers la gauche
    [
      {
        author: "Manon R.",
        rating: 5,
        text: "Comme toujours je suis très satisfaite de chaque séance. Myriam est très professionnelle, elle est douce et toujours à l'écoute. Dès la 1ère séance je ressens une nette amélioration !! Myriam s'occupe également de ma fille avec beaucoup de bienveillance! Un grand merci! Je recommande sans hésiter ! :)",
        date: "",
      },
      {
        author: "Gwenaelle H.",
        rating: 5,
        text: "Un grand merci à notre ostéopathe pour sa prise en charge exceptionnelle de mes enfants. Elle fait preuve d’une douceur rare, d’une écoute attentive et d’un grand professionnalisme à chaque séance. Mes enfants se sentent en confiance avec elle, et les résultats sont toujours au rendez-vous. Je la recommande les yeux fermés !",
        date: "",
      },
      {
        author: "Selsabille G.",
        rating: 5,
        text: "Incroyable !!! Ostéopathe en or, elle est très douce et a l’écoute je recommande les yeux fermés!!!! Encore merci",
        date: "",
      },
      {
        author: "Elodie M.",
        rating: 5,
        text: "Une séance d'ostéopathie au top avec une professionnelle formidable tant par son travail en douceur et son efficacité immédiate. Elle avait fait une séance sur mon nouveau né il y a 1 an et j'en était ravie et j'en suis également ravie personnellement. Je la recommande à 1000%. Encore un énorme merci Myriam 🙏🏼😁",
        date: "",
      },
      {
        author: "Rachel M.",
        rating: 5,
        text: "Meilleure ostéopathe, merci encore pour cette séance. À l'écoute patiente et rassurante. Merci encore",
        date: "",
      },
    ],
    // Rangée 2 — défile vers la droite (sens inverse)
    [
      {
        author: "Jemila S.",
        rating: 5,
        text: "C’était la deuxième séance pour notre fille Sawda qui a deux mois. Mme Amarir est une ostéopathe vraiment exceptionnelle ! D’une douceur et d’une bienveillance rare, elle prend le temps d’écouter, de rassurer et d’expliquer chaque geste. On se sent immédiatement en confiance. Elle a des mains en or et une vraie approche humaine. Je la recommande à 1000 %, c’est une professionnelle passionnée et profondément gentille. Merci encore à elle. Nous reviendrons dès que nécessaire.",
        date: "",
      },
      {
        author: "Niniss A.",
        rating: 5,
        text: "Très belle découverte. Ostéopathe compétente. Myriam est à l'écoute, explique ce qu'elle fait, prend son temps. D'une gentillesse et d'une douceur rien à redire. La séance était pour mon bébé et s'est très bien déroulée, elle a su le réconforter et faire au rythme de bébé. Cette séance lui a fait beaucoup de bien Je n'hésiterai pas à revenir pour moi aussi. Je recommande Myriam les yeux fermés !",
        date: "",
      },
      {
        author: "Hadjira R.",
        rating: 5,
        text: "J’ai consulté Mme Amarir pour la plagiocephalie de mon fils. Je ressors après 3 séances très satisfaite des résultats obtenus. Sans compter le professionnalisme, la disponibilité, la gentillesse et la douceur de Myriam. Je la recommande à 100% et n’hésiterai pas à la consulter de nouveau pour mon fils ou moi! Merci encore",
        date: "",
      },
      {
        author: "Ouassila S.",
        rating: 5,
        text: "J'ai pu consulté plusieurs ostéopathe et les résultats ont été minime, voir inexistant. Après ma séance chez Madame Amarir, j'ai senti les effets de la séance après la séance, et ce pendant plusieurs jours. Système digestif soulagé, ainsi que mes douleurs musculaires. Je recommande vivement. Je n'hésiterais pas à revenir. Je la recommande à qui cherche une ostéopathe. Quel plaisir d'avoir une femme aussi compétente !!",
        date: "",
      },
      {
        author: "Sheryne B.",
        rating: 5,
        text: "“Une très bonne expérience avec Myriam ! Elle a été très gentille et m’a mise à l’aise dès le début. Son travail est efficace, et je ressens déjà une amélioration. Je recommande vivement à ceux qui cherchent une ostéopathe compétente et attentionnée. Merci encore !",
        date: "",
      },
    ],
  ],
} as const;

export const NAV_LINKS = [
  { label: "À propos", href: "#a-propos" },
  { label: "Spécialités", href: "#specialites" },
  { label: "Avis", href: "#avis" },
  { label: "Tarifs", href: "#tarifs" },
  { label: "Formations", href: "#formations" },
  { label: "Contact", href: "#contact" },
] as const;
