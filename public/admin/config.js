/* Configuração do painel (Sveltia CMS). Cada "name" abaixo é o nome exato da chave nos arquivos de src/content. */
window.CMS_CONFIG = function (origin) {
  var DICA = 'Para destacar uma palavra: selecione-a e clique no botão I (itálico). No site ela aparece em roxo e itálico.';
  var str = function (name, label, o) { return Object.assign({ name: name, label: label, widget: 'string' }, o || {}); };
  var txt = function (name, label, o) { return Object.assign({ name: name, label: label, widget: 'text' }, o || {}); };
  var img = function (name, label, o) { return Object.assign({ name: name, label: label, widget: 'image' }, o || {}); };
  // Título com destaque: editor de texto com um único botão (itálico). O arquivo guarda *palavra*.
  var tit = function (name, label) {
    return { name: name, label: label || 'Título', widget: 'markdown', buttons: ['italic'], modes: ['rich_text'], editor_components: [], minimal: true, hint: DICA };
  };
  var lista = function (name, label, fields, o) {
    return Object.assign({ name: name, label: label, widget: 'list', fields: fields }, o || {});
  };
  var fixo = function (n) { return { min: n, max: n, add_to_top: false }; };
  var tt = function () { return [str('titulo', 'Título'), txt('texto', 'Texto')]; };
  var cab = function () { return [str('eyebrow', 'Rótulo pequeno acima do título'), tit('titulo'), txt('lead', 'Texto de apoio')]; };
  var obj = function (name, label, fields, o) {
    return Object.assign({ name: name, label: label, widget: 'object', collapsed: true, fields: fields }, o || {});
  };
  var local = function (n, l) {
    return obj(n, l, [img('foto', 'Foto'), str('fotoAlt', 'Descrição da foto (acessibilidade)'), str('rotulo', 'Rótulo'), str('titulo', 'Título'), txt('texto', 'Texto')]);
  };

  var home = [
    obj('hero', '1. Topo da página', [
      str('eyebrow', 'Rótulo acima do título'), tit('titulo'), txt('lead', 'Texto de apoio'),
      str('cta', 'Texto do botão'), str('micro', 'Frase abaixo do botão'),
      img('fundo', 'Imagem de fundo'), img('foto', 'Foto da Paula'), str('fotoAlt', 'Descrição da foto (acessibilidade)'),
      { name: 'faixa', label: 'Faixa com 2 frases', widget: 'list', field: str('texto', 'Frase'), min: 2, max: 2 },
    ]),
    obj('dores', '2. Dores do paciente', [
      str('eyebrow', 'Rótulo'), tit('titulo'),
      lista('itens', 'Os 4 cartões (a ordem define o ícone)', tt(), fixo(4)),
      txt('fecho', 'Frase de fechamento'), str('fechoCta', 'Texto do botão'),
    ]),
    obj('abordagem', '3. Abordagem', [
      str('eyebrow', 'Rótulo'), tit('titulo'), txt('lead', 'Texto de apoio'),
      lista('pilares', 'Os 3 pilares (a ordem define o ícone)', tt(), fixo(3)),
      txt('citacao', 'Citação'), str('citacaoAutor', 'Autora da citação'),
      lista('metas', 'As 3 metas', tt(), fixo(3)),
    ]),
    obj('programasCab', '4. Cabeçalho dos programas', cab()),
    obj('metodo', '5. Método', [
      str('eyebrow', 'Rótulo'), tit('titulo'),
      { name: 'paragrafos', label: 'Parágrafos', widget: 'list', field: txt('texto', 'Parágrafo') },
      str('destaque', 'Frase em destaque'),
      lista('passos', 'Os 4 passos', tt(), fixo(4)),
    ]),
    obj('incluido', '6. O que está incluído', [
      str('eyebrow', 'Rótulo'), tit('titulo'), img('fundo', 'Imagem de fundo'),
      lista('itens', 'Os 6 itens', tt(), fixo(6)), str('cta', 'Texto do botão'),
    ]),
    obj('onde', '7. Onde atendo', [str('eyebrow', 'Rótulo'), tit('titulo'), local('presencial', 'Presencial'),
      obj('online', 'Online', [img('foto', 'Foto'), str('fotoAlt', 'Descrição da foto (acessibilidade)'), str('rotulo', 'Rótulo'), str('titulo', 'Título'), txt('texto', 'Texto'), str('rodape', 'Frase final')])]),
    obj('depoimentosCab', '8. Cabeçalho dos depoimentos', [
      str('eyebrow', 'Rótulo'), tit('titulo'), str('chipsRotulo', 'Rótulo dos selos'),
      lista('chips', 'Selos', [str('rotulo', 'Texto'), str('qtd', 'Quantidade')]), txt('rodape', 'Texto final'),
    ]),
    obj('sobre', '9. Sobre a Paula', [
      str('eyebrow', 'Rótulo'), tit('titulo'), img('foto', 'Foto'), str('fotoAlt', 'Descrição da foto (acessibilidade)'),
      { name: 'bio', label: 'Parágrafos da biografia', widget: 'list', field: txt('texto', 'Parágrafo') },
      str('assinatura', 'Assinatura'),
    ]),
    obj('duvidasCab', '10. Cabeçalho das dúvidas', cab()),
    obj('final', '11. Chamada final', [
      str('eyebrow', 'Rótulo'), tit('titulo'), txt('lead', 'Texto de apoio'), str('cta', 'Texto do botão'), str('micro', 'Frase abaixo do botão'),
      str('querencia', 'Frase "Querência"'), str('substackTitulo', 'Newsletter: título'), txt('substackTexto', 'Newsletter: texto'), str('substackCta', 'Newsletter: botão'),
    ]),
    obj('blog', '12. Página do blog', [str('eyebrow', 'Rótulo'), tit('titulo'), txt('intro', 'Introdução'),
      str('seoTitulo', 'Título para o Google (até 60 caracteres)'), txt('seoDescricao', 'Descrição para o Google (até 160 caracteres)')]),
  ];

  var site = [
    str('nome', 'Nome'), str('nomeNegocio', 'Nome do negócio'), str('cargo', 'Cargo'), str('crn', 'Registro profissional (CRN)'),
    str('telefone', 'Telefone no formato internacional (+55 21 99999-9999)'), str('telefoneExibido', 'Telefone como aparece no site'),
    str('whatsapp', 'WhatsApp só com números (5521999999999)'), str('email', 'E-mail', { required: false }), str('instagramUser', 'Usuário do Instagram'),
    obj('endereco', 'Endereço', [str('linha', 'Rua, número e sala'), str('cidade', 'Cidade'), str('uf', 'UF'), str('cep', 'CEP')], { collapsed: false }),
    str('mapa', 'Link do Google Maps'),
    obj('social', 'Redes sociais', [str('instagram', 'Instagram (link)'), str('facebook', 'Facebook (link)'), str('substack', 'Substack (link)'), str('youtube', 'YouTube (link)')]),
    obj('google', 'Avaliações do Google (mostradas no site)', [str('nota', 'Nota (ex.: 5,0)'), { name: 'total', label: 'Total de avaliações', widget: 'number', value_type: 'int', min: 0 }]),
    obj('seoHome', 'Página inicial no Google', [str('title', 'Título (até 60 caracteres)'), txt('description', 'Descrição (até 160 caracteres)')], { collapsed: false }),
    str('mensagemWhatsapp', 'Mensagem pronta do botão de WhatsApp'),
  ];

  var paginas = [
    str('slug', 'Endereço da página (não alterar)', { readonly: true }),
    { name: 'publicado', label: 'Publicada? (desligada: fora do menu, do Google e do mapa do site)', widget: 'boolean', default: false },
    str('menu', 'Nome no menu'), str('seoTitulo', 'Título para o Google (até 60 caracteres)'), txt('seoDescricao', 'Descrição para o Google (até 160 caracteres)'),
    str('eyebrow', 'Rótulo acima do título'), tit('titulo'), txt('lead', 'Texto de apoio'), str('mensagemWhatsapp', 'Mensagem pronta do WhatsApp'),
    tit('incluiTitulo', 'Título do bloco "O que inclui"'),
    lista('inclui', 'Itens do bloco "O que inclui"', tt()),
    { name: 'perguntas', label: 'Perguntas frequentes exibidas', widget: 'list', field: { name: 'pergunta', label: 'Pergunta', widget: 'relation', collection: 'conteudo', file: 'faq', search_fields: ['perguntas.*.pergunta'], value_field: 'perguntas.*.pergunta', display_fields: ['perguntas.*.pergunta'] } },
    { name: 'depoimentos', label: 'Depoimentos exibidos', widget: 'list', field: { name: 'nome', label: 'Depoimento', widget: 'relation', collection: 'conteudo', file: 'depoimentos', search_fields: ['depoimentos.*.nome'], value_field: 'depoimentos.*.nome', display_fields: ['depoimentos.*.nome'] } },
    { name: 'relacionadas', label: 'Páginas relacionadas', widget: 'list', field: { name: 'slug', label: 'Página', widget: 'relation', collection: 'paginas', search_fields: ['menu'], value_field: 'slug', display_fields: ['menu'] } },
  ];

  return {
    backend: { name: 'github', repo: 'nutricionistapaulaviana/site-nutricionista', branch: 'main', base_url: origin, auth_endpoint: 'api/auth' },
    load_config_file: false,
    site_url: origin,
    locale: 'pt-BR',
    media_folder: 'src/assets/uploads',
    public_folder: '/src/assets/uploads',
    publish_mode: 'simple',
    collections: [
      { name: 'geral', label: 'Dados do site e contatos', files: [
        { name: 'site', label: 'Contatos, endereço e redes', file: 'src/content/site.json', fields: site },
      ] },
      { name: 'inicio', label: 'Página inicial (textos e fotos)', files: [
        { name: 'home', label: 'Todas as seções', file: 'src/content/home.json', fields: home },
      ] },
      { name: 'conteudo', label: 'Programas, dúvidas e depoimentos', files: [
        { name: 'programas', label: 'Programas', file: 'src/content/programas.json', fields: [
          lista('programas', 'Programas', [
            str('slug', 'Identificador (não alterar)', { readonly: true }), str('etiqueta', 'Etiqueta'), str('titulo', 'Título'), str('subtitulo', 'Subtítulo'), txt('texto', 'Texto'),
            { name: 'itens', label: 'Lista de itens', widget: 'list', field: str('item', 'Item') }, str('cta', 'Texto do botão'), str('mensagemWhatsapp', 'Mensagem pronta do WhatsApp'),
          ], { min: 3, max: 3 }),
        ] },
        { name: 'faq', label: 'Perguntas frequentes', file: 'src/content/faq.json', fields: [
          lista('perguntas', 'Perguntas', [str('pergunta', 'Pergunta'), txt('resposta', 'Resposta')]),
        ] },
        { name: 'depoimentos', label: 'Depoimentos', file: 'src/content/depoimentos.json', fields: [
          lista('depoimentos', 'Depoimentos', [str('nome', 'Nome'), str('contexto', 'Contexto (ex.: objetivo do paciente)'), str('origem', 'Origem (ex.: Google)'), txt('texto', 'Depoimento')]),
        ] },
        { name: 'credenciais', label: 'Formação e credenciais', file: 'src/content/credenciais.json', fields: [
          lista('credenciais', 'Credenciais', [str('destaque', 'Parte em destaque (negrito)'), str('resto', 'Resto da frase', { required: false })]),
        ] },
      ] },
      { name: 'paginas', label: 'Páginas de serviço', folder: 'src/content/paginas', extension: 'json', format: 'json', identifier_field: 'menu', create: false, delete: false, fields: paginas },
      { name: 'blog', label: 'Blog', label_singular: 'artigo', folder: 'src/content/blog', extension: 'md', format: 'frontmatter', create: true, slug: '{{slug}}', media_folder: '../../assets/blog', public_folder: '../../assets/blog', summary: '{{title}} · {{date}}', sortable_fields: ['date', 'title'], fields: [
        str('title', 'Título do artigo'),
        txt('description', 'Resumo para o Google (até 160 caracteres)'),
        { name: 'date', label: 'Data de publicação', widget: 'datetime', time_format: false, date_format: 'yyyy-MM-dd', picker_utc: true },
        { name: 'updated', label: 'Atualizado em (opcional)', widget: 'datetime', time_format: false, date_format: 'yyyy-MM-dd', required: false, picker_utc: true },
        img('cover', 'Imagem de capa', { required: false }),
        str('coverAlt', 'Descrição da imagem de capa', { required: false }),
        { name: 'draft', label: 'Rascunho? (ligado: não aparece no site)', widget: 'boolean', default: true },
        { name: 'body', label: 'Texto do artigo', widget: 'markdown' },
      ] },
    ],
  };
};
