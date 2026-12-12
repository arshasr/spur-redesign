# Spur — From First Login to First Value

A desktop-first hiring assessment prototype for a brand starting a Spur trial. The workspace starts with website chat live and two of four onboarding steps complete.

[Open the live prototype](https://arshasr.github.io/spur-redesign/) · [View the finalized designs in Figma](https://www.figma.com/design/fwzQr9PoZ8tFG9K2QlfLEq/Spur-Redesign-Arsh?node-id=0-1)

The prototype lets a new brand review setup progress, check channel requirements and explore a fictional store before connecting a business account.

## Three design interventions

These observations come from the assessment brief and screens. They are design hypotheses without measured outcomes.

1. A new workspace has little operational activity to guide the next action. Home pairs progress with the next setup task and keeps operational metrics available below.
2. A user who skips the initial sample experience needs a way back. Home offers a repeatable preview with a persistent exit and separate fictional business activity.
3. Personal accounts can leave users unsure how to proceed. Each connection dialog offers optional preparation guidance, sample exploration and deferral while keeping the eligible account path visible.

## Run locally

Use Node.js 22.12+ and npm. If you already have a checkout, start with `npm ci` in the project root.

```sh
git clone https://github.com/arshasr/spur-redesign.git
cd spur-redesign
npm ci
npm run dev
```

Open the URL Vite prints. For a production check, run `npm run build` and then `npm run preview`.

## GitHub Pages

In **Settings → Pages**, select **GitHub Actions** as the source. Each push to `main` runs [the deployment workflow](.github/workflows/deploy.yml). It installs locked dependencies with `npm ci`, runs the production build and publishes `dist`. To redeploy manually, use **Actions → Deploy to GitHub Pages → Run workflow**.

Vite serves the app and its assets under `/spur-redesign/`. Update the base in `vite.config.ts` if the repository name changes.

## Walkthrough

1. On Home, collapse and reopen the checklist. Choose **Connect Instagram**.
2. Expand the personal account question. Try **View setup guide** and return. Choose **Explore sample data**. Cancel to return to the expanded guidance, then repeat and confirm.
3. Inspect Aura Botanics activity, unread conversations and channels. Choose **Exit sample data** and check the original progress and website chat.
4. Choose **Connect WhatsApp**, review the three number options, expand the personal number question and choose **Set up later**.
5. Enter sample data directly from Home and exit again. Escape dismisses the topmost dialog.

## Implementation

React, TypeScript, Vite, CSS, Lucide and locally bundled Inter. Native dialogs handle keyboard navigation. Local storage remembers sample mode and checklist visibility across reloads. Session storage retains the workspace scroll position. Channel choices are temporary. Sample values, dates and messages are illustrative fixtures.

## Prototype limitations

The prototype excludes real account authorization, login, signup, billing, AI agent creation and testing, Inbox operations, workflow building, and global navigation changes. Out-of-scope controls explain the boundary. The setup guides summarize preparation only. No account changes, migrations or chat history guarantees are made.

## Development tools

OpenAI Codex implemented and checked the frontend using the seven PNG exports. The Figma connector could not read the source file. Visual checks and interaction tests used the Codex in-app browser and its Playwright controls. npm managed dependencies, Prettier formatted the source, and the production build runs the TypeScript checker and Vite.
