# Graph Report - .  (2026-04-24)

## Corpus Check
- Corpus is ~1,018 words - fits in a single context window. You may not need a graph.

## Summary
- 28 nodes · 22 edges · 12 communities detected
- Extraction: 77% EXTRACTED · 23% INFERRED · 0% AMBIGUOUS · INFERRED: 5 edges (avg confidence: 0.83)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- [[_COMMUNITY_App Bootstrapping|App Bootstrapping]]
- [[_COMMUNITY_Next.js Brand Assets|Next.js Brand Assets]]
- [[_COMMUNITY_Agent Config & Rules|Agent Config & Rules]]
- [[_COMMUNITY_App Layout|App Layout]]
- [[_COMMUNITY_Globe Icon|Globe Icon]]
- [[_COMMUNITY_Window Icon|Window Icon]]
- [[_COMMUNITY_File Icon|File Icon]]
- [[_COMMUNITY_PostCSS Config|PostCSS Config]]
- [[_COMMUNITY_TypeScript Env|TypeScript Env]]
- [[_COMMUNITY_ESLint Config|ESLint Config]]
- [[_COMMUNITY_Next.js Config|Next.js Config]]
- [[_COMMUNITY_Home Page|Home Page]]

## God Nodes (most connected - your core abstractions)
1. `Next.js Project (cred)` - 5 edges
2. `Next.js Framework` - 4 edges
3. `Next.js Breaking Changes Warning` - 4 edges
4. `node_modules/next/dist/docs/` - 3 edges
5. `Next.js Framework` - 3 edges
6. `next/font` - 2 edges
7. `Vercel Platform` - 2 edges
8. `Rationale: Read local Next.js docs before writing code` - 2 edges
9. `File SVG Icon` - 2 edges
10. `Vercel Logo SVG` - 2 edges

## Surprising Connections (you probably didn't know these)
- `Next.js Breaking Changes Warning` --conceptually_related_to--> `Next.js Framework`  [INFERRED]
  AGENTS.md → README.md
- `node_modules/next/dist/docs/` --conceptually_related_to--> `Next.js Framework`  [INFERRED]
  AGENTS.md → README.md
- `CLAUDE.md @AGENTS.md include directive` --references--> `Next.js Breaking Changes Warning`  [EXTRACTED]
  CLAUDE.md → AGENTS.md
- `Next.js Framework` --conceptually_related_to--> `Public Static Assets`  [INFERRED]
  public/vercel.svg → public/next.svg
- `Next.js Logo SVG` --references--> `Next.js Framework`  [EXTRACTED]
  public/next.svg → public/vercel.svg

## Hyperedges (group relationships)
- **Next.js Project Setup and Agent Guidance** — readme_nextjs_project, agents_nextjs_breaking_changes, agents_nextjs_docs_path [INFERRED 0.85]

## Communities

### Community 0 - "App Bootstrapping"
Cohesion: 0.33
Nodes (7): app/page.tsx, create-next-app, Geist Font, next/font, Next.js Framework, Next.js Project (cred), Vercel Platform

### Community 1 - "Next.js Brand Assets"
Cohesion: 0.5
Nodes (5): Next.js Logo SVG, Next.js Framework, Public Static Assets, Vercel Brand / Company, Vercel Logo SVG

### Community 2 - "Agent Config & Rules"
Cohesion: 0.67
Nodes (4): Next.js Breaking Changes Warning, node_modules/next/dist/docs/, Rationale: Read local Next.js docs before writing code, CLAUDE.md @AGENTS.md include directive

### Community 3 - "App Layout"
Cohesion: 1.0
Nodes (0): 

### Community 4 - "Globe Icon"
Cohesion: 1.0
Nodes (2): Globe / World / Internationalization Icon, Globe SVG Icon

### Community 5 - "Window Icon"
Cohesion: 1.0
Nodes (2): Browser Window / Application Window UI Concept, Window SVG Icon

### Community 6 - "File Icon"
Cohesion: 1.0
Nodes (1): File SVG Icon

### Community 7 - "PostCSS Config"
Cohesion: 1.0
Nodes (0): 

### Community 8 - "TypeScript Env"
Cohesion: 1.0
Nodes (0): 

### Community 9 - "ESLint Config"
Cohesion: 1.0
Nodes (0): 

### Community 10 - "Next.js Config"
Cohesion: 1.0
Nodes (0): 

### Community 11 - "Home Page"
Cohesion: 1.0
Nodes (0): 

## Knowledge Gaps
- **9 isolated node(s):** `create-next-app`, `app/page.tsx`, `Geist Font`, `CLAUDE.md @AGENTS.md include directive`, `Vercel Brand / Company` (+4 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **Thin community `App Layout`** (2 nodes): `RootLayout()`, `layout.tsx`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Globe Icon`** (2 nodes): `Globe / World / Internationalization Icon`, `Globe SVG Icon`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Window Icon`** (2 nodes): `Browser Window / Application Window UI Concept`, `Window SVG Icon`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `File Icon`** (1 nodes): `File SVG Icon`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `PostCSS Config`** (1 nodes): `postcss.config.mjs`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `TypeScript Env`** (1 nodes): `next-env.d.ts`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `ESLint Config`** (1 nodes): `eslint.config.mjs`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Next.js Config`** (1 nodes): `next.config.ts`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Home Page`** (1 nodes): `page.tsx`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Next.js Framework` connect `App Bootstrapping` to `Agent Config & Rules`?**
  _High betweenness centrality (0.068) - this node is a cross-community bridge._
- **Why does `Next.js Breaking Changes Warning` connect `Agent Config & Rules` to `App Bootstrapping`?**
  _High betweenness centrality (0.036) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `Next.js Framework` (e.g. with `Next.js Breaking Changes Warning` and `Vercel Platform`) actually correct?**
  _`Next.js Framework` has 3 INFERRED edges - model-reasoned connections that need verification._
- **Are the 2 inferred relationships involving `Next.js Framework` (e.g. with `Vercel Logo SVG` and `Public Static Assets`) actually correct?**
  _`Next.js Framework` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `create-next-app`, `app/page.tsx`, `Geist Font` to the rest of the system?**
  _9 weakly-connected nodes found - possible documentation gaps or missing edges._