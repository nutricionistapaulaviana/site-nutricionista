# Paula Viana Nutricionista (Astro)

Site estático em Astro 7 para https://paulaviananutricionista.com.br. Layout fiel ao protótipo da cliente.

## Rodar no Windows (cmd)

```
npm install
npm run dev
```

Abra http://localhost:4321. Para gerar a versão final: `npm run build` (saída em `dist/`).

## Deploy (Vercel)

1. Suba o projeto para um repositório no GitHub.
2. Na Vercel: Add New > Project > importe o repositório. Framework: Astro (detectado sozinho).
3. Em Domains, adicione `paulaviananutricionista.com.br` e `www.paulaviananutricionista.com.br`. Defina o apex como principal e o www redirecionando para ele.
4. Aponte o DNS (A/CNAME) como a Vercel indicar. O WordPress atual deixa de responder após a troca.

## Onde editar

| O quê | Arquivo |
|---|---|
| Telefone, endereço, redes, nota do Google | `src/data/site.ts` |
| Depoimentos, FAQ, programas, credenciais | `src/data/site.ts` |
| Páginas de serviço (landing pages) | `src/data/paginas.mjs` |
| Title e description da home | `SEO_HOME` em `src/data/site.ts` |
| Schema JSON-LD | `src/lib/schema.ts` (usa os mesmos dados do HTML) |
| Cores, fontes, layout | `src/styles/global.css` |
| Redirects e cabeçalhos | `vercel.json` |

O FAQ e o schema `FAQPage` saem do mesmo dado. Editar um atualiza o outro.

## Páginas de serviço (noindex por padrão)

`/nutricao-esportiva/`, `/reeduque/`, `/mindful-eating/` e `/consulta-online/` estão prontas, mas com `publicado: false`.
Ficam `noindex`, fora do sitemap e sem link interno. Para publicar, amplie o texto com a Paula, valide e troque para `publicado: true`. O link "Saiba mais" aparece sozinho na home.

## Variáveis opcionais (.env)

Copie `.env.example` para `.env` (ou configure na Vercel).

- `PUBLIC_GSC_VERIFICATION`: meta tag de verificação do Search Console.
- `PUBLIC_GA4_ID`: ativa o GA4 e o evento `generate_lead` a cada clique no WhatsApp. Antes de ativar, adicione aviso de cookies (LGPD).

## Depois de publicar

1. Search Console: adicionar propriedade de domínio, enviar `https://paulaviananutricionista.com.br/sitemap-index.xml` e pedir indexação da home.
2. Perfil da Empresa no Google: confirmar que o site é `https://paulaviananutricionista.com.br/` e que nome, endereço e telefone são iguais aos do site.
3. Testar com o Teste de Resultados Rich e o PageSpeed Insights.
4. Bing Webmaster Tools: importar o site do Search Console.

## Painel de edição (/admin)

Painel estático (Sveltia CMS). A cliente edita textos, fotos, FAQ, depoimentos e blog. Cada salvamento vira um commit no GitHub e a Vercel publica sozinha.

### Configuração única (feita pelo desenvolvedor)

1. GitHub → Settings → Developer settings → OAuth Apps → New OAuth App.
   - Homepage URL: `https://paulaviananutricionista.com.br`
   - Authorization callback URL: `https://paulaviananutricionista.com.br/api/callback` (antes do DNS: `https://site-nutricionista-opal.vercel.app/api/callback`).
2. Gere o Client Secret.
3. Vercel → Project → Settings → Environment Variables: `GITHUB_CLIENT_ID` e `GITHUB_CLIENT_SECRET`. Faça um novo deploy.
4. Dê à cliente acesso de escrita ao repositório (Settings → Collaborators). Ela precisa de uma conta GitHub.
5. Acesso: `/admin/` → "Sign In with GitHub".

Um OAuth App aceita só uma callback. Ao trocar de domínio, atualize a URL no GitHub.

### Como funciona

- Conteúdo em `src/content/*.json` e `src/content/blog/*.md`. Imagens em `src/assets/uploads` e `src/assets/blog`.
- Campos de título aceitam `*palavra*` para itálico.
- Se uma edição quebrar o build, a Vercel mantém a versão anterior no ar.
- Artigos novos nascem como rascunho. Desligue "Rascunho" para publicar.
- Páginas de serviço vêm desligadas (noindex, fora do mapa do site). Ligue "Publicada" depois de revisar o texto.
- `public/admin/sveltia-cms.js` é uma cópia do pacote `@sveltia/cms`. Para atualizar: `npm update @sveltia/cms` e copie `node_modules/@sveltia/cms/dist/sveltia-cms.js` para `public/admin/`.
