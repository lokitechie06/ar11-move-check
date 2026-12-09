/* Decision logic. No DOM access in this file, so it can be tested with Node. */
var LOCALES = {en:"en-US", es:"es-US", hi:"hi-IN", te:"te-IN", zh:"zh-CN"};
var HTML_LANG = {en:"en", es:"es", hi:"hi", te:"te", zh:"zh-Hans"};
var lang = "en";
function t(key, vars){
  var s = (AR11_STR[lang] && AR11_STR[lang][key] != null) ? AR11_STR[lang][key] : AR11_STR.en[key];
  return s.replace(/\{(\w+)\}/g, function(m, k){ return vars && vars[k] != null ? vars[k] : m; });
}

/* ---------- Pure logic (no DOM) ---------- */
function parseDate(s){ var p = s.split("-"); return new Date(+p[0], +p[1]-1, +p[2]); }
function addDays(d, n){ var x = new Date(d.getFullYear(), d.getMonth(), d.getDate()); x.setDate(x.getDate()+n); return x; }
function daysBetween(a, b){ return Math.round((Date.UTC(b.getFullYear(),b.getMonth(),b.getDate()) - Date.UTC(a.getFullYear(),a.getMonth(),a.getDate()))/86400000); }
function fmt(d){ return d.toLocaleDateString(LOCALES[lang],{year:"numeric",month:"long",day:"numeric"}); }

function nextStep(a){
  if(!a.citizen) return "citizen";
  if(a.citizen === "yes"){
    if(!a.sponsor) return "sponsor";
    if(a.sponsor === "no") return "result";
    if(!a.move) return "move";
    return "result";
  }
  if(!a.status) return "status";
  if(a.status === "ag") return "result";
  if(a.status === "vwp" || a.status === "other"){
    if(!a.stay) return "stay";
    if(a.stay === "no") return "result";
  }
  if(!a.move) return "move";
  if(!a.pending) return "pending";
  if(a.pending === "yes" && !a.special) return "special";
  if(a.move !== "none" && !a.account) return "account";
  return "result";
}

function evaluate(a, today){
  var L = RULES.links, V = {d:RULES.reportDays, s:RULES.sponsorDays, m:RULES.shortStayDays};
  var r = {tone:"clear", pill:"", headline:"", reasons:[], steps:[], ready:[], notes:[], deadline:null};
  var moved = a.move === "moved" && a.moveDate;
  var moveDate = moved ? parseDate(a.moveDate) : null;

  /* U.S. citizens and nationals */
  if(a.citizen === "yes"){
    if(a.sponsor === "no"){
      r.pill = t("p_none"); r.headline = t("h_citizen"); r.reasons.push(t("r_citizen"));
      return r;
    }
    r.tone = "required"; r.pill = t("p_sponsor"); r.headline = t("h_sponsor", V);
    r.reasons.push(t("r_sponsor"));
    if(moved) setDeadline(r, moveDate, RULES.sponsorDays, today);
    r.steps.push({text:t("s_sponsor1"), href:L.i865, label:t("l_i865")});
    r.steps.push({text:t("s_sponsor2", V)});
    return r;
  }

  /* Exemptions */
  if(a.status === "ag"){
    r.pill = t("p_exempt"); r.headline = t("h_ag"); r.reasons.push(t("r_ag")); r.notes.push(t("n_ag", V));
    return r;
  }
  if(a.stay === "no"){
    r.pill = t("p_exempt"); r.headline = t("h_short", V);
    r.reasons.push(t(a.status === "vwp" ? "r_short_vwp" : "r_short_other", V));
    r.notes.push(t("n_short", V));
    return r;
  }

  var ref = moveDate || today;
  var vwpNotYet = a.status === "vwp" && ref < parseDate(RULES.vwpNarrowedFrom);

  /* Verdict */
  if(a.move === "none"){
    r.pill = t("p_nothing"); r.headline = t("h_nothing"); r.reasons.push(t("r_nothing", V));
    r.steps.push({text:t("s_check1"), href:L.account, label:t("l_account")});
    r.steps.push({text:t("s_check2")});
    if(a.pending === "yes") r.notes.push(t("n_check_pending"));
    if(a.special && a.special !== "no") r.notes.push(t("n_check_special"));
    return r;
  }

  if(vwpNotYet){
    r.pill = t("p_vwp"); r.headline = t("h_vwp");
    r.reasons.push(t("r_vwp1", V)); r.reasons.push(t("r_vwp2"));
  } else {
    r.tone = "required";
    r.pill = t(a.move === "planning" ? "p_after" : "p_required");
    r.headline = t(a.move === "planning" ? "h_after" : "h_required", V);
    r.reasons.push(t("reason_" + (a.status === "lpr" || a.status === "student" || a.status === "vwp" ? a.status : "other"), V));
    if(a.pending === "no") r.reasons.push(t("r_nopending"));
  }
  if(moved && !vwpNotYet) setDeadline(r, moveDate, RULES.reportDays, today);

  /* How to file */
  if(a.special === "yes" || a.special === "unsure"){
    if(r.tone !== "overdue") r.pill = t("p_special");
    r.steps.push({text:t("s_special1"), href:L.hub, label:t("l_hub_special")});
    if(a.special === "unsure") r.steps.push({text:t("s_special_unsure")});
    r.steps.push({text:t("s_special_rep"), href:L.legal, label:t("l_legal")});
  } else if(a.account === "yes"){
    r.steps.push({text:t("s_acc1"), href:L.account, label:t("l_account")});
    r.steps.push({text:t("s_acc2")});
    if(a.pending === "yes") r.steps.push({text:t("s_acc_pending")});
    r.steps.push({text:t("s_acc_save")});
  } else {
    r.steps.push({text:t("s_noacc1"), href:L.account, label:t("l_create")});
    r.steps.push({text:t("s_noacc2"), href:L.ar11, label:t("l_ar11")});
    if(a.pending === "yes") r.steps.push({text:t("s_noacc_pending")});
  }
  if(a.status === "student") r.steps.push({text:t("s_student")});

  r.ready = [t("ready_addr"), t("ready_date")];
  if(a.pending === "yes") r.ready.push(t("ready_receipts"));
  r.ready.push(t("ready_anum"));

  r.notes.push(t("n_usps"));
  if(a.status === "lpr") r.notes.push(t("n_lpr", V));
  if(r.tone === "overdue") r.notes.push(t("n_overdue"));
  r.notes.push(t("n_edition"));
  return r;
}

function setDeadline(r, moveDate, days, today){
  var due = addDays(moveDate, days), left = daysBetween(today, due);
  r.deadline = {date: due, left: left};
  if(left < 0){ r.tone = "overdue"; r.pill = t("p_overdue"); r.headline = t("h_overdue"); }
}
