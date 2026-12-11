# US TWO — V2.2 final update

This release is based on V2.0, not the V2.1 rename. US TWO is the only product name. Existing gameplay, device preferences, audio and dark mode are unchanged. The Node package and new-deployment Blueprint use the name `us-two`.

## Existing GitHub and Render service

1. Extract the complete project ZIP. Do not upload the ZIP itself.
2. Copy the extracted contents into your existing cloned GitHub repository, preserving `public/`, `server/`, `test/` and the root files. Replace matching files. For browser uploads, drag the folders and files into GitHub together; GitHub Desktop is an alternative.
3. Commit and push to the existing branch (normally `main`).
4. On the existing Render Web Service, use Manual Deploy > Deploy latest commit if auto-deploy is disabled.
5. Refresh the website on both phones and create a new room.

Keep the existing Render service and URL. If the existing service is managed by a Render Blueprint, retain its existing resource name in your own `render.yaml` before syncing; the supplied configuration is intended for new deployments.

Build command: `npm ci && npm run build`

Start command: `npm start`

Root directory: leave empty if package.json is at repository root.

Existing rooms are in server memory and are cleared when the service restarts. Device preferences keep their existing storage keys. Background audio starts after a browser interaction. Android and iOS native apps are not included.
