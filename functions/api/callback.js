// Přihlášení do administrace přes GitHub (krok 2: GitHub vrátí kód, vyměníme ho za token pro administraci).
const page = (status, content) => new Response(`<!doctype html><html lang="cs"><meta charset="utf-8"><body><p>${status === 'success' ? 'Přihlášení proběhlo, okno se zavře.' : 'Přihlášení se nepovedlo.'}</p><script>
(function () {
  var msg = 'authorization:github:${status}:' + ${JSON.stringify(JSON.stringify(content)).replace(/</g, '\\u003c')};
  function receive(e) {
    if (e.origin !== location.origin) return;
    window.opener.postMessage(msg, e.origin);
    window.removeEventListener('message', receive, false);
  }
  window.addEventListener('message', receive, false);
  window.opener && window.opener.postMessage('authorizing:github', location.origin);
})();
</script></body></html>`, { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Set-Cookie': 'cms_state=; Path=/api; Max-Age=0' } });

export async function onRequestGet({ request, env }) {
  const url = new URL(request.url);
  const code = url.searchParams.get('code');
  const state = url.searchParams.get('state');
  const cookie = (request.headers.get('Cookie') || '').match(/(?:^|;\s*)cms_state=([^;]+)/);
  if (!code || !state || !cookie || cookie[1] !== state) return page('error', { message: 'Neplatné přihlášení, zkuste to znovu.' });

  const res = await fetch('https://github.com/login/oauth/access_token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json', 'User-Agent': 'u-dvou-slunecnic-cms' },
    body: JSON.stringify({ client_id: env.GITHUB_CLIENT_ID, client_secret: env.GITHUB_CLIENT_SECRET, code, redirect_uri: `${url.origin}/api/callback` }),
  });
  const data = await res.json().catch(() => ({}));
  if (!data.access_token) return page('error', { message: data.error_description || 'GitHub přihlášení odmítl.' });
  return page('success', { token: data.access_token, provider: 'github' });
}
