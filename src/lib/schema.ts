import { SITE, faq as faqData, programas, servicePages } from '../data/site';

const U = SITE.url;
const ID = {
  site: `${U}/#website`,
  negocio: `${U}/#negocio`,
  pessoa: `${U}/#paula`,
};

const sameAs = Object.values(SITE.social);

const pessoa = {
  '@type': 'Person',
  '@id': ID.pessoa,
  name: SITE.nome,
  jobTitle: SITE.cargo,
  url: `${U}/`,
  image: `${U}/og-paula-viana.jpg`,
  worksFor: { '@id': ID.negocio },
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'Universidade Federal do Rio de Janeiro (UFRJ)' },
  hasCredential: {
    '@type': 'EducationalOccupationalCredential',
    credentialCategory: 'license',
    name: `Registro profissional ${SITE.crn}`,
    recognizedBy: { '@type': 'Organization', name: 'Conselho Regional de Nutricionistas da 4ª Região (CRN-4)' },
  },
  knowsAbout: [
    'Nutrição esportiva',
    'Nutrição comportamental',
    'Mindful eating',
    'Reeducação alimentar',
    'Alimentação intuitiva',
  ],
  sameAs,
};

// Sem aggregateRating/Review: avaliações do Google exibidas no próprio site são "autoavaliações"
// e não geram estrelas. Marcar pode gerar ação manual. A nota continua visível na página.
const negocio = {
  '@type': ['MedicalBusiness', 'LocalBusiness'],
  '@id': ID.negocio,
  name: SITE.nomeNegocio,
  url: `${U}/`,
  image: `${U}/og-paula-viana.jpg`,
  logo: `${U}/icon-512.png`,
  description:
    'Nutricionista esportiva e comportamental no Largo do Machado, Rio de Janeiro, com atendimento presencial e online para todo o Brasil.',
  medicalSpecialty: 'DietNutrition',
  telephone: SITE.telefone,
  email: SITE.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: SITE.endereco.linha,
    addressLocality: SITE.endereco.cidade,
    addressRegion: SITE.endereco.uf,
    postalCode: SITE.endereco.cep,
    addressCountry: 'BR',
  },
  hasMap: SITE.mapa,
  areaServed: [
    { '@type': 'City', name: 'Rio de Janeiro' },
    { '@type': 'Country', name: 'Brasil' },
  ],
  availableLanguage: 'pt-BR',
  founder: { '@id': ID.pessoa },
  sameAs,
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Programas de acompanhamento nutricional',
    itemListElement: programas.map((p) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: p.titulo, description: p.texto },
    })),
  },
};

const website = {
  '@type': 'WebSite',
  '@id': ID.site,
  url: `${U}/`,
  name: SITE.nomeNegocio,
  inLanguage: 'pt-BR',
  publisher: { '@id': ID.negocio },
};

type Opts = {
  path: string;
  title: string;
  description: string;
  faqIds?: string[];
  crumbs?: { name: string; path: string }[];
  type?: string;
  article?: { datePublished: Date; dateModified?: Date; image?: string; headline: string };
};

export function buildSchema({ path, title, description, faqIds, crumbs, type = 'WebPage', article }: Opts) {
  const url = `${U}${path}`;
  const graph: object[] = [
    website,
    negocio,
    pessoa,
    {
      '@type': type,
      '@id': `${url}#webpage`,
      url,
      name: title,
      description,
      inLanguage: 'pt-BR',
      isPartOf: { '@id': ID.site },
      about: { '@id': ID.negocio },
      primaryImageOfPage: { '@type': 'ImageObject', url: `${U}/og-paula-viana.jpg`, width: 1200, height: 630 },
    },
  ];
  if (article) {
    graph.push({
      '@type': 'BlogPosting',
      '@id': `${url}#artigo`,
      mainEntityOfPage: { '@id': `${url}#webpage` },
      headline: article.headline,
      description,
      inLanguage: 'pt-BR',
      datePublished: article.datePublished.toISOString(),
      dateModified: (article.dateModified ?? article.datePublished).toISOString(),
      image: article.image ?? `${U}/og-paula-viana.jpg`,
      author: { '@id': ID.pessoa },
      publisher: { '@id': ID.negocio },
    });
  }
  if (crumbs?.length) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [{ name: 'Início', path: '/' }, ...crumbs].map((c, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: c.name,
        item: `${U}${c.path}`,
      })),
    });
  }
  if (faqIds?.length) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: faqData
        .filter((f) => faqIds.includes(f.id))
        .map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    });
  }
  return { '@context': 'https://schema.org', '@graph': graph };
}

export const publicadas = servicePages.filter((p) => p.publicado);
