# Contributing

Thank you for helping. This tool gives people information about a legal duty, so accuracy matters more than features.

## Fix or improve a translation

1. Open the file for your language in `i18n/` (`es.js`, `hi.js`, `te.js`, `zh.js`).
2. Change the text on the right-hand side only. Keep the key names and anything in curly braces, such as `{d}` or `{date}`, exactly as they are.
3. Keep form names and proper nouns in English: USCIS, AR-11, I-865, I-864, SEVIS, VAWA, My Account.
4. Use plain, everyday language. Many readers are stressed and reading on a phone.
5. Run `node tests/check.js`.
6. Open a pull request and say whether you are a native speaker and whether you have legal or interpreting experience.

`i18n/en.js` is the reference. If the English is wrong or unclear, fix it there first.

## Add a language

1. Copy `i18n/en.js` to `i18n/<code>.js` and change `AR11_STR.en` to `AR11_STR.<code>`.
2. Translate every value. Write a `foot_trans` line saying the translation has not been professionally reviewed.
3. Add the language to `LOCALES` and `HTML_LANG` in `js/logic.js`, a button in the `langs` block of `index.html`, a `<script>` tag at the bottom of `index.html`, and the file name in `tests/check.js`.

## Correct or update a rule

1. Find the rule in [docs/RULES.md](docs/RULES.md).
2. Open an issue or pull request with the rule number, what is wrong, and a link to an official source: uscis.gov, the USCIS Policy Manual, the Federal Register, or the statute or regulation.
3. If the change affects a day count, a date or a link, update `js/rules.js`. If it affects who is covered, update `js/logic.js` and add a scenario to `tests/check.js`.
4. Update `version` and `lastChecked` in `js/rules.js` and the matching row in `docs/RULES.md`.

Rule changes are merged only after an immigration attorney or DOJ-accredited representative has confirmed them.

## What will not be accepted

- Anything that collects, stores or transmits personal information.
- Analytics, trackers, advertising, or scripts and fonts loaded from third parties.
- Features that file with USCIS on a person's behalf or ask for account credentials.
- Branding that could make the site look like a government website.
- Advice about an individual's case.

## Report a problem

Open a GitHub issue. Do not include personal or case details in an issue.
