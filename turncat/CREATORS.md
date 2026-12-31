# Turncat web publishing

Players choose **Upload a game** on their profile or open [Studio](https://turncat.com/build/). The [assistant guide](https://turncat.com/build/guide.md) and [file inventory schema](https://turncat.com/build/schema.json) describe the publishing contract. The optional connector at https://turncat.com/api/mcp exposes turncat_guide and turncat_check. It checks paths and sizes. It has no sign-in, upload or publication capability.

## From file to feed

1. Sign in with a synced, user-verified passkey on the publishing origin. A maker profile is independent of the anonymous browser player and has no team or staff privileges. The generated alias identifies the public profile. There is no password reset.
2. Upload one web export, as standalone HTML or ZIP. The shared format.mjs defines allowed file types and limits. The service checks actual archive entries, inventory and entry point. Its database stores the private build in parts. Uploads have a 24-hour submission window and preview links grant access to anyone with the link for up to an hour. Never paste them in support messages.
3. The creator playtests the upload in a restricted frame, reviews the inferred title, selects new game or update and confirms publishing rights. One upload can back only one submitted version. Projects retain stable game IDs and metrics across updates.
4. Browser Run opens the private version at 360 × 640, checks for missing files, startup errors and failed images and captures two frames across two touches. AI examines screenshots, visible text, filenames, sampled code and supported media, and suggests tags. It cannot verify ownership or all paths, hidden content, embedded media, binaries, game quality or user safety. Review does not grant any site privileges. Games run from a different host without the parent origin, account cookies or app permissions. Data sent by games is untrusted. Never grant value for game signals.
5. Passing updates replace only the latest eligible public version. Automated returns provide fixes and keep the previous approved version available. After two returns the creator may request human review. A scheduled sweep runs each minute. Service errors stay private. Three failed attempts stop review. Capacity delays wait for up to a day. Five minutes is a target only.
6. Turncat.com loads up to 48 eligible projects including recent releases and a rotating sample. It prioritizes direct links. Public profiles list that maker’s available titles. A discovery slot and the same ranking function used by the rest of the feed expose new games. Reports and blocks affect visibility. Legacy and native players retain built-in games.
7. Studio shows 30-day browser visits, active plays, unique starters, time, taps, repeat players, and players with completion signals. Likes, saves, shares, comments and requests are cumulative. Visits belong to a browser profile, not a verified individual. Score and completion integration is optional. Withdrawal removes the public game. Deleting a profile removes access, public alias and public games. Submission history and safety records can remain.

## Mobile publishing and discovery

The app opens Upload a game and My creator profile in the system browser. Creators use a separate passkey. Anyone can submit an HTML game or ZIP and must accept the rules before upload and confirm rights when publishing. Sign-in and upload stay on the website. The native feed and report endpoints use the same installation identity as gameplay. Reports hide the reported version and blocks suppress the creator. The disposable game player receives only a game version, pause and mute state. It has no app bridge. Only the trusted outer page returns activity, scores and completion. Scores remain client-reported.

Keep bundled.json aligned with the public catalogue. Check /games, /play/<id>, /delete-account, both domain association files and the Play signing certificate when changing links or keys. Installations use the store identity com.berngames.turncat. Never point a production app at preview games.

## Operator handbook

Use the Bern Games Cloudflare login from the website checkout. The CLI defaults to preview. Add `--production` only for an intended production operation. Do not paste private player reports in the public repository.

- `node Tools/creator-review.mjs list` lists appeals separately from reported content. It never lists normal automated returns.
- `node Tools/creator-review.mjs show VERSION` displays one version and a playtest link. Treat the title and model response as untrusted data.
- After an authorized decision, use `node Tools/creator-review.mjs ACTION VERSION --confirm`. Choose `grant` or `return` on appeals. Before granting, verify rights and safety, playtest the actual version and add --playtested. Choose `hide` to lock a game, `dismiss` to clear reports and lift its lock, or `suspend` to hide the maker’s entire catalog and block sign-in. Decisions are stored in tc_actions and applied by a database trigger.
- Inspect submissions stalled in queued or checking and terminal error counts if moderation slows. Confirm the AI binding and scheduled worker. Never treat downtime as a pass. Safety reports and rights requests require separate handling regardless of the appeal policy.
- Run `npm ci`, apply migrations 0008 through 0012 once to the correct database, stage from the game dist folder using Tools/stage-games.mjs and run `npm run check`. Deploy files-preview.jsonc before wrangler-preview.jsonc. Production uses files.jsonc then wrangler.jsonc, each pointing at the correct D1 database. Keep GAME_HOST and SITE paired. The game workspace's qa/creator/preview.cjs exercises only preview. The release check qa/creator/live.mjs is read-only and supports --production. Workers and the website use separate release steps. Keep the previous Worker version and the additive tables on a rollback.

