0007. Preserve fullscreen across game navigation

Date: 2026-12-25 · Status: Accepted

## Context

Scott reported that Home exits page fullscreen in Ecosia on his Mac. A top-level document navigation unloads the fullscreen owner, so requesting fullscreen again after loading another page cannot preserve the player's mode reliably.

## Decision

Keep the current document as the fullscreen owner. On an ordinary same-tab click to one of Earthword's four page URLs while page fullscreen is active, display the destination in one same-origin iframe. Further navigation stays inside that frame. The shared fullscreen controls operate on the outer document, and its fullscreen changes update the visible controls. Windowed navigation, modified clicks and external links retain browser behavior.

## Consequences

- Home, More games and choosing another game preserve page fullscreen. Exit full screen and Escape remain available.
- The old page is hidden and inert; its calm sounds pause. The visible frame receives focus. The browser address and title follow its page, and existing storage keys preserve progress.
- One original page remains in memory as the host until the tab reloads or closes. There is no framework or runtime dependency, and the four pages remain directly addressable.
- This supplements decision 0005. Real Ecosia Mac verification and the remaining Safari/accessibility checks are recorded in docs/DESIGN-AUDIT.md.
