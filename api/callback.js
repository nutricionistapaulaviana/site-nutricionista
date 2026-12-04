// Recebe o retorno do GitHub, troca o código pelo token e entrega ao painel /admin.
export default async function handler(req, res) {
  const { code, state } = req.query;
  const cookie = (req.headers.cookie || '').split('; ').find((c) => c.startsWith('oauth_state='));
  const saved = cookie ? cookie.split('=')[1] : '';
  const host = req.headers['x-forwarded-host'] || req.headers.host;
  const origin = `https://${host}`;

  const resposta = (status, mensagem) => {
    const payload = `authorization:github:${status}:${JSON.stringify(mensagem)}`;
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('Set-Cookie', 'oauth_state=; HttpOnly; Secure; SameSite=Lax; Path=/api; Max-Age=0');
    res.status(200).send(`<!doctype html><meta charset="utf-8"><title>Login</title><p>Concluindo o login…</p>
<script>
(function () {
  var msg = ${JSON.stringify(payload)};
  var alvo = ${JSON.stringify(origin)};
  function enviar(e) {
    if (e.origin !== alvo) return;
    window.opener.postMessage(msg, e.origin);
    window.removeEventListener('message', enviar);
    window.close();
  }
  window.addEventListener('message', enviar);
  window.opener.postMessage('authorizing:github', alvo);
})();
</script>`);
  };

  if (!code || !state || !saved || state !== saved) {
    resposta('error', { message: 'Estado de login inválido. Feche a janela e tente de novo.' });
    return;
  }
  try {
    const r = await fetch('https://github.com/login/oauth/access_token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        client_id: process.env.GITHUB_CLIENT_ID,
        client_secret: process.env.GITHUB_CLIENT_SECRET,
        code,
      }),
    });
    const data = await r.json();
    if (!data.access_token) {
      resposta('error', { message: data.error_description || 'O GitHub não devolveu o token.' });
      return;
    }
    resposta('success', { token: data.access_token, provider: 'github' });
  } catch (e) {
    resposta('error', { message: 'Falha ao falar com o GitHub.' });
  }
}
