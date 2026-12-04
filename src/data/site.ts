import { servicePages } from './paginas.mjs';

export { servicePages };

export const SITE = {
  url: 'https://paulaviananutricionista.com.br',
  nome: 'Paula Viana',
  nomeNegocio: 'Nutricionista Paula Viana',
  cargo: 'Nutricionista esportiva e comportamental',
  crn: 'CRN-4 13100728',
  telefone: '+55 21 99601-4118',
  telefoneExibido: '(21) 99601-4118',
  whatsapp: '5521996014118',
  email: 'nutricionistapaulaviana@gmail.com',
  instagramUser: '@nutri.paulaviana',
  endereco: {
    linha: 'Dois de Dezembro, Largo do Machado, 78, sala 517',
    cidade: 'Rio de Janeiro',
    uf: 'RJ',
    // [CONFIRMAR] CEP veio do protótipo da cliente.
    cep: '22221-901',
  },
  mapa: 'https://share.google/MaR4YfJXIATMZsYWg',
  social: {
    instagram: 'https://www.instagram.com/nutri.paulaviana/',
    facebook: 'https://www.facebook.com/nutripaulaviana/',
    substack: 'https://substack.com/@paulaviananutri',
    youtube: 'https://www.youtube.com/@paulavianaabreu',
  },
  // [CONFIRMAR] nota e total vieram do protótipo (Google). Atualizar quando mudar.
  google: { nota: '5,0', total: 98 },
};

