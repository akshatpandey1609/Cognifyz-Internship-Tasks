# Task 5: VaultLedger IO (Cognifyz Software Development)

Persistent file-backed CRUD ledger with a Chrome-ready login + 3D vault dashboard.

## Files
- `login.html` — Secure login screen (redirects to `index.html` on unlock)
- `index.html` — VaultLedger IO dashboard (floating ₹ gold coins, 3D vault IN/OUT animation, CRUD, `localStorage`, Export `ledger.json`)
- `ledger.js` — Node.js `fs/promises` atomic write CLI (`ledger.json.tmp` -> `ledger.json`)
