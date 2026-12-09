/* Questions and page rendering. */
/* ---------- Questions: [value, label key, sub-label key] ---------- */
var QUESTIONS = {
  citizen: {title:"q_citizen", opts:[["yes","yes"],["no","no","citizen_no_sub"]]},
  sponsor: {title:"q_sponsor", help:"q_sponsor_help", opts:[["yes","yes"],["no","no"]]},
  status: {title:"q_status", opts:[["lpr","st_lpr","st_lpr_sub"],["student","st_student","st_student_sub"],["vwp","st_vwp","st_vwp_sub"],["ag","st_ag","st_ag_sub"],["other","st_other","st_other_sub"]]},
  stay: {title:"q_stay", opts:[["yes","stay_yes"],["no","stay_no"]]},
  move: {title:"q_move", help:"q_move_help"},
  pending: {title:"q_pending", help:"q_pending_help", opts:[["yes","yes"],["no","no"]]},
  special: {title:"q_special", help:"q_special_help", opts:[["no","no"],["yes","yes"],["unsure","unsure"]]},
  account: {title:"q_account", help:"q_account_help", opts:[["yes","yes"],["no","no"]]}
};

/* ---------- Rendering ---------- */
var answers = {}, trail = [];

function h(tag, props, kids){
  var e = document.createElement(tag), k;
  for(k in (props||{})){ if(k === "class") e.className = props[k]; else if(k.slice(0,2) === "on") e.addEventListener(k.slice(2), props[k]); else e.setAttribute(k, props[k]); }
  [].concat(kids||[]).forEach(function(c){ if(c != null) e.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
  return e;
}
function answer(key, val){ trail.push(key); answers[key] = val; render(true); }
function back(){ var k = trail.pop(); if(k){ delete answers[k]; if(k === "move") delete answers.moveDate; } render(true); }
function restart(){ answers = {}; trail = []; render(true); }
function isoToday(){ var d = new Date(); return d.getFullYear() + "-" + String(d.getMonth()+1).padStart(2,"0") + "-" + String(d.getDate()).padStart(2,"0"); }

function setLang(code, keepFocus){
  lang = AR11_STR[code] ? code : "en";
  document.documentElement.lang = HTML_LANG[lang];
  try { localStorage.setItem("ar11-lang", lang); } catch(e){}
  [].forEach.call(document.querySelectorAll("#langs button"), function(b){ b.setAttribute("aria-pressed", b.getAttribute("data-lang") === lang ? "true" : "false"); });
  var map = {"t-draft":"draft","t-notice":"notice","t-intro":"intro","t-facts-h":"facts_h","t-fact1":"fact1","t-fact2":"fact2","t-fact3":"fact3","t-foot-trans":"foot_trans","t-foot-src":"foot_src","t-src1":"src1","t-src2":"src2","t-foot-caveat":"foot_caveat","t-foot-help":"foot_help","t-legal-dir":"l_legal_dir"};
  for(var id in map) document.getElementById(id).textContent = t(map[id]);
  document.getElementById("t-foot-rules").textContent = t("foot_rules", {v:RULES.version, date:fmt(parseDate(RULES.lastChecked))});
  document.getElementById("t-draft").hidden = !!RULES.reviewed;
  render(false);
}

function render(focus){
  var step = nextStep(answers), body = document.getElementById("q-body"), title = document.getElementById("q-title");
  body.textContent = "";
  document.getElementById("bar").style.width = (step === "result" ? 100 : Math.min(90, 14 * (trail.length + 1))) + "%";
  document.getElementById("step-label").textContent = step === "result" ? t("step_result") : t("step_q", {n: trail.length + 1});
  if(step === "result") renderResult(body, title); else renderQuestion(step, body, title);
  if(focus) title.focus();
}

function renderQuestion(step, body, title){
  var q = QUESTIONS[step], V = {m:RULES.shortStayDays};
  title.textContent = t(q.title, V);
  if(q.help) body.appendChild(h("p", {class:"help"}, t(q.help)));
  if(step === "move"){
    var input = h("input", {type:"date", id:"move-date", max:isoToday()});
    var go = h("button", {class:"primary", type:"button", id:"move-date-go", disabled:"", onclick:function(){ answers.moveDate = input.value; answer("move","moved"); }}, t("move_date_go"));
    input.addEventListener("input", function(){ go.disabled = !input.value || input.value > isoToday(); });
    body.appendChild(h("div", {class:"datebox"}, [h("label", {for:"move-date"}, t("move_date_label")), input, go]));
    body.appendChild(optButton("move", "planning", t("move_planning")));
    body.appendChild(optButton("move", "none", t("move_none")));
  } else {
    q.opts.forEach(function(o){ body.appendChild(optButton(step, o[0], t(o[1], V), o[2] ? t(o[2]) : null)); });
  }
  if(trail.length) body.appendChild(h("button", {class:"link-btn", type:"button", id:"back-btn", onclick:back}, t("back")));
}
function optButton(step, val, label, sub){
  return h("button", {class:"opt", type:"button", id:"opt-" + step + "-" + val, onclick:function(){ answer(step, val); }}, [label, sub ? h("small", null, sub) : null]);
}

function deadlineText(left){
  if(left < -1) return t("dl_overdue", {n:-left});
  if(left === -1) return t("dl_overdue_one");
  if(left === 0) return t("dl_today");
  if(left === 1) return t("dl_left_one");
  return t("dl_left", {n:left});
}
function renderResult(body, title){
  var r = evaluate(answers, new Date());
  title.textContent = r.headline;
  body.appendChild(h("span", {class:"pill " + r.tone}, r.pill));
  if(r.deadline) body.appendChild(h("div", {class:"deadline" + (r.deadline.left < 0 ? " overdue" : "")}, [h("b", null, deadlineText(r.deadline.left)), t("dl_deadline", {date:fmt(r.deadline.date)})]));
  section(body, t("sec_why"), "ul", r.reasons);
  section(body, t("sec_do"), "ol", r.steps);
  section(body, t("sec_ready"), "ul", r.ready);
  section(body, t("sec_know"), "ul", r.notes);
  var status = h("p", {class:"status", id:"copy-status", role:"status"});
  body.appendChild(h("div", {class:"row"}, [
    h("button", {class:"primary", type:"button", id:"copy-btn", onclick:function(){ copySummary(r, status); }}, t("copy")),
    h("button", {class:"link-btn", type:"button", id:"restart-btn", onclick:restart}, t("restart")),
    h("button", {class:"link-btn", type:"button", id:"back-btn", onclick:back}, t("back"))
  ]));
  body.appendChild(status);
}
function section(body, heading, listTag, items){
  if(!items.length) return;
  body.appendChild(h("h3", null, heading));
  body.appendChild(h(listTag, null, items.map(function(it){
    if(typeof it === "string") return h("li", null, it);
    return h("li", null, [it.text, it.href ? " " : null, it.href ? h("a", {href:it.href, target:"_blank", rel:"noopener"}, it.label) : null]);
  })));
}
function summaryText(r){
  var out = [r.headline];
  if(r.deadline) out.push(t("dl_deadline", {date:fmt(r.deadline.date)}));
  if(r.steps.length){ out.push("", t("sum_do")); r.steps.forEach(function(s, i){ out.push((i+1) + ". " + s.text + (s.href ? " " + s.href : "")); }); }
  if(r.ready.length){ out.push("", t("sum_ready")); r.ready.forEach(function(s){ out.push("- " + s); }); }
  out.push("", t("sum_foot") + " " + RULES.links.hub);
  return out.join("\n");
}
function copySummary(r, status){
  var done = function(){ status.textContent = t("copied"); };
  var fail = function(){ status.textContent = t("copy_fail"); };
  try { navigator.clipboard.writeText(summaryText(r)).then(done, fail); } catch(e){ fail(); }
}

if(typeof document !== "undefined"){
  var start = "en";
  try { start = localStorage.getItem("ar11-lang") || ""; } catch(e){ start = ""; }
  if(!AR11_STR[start]){ var nav = (navigator.language || "en").slice(0,2).toLowerCase(); start = AR11_STR[nav] ? nav : "en"; }
  [].forEach.call(document.querySelectorAll("#langs button"), function(b){ b.addEventListener("click", function(){ setLang(b.getAttribute("data-lang")); }); });
  setLang(start);
}
