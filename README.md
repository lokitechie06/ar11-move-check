# AR-11 Move Check

A free community tool that helps noncitizens in the United States work out whether they need to report a new address to USCIS, by when, and through which official channel.

It is a short wizard: a few multiple-choice questions, then a verdict, a deadline countdown and steps that link to uscis.gov.

**This is not a government website and it is not legal advice.**

## Status: not ready for the public

> The rules in this tool have **not yet been reviewed by an immigration attorney or accredited representative**, and the translations have not been reviewed by native speakers. Please do not promote it to the public until both reviews are done. See [docs/RULES.md](docs/RULES.md) for the rules and the open questions.

## What it does

- Asks about citizenship, immigration category, length of stay, move date, pending cases and whether the person has a USCIS online account.
- Shows whether a report is required, likely not required, or follows a special procedure.
- Calculates the deadline (10 days after a move, or 30 days for Form I-865 sponsors).
- Gives steps for the USCIS online account route and the paper Form AR-11 route.
- Steers people with VAWA, T, U or I-751 abuse-waiver cases away from the standard online tool.
- Works in English, Spanish, Hindi, Telugu and Simplified Chinese.

## What it never does

- It does not collect names, A-numbers, receipt numbers or addresses.
- It does not file anything with USCIS.
- It cannot look up what address USCIS has on file. Only the person can see that, in their own USCIS account.
- It sends nothing to a server. There is no backend, no analytics and no third-party script or font. The only thing saved in the browser is the chosen language.

## Run it

Open `index.html` in a browser. There is no build step and nothing to install.

To host it, serve the repository as static files. On GitHub: Settings, Pages, deploy from the `main` branch, root folder.

## Layout

| Path | What it holds |
| --- | --- |
| `index.html` | Page markup and styles |
| `js/rules.js` | The rules as data: day counts, effective dates, official links |
| `js/logic.js` | Decision logic, with no page access so Node can test it |
| `js/app.js` | Questions and page rendering |
| `i18n/*.js` | One file of text per language |
| `docs/RULES.md` | Each rule in plain English, with its source and open questions |
| `tests/check.js` | Checks the languages match and the logic gives the expected verdicts |

## Test

```
node tests/check.js
```

The same check runs on every push and pull request.

## Contributing

Translation fixes and rule corrections are the most useful help. See [CONTRIBUTING.md](CONTRIBUTING.md).

## Sources

- USCIS, [How to Change Your Address](https://www.uscis.gov/addresschange)
- Murthy Law Firm, [summary of USCIS Policy Alert PA-2026-19](https://www.murthy.com/2026/12/09/newsflash-uscis-updates-policy-manual-on-change-of-address-requirements-and-penalties/), December 9, 2026

The rules that take effect on January 8, 2027 come from the law-firm summary. They have not been checked against the text of USCIS Policy Manual Volume 1, Part A, Chapter 10.

## License

MIT. See [LICENSE](LICENSE).
