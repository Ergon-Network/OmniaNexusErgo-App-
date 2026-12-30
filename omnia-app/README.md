# Omnia Nexus Ergo App (React shell)

Runnable **Vite + React + TypeScript + Zustand** prototype for Omnia Nexus Ergo Network.

Ergo-first. **Not mainnet.** Local balances only.

## Quick start

```bash
cd omnia-app
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

```bash
npm run build    # output in dist/
npm run preview  # serve production build
```

## Live HTML prototype (no install)

https://ergon-network.github.io/ergon-network/

## Folder layout

```
omnia-app/
  package.json
  vite.config.ts
  tsconfig.json
  index.html
  src/
    main.tsx
    App.tsx          # screens + navigation
    styles.css
    lib/
      data.ts        # nav, listings, phases, faith, seeds
      store.ts       # zustand state + localStorage
      i18n.ts        # EN + other languages
      types.ts
  public/
```

## What works in this shell

- Side menu (all module routes)
- Bottom nav: Home · Market · + Create · Wallet · Profile
- Feed, market cart, wallet/bank, plans, AI Q&A, trade demo, messages, groups, share, roadmap, settings, and more
- Language chips + settings toggles
- State persists in `localStorage` key `ergon-network-v1`

## Related repos

| Repo | Role |
|------|------|
| [ergon-network](https://github.com/Ergon-Network/ergon-network) | Full HTML prototype + Project Bible + mainnet phases |
| [OmniaNexusErgo-App-](https://github.com/Ergon-Network/OmniaNexusErgo-App-) | Grok App Builder workspace and standalone React shell |

## License

See parent / project LICENSE.
