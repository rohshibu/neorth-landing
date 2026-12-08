// Returns the live number of waitlist sign-ups collected by Netlify Forms.
// Needs one environment variable in Netlify: NETLIFY_API_TOKEN (a personal access token).
// SITE_ID is provided by Netlify automatically.
exports.handler = async () => {
  const token = process.env.NETLIFY_API_TOKEN, site = process.env.SITE_ID;
  if (!token || !site) return { statusCode: 500, body: JSON.stringify({ error: 'not configured' }) };
  try {
    const r = await fetch(`https://api.netlify.com/api/v1/sites/${site}/forms`, { headers: { Authorization: `Bearer ${token}` } });
    const forms = await r.json();
    const f = (forms || []).find(x => x.name === 'waitlist');
    return { statusCode: 200, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'public, max-age=30' }, body: JSON.stringify({ count: f ? f.submission_count : 0 }) };
  } catch (e) { return { statusCode: 502, body: JSON.stringify({ error: 'lookup failed' }) }; }
};
