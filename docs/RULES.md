# Rules the tool applies

Rules version: 2026-12-09. Last checked against sources: December 9, 2026.

**Review status: not yet reviewed by an immigration attorney or accredited representative.**

"Address page" is the USCIS page [How to Change Your Address](https://www.uscis.gov/addresschange). "PA-2026-19 summary" is a [law-firm summary](https://www.murthy.com/2026/12/09/newsflash-uscis-updates-policy-manual-on-change-of-address-requirements-and-penalties/) of the December 9, 2026 USCIS policy alert, which takes effect January 8, 2027. The policy alert and the Policy Manual chapter themselves have not been read.

| # | Rule | What the tool tells the user | Source |
| --- | --- | --- | --- |
| 1 | Nearly all noncitizens in the U.S., green card holders included, must report a move to USCIS within 10 days, with or without a pending case. | Report required. Deadline is the move date plus 10 days. | Address page; PA-2026-19 summary |
| 2 | A and G nonimmigrants are exempt while they keep that status. | Likely exempt. | Address page; PA-2026-19 summary |
| 3 | Visa Waiver visitors are all exempt under current guidance. From January 8, 2027, only stays under 30 days are exempt. | Before January 8, 2027: exempt today, rule changing. For moves dated January 8, 2027 or later with a stay of 30 days or more: report required. | Address page; PA-2026-19 summary |
| 4 | Any noncitizen in the U.S. for less than 30 days is exempt. | Likely exempt. Check again if the stay reaches 30 days. | PA-2026-19 summary |
| 5 | F, M and J visa holders report through SEVIS and are encouraged to update USCIS directly as well. | Report required. Tell the school official or sponsor, and update USCIS. | PA-2026-19 summary |
| 6 | U.S. citizens and nationals have no duty, unless they signed Form I-864. Sponsors report on Form I-865 within 30 days. | No report needed, or Form I-865 within 30 days. Green card holders who are sponsors are told to file both. | Address page |
| 7 | The USCIS online account tool and a mailed paper Form AR-11 both satisfy the duty. A Postal Service forwarding request or an address given in a case inquiry does not. | Online account first. Paper AR-11 as the alternative. | Address page; PA-2026-19 summary |
| 8 | VAWA, T, U and I-751 abuse-waiver cases follow separate address procedures. | Do not use the standard online tool. See the USCIS procedures page and tell your representative. | Address page |
| 9 | Willful failure to report is a misdemeanor and a ground of removability, unless reasonably excusable or not willful. | Shown only when the deadline has passed, with a suggestion to consult an attorney. | PA-2026-19 summary |
| 10 | Each noncitizen in a household reports their own move. | Stated as a general note on the page. | Not yet sourced |

## Open questions

1. **Visa Waiver cutover (rule 3).** Does the narrower exemption apply only to moves on or after January 8, 2027, or to anyone present on that date who moved earlier? The tool assumes the first.
2. **30-day threshold (rules 3 and 4).** Is it measured by intended stay or by days actually present? Does the 10-day clock start on day 30?
3. **Paper AR-11 and pending cases (rule 7).** Does a mailed AR-11 update the address on pending benefit requests, or only satisfy the reporting duty? The tool steers people with pending cases to the online route.
4. **Students (rule 5).** Is a SEVIS update alone enough, or must F, M and J visa holders also report to USCIS?
5. **Children and households (rule 10).** Does each family member report separately, and who reports for a child under 14?
6. **Late filers (rule 9).** Is "report today, then consider speaking with an attorney" sound advice for someone well past the deadline?
7. **Protected cases (rule 8).** Is "do not use the standard online tool" the right instruction, and is anything missing?
8. **Removal proceedings.** People in immigration court owe the court a separate address notice. Should the tool ask about this?
9. **Form AR-11 revision.** USCIS proposed adding employment, schooling and public-benefits questions in May 2026. Has that taken effect?

## Where each rule lives in the code

- Day counts, the Visa Waiver effective date and official links: `js/rules.js`
- Who is covered and which verdict is shown: `evaluate()` in `js/logic.js`
- Scenarios that pin the expected verdicts: `tests/check.js`
