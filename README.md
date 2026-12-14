# declassify

[![Log in to the workspace](docs/login.svg)](https://kagoeckner.github.io/declassify-site/?login=1)

[Project overview](https://kagoeckner.github.io/declassify-site/) · [Presentation](https://kagoeckner.github.io/declassify-site/government-records-overview.pdf) · [Paper](https://kagoeckner.github.io/declassify-site/government-records-review.pdf)

When the workspace is online, the button opens the verified sign-in page. You can also select **Log in** in the site header. Sign in with your assigned demo account and choose **Technical walkthrough** to watch the full demonstration. The overview, paper, and slides remain available between sessions.

This prototype helps agencies review government records for public release. The examples show how a reviewer checks an AI draft against the source and documents a recommendation. [Read the slide outline](https://kagoeckner.github.io/declassify-site/slides.html) or [read the paper online](https://kagoeckner.github.io/declassify-site/paper.html) for single-column editions with text descriptions of the graphics.

## Access

Choose **Request access** on the overview to ask for a demo account, a repository invitation, or both. Each requires separate approval. Accept a repository invitation before following the private project link. Keep personal details out of public GitHub comments.

## Publishing

GitHub Pages serves `docs/` on `main`. Preview with `python3 -m http.server 8080 --directory docs`. There is no build step, analytics, or third-party JavaScript. Only the published origin can read the cross-origin availability response. No credentials go to GitHub Pages.

For a new session, verify the EC2 HTTPS address and certificate, set the origin and window in `docs/workspace.json`, and allow its exact HTTPS availability endpoint in the three pages’ `connect-src` policies. The header checks the workspace during that window. It falls back to **Demo info** on a failed check or after the cutoff. Set the origin to `null` between deployments.