export function wa(texto = 'Olá, Paula! Vim pelo site e quero agendar uma consulta.') {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(texto)}`;
}

export const nav = [
  ['#programas', 'Programas'],
  ['#como-funciona', 'Como funciona'],
  ['#avaliacoes', 'Depoimentos'],
  ['#sobre', 'Sobre'],
  ['#duvidas', 'Dúvidas'],
] as const;

export const programas = [
  {
    slug: 'atendimento-tradicional',
    tag: 'Consulta personalizada',
    titulo: 'Atendimento tradicional',
    sub: 'Plano calculado para o seu corpo',
    texto:
      'Primeira consulta de cerca de 1h30, presencial ou online, com análise da sua rotina alimentar e de treino, leitura de exames e metas construídas junto com você.',
    itens: [
      'Plano alimentar individualizado e lista de trocas variada',
      'Avaliação física completa, com peso, perimetria e percentual de gordura',
      'Retornos a cada 4 semanas, aproximadamente',
    ],
    cta: 'Falar sobre o atendimento',
    waText: 'Olá, Paula! Vim pelo site e quero saber mais sobre o atendimento tradicional.',
  },
  {
    slug: 'reeduque',
    tag: 'Reeducação alimentar',
    titulo: 'Reeduque',
    sub: 'Autonomia sem dieta restritiva',
    texto:
      'São dez etapas que unem consultas quinzenais ao vivo, integrando alimentação, mente, corpo e coração, com o intuito de promover uma mudança de hábitos condizente com os seus valores, para que sejam sustentáveis a longo prazo. Você tem tudo o que vem nas consultas tradicionais, com o bônus das ferramentas para auxiliar na mudança de comportamento.',
    itens: [
      'Quatro consultas no formato tradicional, com tudo o que está incluído nelas',
      'Cadernos de autoconhecimento e mapeamento da sua rotina',
      'Comer intuitivo, mudança de hábitos e escolhas inteligentes para eventos sociais',
      'Materiais extras em vídeo, áudio e e-book, com reavaliações no caminho',
    ],
    cta: 'Falar sobre o Reeduque',
    waText: 'Olá, Paula! Vim pelo site e quero saber mais sobre o programa Reeduque.',
  },
  {
    slug: 'mindful-eating',
    tag: 'Atenção plena ao comer',
    titulo: 'Mindful Eating',
    sub: 'Escolhas guiadas pelos seus valores',
    texto:
      'Um programa vivencial, ao vivo, para despertar a sua sabedoria interna, reconhecer os diferentes tipos de fome e reduzir o comer automático.',
    itens: [
      'De 8 a 12 encontros quinzenais de 1h20, por videochamada',
      'Práticas e dinâmicas com e sem alimentos, aprendendo pela experiência direta',
      'Material de apoio a cada sessão, com diário de práticas e áudios',
    ],
    cta: 'Falar sobre o Mindful Eating',
    waText: 'Olá, Paula! Vim pelo site e quero saber mais sobre o programa Mindful Eating.',
  },
];

export const faq = [
  { id: 'q1', q: 'Preciso ser atleta?', a: 'Se você se movimenta, seja na academia, na corrida, na dança, no yoga, no vôlei etc., o plano é calculado pra isso. Dois treinos por semana já contam.' },
  { id: 'q2', q: 'Vou passar fome ou cortar o que gosto?', a: 'Não. A proposta é nutrição sem terrorismo. Você vai comer bem, com saciedade e com liberdade para escolher.' },
  { id: 'q3', q: 'Como é a consulta online?', a: 'É feita por videochamada, com o mesmo cuidado, o mesmo plano e o mesmo acompanhamento do presencial. A avaliação física acontece como autoavaliação guiada: eu te oriento no passo a passo para medir peso e circunferências em casa, com uma fita métrica, e acompanhamos a sua evolução ao longo do processo.' },
  { id: 'q4', q: 'Qual é a diferença entre o atendimento, o Reeduque e o Mindful Eating?', a: 'O atendimento tradicional é a consulta individual, com plano alimentar calculado, avaliação completa e retornos. O Reeduque tem tudo isso, com quatro consultas no formato tradicional, e soma dez etapas de encontros quinzenais com ferramentas para mudar o comportamento alimentar. O Mindful Eating é um programa vivencial, por videochamada, focado na atenção plena ao comer. Na primeira conversa a gente escolhe junto o melhor caminho para o seu momento.' },
  { id: 'q5', q: 'Quantas consultas eu preciso fazer?', a: 'Para chegar ao objetivo de médio e longo prazo, eu considero necessário o mínimo de quatro consultas. Depois da primeira consulta e da análise geral, a gente define com mais precisão o plano de sessões que atende melhor às suas necessidades.' },
  { id: 'q6', q: 'Como funciona o acompanhamento entre as consultas?', a: 'Fechando qualquer plano, você ganha suporte contínuo: acompanhamento semanal pelo WhatsApp, para tirar dúvidas e ajustar o que estiver difícil, e acompanhamento diário das suas refeições pelo diário alimentar.' },
  { id: 'q7', q: 'Tenho pouco tempo e não gosto de cozinhar. Funciona para mim?', a: 'Sim. O plano parte da sua rotina real, com opções práticas e ajuda para organizar compras, marmitas e lanches.' },
  { id: 'q8', q: 'Em quanto tempo vou ver resultado?', a: 'Cada pessoa tem o seu tempo. O meu compromisso é caminhar junto com você, sem pressa e sem pausa.' },
  { id: 'q9', q: 'Qual é o valor da consulta?', a: 'Os valores e as formas de pagamento são informados pelo WhatsApp. É só me mandar uma mensagem.' },
  { id: 'q10', q: 'Onde fica o consultório?', a: 'No Largo do Machado, Rio de Janeiro: Dois de Dezembro, 78, sala 517. Fica pertinho da estação de metrô Largo do Machado.' },
];

export type Review = { n: string; m: string; s: 'google' | 'site'; t: string };

export const reviews: Review[] = [
  { n: 'Manuelle Rosa', m: 'Programa Reeduque', s: 'google', t: 'Excelente profissional! Fiz o programa Reeduque e também acompanhamento nutricional com a nutri Paula Viana ao longo de meses, o que me ajudou muito a entender e repensar minhas escolhas alimentares, assim como melhorar hábitos que impactam a minha saúde de forma geral.' },
  { n: 'Bruna Quaresma', m: 'Avaliação no Google', s: 'google', t: 'A Paula é uma nutricionista muito boa, ela olha o contexto todo, entende seus hábitos e histórico e monta algo realista que entrega resultados muito bons.' },
  { n: 'José Tavares', m: 'Nutrição esportiva', s: 'google', t: 'Profissional dedicada, solícita, atenciosa e empenhada no atendimento personalizado dos clientes. No meu caso vem fazendo acompanhamento focado no desempenho esportivo e ganho de massa. Recomendo bastante seu acompanhamento nutricional!' },
  { n: 'Bruno A.', m: 'Nutrição esportiva', s: 'site', t: 'A Paula é muito atenciosa, na primeira consulta já me demonstrou seu profissionalismo. Entrei com o objetivo de melhorar minha alimentação para a corrida, pois sabia que ela tinha conhecimento em nutrição esportiva. Mas acabei gostando muito mais do seu plano de reeducação alimentar e o de atenção plena ao comer, o Mindful Eating.' },
  { n: 'Patricia D.', m: 'Atendimento tradicional', s: 'site', t: 'Além de ser um amor de pessoa e muito profissional, ela tem uma escuta ativa. Mudar hábitos não é fácil e por isso é importante contar com um profissional que consiga adaptar o plano alimentar de acordo com o momento da sua vida, doenças existentes e com foco na saúde como um todo.' },
  { n: 'Carolina T.', m: 'Programa Reeduque', s: 'site', t: 'O acompanhamento com a Paula foi essencial para eu conseguir mudar meu relacionamento com a comida. Ela me ajudou a me tornar mais consciente das minhas porções e a fazer escolhas melhores, facilitando meu objetivo, que era uma reeducação alimentar pra ter uma vida mais saudável, com mais equilíbrio e mais feliz comigo mesma.' },
  { n: 'Lucca W.', m: 'Nutrição esportiva', s: 'site', t: 'Melhor nutrição esportiva que já tive, excelente atendimento e cuidado, com muito respeito e dedicação. Ajudou demais na minha reeducação alimentar, sem contar a quebra de vários tabus sobre alimentação.' },
  { n: 'Liviane C.', m: 'Mindful Eating', s: 'site', t: 'Eu tenho desenvolvido uma relação mais compassiva comigo e com meu alimento. Comendo mais lentamente, não me julgando quando acabo comendo coisas que busco evitar, mas com mais consciência pra dizer “não” pra esses alimentos na maior parte do tempo.' },
  { n: 'Flavia Teixeira', m: 'Avaliação no Google', s: 'google', t: 'Já fiz um acompanhamento com a nutricionista Paula há alguns anos atrás e já tinha achado o atendimento excelente. Passados os anos seguintes não encontrei outra profissional igual e retomei o acompanhamento. (…)' },
  { n: 'Leticia B.', m: 'Mindful Eating', s: 'site', t: 'O que mudou na minha relação com a comida depois dessa experiência foi sair do automatismo na refeição do almoço, retomar a consciência da minha fome e descobrir novos paladares.' },
  { n: 'Francyla B.', m: 'Programa Reeduque', s: 'site', t: 'Atendimento acolhedor, com competência e doçura, cuidando do bom funcionamento do corpo e considerando a nossa psicologia. Super recomendo a assistência da Paula para a reeducação alimentar, saúde e bem estar, sem as loucuras das dietas super restritivas. Inteligência e autonomia no cuidado da minha saúde.' },
  { n: 'Bruna Martins Araújo', m: 'Mindful Eating', s: 'google', t: 'A Paula é incrível. Além de ser um ser humano maravilhoso, ela é uma profissional excelente. Começamos o processo com a consulta nutricional tradicional, depois começamos o programa de comer consciente “mindful eating”. (…)' },
  { n: 'Mariana Carvalho', m: 'Plano de 7 sessões', s: 'google', t: 'Fechei o plano de 7 sessões com a nutricionista Paula Viana e fiquei muito satisfeita com o processo dos atendimentos. Paula é muito atenciosa e sabe transmitir seus aprendizados na área nutricional de maneira clara e acolhedora. (…)' },
  { n: 'Lydia C.', m: 'Programa Reeduque', s: 'site', t: 'Melhor nutri! Super indico mesmo! Mega dedicada, focada, acompanha cada passo sem fazer da perda de peso um pesadelo, e sim de forma leve, através da reeducação alimentar. Não largo!' },
];

export const credenciais: [string, string][] = [
  ['13 anos de experiência', ' em consultório'],
  ['Formada em Nutrição pela UFRJ', ' em 2012'],
  ['Pós-graduada em Nutrição Esportiva', ' aplicada à saúde, estética e desempenho físico, pelo Centro Universitário Redentor, de 2016 a 2018, com coordenação da nutricionista Letícia Azen'],
  ['Pós-graduada em Nutrição Clínica Ortomolecular, Biofuncional e Fitoterapia', ' pelo Centro Universitário Redentor, de 2014 a 2016'],
  ['Formada em Mindful Eating', ' pelo Centro de Promoção de Mindfulness, de 2022 a 2023'],
  ['Pós-graduanda em Psicologia Analítica Junguiana', ' pelo IJEP, desde 2024'],
  ['Cofundadora da Vem Cá Reeducar', ' desde 2020, desenvolvendo programas de reeducação alimentar com ferramentas de autoconhecimento e educação nutricional'],
  ['Coautora dos livros', ' “Nutrientes e compostos bioativos: uma abordagem metabólica e terapêutica” (2022) e “A prática da preparação física”, 7ª edição (2022)'],
  ['Nutrição junto ao departamento multidisciplinar do Flamengo', ', com os atletas de futebol americano, de 2020 a 2021'],
  ['Retiros de meditação Vipassana', ' como praticante e voluntária em serviço na cozinha, em 2018, 2020 e 2024'],
  ['Estudante de Filosofia', ' na Nova Acrópole desde 2023'],
  ['Na mídia:', ' Jornal O Dia e programa Painel em Debate'],
];

export const SEO_HOME = {
  title: 'Nutricionista Esportiva no Rio de Janeiro | Paula Viana',
  description:
    'Nutricionista esportiva e comportamental no Largo do Machado, RJ, e online. Plano alimentar para o seu treino, reeducação alimentar e mindful eating.',
};
