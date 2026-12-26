# Arya Ardytia Putra

Building Web3 applications, on-chain monitoring tools, trading analytics, and developer automations. TypeScript, Next.js, Python, Sui/EVM.

I build focused, practical software — from interactive Web3 web platforms to alert-only on-chain monitors, analytics CLIs, and developer tools.

## Projects

| Repo | What it does | Stack |
| --- | --- | --- |
| [blockplain](https://github.com/padit8035-glitch/blockplain) | Interactive Indonesian Web3 & blockchain education platform with a 4-stage academy, risk-free browser wallet & scam simulator, and AI explainer ([live site](https://padit8035-glitch.github.io/blockplain/)) | Next.js, TypeScript, Tailwind, Framer Motion |
| [hermes-wallet-tracker](https://github.com/padit8035-glitch/hermes-wallet-tracker) | Multi-wallet on-chain monitor: polls trades and ERC20 transfers, queues alerts for Telegram delivery | Python, EVM RPC, Telegram |
| [tele-snipe-sui](https://github.com/padit8035-glitch/tele-snipe-sui) | Telegram bot that watches X accounts and project sites for new SUI/EVM/SOL contract addresses and alerts per project | TypeScript, grammy, SQLite |
| [token-radar](https://github.com/padit8035-glitch/token-radar) | Pre-token protocol valuation radar ranking DeFi projects by implied value from DefiLlama snapshots | TypeScript, DeFi Analytics |
| [trade-journal](https://github.com/padit8035-glitch/trade-journal) | CLI that turns a raw trade log into expectancy, profit factor, R-multiples, max drawdown, and a disposition-effect check | Python, SQLite, stdlib only |
| [mend](https://github.com/padit8035-glitch/mend) | Universal patch CLI supporting unified diffs, SEARCH/REPLACE blocks, V4A patches, and JSON text-editor calls with fuzzy matching and atomic writes | TypeScript, Node.js CLI |
| [tiny-chess](https://github.com/padit8035-glitch/tiny-chess) | Compact 4 KB pure-Python chess engine that outperforms the sunfish baseline | Python |
| [p1-cs-percetakan](https://github.com/padit8035-glitch/p1-cs-percetakan) | Customer-service bot for a printing company: local keyword pricing with no API key, plus an LLM mode with price guardrails | JavaScript, LLM |
| [p2-quotation-rembo](https://github.com/padit8035-glitch/p2-quotation-rembo) | Quotation calculator for printing jobs: live line-item pricing, order summary, and printable quote | HTML, CSS, JavaScript |
| [rembo-printing-web](https://github.com/padit8035-glitch/rembo-printing-web) | Responsive landing site for a commercial printing company ([live site](https://rembo-printing-web.vercel.app)) | HTML, CSS, JavaScript |
| [Geprek Gacor](https://github.com/padit8035-glitch/padit8035-glitch/tree/main/docs/geprek-gacor) | Mobile food ordering demo with spice customization, a persistent cart and WhatsApp message preview | HTML, CSS, JavaScript |

## Notes on how I build

- **Zero dependencies where the standard library will do.** `trade-journal` has no `pip install`, no lockfile, and runs on three Python versions in CI.
- **The maths is the product.** Analytics are pure functions with no I/O, so risk calculations are tested directly rather than through a database.
- **Validate at the boundary.** Inputs and CSV rows are checked on import; bad rows are reported by line number and skipped, never inserted silently.
- **Tests are plain asserts.** No unnecessary ceremony — just direct checks that fail immediately if the logic breaks.

## Stack

`TypeScript` · `Next.js` · `React` · `Tailwind CSS` · `Python` · `Node.js` · `SQLite` · `grammy` · `@mysten/sui` · `EVM RPC` · `Linux / systemd`
