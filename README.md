# Baby Shower Idea Board — Netlify deploy

This version stores ideas and votes in **Netlify Blobs** through a serverless
function, so it keeps working once it's hosted (unlike a plain downloaded
HTML file). Because it needs a function, drag-and-drop deploy (Netlify Drop)
won't work — you'll need the Netlify CLI. It's a one-time setup.

## 1. Install Node.js (if you don't have it)
Download and install from https://nodejs.org (this also installs `npm`).

## 2. Open a terminal in this folder
Mac: Terminal app. Windows: Command Prompt or PowerShell.
`cd` into this unzipped folder.

## 3. Install the project's dependency
```
npm install
```

## 4. Install the Netlify CLI (one-time, if you don't have it)
```
npm install -g netlify-cli
```

## 5. Log in to your Netlify account
```
netlify login
```
This opens a browser window to authenticate — log in with the account you
already signed up with.

## 6. Link or create a site
```
netlify init
```
Choose **"Create & configure a new site"**, pick your team, and give it a
name (this becomes part of your URL, e.g. `your-name.netlify.app`).

## 7. Deploy
```
netlify deploy --prod
```
When it finishes, it prints a live URL — that's your idea board. Share that
link in Teams.

## Notes
- The site is set to `noindex` so search engines won't list it, but the URL
  itself is still public — anyone with the link can view and add ideas.
- All ideas/votes are stored in one shared Netlify Blobs store. To reset the
  board, redeploy and clear the store from the Netlify dashboard (Blobs
  section), or just tell me and I can add a "reset board" admin button.
- If `netlify deploy --prod` ever fails mentioning the function couldn't
  bundle `@netlify/blobs`, make sure you ran `npm install` in this folder
  first (step 3).
