# Rendering Strategies Demo: Local Setup and Vercel Deployment Spec

## Purpose
Create one Next.js app that demonstrates CSR, SSR, SSG, and ISR in separate routes, then deploy it to Vercel as a single sharable link.

## Recommended Workspace Location
- Local project folder: `c:\projects\learning\rendering-strategies-demo`
- Final public link: Vercel deployment of that project

## Local Project Setup

### 1. Create the app
Run this from `c:\projects\learning`:

```bash
npx create-next-app@latest rendering-strategies-demo --ts --app
```

Recommended options when prompted:
- TypeScript: yes
- App Router: yes
- ESLint: yes
- Tailwind: optional
- `src/` directory: optional, but stay consistent if you choose it

### 2. Open the project
- Open `c:\projects\learning\rendering-strategies-demo` in VS Code.
- Start the development server:

```bash
cd rendering-strategies-demo
npm run dev
```

- Open `http://localhost:3000` in the browser.

### 3. Create the initial routes
Add these routes:
- `/csr`
- `/ssr`
- `/ssg`
- `/isr`

### 4. Build in this order
1. CSR page first
2. SSR page second
3. SSG page third
4. ISR page fourth

### 5. Keep each page minimal
Each route should include:
- A clear title
- A short explanation of the strategy
- A visible data block showing where the content comes from
- A small note explaining why that strategy is useful

## Suggested File Structure
If using the App Router, use a structure like this:

```text
rendering-strategies-demo/
  app/
    layout.tsx
    page.tsx
    csr/page.tsx
    ssr/page.tsx
    ssg/page.tsx
    isr/page.tsx
  components/
    Nav.tsx
    StrategyCard.tsx
```

## Vercel Deployment Spec

### 1. Prepare the repository
- Initialize git if needed.
- Commit the working app once the routes are in place.
- Push the code to GitHub.

### 2. Import into Vercel
- Sign in to Vercel.
- Choose `Add New Project`.
- Import the GitHub repository for `rendering-strategies-demo`.
- Keep the default Next.js settings unless you have a specific reason to change them.

### 3. Deploy
- Click `Deploy`.
- Wait for the build to finish.
- Use the generated Vercel URL as the single sharable demo link.

### 4. Verify the deployed app
Check that the deployed site:
- Loads the home page
- Navigates to all four routes
- Shows distinct behavior for CSR, SSR, SSG, and ISR
- Matches the local version visually and functionally

## Artifact Plan
Create supporting artifacts alongside the live link:
- CSR note: how data loads in the browser
- SSR note: how HTML is rendered on the server
- SSG note: how the page is prebuilt at build time
- ISR note: how the page is regenerated after revalidation
- Comparison sheet: when to use each strategy
- Screenshots: one per route

## Acceptance Criteria
The setup is complete when:
- The Next.js app runs locally in `rendering-strategies-demo`
- All four routes exist and render correctly
- The app is deployed to Vercel
- The Vercel URL can be shared as one practical demo link
- The artifact set explains the behavior of each strategy

## Recommended Next Step
Implement the CSR page first, then copy the pattern for SSR, SSG, and ISR.
