// Step 1 of the GitHub login for Decap CMS: send the editor to GitHub.
// Needs env vars in Vercel: GITHUB_CLIENT_ID, GITHUB_CLIENT_SECRET (see CMS-SETUP.md).
import crypto from 'node:crypto'

export default function handler(req, res) {
  const clientId = process.env.GITHUB_CLIENT_ID
  if (!clientId) return res.status(500).send('GITHUB_CLIENT_ID is not set in the Vercel project settings.')

  const state = crypto.randomBytes(16).toString('hex')
  const redirectUri = `https://${req.headers.host}/api/callback`
  const url = new URL('https://github.com/login/oauth/authorize')
  url.search = new URLSearchParams({ client_id: clientId, redirect_uri: redirectUri, scope: 'repo,user', state }).toString()

  // the state cookie lets the callback prove the login started here (CSRF protection)
  res.setHeader('Set-Cookie', `oauth_state=${state}; HttpOnly; Secure; SameSite=Lax; Path=/api; Max-Age=600`)
  res.redirect(302, url.toString())
}
