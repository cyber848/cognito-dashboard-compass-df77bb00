# Project memory

## Product intent & audience

- Product: **Cognito** — exam revision resources platform.
- Origin: project was scaffolded via Lovable; actively being de-branded from Lovable on the frontend.

## Brand personality & voice

- Brand identity: **Cognito**, represented by a gear logo (used as favicon and implied site branding).

## Visual design & UX direction

- Favicon: replaced `favicon.ico` with a Cognito-branded SVG gear icon.
- Browser tab title: "Cognito".
- Meta/social tags updated to describe Cognito exam revision resources (description, author, twitter tags).

## Decisions, constraints & rationale

- Lovable frontend signs removed from `__root.tsx` (TanStack Router root): title, description, author, twitter meta swapped to Cognito.
- Old `favicon.ico` deleted; replaced with Cognito SVG.
- Framework: vite-react with TanStack Router.
- Pre-existing build failure: project build config depends on `@lovable.dev/vite-tanstack-config`, which is not installed in this environment. Unrelated to the branding edits; unresolved.

## Open questions & assumptions

- Whether other Lovable references remain outside the frontend (config files, package metadata, backend, comments).
- Whether the missing `@lovable.dev/vite-tanstack-config` dependency should be removed/replaced or installed to restore builds.
- Whether a full Cognito favicon asset (non-SVG) is needed for broader browser support.