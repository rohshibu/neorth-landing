NEORTH landing page — deploy to goneorth.netlify.app

1. Deploy this whole folder to your Netlify site (Git push, or "netlify deploy --prod" from this folder).
   Drag-and-drop deploys also work for the waitlist form, but not for the live counter function.
2. Netlify > Site configuration > Forms: make sure form detection is enabled. Sign-ups appear under Forms > waitlist.
   Turn on email notifications there to get an email for every new sign-up.
3. For the live counter: Netlify > User settings > Applications > New access token.
   Add it to Site configuration > Environment variables as NETLIFY_API_TOKEN, then redeploy.
   Until this is set, the page simply hides the counter (it never shows a fake number).
