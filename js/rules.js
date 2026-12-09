/* Rules: edit here when USCIS guidance changes. Every value needs a source in docs/RULES.md. */
var RULES = {
  version: "2026-12-09",
  reviewed: false,         // set to true once an attorney or accredited representative has confirmed the rules; hides the draft banner
  lastChecked: "2026-12-09",
  reportDays: 10,          // noncitizens: days after moving
  sponsorDays: 30,         // Form I-865 sponsors
  shortStayDays: 30,       // stays shorter than this are outside the requirement
  vwpNarrowedFrom: "2027-01-08", // PA-2026-19: Visa Waiver visitors exempt only for stays under 30 days
  links: {
    hub: "https://www.uscis.gov/addresschange",
    account: "https://my.uscis.gov/",
    ar11: "https://www.uscis.gov/ar-11",
    i865: "https://www.uscis.gov/i-865",
    legal: "https://www.immigrationadvocates.org/legaldirectory/"
  }
};
