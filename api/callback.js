// Step 2: GitHub sends the editor back here with a code. Swap it for a token and hand it to the CMS window.
const page = (provider, status, payload, origin) => `<!doctype html><html><body><script>
(function () {
  function receive(e) {
    window.opener.postMessage('authorization:${provider}:${status}:' + ${JSON.stringify(JSON.stringify(payload))}, e.origin);
    window.removeEventListener('message', receive, false);
    window.close();
  }
  window.addEventListener('message', receive, false);
  window.opener.postMessage('authorizing:${provider}', ${JSON.stringify(origin)});
})();
</script><p>Signing you in...</p></body></html>`

export default async function handler(req, res) {
  const { code, state } = req.query
  const cookie = Object.fromEntries((req.headers.cookie || '').split(';').map((c) => c.trim().split('=')).filter((p) => p.length === 2))
  const origin = `https://${req.headers.host}`

  res.setHeader('Set-Cookie', 'oauth_state=; HttpOnly; Secure; SameSite=Lax; Path=/api; Max-Age=0')
  res.setHeader('Content-Type', 'text/html; charset=utf-8')

  if (!code || !state || state !== cookie.oauth_state) {
    return res.status(400).send(page('github', 'error', { message: 'Login could not be verified. Please try again.' }, origin))
  }

  try {
    const r = await fetch('https://github.com/login/oauth/access_token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ client_id: process.env.GITHUB_CLIENT_ID, client_secret: process.env.GITHUB_CLIENT_SECRET, code }),
    })
    const data = await r.json()
    if (!data.access_token) throw new Error(data.error_description || 'GitHub did not return a token')
    return res.status(200).send(page('github', 'success', { token: data.access_token, provider: 'github' }, origin))
  } catch (e) {
    return res.status(502).send(page('github', 'error', { message: String(e.message || e) }, origin))
  }
}
