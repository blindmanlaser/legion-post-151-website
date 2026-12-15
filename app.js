// Renders every page from content.js. Content edits belong in content.js, not here.
// Each block only runs if its target element is on the current page.
(function () {
  const S = window.SITE;
  const $ = (id) => document.getElementById(id);
  const set = (id, fn) => { const el = $(id); if (el) fn(el); };
  const esc = (s) => String(s || "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const WEEK = [1, 2, 3, 4, 5, 6, 0];
  const now = new Date();
  const today = now.getDay();
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  const toMin = (hhmm) => { const [h, m] = hhmm.split(":").map(Number); return h * 60 + m; };
  const fmtTime = (hhmm) => {
    let [h, m] = hhmm.split(":").map(Number);
    if (h % 24 === 0 && m === 0) return "Midnight"; // "00:00" or "24:00"
    const ap = h >= 12 ? "pm" : "am";
    h = h % 12 || 12;
    return m ? `${h}:${String(m).padStart(2, "0")} ${ap}` : `${h} ${ap}`;
  };
  const parseDate = (s) => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
  const badge = (d) => `<span class="date-badge"><span class="m">${MONTHS[d.getMonth()]}</span><span class="d">${d.getDate()}</span></span>`;
  const hoursFor = (d) => S.hours.find((x) => x.day === d);
  const hoursText = (h) => (h && h.open ? `${fmtTime(h.open)} – ${fmtTime(h.close)}` : "Closed");
  const tel = "tel:" + S.phone.replace(/\D/g, "");

  // Upcoming one-time events, soonest first (past ones hidden)
  const upcoming = S.events.map((e) => ({ ...e, d: parseDate(e.date) }))
    .filter((e) => e.d >= startOfToday).sort((a, b) => a.d - b.d);

  // Stable id for an event's sign-up link: date plus the title in lowercase words
  const eventId = (e) => `${e.date}-${String(e.title || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`;

  // Online sign-up is open until the end of its "sign up by" day (or the event day)
  const signupOpen = (e) => !!e.signup && (!e.signupBy || parseDate(e.signupBy) >= startOfToday);
  const fmtLong = (s) => { const d = parseDate(s); return `${DAYS[d.getDay()]}, ${["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"][d.getMonth()]} ${d.getDate()}`; };

  // Days the kitchen is closed: events with "Kitchen closed this day" checked
  const ymd = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const closures = S.events.filter((e) => e.kitchenClosed && e.date).map((e) => ({ date: e.date, reason: e.title }))
    .map((c) => ({ ...c, d: parseDate(c.date) })).filter((c) => c.d >= startOfToday).sort((a, b) => a.d - b.d);
  const closedOn = (d) => closures.filter((c) => c.date === ymd(d));
  const closedReason = (list) => list.map((c) => c.reason).filter(Boolean).join(" · ");
  const closedToday = closedOn(now);
  const fmtDay = (d) => `${DAYS[d.getDay()]}, ${MONTHS[d.getMonth()]} ${d.getDate()}`;

  // Club drawings. Days with an event marked "Club closed: No Drawing" show No Drawing.
  const drawFor = (d) => (S.drawingSchedule || []).find((x) => x.day === d) || {};
  const noDrawings = S.events.filter((e) => e.noDrawing && e.date).map((e) => ({ date: e.date, reason: e.title, d: parseDate(e.date) }))
    .filter((c) => c.d >= startOfToday).sort((a, b) => a.d - b.d);
  const noDrawOn = (d) => noDrawings.filter((c) => c.date === ymd(d));
  const drawChanges = S.events.filter((e) => e.drawingChange && e.date);
  const changeOn = (d) => drawChanges.filter((e) => e.date === ymd(d));
  const drawLines = (r) => [r.daily && ["Daily & Dollar Daily", r.daily], r.weekly && ["Weekly", r.weekly]].filter(Boolean);

  // Next date for each recurring "Nth weekday of the month" meeting
  const nthWeekday = (y, m, week, wd) => { const first = new Date(y, m, 1); return new Date(y, m, 1 + ((wd - first.getDay() + 7) % 7) + (week - 1) * 7); };
  const meetings = S.meetings.map((mt) => {
    let d = nthWeekday(now.getFullYear(), now.getMonth(), mt.week, mt.weekday);
    if (d < startOfToday) d = nthWeekday(now.getFullYear(), now.getMonth() + 1, mt.week, mt.weekday);
    return { ...mt, d };
  }).sort((a, b) => a.d - b.d);

  // Shared: footer, contact details
  set("footer-address", (el) => { el.textContent = `${S.address} · ${S.phone}`; });
  set("year", (el) => { el.textContent = now.getFullYear(); });
  set("call-btn", (el) => { el.href = tel; el.textContent = "Call " + S.phone; });
  set("phone-link", (el) => { el.href = tel; el.textContent = S.phone; });
  set("address", (el) => { el.innerHTML = esc(S.address).replace(", Conneaut", "<br>Conneaut"); });
  if (S.email) set("email-line", (el) => { el.hidden = false; $("email-link").href = "mailto:" + S.email; $("email-link").textContent = S.email; });
  if (S.facebook) set("fb-line", (el) => { el.hidden = false; $("fb-link").href = S.facebook; });
  // Facebook button in every page's footer
  if (S.facebook) {
    const links = document.querySelector(".footer-links");
    if (links) links.insertAdjacentHTML("afterend",
      `<p><a class="fb-btn" href="${esc(S.facebook)}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12z"/></svg>Follow us on Facebook</a></p>`);
  }

  // Open / closed right now. Handles closing times after midnight.
  set("open-status", (el) => {
    const mins = now.getHours() * 60 + now.getMinutes();
    const t = hoursFor(today), y = hoursFor((today + 6) % 7);
    const overnight = (h) => h && h.open && toMin(h.close) <= toMin(h.open);
    const spillover = overnight(y) && mins < toMin(y.close);
    const openToday = t && t.open && mins >= toMin(t.open) && (overnight(t) || mins < toMin(t.close));
    const open = openToday || spillover;
    el.classList.add(open ? "open" : "closed");
    el.innerHTML = `<span class="dot"></span>` + (open
      ? `Open now until ${fmtTime(spillover ? y.close : t.close)}`
      : `Closed now${t && t.open && mins < toMin(t.open) ? ` · opens ${fmtTime(t.open)}` : ""}`);
  });

  // Announcements
  set("announcements", (el) => {
    if (!S.announcements.length) return;
    el.hidden = false;
    $("announcement-list").innerHTML = S.announcements.map((a) =>
      `<div class="announcement"><strong>${esc(a.title)}</strong>${esc(a.body)}${a.link ? ` <a href="${esc(a.link)}">Learn more →</a>` : ""}</div>`).join("");
  });

  // Home page cards
  const sp = S.specials.find((x) => x.day === today) || {};
  set("home-special", (el) => {
    if (closedToday.length) {
      const why = closedReason(closedToday);
      el.innerHTML = `<strong class="kitchen-closed-text">Kitchen Closed Today</strong>${why ? `<span class="fine card-note">${esc(why)}</span>` : ""}<span class="fine card-note">The bar is open.</span>`;
      return;
    }
    el.innerHTML = sp.item ? `<strong>${esc(sp.item)}</strong>${sp.price ? ` · ${esc(sp.price)}` : ""}${sp.note ? `<span class="fine card-note">${esc(sp.note)}</span>` : ""}` : "Ask your bartender about today's special.";
  });
  set("home-next", (el) => {
    const next = [...upcoming.map((e) => ({ d: e.d, title: e.title, time: e.time })),
                  ...meetings.map((m) => ({ d: m.d, title: m.group, time: m.time }))].sort((a, b) => a.d - b.d)[0];
    el.innerHTML = next ? `<strong>${esc(next.title)}</strong><br>${DAYS[next.d.getDay()]}, ${MONTHS[next.d.getMonth()]} ${next.d.getDate()}${next.time ? ` · ${esc(next.time)}` : ""}` : "Check back soon.";
  });
  set("home-drawings", (el) => {
    const off = noDrawOn(now), lines = drawLines(drawFor(today));
    if (off.length || !lines.length) {
      const why = closedReason(off);
      el.innerHTML = `<strong class="kitchen-closed-text">No Drawing Today</strong>${why ? `<span class="fine card-note">${esc(why)}</span>` : ""}`;
      return;
    }
    const ch = changeOn(now);
    if (ch.length) { el.innerHTML = `<strong>${esc(ch.map((e) => e.drawingChange).join(" · "))}</strong><span class="fine card-note">Changed today: ${esc(ch.map((e) => e.title).join(" · "))}</span>`; return; }
    el.innerHTML = lines.map(([k, t]) => `<span class="draw-line"><span>${k}</span><strong>${esc(t)}</strong></span>`).join("");
  });
  set("home-visit", (el) => {
    el.innerHTML = `<strong>Today: ${hoursText(hoursFor(today))}</strong><br>${esc(S.address)}`;
  });

  // Hours table
  set("hours-table", (el) => {
    el.innerHTML = WEEK.map((d) => `<tr class="${d === today ? "today" : ""}"><td>${DAYS[d]}</td><td>${hoursText(hoursFor(d))}</td></tr>`).join("");
  });

  // Specials
  set("today-special", (el) => {
    if (closedToday.length) {
      const why = closedReason(closedToday);
      el.classList.add("closed");
      el.innerHTML = `
      <div class="label">Today · ${DAYS[today]}</div>
      <div class="item">Kitchen Closed Today</div>
      ${why ? `<div>${esc(why)}</div>` : ""}
      <div>The bar is open.</div>`;
      return;
    }
    el.innerHTML = `
      <div class="label">Today's Special · ${DAYS[today]}</div>
      <div class="item">${sp.item ? esc(sp.item) : "Ask your bartender about today's special"}</div>
      ${sp.price ? `<div class="price">${esc(sp.price)}</div>` : ""}
      ${sp.note ? `<div>${esc(sp.note)}</div>` : ""}`;
  });
  set("week-specials", (el) => {
    el.innerHTML = WEEK.map((d) => {
      const s = S.specials.find((x) => x.day === d) || {};
      // This week's date for this weekday (today through 6 days out)
      const date = new Date(startOfToday); date.setDate(date.getDate() + ((d - today + 7) % 7));
      const shut = closedOn(date).length;
      if (shut) return `<li class="${d === today ? "today" : ""}"><div class="day">${DAYS[d]}</div>
        <div class="sp-item kitchen-closed-text">Kitchen Closed</div><div class="fine">${MONTHS[date.getMonth()]} ${date.getDate()}</div></li>`;
      return `<li class="${d === today ? "today" : ""}"><div class="day">${DAYS[d]}</div>
        <div class="sp-item">${s.item ? esc(s.item) : '<span class="placeholder">Coming soon</span>'}</div>
        ${s.price ? `<div class="sp-price">${esc(s.price)}</div>` : ""}${s.note ? `<div class="fine">${esc(s.note)}</div>` : ""}</li>`;
    }).join("");
  });

  // Upcoming kitchen-closed days (Menu page). Hidden when there are none.
  set("kitchen-closures", (el) => {
    const soon = closures.filter((c) => c.d - startOfToday < 60 * 864e5);
    if (!soon.length) return;
    el.hidden = false;
    const byDay = [];
    soon.forEach((c) => { const last = byDay[byDay.length - 1]; if (last && last.date === c.date) { if (c.reason) last.reasons.push(c.reason); } else byDay.push({ ...c, reasons: c.reason ? [c.reason] : [] }); });
    el.innerHTML = `<strong>Kitchen Closed</strong><ul>${byDay.map((c) =>
      `<li><span class="kc-date">${fmtDay(c.d)}</span>${c.reasons.length ? ` · ${esc(c.reasons.join(" · "))}` : ""}</li>`).join("")}</ul>
      <p class="fine">The bar stays open on these days.</p>`;
  });

  // Kitchen hours + menu
  set("kitchen-hours", (el) => {
    el.innerHTML = S.kitchenHours.map((k) =>
      `<div class="kh"><div class="days">${esc(k.days)}</div><div class="time">${esc(k.time)}</div><div class="note">${esc(k.note)}</div></div>`).join("");
  });
  const money = (p) => (p ? "$" + esc(p) : "");
  const menuItem = (i) => `
    <div class="menu-item">
      <div class="menu-row"><span class="name">${esc(i.name)}</span><span class="price">${money(i.price)}</span></div>
      ${i.desc ? `<div class="desc">${esc(i.desc)}</div>` : ""}
      ${(i.options || []).map((o) => `<div class="menu-row option"><span>${esc(o.label)}</span><span class="price">${money(o.price)}</span></div>`).join("")}
    </div>`;
  set("menu-note", (el) => { el.textContent = S.menuNote || ""; });
  set("menu-footer", (el) => { el.textContent = S.menuFooter || ""; });
  set("menu-grid", (el) => {
    el.innerHTML = S.menu.map((sec) => `
      <div class="menu-section${sec.featured ? " featured" : ""}"><h3>${esc(sec.section)}</h3>
        ${sec.note ? `<p class="sub">${esc(sec.note)}</p>` : ""}
        ${sec.items.length ? sec.items.map(menuItem).join("") : '<p class="placeholder">Ask your bartender about this week\'s pizza and stromboli.</p>'}
        ${(sec.lists || []).map((l) => `<h4>${esc(l.title)}</h4><ul class="chip-list">${l.items.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`).join("")}
        ${sec.footnote ? `<p class="sub foot">${esc(sec.footnote)}</p>` : ""}
      </div>`).join("");
  });

  // Weekly drawings schedule (Events page): this week's dates, closed days show No Drawing
  set("drawing-table", (el) => {
    // Starts with today, so each row's date is the next time that day comes around
    el.innerHTML = [0, 1, 2, 3, 4, 5, 6].map((i) => {
      const date = new Date(startOfToday); date.setDate(date.getDate() + i);
      const d = date.getDay(), off = noDrawOn(date), r = drawFor(d), cls = d === today ? ' class="today"' : "";
      const day = `<td><strong>${DAYS[d]}</strong><span class="fine draw-date">${MONTHS[date.getMonth()]} ${date.getDate()}</span></td>`;
      if (off.length || (!r.daily && !r.weekly)) return `<tr${cls}>${day}<td colspan="2" class="kitchen-closed-text"><strong>No Drawing</strong>${off.length && closedReason(off) ? `<span class="fine draw-date">${esc(closedReason(off))}</span>` : ""}</td></tr>`;
      const ch = changeOn(date);
      if (ch.length) return `<tr${cls}>${day}<td colspan="2"><strong>${esc(ch.map((e) => e.drawingChange).join(" · "))}</strong><span class="fine draw-date">Time change: ${esc(ch.map((e) => e.title).join(" · "))}</span></td></tr>`;
      return `<tr${cls}>${day}<td>${r.daily ? esc(r.daily) : "—"}</td><td>${r.weekly ? esc(r.weekly) : "—"}</td></tr>`;
    }).join("");
  });
  set("drawing-closures", (el) => {
    const weekEnd = new Date(startOfToday.getTime() + 7 * 864e5);
    const later = noDrawings.filter((c) => c.d >= weekEnd && c.d - startOfToday < 60 * 864e5);
    if (!later.length) return;
    el.hidden = false;
    el.innerHTML = `<strong>No Drawing coming up</strong><ul>${later.map((c) =>
      `<li><span class="kc-date">${fmtDay(c.d)}</span>${c.reason ? ` · ${esc(c.reason)}` : ""}</li>`).join("")}</ul>`;
  });

  // Events + meetings
  set("event-list", (el) => {
    el.innerHTML = upcoming.length
      ? upcoming.map((e) => `<li class="event">${badge(e.d)}<div class="event-body">
          <div class="title">${esc(e.title)}</div>
          <div class="meta">${DAYS[e.d.getDay()]}, ${MONTHS[e.d.getMonth()]} ${e.d.getDate()}${e.time ? " · " + esc(e.time) : ""}</div>
          ${e.host ? `<div class="meta">${esc(e.host)}</div>` : ""}
          ${e.kitchenClosed ? `<div class="kc-flag">Kitchen closed this day</div>` : ""}
          ${e.noDrawing ? `<div class="kc-flag">No drawing this day</div>` : ""}
          ${e.drawingChange && !e.noDrawing ? `<div class="meta">Drawings: ${esc(e.drawingChange)}</div>` : ""}
          ${e.image ? `<img class="event-img" src="${esc(e.image)}" alt="${esc(e.title)}" loading="lazy">` : ""}
          ${e.body ? `<p>${esc(e.body)}</p>` : ""}
          ${e.tickets ? `<p class="tickets">${esc(e.tickets)}</p>` : ""}
          ${signupOpen(e) ? `<p class="event-signup"><a class="btn btn-red" href="signup.html?event=${encodeURIComponent(eventId(e))}">Sign Up Online</a>${e.signupBy ? ` <span class="fine">Sign up by ${esc(fmtLong(e.signupBy))}</span>` : ""}</p>` : ""}
        </div></li>`).join("")
      : '<li><span class="placeholder">No events posted right now. Check back soon!</span></li>';
  });
  set("meeting-list", (el) => {
    const ord = ["", "1st", "2nd", "3rd", "4th", "5th"];
    el.innerHTML = meetings.map((mt) =>
      `<li>${badge(mt.d)}<div><div class="title">${esc(mt.group)}</div><div class="meta">${ord[mt.week]} ${DAYS[mt.weekday]} · ${esc(mt.time)}</div>${mt.note ? `<div class="fine">${esc(mt.note)}</div>` : ""}</div></li>`).join("");
  });

  // Officers
  const officerList = (list) => (list && list.length
    ? list.map((o) => `<li><span class="t">${esc(o.title)}</span><span>${esc(o.name)}</span></li>`).join("")
    : '<li><span class="t">Officer list coming soon.</span></li>');
  set("officers", (el) => { el.innerHTML = officerList(S.officers); });
  set("sons-officers", (el) => { el.innerHTML = officerList(S.sonsOfficers); });
  set("auxiliary-officers", (el) => { el.innerHTML = officerList(S.auxiliaryOfficers); });

  // Hometown Hero online order form
  set("hh-form", (form) => {
    const alertBox = $("order-alert");
    const show = (msg, ok) => { alertBox.textContent = msg; alertBox.className = "form-alert" + (ok ? " ok" : ""); alertBox.hidden = false; };
    const MESSAGES = {
      notready: "Online ordering isn't set up yet. Please download the PDF order form for now, or email hero-banners@conneautlegionpost151.org.",
      missing: "Please fill in all the required fields and try again.",
      email: "Please check the email address and try again.",
      photo: "Please attach a photo of the veteran in uniform.",
      phototype: "The photo needs to be a JPG, PNG, GIF, WEBP or HEIC image.",
      toolarge: "That photo is too large. Please use one under 10 MB.",
      failed: "Sorry, something went wrong sending your order. Please try again, or use the PDF order form."
    };
    const code = new URLSearchParams(location.search).get("order");
    if (code && MESSAGES[code]) show(MESSAGES[code]);
    if (/github\.io$/.test(location.hostname)) {
      show("This is a preview copy of the site. The online form will work once the site is live at conneautlegionpost151.org. Until then, please use the PDF order form.");
    }
    form.addEventListener("submit", (e) => {
      const file = $("hh-photo").files[0];
      if (file && file.size > 10 * 1024 * 1024) { e.preventDefault(); show(MESSAGES.toolarge); return; }
      const btn = $("hh-submit");
      btn.disabled = true; btn.textContent = "Sending…";
    });
  });

  // Contact form on the Visit page
  set("contact-form-el", (form) => {
    const alertBox = $("contact-alert");
    const show = (msg, ok) => { alertBox.textContent = msg; alertBox.className = "form-alert" + (ok ? " ok" : ""); alertBox.hidden = false; };
    const phone = S.phone || "the Post";
    const MESSAGES = {
      sent: (S.formEmails || {}).contactThanks || "Thank you! Your message has been sent. Someone from the Post will get back to you soon.",
      notready: `The message form isn't set up yet. Please call us at ${phone} or message us on Facebook.`,
      missing: "Please fill in your name, a topic and your message, then try again.",
      email: "Please check your email address and try again.",
      failed: `Sorry, something went wrong sending your message. Please try again, or call us at ${phone}.`
    };
    const params = new URLSearchParams(location.search);
    const code = params.get("contact");
    if (code && MESSAGES[code]) show(MESSAGES[code], code === "sent");
    const topic = params.get("topic");
    if (topic) {
      const opts = [...$("contact-topic").options], t = topic.toLowerCase();
      const opt = opts.find(o => o.dataset.key === t) || opts.find(o => o.value && o.value.toLowerCase().includes(t));
      if (opt) $("contact-topic").value = opt.value;
    }
    if (/github\.io$/.test(location.hostname)) {
      show(`This is a preview copy of the site. The message form will work once the site is live at conneautlegionpost151.org. Until then, please call ${phone}.`);
    }
    form.addEventListener("submit", () => {
      const btn = $("contact-submit");
      btn.disabled = true; btn.textContent = "Sending…";
    });
  });

  // Funeral honors request form
  set("honors-form-el", (form) => {
    const alertBox = $("honors-alert");
    const show = (msg, ok) => { alertBox.textContent = msg; alertBox.className = "form-alert" + (ok ? " ok" : ""); alertBox.hidden = false; };
    const MESSAGES = {
      sent: (S.formEmails || {}).honorsThanks || "Thank you. Your request has been sent to the Honor Guard, and someone from the Post will contact you to confirm. For a service in the next two days, please also call the Post.",
      missing: "Please fill in every required box, then try again.",
      email: "Please check your email address and try again.",
      failed: `Sorry, something went wrong sending your request. Please call the Post at ${S.phone}.`
    };
    const code = new URLSearchParams(location.search).get("honors");
    if (code && MESSAGES[code]) show(MESSAGES[code], code === "sent");
    if (/github\.io$/.test(location.hostname)) show(`This is a preview copy of the site. Please call the Post at ${S.phone} to request funeral honors.`);
    form.addEventListener("submit", () => { const btn = $("honors-submit"); btn.disabled = true; btn.textContent = "Sending…"; });
  });

  // Perform at the Post (entertainer booking) form
  set("perform-form-el", (form) => {
    const alertBox = $("perform-alert");
    const show = (msg, ok) => { alertBox.textContent = msg; alertBox.className = "form-alert" + (ok ? " ok" : ""); alertBox.hidden = false; };
    const MESSAGES = {
      sent: (S.formEmails || {}).performThanks || "Thank you! Your information has been sent to our entertainment committee, and someone will be in touch.",
      missing: "Please fill in every required box, then try again.",
      email: "Please check your email address and try again.",
      failed: `Sorry, something went wrong. Please try again, or call the Post at ${S.phone}.`
    };
    const code = new URLSearchParams(location.search).get("perform");
    if (code && MESSAGES[code]) show(MESSAGES[code], code === "sent");
    if (/github\.io$/.test(location.hostname)) show(`This is a preview copy of the site. Please call the Post at ${S.phone}.`);
    form.addEventListener("submit", () => { const btn = $("perform-submit"); btn.disabled = true; btn.textContent = "Sending…"; });
  });

  // Event sign-up page (signup.html?event=<id>). Events opt in with "Online sign-up goes to" in the editor.
  set("su-form", (form) => {
    const alertBox = $("su-alert");
    const show = (msg, ok) => { alertBox.textContent = msg; alertBox.className = "form-alert" + (ok ? " ok" : ""); alertBox.hidden = false; };
    const params = new URLSearchParams(location.search);
    const id = params.get("event") || "";
    const ev = upcoming.find((e) => eventId(e) === id);
    const code = params.get("su");
    const MESSAGES = {
      sent: ((S.formEmails || {}).signupThanks || "Thank you! You're signed up for {event}. See you there!").replace(/\{event\}/g, ev ? ev.title : "the event"),
      missing: "Please fill in every required box, then try again.",
      email: "Please check your email address, or leave it empty, and try again.",
      kids: "Please list each child with their age and boy or girl.",
      age: `Sorry, this party is for children ages 0 to ${ev && ev.kidsMaxAge ? ev.kidsMaxAge : 17}.`,
      member: "Please give the name of the Legion, Sons or Auxiliary member.",
      closed: "Sorry, sign-ups for this event are closed. Please call the Post.",
      failed: `Sorry, something went wrong. Please try again, or call the Post at ${S.phone} to sign up.`
    };
    if (!ev || !signupOpen(ev)) {
      $("su-event").innerHTML = `<p>${code === "sent" ? "" : "Online sign-up for this event has closed or isn't available. "}See the <a href="events.html">Events page</a>, or call the Post at <a href="${tel}">${esc(S.phone)}</a>.</p>`;
      if (code === "sent") show(MESSAGES.sent, true);
      return;
    }
    document.title = `Sign Up: ${ev.title} · American Legion Post 151`;
    $("su-title").textContent = ev.title;
    const when = `${fmtDay(ev.d)}${ev.time ? " · " + ev.time : ""}`;
    $("su-event").innerHTML = `<p class="meta">${esc(when)}</p>
      ${ev.host ? `<p class="meta">${esc(ev.host)}</p>` : ""}
      ${ev.image ? `<img class="event-img" src="${esc(ev.image)}" alt="${esc(ev.title)}">` : ""}
      ${ev.body ? `<p>${esc(ev.body)}</p>` : ""}
      ${ev.signupBy ? `<p class="tickets">Sign-ups must be in by ${esc(fmtLong(ev.signupBy))}.</p>` : ""}`;
    $("su-event-id").value = id;
    $("su-event-title").value = ev.title;
    $("su-event-when").value = when;
    $("su-to").value = ev.signup;
    $("su-by").value = ev.signupBy || ev.date;
    $("su-max-age").value = ev.signupKids && parseInt(ev.kidsMaxAge, 10) >= 0 ? parseInt(ev.kidsMaxAge, 10) : "";
    form.hidden = false;

    if (ev.signupKids) {
      $("su-who-legend").textContent = "Parent or Guardian";
      $("su-name-label").textContent = "Parent or guardian's name";
      $("su-adults-label").textContent = "How many adults are coming?";
      const memberBox = form.querySelector("[name=member]");
      memberBox.required = true;
      memberBox.placeholder = "like John Smith, Legion (grandfather)";
      $("su-member-label").innerHTML = 'Member\'s name (parent or grandparent) <span class="req">*</span>';
      const maxAge = parseInt(ev.kidsMaxAge, 10);
      $("su-kids-help").textContent = `List each child coming to the party${maxAge >= 0 ? `, ages 0 to ${maxAge}` : ""}.`;
      $("su-notes-label").textContent = "Allergies, special needs or anything else we should know";
      const box = $("su-kids"), rows = $("su-kid-rows"), MAX = 10;
      const addKid = () => {
        const n = rows.children.length;
        if (n >= MAX) return;
        rows.insertAdjacentHTML("beforeend", `<div class="su-kid">
          <label>Child's name${n === 0 ? ' <span class="req">*</span>' : ""}<input type="text" name="kid_name[]" maxlength="60" ${n === 0 ? "required" : ""}></label>
          <label>Age${n === 0 ? ' <span class="req">*</span>' : ""}<input type="number" name="kid_age[]" min="0" max="${maxAge >= 0 ? maxAge : 17}" step="1" inputmode="numeric" ${n === 0 ? "required" : ""}></label>
          <label>Boy or girl${n === 0 ? ' <span class="req">*</span>' : ""}<select name="kid_gender[]" ${n === 0 ? "required" : ""}><option value="">Choose</option><option>Boy</option><option>Girl</option></select></label>
        </div>`);
        if (rows.children.length >= MAX) $("su-add-kid").hidden = true;
      };
      addKid(); addKid();
      $("su-add-kid").addEventListener("click", addKid);
      box.hidden = false; box.disabled = false;
    }

    if (code && MESSAGES[code]) show(MESSAGES[code], code === "sent");
    if (code === "sent") { // hide the form so nobody signs up twice by accident
      form.hidden = true;
      $("su-event").insertAdjacentHTML("beforeend", `<p><a class="btn btn-red" href="signup.html?event=${encodeURIComponent(id)}">Sign up another ${ev.signupKids ? "family" : "person"}</a></p>`);
    }
    if (/github\.io$/.test(location.hostname)) show(`This is a preview copy of the site. Please call the Post at ${S.phone} to sign up.`);
    form.addEventListener("submit", () => { const btn = $("su-submit"); btn.disabled = true; btn.textContent = "Sending…"; });
  });

  // Post history timeline. Rows without a year are intro paragraphs at the top.
  set("history", (el) => {
    const list = S.history || [];
    el.innerHTML = list.length ? list.map((h) => `<li class="${h.year ? "" : "intro"}">
        ${h.year ? `<span class="year">${esc(h.year)}</span>` : ""}
        <div>${h.title ? `<h3>${esc(h.title)}</h3>` : ""}${String(h.body || "").split(/\n\s*\n/).map((p) => `<p>${esc(p)}</p>`).join("")}
        ${h.image ? `<img src="${esc(h.image)}" alt="${esc(h.title || h.year)}" loading="lazy">` : ""}</div></li>`).join("")
      : '<li class="intro"><div><p>Our history page is being written. Check back soon.</p></div></li>';
  });

  // Business details in the format search engines read (Home and Visit pages)
  if ($("open-status") || $("contact-form-el")) {
    const ld = {
      "@context": "https://schema.org", "@type": "LocalBusiness", name: S.name,
      url: location.origin + "/", telephone: S.phone, email: S.email || undefined,
      logo: location.origin + "/images/emblems/legion.png", image: location.origin + "/images/og-image.jpg",
      address: { "@type": "PostalAddress", streetAddress: S.address.split(",")[0], addressLocality: "Conneaut", addressRegion: "OH", postalCode: "44030", addressCountry: "US" },
      openingHoursSpecification: S.hours.filter((h) => h.open).map((h) => ({ "@type": "OpeningHoursSpecification", dayOfWeek: h.label, opens: h.open, closes: h.close === "24:00" ? "23:59" : h.close })),
      sameAs: S.facebook ? [S.facebook] : undefined
    };
    const tag = document.createElement("script");
    tag.type = "application/ld+json"; tag.textContent = JSON.stringify(ld);
    document.head.appendChild(tag);
  }

  // Membership page
  set("join-cards", (el) => {
    el.innerHTML = (S.membership || []).map((m) => `<div class="join-card"${m.emblem ? ` data-emblem="${esc(m.emblem)}"` : ""}>
      <h3>${esc(m.group)}</h3>
      ${m.dues ? `<p class="dues"><span>${esc(m.dues)}</span> per year</p>` : ""}
      <p><strong>Who can join:</strong> ${esc(m.who)}</p>
      ${m.contact ? `<p class="fine light">Membership contact: ${esc(m.contact)}</p>` : ""}
      ${m.emblem ? `<a class="btn btn-red btn-small" href="contact.html?topic=${esc(m.emblem)}#contact-form">Ask About Joining</a>` : ""}
    </div>`).join("");
  });

  // Hall rental page
  set("hall-features", (el) => {
    const h = S.hallRental || {};
    el.innerHTML = (h.features || []).map((f) => `<li>${esc(f)}</li>`).join("");
    $("hall-facts").innerHTML = [["Rental", h.price], ["To book", h.booking], ["Capacity", h.capacity ? h.capacity + " guests" : ""]]
      .map(([k, v]) => `<div class="kh"><strong>${k}</strong><br>${v ? esc(v) : "Call for details"}</div>`).join("");
    $("hall-note").textContent = h.note || "";
    $("hall-call").href = tel; $("hall-call").textContent = "Call " + S.phone;
  });

  // Photo gallery
  set("gallery", (el) => {
    const g = S.gallery || [];
    el.innerHTML = g.length
      ? g.map((p) => `<figure><a href="${esc(p.file)}" target="_blank" rel="noopener"><img src="${esc(p.file)}" alt="${esc(p.caption || "Photo from American Legion Post 151")}" loading="lazy"></a>${p.caption ? `<figcaption>${esc(p.caption)}</figcaption>` : ""}</figure>`).join("")
      : '<p class="placeholder">Photos coming soon. Check our Facebook page for the latest pictures.</p>';
  });

  // The Sentinel: past issues
  set("sentinel-issues", (el) => {
    const list = S.sentinel || [];
    el.innerHTML = list.length
      ? list.map((n) => `<li><a href="${esc(n.file)}" target="_blank" rel="noopener"><strong>${esc(n.title || "The Sentinel")}</strong> ${esc(n.date)}</a>${/\.pdf$/i.test(n.file) ? ' <span class="fine">PDF</span>' : ""}</li>`).join("")
      : '<li class="placeholder">The first new issue is coming soon. Sign up above to get it by email.</li>';
  });

  // Past Commanders: brass plates like the plaques at the Post, one group each for the Legion, Sons and Auxiliary.
  // The Sons group only shows once it has a name.
  set("past-commanders", (el) => {
    const groups = [
      { id: "legion", short: "Legion Commanders", emblem: "legion", title: "American Legion Post 151", sub: "Past Commanders", list: S.pastCommanders || [], current: ["officers", "Commander"] },
      { id: "sons", short: "Sons Commanders", emblem: "sons", title: "Sons of the American Legion", sub: "Past Commanders", list: S.pastSonsCommanders || [], current: ["sonsOfficers", "Commander"], hideEmpty: true },
      { id: "auxiliary", short: "Auxiliary Presidents", emblem: "auxiliary", title: "American Legion Auxiliary", sub: "Past Presidents", list: S.pastAuxPresidents || [], current: ["auxiliaryOfficers", "President"] }
    ].filter((g) => g.list.length || !g.hideEmpty);
    const now = (g) => ((S[g.current[0]] || []).find((o) => o.title === g.current[1] && o.name && !/^vacant$/i.test(o.name)) || {}).name;
    el.innerHTML = groups.map((g) => `<section class="pc-group" id="${g.id}">
        <div class="pc-head" data-emblem="${g.emblem}"><h2>${esc(g.title)}</h2><p>${esc(g.sub)}</p></div>
        ${g.list.length ? `<ol class="pc-plates">${g.list.map((c) => `<li><strong>${esc(c.name)}</strong><span>${esc(c.years)}</span></li>`).join("")}</ol>`
          : '<p class="placeholder">This list is being gathered and will be posted soon.</p>'}
        ${now(g) ? `<p class="pc-now">Today: <strong>${esc(now(g))}</strong>, ${esc(g.current[1])}. <a href="about.html">Meet our officers</a></p>` : ""}
      </section>`).join("");
    const jump = $("pc-jump");
    if (jump && groups.length > 1) jump.innerHTML = "Jump to: " + groups.map((g) => `<a href="#${g.id}">${esc(g.short)}</a>`).join(" · ");
  });

  // In Memoriam
  set("memoriam", (el) => {
    const list = S.inMemoriam || [];
    el.innerHTML = list.length
      ? list.map((p) => `<li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l2.9 6.9 7.1.6-5.4 4.7 1.6 7L12 17.5 5.8 21.2l1.6-7L2 9.5l7.1-.6z"/></svg>
        <div><strong>${esc(p.name)}</strong>${[p.branch, p.service].filter(Boolean).length ? `<span>${esc([p.branch, p.service].filter(Boolean).join(" · "))}</span>` : ""}${p.date ? `<span class="fine">${esc(p.date)}</span>` : ""}</div></li>`).join("")
      : '<li class="placeholder">Our honor roll is being gathered and will be posted soon.</li>';
  });

  // Hometown Hero banner map: search by name, click a name to fly to its pole.
  // In winter (bannerSeason.down) the map hides and the heroes show as an honor roll.
  set("banner-map", (el) => {
    const SUFFIX = /^(jr|sr|ii|iii|iv)\.?$/i;
    const lastName = (n) => { const w = String(n).trim().split(/\s+/).filter((x) => !SUFFIX.test(x)); return (w[w.length - 1] || "").toLowerCase(); };
    const slugOf = (n) => String(n).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    const season = S.bannerSeason || {};
    const all = (S.heroBanners || []).map((b) => {
      const [lat, lng] = String(b.spot || "").split(",").map(Number);
      return { ...b, lat, lng, placed: !!b.spot && isFinite(lat) && isFinite(lng) };
    }).filter((b) => b.name)
      .sort((a, b) => lastName(a.name).localeCompare(lastName(b.name)) || a.name.localeCompare(b.name));
    const used = {};
    all.forEach((b) => { const id = slugOf(b.name); used[id] = (used[id] || 0) + 1; b.id = used[id] > 1 ? `${id}-${used[id]}` : id; });
    if (all.some((b) => b.sample) && !season.down) $("bm-sample").hidden = false;
    const details = (b) => [b.branch, b.years, b.era].filter(Boolean).join(" · ");
    const q = $("bm-q"), count = $("bm-count");
    const matches = (b, terms) => { const hay = [b.name, b.branch, b.era, b.where].join(" ").toLowerCase(); return terms.every((t) => hay.includes(t)); };
    const termsOf = () => q.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
    const want = new URLSearchParams(location.search).get("hero");

    if (season.down) {
      const box = $("bm-winter");
      box.innerHTML = (season.message || "Our Hometown Hero banners are down for the winter. They go back up for Memorial Day.")
        .split(/\n\s*\n/).map((p) => `<p>${esc(p.trim())}</p>`).join("");
      box.hidden = false;
      $("bm-lead").textContent = "Our Hometown Hero banners fly on poles around Conneaut from Memorial Day through Veterans Day. These are the heroes we honored this year.";
      $("bm-layout").hidden = true;
      $("bm-near").hidden = true;
      $("bm-q").placeholder = "Search our heroes by name";
      const roll = $("bm-roll"), real = all.filter((b) => !b.sample);
      roll.hidden = false;
      const render = () => {
        const terms = termsOf(), hits = real.filter((b) => matches(b, terms));
        roll.innerHTML = hits.map((b) => `<li>${b.photo ? `<img src="${esc(b.photo)}" alt="Banner for ${esc(b.name)}" loading="lazy">` : ""}
          <strong>${esc(b.name)}</strong>${details(b) ? `<span>${esc(details(b))}</span>` : ""}</li>`).join("")
          || `<li class="placeholder">${real.length ? "No hero found with that name. Try just the last name." : "Our honor roll of heroes is coming soon."}</li>`;
        count.textContent = real.length ? (terms.length ? `${hits.length} of ${real.length} heroes` : `${real.length} heroes honored this year`) : "";
      };
      q.addEventListener("input", render);
      const hit = want && real.find((b) => b.id === want);
      if (hit) q.value = hit.name;
      render();
      return;
    }

    if (!window.L) { el.innerHTML = '<p class="placeholder">The map couldn\'t load. Please refresh the page.</p>'; return; }
    const map = L.map(el, { scrollWheelZoom: false }).setView([41.9476, -80.5542], 14);
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);
    const pin = L.divIcon({ className: "bm-pin", html: '<svg viewBox="0 0 24 24"><path d="M12 2l2.9 6.9 7.1.6-5.4 4.7 1.6 7L12 17.5 5.8 21.2l1.6-7L2 9.5l7.1-.6z"/></svg>', iconSize: [30, 30], iconAnchor: [15, 15], popupAnchor: [0, -12] });
    const popup = (b) => `<div class="bm-pop">${b.photo ? `<img src="${esc(b.photo)}" alt="Banner for ${esc(b.name)}">` : ""}
      <strong>${esc(b.name)}</strong>${details(b) ? `<span>${esc(details(b))}</span>` : ""}${b.where ? `<span class="fine">${esc(b.where)}</span>` : ""}
      <span class="bm-pop-links"><a href="https://www.google.com/maps/dir/?api=1&destination=${b.lat},${b.lng}" target="_blank" rel="noopener">Directions</a>
      <a href="?hero=${esc(b.id)}" data-share="${esc(b.id)}">Share link</a></span></div>`;
    const placed = all.filter((b) => b.placed);
    placed.forEach((b) => { b.marker = L.marker([b.lat, b.lng], { icon: pin, title: b.name, alt: b.name }).bindPopup(popup(b)).addTo(map); });
    if (placed.length) map.fitBounds(L.latLngBounds(placed.map((b) => [b.lat, b.lng])), { padding: [30, 30], maxZoom: 16 });
    // Two-finger / click-to-zoom so the page still scrolls past the map
    map.once("focus click", () => map.scrollWheelZoom.enable());

    const show = (b) => {
      if (!b.placed) return;
      map.setView([b.lat, b.lng], Math.max(map.getZoom(), 17));
      b.marker.openPopup();
      if (window.innerWidth <= 760) el.scrollIntoView({ behavior: "smooth", block: "center" });
    };
    const list = $("bm-list");
    const render = () => {
      const terms = termsOf();
      const hits = all.filter((b) => matches(b, terms));
      placed.forEach((b) => { const on = hits.includes(b); if (on !== map.hasLayer(b.marker)) on ? b.marker.addTo(map) : b.marker.remove(); });
      list.innerHTML = hits.map((b) => `<li><button type="button" data-id="${esc(b.id)}"><strong>${esc(b.name)}</strong>${details(b) ? `<span>${esc(details(b))}</span>` : ""}${!b.placed ? '<span class="fine">Location coming soon</span>' : b.where ? `<span class="fine">${esc(b.where)}</span>` : ""}</button></li>`).join("")
        || `<li class="placeholder">${all.length ? "No banner found with that name. Try just the last name." : "Banner locations are coming soon."}</li>`;
      count.textContent = all.length ? (terms.length ? `${hits.length} of ${all.length} banners` : `${all.length} banners`) : "";
      const onMap = hits.filter((b) => b.placed);
      if (terms.length && onMap.length) map.fitBounds(L.latLngBounds(onMap.map((b) => [b.lat, b.lng])), { padding: [30, 30], maxZoom: 17 });
    };
    q.addEventListener("input", render);
    list.addEventListener("click", (e) => { const btn = e.target.closest("[data-id]"); if (btn) show(all.find((b) => b.id === btn.dataset.id)); });
    el.addEventListener("click", (e) => {
      const a = e.target.closest("[data-share]"); if (!a) return;
      e.preventDefault();
      const url = new URL(location.href); url.search = "?hero=" + a.dataset.share; url.hash = "";
      if (navigator.share) navigator.share({ title: document.title, url: url.href }).catch(() => {});
      else if (navigator.clipboard) navigator.clipboard.writeText(url.href).then(() => { a.textContent = "Link copied"; });
    });
    $("bm-near").addEventListener("click", () => {
      if (!navigator.geolocation) return;
      navigator.geolocation.getCurrentPosition((p) => {
        L.circleMarker([p.coords.latitude, p.coords.longitude], { radius: 8, color: "#0a2240", fillColor: "#3b82f6", fillOpacity: 1 }).addTo(map).bindTooltip("You are here");
        map.setView([p.coords.latitude, p.coords.longitude], 17);
      }, () => { count.textContent = "Your location isn't available. Check that location is allowed for this site."; });
    });
    render();
    const hit = want && all.find((b) => b.id === want);
    if (hit) { q.value = hit.name; render(); show(hit); }
  });

  // Sentinel sign-up form
  set("sub-form", (form) => {
    const alertBox = $("sub-alert");
    const show = (msg, ok) => { alertBox.textContent = msg; alertBox.className = "form-alert" + (ok ? " ok" : ""); alertBox.hidden = false; };
    const MESSAGES = {
      sent: (S.formEmails || {}).sentinelThanks || "You're signed up! The Sentinel will come to your inbox.",
      missing: "Please fill in your name and email, then try again.",
      email: "Please check your email address and try again.",
      failed: `Sorry, something went wrong. Please try again, or call us at ${S.phone}.`
    };
    const code = new URLSearchParams(location.search).get("signup");
    if (code && MESSAGES[code]) show(MESSAGES[code], code === "sent");
    if (/github\.io$/.test(location.hostname)) {
      show("This is a preview copy of the site. Sign-up will work once the site is live at conneautlegionpost151.org.");
    }
    form.addEventListener("submit", () => { const b = $("sub-submit"); b.disabled = true; b.textContent = "Signing up…"; });
  });

  // Post, Sons and Auxiliary emblems: on cards marked data-emblem, and in every footer
  const EMBLEM_NAMES = { legion: "The American Legion", sons: "Sons of the American Legion", auxiliary: "American Legion Auxiliary" };
  const emblemImg = (k, cls) => `<img class="${cls}" src="${esc(S.emblems[k])}" alt="${EMBLEM_NAMES[k]} emblem">`;
  if (S.emblems) {
    document.querySelectorAll("[data-emblem]").forEach((el) => {
      if (S.emblems[el.dataset.emblem]) el.insertAdjacentHTML("afterbegin", emblemImg(el.dataset.emblem, "card-emblem"));
    });
    const set3 = Object.keys(EMBLEM_NAMES).filter((k) => S.emblems[k]);
    const foot = document.querySelector(".site-footer .wrap");
    if (foot && set3.length) foot.insertAdjacentHTML("afterbegin", `<p class="footer-emblems">${set3.map((k) => emblemImg(k, "")).join("")}</p>`);
  }

  // Mobile nav
  const toggle = document.querySelector(".nav-toggle"), nav = $("nav");
  if (toggle && nav) toggle.addEventListener("click", () => { const o = nav.classList.toggle("open"); toggle.setAttribute("aria-expanded", o); });
})();
