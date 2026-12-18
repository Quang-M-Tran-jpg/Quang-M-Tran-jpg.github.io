// Giao diện dùng chung: trang điện thoại và trang màn chiếu.
// Không phụ thuộc vào nơi lưu dữ liệu: nhận một "transport" (Firebase hoặc bản thử).
(function () {
  "use strict";

  const $ = (sel, root) => (root || document).querySelector(sel);
  function h(tag, attrs, ...kids) {
    const el = document.createElement(tag);
    for (const k in attrs || {}) {
      const v = attrs[k];
      if (v == null || v === false) continue;
      if (k === "class") el.className = v;
      else if (k === "style") el.style.cssText = v;
      else if (k.startsWith("on")) el.addEventListener(k.slice(2), v);
      else el.setAttribute(k, v === true ? "" : v);
    }
    for (const kid of kids.flat()) if (kid != null && kid !== false) el.append(kid);
    return el;
  }

  function newId() {
    const a = new Uint8Array(12);
    crypto.getRandomValues(a);
    return Array.from(a, (b) => "abcdefghijkmnpqrstuvwxyz23456789"[b % 32]).join("");
  }

  const MAXG = 8;

  // Giữ xuống dòng (cho phần tóm tắt nhóm), gọn các khoảng trắng khác
  function cleanML(s, max) {
    return String(s == null ? "" : s).replace(/\r/g, "").split("\n").map((l) => clean(l, max)).filter(Boolean).join("\n").slice(0, max);
  }

  function clean(s, max) {
    return String(s == null ? "" : s).replace(/[\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim().slice(0, max);
  }

  // Kiểm tra một thẻ nhận được (dữ liệu từ người khác, không tin tưởng)
  function validCard(c, maxG) {
    if (!c || typeof c !== "object") return null;
    const n = clean(c.n, 40);
    const g = Math.round(Number(c.g));
    if (!n || !(g >= 1 && g <= (maxG || MAXG))) return null;
    return { n, g, r: clean(c.r, 40), k: clean(c.k, 300), t: Number(c.t) || 0 };
  }

  function countOf(cfg) {
    return Math.max(2, Math.min(MAXG, (cfg.groups || []).length || 6));
  }

  function groupsOf(cfg, meta) {
    const N = countOf(cfg);
    const base = (cfg.groups || []).slice(0, N);
    while (base.length < N) base.push("Nhóm " + (base.length + 1));
    const m = meta && Array.isArray(meta.groups) ? meta.groups : [];
    return base.map((g, i) => clean(m[i], 40) || g);
  }

  function topicsOf(cfg, meta) {
    const N = countOf(cfg);
    const base = (cfg.topics || []).slice(0, N);
    const m = meta && meta.topics && typeof meta.topics === "object" ? meta.topics : null;
    const out = [];
    for (let i = 0; i < N; i++) out.push(cleanML(m ? m[i] : base[i], 400));
    return out;
  }

  // Tóm tắt nhóm: mỗi dòng một chủ đề, "Chủ đề | cần gì".
  // Dòng bắt đầu bằng "Cần:" là nhu cầu chung của cả nhóm; dòng bắt đầu bằng "~" là dòng phụ dưới tên nhóm.
  function parseTopic(text) {
    const out = { sub: "", items: [], need: "" };
    String(text || "").split("\n").forEach((line) => {
      const l = line.trim();
      if (!l) return;
      if (l[0] === "~") { out.sub = l.slice(1).trim(); return; }
      const m = /^cần( chung)?\s*:\s*(.*)$/i.exec(l);
      if (m) { out.need = m[2]; return; }
      const k = l.indexOf("|");
      out.items.push(k >= 0 ? { t: l.slice(0, k).trim(), c: l.slice(k + 1).trim() } : { t: l, c: "" });
    });
    return out;
  }

  // Chủ đề của một nhóm: { need: [..], items: [{ s: chữ trên ô màn chiếu, t: tên chủ đề, c: [tiêu chí cần], d: mô tả thêm }] }.
  // Người chủ trì sửa trên màn chiếu thì lưu ở meta.plan[i] (chuỗi JSON); chưa sửa thì lấy từ noi-dung.js (cfg.plans).
  // Trong meta.plan, tiêu chí có sẵn trong cfg.criteria được lưu bằng số thứ tự cho gọn.
  function critList(cfg, v) {
    const crit = Array.isArray(cfg.criteria) ? cfg.criteria : [];
    const arr = Array.isArray(v) ? v : String(v == null ? "" : v).split(/\n|;/);
    const out = [];
    for (const x of arr) {
      const l = typeof x === "number" ? clean(crit[x], 120) : clean(x, 120);
      if (l && !out.includes(l)) out.push(l);
    }
    return out.slice(0, 16);
  }
  function critCode(cfg, list) {
    const crit = Array.isArray(cfg.criteria) ? cfg.criteria : [];
    return list.map((l) => { const j = crit.indexOf(l); return j >= 0 ? j : l; });
  }
  function normPlan(cfg, o) {
    const items = (Array.isArray(o && o.items) ? o.items : []).map((it) => {
      const t = clean(it && (it.t || it.s), 200);
      return { t, s: clean(it && it.s, 200) || t, c: critList(cfg, it && it.c), d: clean(it && it.d, 400) };
    }).filter((it) => it.t).slice(0, 24);
    return { need: critList(cfg, o && o.need), items };
  }
  function defaultPlan(cfg, i) {
    if (Array.isArray(cfg.plans) && cfg.plans[i]) return normPlan(cfg, cfg.plans[i]);
    const det = Array.isArray(cfg.details) ? cfg.details[i] : "";
    const p = parseTopic(det || "");
    const short = Array.isArray(cfg.tiles) && Array.isArray(cfg.tiles[i]) ? cfg.tiles[i] : [];
    return { need: critList(cfg, p.need ? p.need.split(",") : []), items: p.items.map((it, j) => ({ t: it.t, s: clean(short[j] || it.t, 200), c: critList(cfg, it.c ? it.c.split(",") : []), d: "" })) };
  }
  function planOf(cfg, meta, i) {
    const raw = meta && meta.plan && typeof meta.plan === "object" ? meta.plan[i] : null;
    if (typeof raw === "string" && raw) {
      try { const p = normPlan(cfg, JSON.parse(raw)); if (p.items.length) return p; } catch (e) { /* hỏng thì dùng mặc định */ }
    }
    return defaultPlan(cfg, i);
  }
  // Chủ đề trên thẻ (c.k) là các tên chủ đề nối bằng " · ". Tên dài thì thẻ chỉ giữ 40 chữ đầu của mỗi tên.
  const KCUT = 40;
  function topicKey(names) {
    const full = names.join(" · ");
    return clean(full.length <= 300 ? full : names.map((x) => clean(x, KCUT)).join(" · "), 300);
  }
  function sameTopic(part, t) {
    const p = clean(part, 200);
    return !!p && (p === t || (p.length >= KCUT - 2 && t.startsWith(p)));
  }

  function fillTopic(el, text) {
    const p = parseTopic(text);
    el.replaceChildren();
    if (p.sub) el.append(h("p", { class: "sub2" }, p.sub));
    if (p.items.length) el.append(h("ul", {}, p.items.map((it) => h("li", {}, h("span", { class: "tp" }, it.t), it.c ? h("span", { class: "nd" }, it.c) : null))));
    if (p.need) el.append(h("p", { class: "need" }, h("b", {}, "Cần: "), p.need));
    el.hidden = !(p.sub || p.items.length || p.need);
  }

  function cardEl(c, color) {
    const el = h("div", { class: "card", style: "--c:" + color });
    el.append(h("span", { class: "nm" }, c.n));
    if (c.r) el.append(h("span", { class: "nt" }, c.r));
    return el;
  }

  function qrSvg(text) {
    if (typeof window.qrcode !== "function") return null;
    const q = window.qrcode(0, "M");
    q.addData(text);
    q.make();
    const wrap = document.createElement("div");
    wrap.innerHTML = q.createSvgTag({ cellSize: 4, margin: 2, scalable: true });
    return wrap.firstElementChild;
  }

  function dialog(title, body, buttons, cls) {
    const prev = document.activeElement;
    const close = () => { scrim.remove(); document.removeEventListener("keydown", onKey); prev && prev.focus && prev.focus(); };
    const onKey = (e) => { if (e.key === "Escape") close(); };
    const row = h("div", { class: "row" });
    for (const b of buttons) {
      row.append(h("button", { type: "button", class: b.cls || "", onclick: async () => {
        if (b.run) { const keep = await b.run(); if (keep === true) return; }
        close();
      } }, b.label));
    }
    const dlg = h("div", { class: "dlg" + (cls ? " " + cls : ""), role: "dialog", "aria-modal": "true", "aria-label": title }, h("h3", {}, title), body, row);
    const scrim = h("div", { class: "scrim", onclick: (e) => { if (e.target === scrim) close(); } }, dlg);
    document.body.append(scrim);
    document.addEventListener("keydown", onKey);
    (dlg.querySelector("input,textarea,button.pri") || dlg.querySelector("button")).focus();
    return { close, dlg };
  }

  // ======================= ĐIỆN THOẠI =======================
  async function phone(root, tr, cfg) {
    let meta = null;
    try { meta = await tr.loadMeta(); } catch (e) { /* dùng mặc định */ }
    let groups = groupsOf(cfg, meta);
    const topics = topicsOf(cfg, meta);
    const title = clean(meta && meta.title, 60) || cfg.title;
    document.title = title;
    const f = cfg.fields || {};
    let picked = 0;

    function form(prefill) {
      root.replaceChildren();
      const msg = h("p", { class: "msg", role: "status" });
      const pick = h("div", { class: "gpick", role: "group", "aria-label": "Chọn nhóm" });
      // Chủ đề nghiên cứu của nhóm đang chọn hiện ngay dưới các nút
      // Chọn nhóm xong thì hiện danh sách chủ đề nghiên cứu của nhóm để đánh dấu (một hoặc nhiều)
      const info = h("div", { class: "ginfo", hidden: true });
      let chosen = new Set();
      const extra = h("input", { id: "f-extra", name: "extra", maxlength: "120", placeholder: "Ví dụ: Y học thể thao" });
      const extraBox = h("div", { class: "gi-extra" }, h("label", { for: "f-extra" }, "Lĩnh vực khác (nếu có)"), extra,
        h("p", { class: "gi-hint" }, "Nhiều lĩnh vực thì cách nhau bằng dấu phẩy."));
      // Lĩnh vực người khác cùng nhóm vừa tự ghi: hiện thành ô chọn, cập nhật theo thời gian thực
      const nzT = (x) => String(x || "").toLowerCase().replace(/\s+/g, " ").trim();
      let liveCards = {};
      const addedBox = h("div", { class: "gi-added", hidden: true });
      function drawAdded() {
        const items = picked ? (planOf(cfg, meta, picked - 1).items || []) : [];
        const known = new Set(items.map((x) => nzT(x.t)));
        const cnt = new Map();
        for (const id in liveCards) {
          const c = liveCards[id];
          if (!c || Number(c.g) !== picked) continue;
          const seen = new Set();
          for (const k of String(c.k || "").split(" · ")) {
            const key = nzT(k);
            if (!key || known.has(key) || items.some((x) => sameTopic(k, x.t)) || seen.has(key)) continue;
            seen.add(key);
            const o = cnt.get(key) || { t: clean(k, 60), n: 0 };
            o.n++; cnt.set(key, o);
          }
        }
        const list = [...cnt.values()];
        if (!list.length) { addedBox.hidden = true; addedBox.replaceChildren(); return; }
        addedBox.hidden = false;
        addedBox.replaceChildren(h("p", { class: "gi-q2" }, "Lĩnh vực quý Thầy/Cô khác vừa bổ sung:"),
          h("div", { class: "tlist" }, list.map((it) => {
            const cb = h("input", { type: "checkbox", value: it.t, onchange: () => { cb.checked ? chosen.add(it.t) : chosen.delete(it.t); } });
            if ([...chosen].some((y) => nzT(y) === nzT(it.t))) cb.checked = true;
            return h("label", { class: "titem" }, cb, h("span", {}, h("span", { class: "tt" }, it.t), h("span", { class: "td" }, it.n + " người đã chọn")));
          })));
      }
      if (tr.watch) { try { tr.watch((cs) => { liveCards = cs || {}; drawAdded(); }, () => {}); } catch (e) { /* không đọc được thì thôi */ } }
      function extraNames() {
        const out = [];
        for (const x of String(extra.value || "").split(/[,;\n]+/)) {
          const t = clean(x.replace(/·/g, " "), 60);
          if (t && !out.some((y) => y.toLowerCase() === t.toLowerCase())) out.push(t);
        }
        return out.slice(0, 3);
      }
      function showInfo() {
        let p = picked ? planOf(cfg, meta, picked - 1) : { items: [] };
        if (picked && !p.items.length) { const q = parseTopic(topics[picked - 1] || ""); p = { need: q.need ? [q.need] : [], items: q.items.map((x) => ({ t: x.t, c: x.c ? [x.c] : [], d: "" })) }; }
        chosen = new Set();
        if (!picked || !p.items.length) { info.hidden = true; info.replaceChildren(); return; }
        info.hidden = false;
        info.style.setProperty("--c", cfg.colors[picked - 1]);
        info.replaceChildren(
          h("p", { class: "gi-h" }, "Nhóm " + picked + " · " + groups[picked - 1]),
          p.need.length ? h("div", { class: "gi-need" }, h("b", {}, "Cả nhóm cần thành viên có khả năng:"), h("ul", {}, p.need.map((x) => h("li", {}, x)))) : "",
          h("p", { class: "gi-q" }, "Lĩnh vực/Chủ đề nghiên cứu quý Thầy/Cô quan tâm là:"),
          h("p", { class: "gi-hint" }, "Chọn ít nhất một, có thể chọn nhiều."),
          h("div", { class: "tlist" }, p.items.map((it, j) => {
            const cb = h("input", { type: "checkbox", value: it.t, onchange: () => { cb.checked ? chosen.add(it.t) : chosen.delete(it.t); } });
            return h("label", { class: "titem" }, cb, h("span", {}, h("span", { class: "tt" }, it.t), it.d ? h("span", { class: "td" }, it.d) : null,
              it.c.length ? h("span", { class: "tn" }, h("b", {}, "Cần thành viên có khả năng:"), h("ul", {}, it.c.map((x) => h("li", {}, x)))) : null));
          })), addedBox, extraBox);
        drawAdded();
      }
      groups.forEach((g, i) => {
        pick.append(h("button", { type: "button", style: "--c:" + cfg.colors[i], "aria-pressed": String(picked === i + 1),
          onclick: () => { picked = i + 1; pick.querySelectorAll("button").forEach((b, j) => b.setAttribute("aria-pressed", String(j === i))); msg.textContent = ""; showInfo(); refreshMeta(); } }, h("span", { class: "gn" }, h("i", {}, String(i + 1)), h("span", {}, g))));
      });
      showInfo();
      // Lấy lại chủ đề mới nhất mỗi lần chọn nhóm, phòng khi người chủ trì vừa sửa
      let metaAt = Date.now();
      async function refreshMeta() {
        if (Date.now() - metaAt < 3000) return;
        metaAt = Date.now();
        try {
          const m = await tr.loadMeta();
          if (JSON.stringify(m) === JSON.stringify(meta)) return;
          meta = m;
          const before = new Set(chosen);
          showInfo();
          info.querySelectorAll("input[type=checkbox]").forEach((cb) => { if (before.has(cb.value)) { cb.checked = true; chosen.add(cb.value); } });
        } catch (e) { /* giữ bản đang có */ }
      }
      const name = h("input", { id: "f-name", name: "name", maxlength: "40", autocomplete: "name", required: true, enterkeyhint: "send" });
      const note = f.note ? h("input", { id: "f-note", name: "note", maxlength: "40" }) : null;
      const tel = f.phone ? h("input", { id: "f-tel", name: "tel", type: "tel", maxlength: "15", autocomplete: "tel", inputmode: "tel" }) : null;
      const mail = f.email ? h("input", { id: "f-mail", name: "email", type: "email", maxlength: "80", autocomplete: "email" }) : null;
      if (prefill) { name.value = prefill.n || ""; if (note) note.value = prefill.r || ""; if (tel) tel.value = prefill.p || ""; if (mail) mail.value = prefill.e || ""; }
      const btn = h("button", { class: "send", type: "submit" }, "Gửi lên màn hình");

      const fm = h("form", { novalidate: true, onsubmit: async (e) => {
        e.preventDefault();
        msg.className = "msg bad";
        const n = clean(name.value, 40);
        if (!picked) { msg.textContent = "Quý Thầy/Cô vui lòng chọn nhóm trước."; pick.querySelector("button").focus(); return; }
        if (!info.hidden && chosen.size === 0 && !extraNames().length) { msg.textContent = "Quý Thầy/Cô vui lòng đánh dấu ít nhất một lĩnh vực."; const cb = info.querySelector("input"); if (cb) cb.focus(); return; }
        if (!n) { msg.textContent = "Quý Thầy/Cô vui lòng nhập tên."; name.focus(); return; }
        const p = tel ? clean(tel.value, 15) : "";
        const em = mail ? clean(mail.value, 80) : "";
        if (p && !/^[0-9+ ().-]{6,15}$/.test(p)) { msg.textContent = "Số điện thoại chưa đúng."; tel.focus(); return; }
        if (em && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)) { msg.textContent = "Email chưa đúng."; mail.focus(); return; }
        const card = { id: newId(), n, g: picked, r: note ? clean(note.value, 40) : "", k: topicKey([...chosen, ...extraNames().filter((x) => ![...chosen].some((y) => y.toLowerCase() === x.toLowerCase()))]) };
        const contact = p || em ? { p, e: em } : null;
        btn.disabled = true; btn.textContent = "Đang gửi…"; msg.className = "msg"; msg.textContent = "";
        try {
          await tr.send(card, contact);
          done(card);
        } catch (err) {
          btn.disabled = false; btn.textContent = "Gửi lại";
          msg.className = "msg bad";
          msg.textContent = (err && err.userMessage) || "Chưa gửi được. Quý Thầy/Cô vui lòng kiểm tra mạng rồi bấm Gửi lại.";
        }
      } },
        h("h2", {}, "1. Chọn nhóm của quý Thầy/Cô"), pick, info,
        h("h2", {}, "2. Thông tin của quý Thầy/Cô"),
        h("label", { class: "fld" }, h("span", {}, "Tên hiện trên thẻ"), name),
        note && h("label", { class: "fld" }, h("span", {}, f.noteLabel || "Ghi chú", " ", h("small", {}, "(tuỳ chọn, hiện dưới tên)")), note),
        tel && h("label", { class: "fld" }, h("span", {}, "Số điện thoại ", h("small", {}, "(tuỳ chọn)")), tel),
        mail && h("label", { class: "fld" }, h("span", {}, "Email ", h("small", {}, "(tuỳ chọn)")), mail),
        (tel || mail) && h("p", { class: "priv" }, "Màn chiếu chỉ hiện tên. Số điện thoại và email chỉ người chủ trì xem được."),
        btn, msg);
      root.append(h("main", { class: "ph" }, h("h1", {}, title), h("p", { class: "sub" }, "Quý Thầy/Cô chọn nhóm, đánh dấu lĩnh vực quan tâm và nhập tên. Thẻ tên sẽ hiện lên màn chiếu."), fm));
    }

    function done(card) {
      const c = cfg.colors[card.g - 1];
      root.replaceChildren(h("main", { class: "ph done", style: "--c:" + c },
        h("div", { class: "big", "aria-hidden": "true" }, "✓"),
        h("h1", {}, "Thẻ của quý Thầy/Cô đã lên Nhóm " + card.g + " · " + groups[card.g - 1]),
        cardEl(card, c),
        h("p", { class: "sub" }, "Mời quý Thầy/Cô nhìn lên màn chiếu."),
        h("button", { class: "ghost", type: "button", onclick: () => { picked = 0; form(); } }, "Gửi thêm một thẻ khác")));
    }

    form();
  }

  // ======================= MÀN CHIẾU =======================
  async function display(root, tr, cfg, opts) {
    opts = opts || {};
    let meta = null;
    try { meta = await tr.loadMeta(); } catch (e) { /* dùng mặc định */ }
    let groups = groupsOf(cfg, meta);
    let topics = topicsOf(cfg, meta);
    let title = clean(meta && meta.title, 60) || cfg.title;
    let isHost = false;
    const LKEY = "ttn-cols";
    let cols = 2;
    // Chế độ ghép đôi: chỉ hiện ô chủ đề có từ 2 người chọn
    const PKEY = "ttn-pair";
    let pairMode = true;
    try { pairMode = localStorage.getItem(PKEY) !== "all"; } catch (e) { /* mặc định ghép đôi */ }
    try { cols = Number(localStorage.getItem(LKEY)) === 3 ? 3 : 2; } catch (e) { /* mặc định 2 */ }
    let cards = {};
    const els = {};
    const copies = {};
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

    const N = groups.length;
    const LAYOUT = Array.isArray(cfg.layout) && cfg.layout.length ? cfg.layout : null;

    const h1 = h("h1", {});
    function setTitle(t) {
      const acc = cfg.titleAccent && t.indexOf(cfg.titleAccent) >= 0 ? cfg.titleAccent : "";
      if (!acc) { h1.replaceChildren(t); return; }
      const k = t.indexOf(acc);
      h1.replaceChildren(t.slice(0, k), h("span", { class: "acc" }, acc), t.slice(k + acc.length));
    }
    setTitle(title);
    const dot = h("span", { class: "dot", title: "Kết nối" });
    const total = h("span", { class: "total" }, dot, h("span", { class: "tn" }, "0 thẻ"));
    const tools = h("div", { class: "tools" });
    const qrBtn = h("button", { class: "qrmini", type: "button", onclick: showQr, "aria-label": "Phóng to mã QR" });
    const board = h("div", { class: "board" + (LAYOUT ? " map" : "") });
    // Ô chủ đề trên màn chiếu: lấy từ planOf (bản người chủ trì sửa, hoặc config.js)
    function tilesOf(i) { return planOf(cfg, meta, i).items; }
    function buildTiles(list, defs) {
      list.replaceChildren();
      const tiles = defs.map((d) => {
        const tc = h("div", { class: "tc" });
        const el = h("div", { class: "tile" }, h("p", { class: "tl" }, d.s), tc);
        list.append(el);
        return { t: d.t, el, tc };
      });
      const otc = h("div", { class: "tc" });
      const other = { el: h("div", { class: "tile other", hidden: true }, h("p", { class: "tl" }, "Chưa chọn chủ đề"), otc), tc: otc };
      list.append(other.el);
      const wtc = h("div", { class: "tc" });
      const wait = { el: h("div", { class: "tile wait", hidden: true }, h("p", { class: "tl" }, "Đang chờ ghép cặp"), wtc), tc: wtc };
      list.append(wait.el);
      list._wait = wait;
      list._shown = null;
      list.style.setProperty("--tn", String(defs.length));
      // Ô rộng: quá 5 chủ đề thì xếp 2 hàng
      const tc = defs.length > 5 ? Math.ceil(defs.length / 2) : defs.length;
      list.style.setProperty("--tc", String(tc));
      list.style.setProperty("--tco", String(defs.length > 5 ? tc : tc + 1));
      // Ô hẹp xếp 2 cột: nhóm nhiều chủ đề được cao hơn
      const box = list.closest(".box");
      if (box) box.style.flex = (box.classList.contains("wide") ? Math.ceil(defs.length / tc) + 1 : Math.ceil(defs.length / 2) + 1) + " 1 0";
      return { tiles, other };
    }
    function makeBox(i, wide) {
      const count = h("b", {}, "0");
      const name = h("span", { class: "gname" }, groups[i]);
      const defs = LAYOUT ? tilesOf(i) : [];
      const list = h("div", { class: "cards" + (defs.length ? " tiled" : ""), "data-g": String(i + 1) });
      let tiles = null, other = null;
      if (defs.length) ({ tiles, other } = buildTiles(list, defs));
      const topic = h("div", { class: "tps" });
      fillTopic(topic, defs.length ? "" : topics[i]);
      const edit = LAYOUT && defs.length ? h("button", { type: "button", class: "tedit", title: "Sửa chủ đề nhóm " + (i + 1), "aria-label": "Sửa chủ đề nhóm " + (i + 1), onclick: (e) => { e.stopPropagation(); editTopics(i); } }, "✎") : null;
      const head = h("div", { class: "head" }, h("span", { class: "num", "aria-hidden": "true" }, String(i + 1)), h("div", { class: "ht" }, h("h2", {}, name, edit, count), topic));
      const box = h("section", { class: "box" + (wide ? " wide" : ""), style: "--c:" + cfg.colors[i], "aria-label": "Nhóm " + (i + 1) }, head, list);
      if (defs.length) box.style.flex = (wide ? (defs.length > 5 ? 2 : 1) + 1 : Math.ceil(defs.length / 2) + 1) + " 1 0";
      return { box, list, count, name, topic, tiles, other };
    }
    const boxes = new Array(N);
    if (LAYOUT) {
      const used = new Set();
      const colsEl = LAYOUT.map((col) => {
        const labels = (col.labels || [col.label || ""]).map((l) => h("span", {}, l));
        const el = h("div", { class: "col" + (col.wide ? " wide" : ""), style: "flex:" + (col.wide ? 1.7 : 1) + " 1 0" }, h("div", { class: "lane" }, labels));
        if (col.banner) el.append(h("div", { class: "lead" }, col.banner));
        (col.groups || []).forEach((g) => {
          const i = Number(g) - 1;
          if (i >= 0 && i < N && !used.has(i)) { used.add(i); boxes[i] = makeBox(i, !!col.wide); el.append(boxes[i].box); }
        });
        return el;
      });
      // nhóm nào chưa có chỗ trong sơ đồ thì xếp vào cột cuối
      for (let i = 0; i < N; i++) if (!used.has(i)) { boxes[i] = makeBox(i, false); colsEl[colsEl.length - 1].append(boxes[i].box); }
      board.append(...colsEl);
    } else {
      for (let i = 0; i < N; i++) { boxes[i] = makeBox(i, false); board.append(boxes[i].box); }
    }
    function setCols(n) {
      if (LAYOUT) return;
      cols = n;
      board.style.gridTemplateColumns = `repeat(${n},minmax(0,1fr))`;
      board.style.gridTemplateRows = `repeat(${Math.ceil(N / n)},minmax(0,1fr))`;
    }
    setCols(cols);
    const ttl = h("div", { class: "ttl" }, cfg.tag ? h("p", { class: "tag" }, cfg.tag) : null, h1);
    const dp = h("div", { class: "dp" + (LAYOUT ? " mapv" : "") }, h("header", { class: "top" }, ttl, total, tools, qrBtn), board);
    root.replaceChildren(dp);
    document.title = title + " · màn chiếu";

    function drawQr() {
      qrBtn.replaceChildren();
      const svg = opts.phoneUrl ? qrSvg(opts.phoneUrl) : null;
      if (svg) qrBtn.append(h("span", {}, "Quét để", h("br"), "gửi thẻ"), svg);
    }
    drawQr();

    function togglePair() {
      pairMode = !pairMode;
      try { localStorage.setItem(PKEY, pairMode ? "pair" : "all"); } catch (e) { /* bỏ qua */ }
      setTools();
      for (let g = 1; g <= boxes.length; g++) fitLater(g);
    }
    function tool(label, fn, cls) { tools.append(h("button", { type: "button", class: cls || "", onclick: fn }, label)); }
    function setTools() {
      tools.replaceChildren();
      tool("Mã QR", showQr);
      if (opts.demo) tool("Thêm thẻ mẫu", addSample);
      if (isHost) {
        tool("Đổi tên nhóm", rename);
        tool("Danh sách", exportList);
        tool("Xoá hết", clearAll, "danger");
      }
      // Chỉ đổi cách hiện trên máy này, nên máy chỉ chiếu cũng bấm được.
      if (LAYOUT) tool(pairMode ? "Đang hiện: chủ đề từ 2 người" : "Đang hiện: tất cả chủ đề", togglePair);
      tool("Toàn màn hình", () => {
        const d = document;
        if (d.fullscreenElement) d.exitFullscreen && d.exitFullscreen().catch(() => {});
        else d.documentElement.requestFullscreen && d.documentElement.requestFullscreen().catch(() => {});
      });
    }
    setTools();

    // Ẩn thanh nút khi không đụng chuột 4 giây
    let idleT;
    function wake() { dp.classList.remove("idle"); clearTimeout(idleT); idleT = setTimeout(() => { if (!$(".scrim")) dp.classList.add("idle"); }, 4000); }
    ["mousemove", "pointerdown", "keydown"].forEach((ev) => addEventListener(ev, wake, { passive: true }));
    wake();

    // ----- vẽ và khớp cỡ chữ -----
    const LEVELS = [3, 2.6, 2.25, 1.95, 1.7, 1.5, 1.3, 1.15, 1.02, 0.92, 0.84, 0.77, 0.7];
    const TILE_START = LEVELS.indexOf(1.5); // chữ trong ô chủ đề không to quá, các ô trông đều nhau
    const dirty = new Set();
    let fitQueued = false;
    function fitLater(g) {
      dirty.add(g);
      if (fitQueued) return;
      fitQueued = true;
      requestAnimationFrame(() => {
        fitQueued = false;
        for (const gi of dirty) fit(gi);
        dirty.clear();
      });
    }
    // Ô chủ đề chỉ hiện khi có từ 2 người chọn; xếp theo lúc có người thứ hai.
    // Người chưa có ô nào hiện thì nằm ở ô "Đang chờ ghép cặp".
    function applyPairs(b) {
      const wait = b.list._wait;
      if (!wait) return;
      wait.tc.replaceChildren();
      const prev = b.list._shown;
      const shown = new Set();
      const info = b.tiles.map((tl, i) => {
        const ts = {};
        for (const el of tl.tc.querySelectorAll(".card")) ts[el.dataset.id] = Number(el.dataset.t) || 0;
        const arr = Object.values(ts).sort((x, y) => x - y);
        return { tl, i, n: arr.length, at: arr.length >= 2 ? arr[1] : Infinity };
      });
      b.list.classList.toggle("pairs", pairMode);
      info.forEach(({ tl, n }) => { const t = tl.el.querySelector(".tl"); if (pairMode) t.dataset.n = n + " người"; else delete t.dataset.n; });
      if (!pairMode) {
        info.forEach(({ tl, i, n }) => { tl.el.hidden = !!tl.custom && n === 0; tl.el.style.order = String(i); });
        wait.el.hidden = true;
        b.list._shown = null;
        tileCols(b, b.tiles.filter((tl) => !tl.el.hidden).length + (b.other.el.hidden ? 0 : 1));
        return;
      }
      const on = info.filter((x) => x.n >= 2).sort((x, y) => x.at - y.at || x.i - y.i);
      info.forEach(({ tl }) => { tl.el.hidden = true; tl.el.style.order = ""; });
      on.forEach(({ tl }, r) => { tl.el.hidden = false; tl.el.style.order = String(r); shown.add(tl.t); });
      // người chưa nằm trong ô nào đang hiện
      const seen = {};
      for (const x of on) for (const el of x.tl.tc.querySelectorAll(".card")) seen[el.dataset.id] = true;
      for (const el of b.other.tc.querySelectorAll(".card")) seen[el.dataset.id] = true;
      const waiting = [];
      for (const x of info) {
        if (x.n >= 2) continue;
        for (const el of x.tl.tc.querySelectorAll(".card")) {
          const id = el.dataset.id;
          if (seen[id]) continue;
          seen[id] = true;
          waiting.push({ id, t: Number(el.dataset.t) || 0 });
        }
      }
      waiting.sort((x, y) => x.t - y.t);
      for (const w of waiting) {
        const c = cards[w.id];
        if (!c) continue;
        const cp = cardEl(c, cfg.colors[c.g - 1]);
        cp.dataset.id = w.id;
        cp.dataset.t = String(c.t);
        wait.tc.append(cp);
      }
      wait.el.hidden = waiting.length === 0 && on.length > 0;
      wait.el.style.order = "998";
      b.other.el.style.order = "999";
      tileCols(b, on.length + (wait.el.hidden ? 0 : 1) + (b.other.el.hidden ? 0 : 1));
      // ô vừa đủ đôi thì "nhảy" vào
      if (prev && !reduce) {
        for (const { tl } of on) {
          if (!prev.has(tl.t)) tl.el.animate([{ transform: "scale(.4) translateY(-4vh)", opacity: 0 }, { transform: "scale(1.06)", opacity: 1, offset: 0.7 }, { transform: "none", opacity: 1 }], { duration: 650, easing: "cubic-bezier(.2,.8,.3,1)" });
        }
      }
      b.list._shown = shown;
    }
    function tileCols(b, v) {
      const box = b.box || b.list.closest(".box");
      if (!box) return;
      if (!box.classList.contains("wide")) { b.list.style.setProperty("--nc", v <= 1 ? "1" : "2"); return; }
      v = Math.max(v, 1);
      const tc = v > 5 ? Math.ceil(v / 2) : v;
      b.list.style.setProperty("--tc", String(tc));
      b.list.style.setProperty("--tco", String(tc));
    }
    function fit(g) {
      const b = boxes[g - 1];
      const n = new Set([...b.list.querySelectorAll(".card")].map((el) => el.dataset.id)).size;
      b.count.textContent = String(n);
      let lv = 0;
      b.list.style.setProperty("--k", LEVELS[0]);
      if (b.other) b.other.el.hidden = !b.other.tc.querySelector(".card");
      if (b.tiles) applyPairs(b);
      const tooWide = () => [...b.list.querySelectorAll(".card")].some((el) => el.scrollWidth > el.clientWidth + 1);
      const tileOver = () => b.tiles ? [...b.list.querySelectorAll(".tc")].some((el) => el.scrollHeight > el.clientHeight + 1) : false;
      if (b.tiles) {
        // Mỗi ô chủ đề tự thu nhỏ chữ riêng, ô ít người giữ chữ to.
        // Tên chủ đề dài thì chữ tên nhỏ lại, để tên chiếm tối đa khoảng nửa ô.
        const vh = window.innerHeight / 100;
        for (const t of b.list.querySelectorAll(".tile")) {
          const tlEl = t.querySelector(".tl");
          tlEl.style.fontSize = "";
          let px = parseFloat(getComputedStyle(tlEl).fontSize);
          const cap = t.clientHeight * (t.querySelector(".card") ? 0.5 : 0.8);
          while (px > 1.05 * vh && tlEl.offsetHeight > cap) { px -= 0.05 * vh; tlEl.style.fontSize = px + "px"; }
        }
        for (const tc of b.list.querySelectorAll(".tc")) {
          let tl = TILE_START;
          const over = () => tc.scrollHeight > tc.clientHeight + 1 || [...tc.querySelectorAll(".card")].some((el) => el.scrollWidth > el.clientWidth + 1);
          tc.style.fontSize = (LEVELS[tl] * 0.8) + "vh";
          while (tl < LEVELS.length - 1 && over()) { tl++; tc.style.fontSize = (LEVELS[tl] * 0.8) + "vh"; }
          // tên vẫn tràn thì thu nhỏ tên chủ đề thêm để nhường chỗ cho tên người
          const tEl = tc.parentElement && tc.parentElement.querySelector(".tl");
          if (tEl && over()) {
            let px = parseFloat(getComputedStyle(tEl).fontSize);
            while (px > 1.1 * vh && over()) { px -= 0.1 * vh; tEl.style.fontSize = px + "px"; }
          }
        }
      } else {
        while (lv < LEVELS.length - 1 && (b.list.scrollHeight > b.list.clientHeight + 1 || tileOver() || tooWide())) {
          lv++;
          b.list.style.setProperty("--k", LEVELS[lv]);
        }
      }
      const empty = b.list.querySelector(".empty");
      if (n === 0 && !empty && !b.tiles) b.list.append(h("div", { class: "empty" }, "Chưa có ai"));
      if (n > 0 && empty) empty.remove();
    }
    function countAll() {
      const n = Object.keys(cards).length;
      $(".tn", total).textContent = n + " thẻ";
    }

    // Người chọn nhiều chủ đề: thẻ hiện ở mọi ô chủ đề đã chọn.
    function slotsOf(c) {
      const b = boxes[c.g - 1];
      if (!b.tiles) return [b.list];
      const out = [];
      const nz = (x) => String(x || "").toLowerCase().replace(/\s+/g, " ").trim();
      for (const k of (c.k || "").split(" · ")) {
        if (!nz(k)) continue;
        let hit = b.tiles.find((tl) => sameTopic(k, tl.t) || nz(k) === nz(tl.t));
        if (!hit) {
          const tc = h("div", { class: "tc" });
          const el = h("div", { class: "tile custom" }, h("p", { class: "tl" }, clean(k, 60)), tc);
          b.other.el.before(el);
          hit = { t: k, el, tc, custom: true };
          b.tiles.push(hit);
        }
        if (!out.includes(hit.tc)) out.push(hit.tc);
      }
      return out.length ? out : [b.other.tc];
    }
    function dropCopies(id) {
      (copies[id] || []).forEach((el) => el.remove());
      delete copies[id];
    }
    function insertSorted(list, el, t) {
      let before = null;
      for (const other of list.querySelectorAll(".card")) {
        if (other !== el && Number(other.dataset.t) > t) { before = other; break; }
      }
      list.insertBefore(el, before);
    }
    function place(id, c) {
      const slots = slotsOf(c);
      const el = els[id];
      el.dataset.t = String(c.t);
      insertSorted(slots[0], el, c.t);
      dropCopies(id);
      copies[id] = slots.slice(1).map((list) => {
        const cp = cardEl(c, cfg.colors[c.g - 1]);
        cp.dataset.id = id;
        cp.dataset.t = String(c.t);
        insertSorted(list, cp, c.t);
        return cp;
      });
    }

    let flyAt = 0;
    function fly(el, from, color) {
      if (reduce) { el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 400 }); return; }
      const to = el.getBoundingClientRect();
      if (!to.width) return;
      const clone = el.cloneNode(true);
      clone.classList.add("fly");
      clone.style.cssText += `;left:${to.left}px;top:${to.top}px;width:${to.width}px;height:${to.height}px;font-size:${getComputedStyle(el).fontSize}`;
      document.body.append(clone);
      el.style.visibility = "hidden";
      const now = performance.now();
      const delay = Math.max(0, flyAt - now);
      flyAt = Math.max(flyAt, now) + 350;
      let frames;
      if (from) {
        frames = [
          { transform: `translate(${from.left - to.left}px,${from.top - to.top}px)` },
          { transform: "none" }
        ];
      } else {
        const s = Math.min(3, Math.max(1.6, (innerWidth * 0.3) / to.width));
        const sx = innerWidth / 2 - (to.left + to.width / 2);
        const sy = innerHeight * 0.72 - (to.top + to.height / 2);
        frames = [
          { transform: `translate(${sx}px,${sy + 60}px) scale(${s})`, opacity: 0, offset: 0 },
          { transform: `translate(${sx}px,${sy}px) scale(${s})`, opacity: 1, offset: 0.12 },
          { transform: `translate(${sx}px,${sy}px) scale(${s})`, opacity: 1, offset: 0.42 },
          { transform: "none", opacity: 1, offset: 1 }
        ];
      }
      const a = clone.animate(frames, { duration: from ? 700 : 2100, delay, easing: "cubic-bezier(.3,.7,.25,1)", fill: "both" });
      const box = el.closest(".box");
      a.onfinish = a.oncancel = () => {
        clone.remove();
        el.style.visibility = "";
        if (box) { box.classList.add("pulse"); setTimeout(() => box.classList.remove("pulse"), 600); }
      };
    }

    function render(next, animate) {
      const valid = {};
      for (const id in next || {}) { const c = validCard(next[id], N); if (c && /^[A-Za-z0-9_-]{1,40}$/.test(id)) valid[id] = c; }
      for (const id in cards) {
        if (!valid[id] && els[id]) { const g = cards[id].g; els[id].remove(); delete els[id]; dropCopies(id); fitLater(g); }
      }
      const added = [];
      const moved = [];
      for (const id in valid) {
        const c = valid[id];
        const old = cards[id];
        if (!old) {
          els[id] = cardEl(c, cfg.colors[c.g - 1]);
          els[id].dataset.id = id;
          place(id, c);
          fitLater(c.g);
          added.push(id);
        } else if (old.g !== c.g || old.n !== c.n || old.r !== c.r || old.k !== c.k) {
          const from = els[id].getBoundingClientRect();
          const fresh = cardEl(c, cfg.colors[c.g - 1]);
          fresh.dataset.id = id;
          els[id].replaceWith(fresh);
          els[id] = fresh;
          place(id, c);
          fitLater(old.g); fitLater(c.g);
          if (old.g !== c.g) moved.push([id, from]);
        }
      }
      cards = valid;
      countAll();
      for (let g = 1; g <= N; g++) fitLater(g);
      if (animate) {
        requestAnimationFrame(() => requestAnimationFrame(() => {
          added.sort((a, b) => cards[a].t - cards[b].t).forEach((id) => els[id] && fly(els[id], null));
          moved.forEach(([id, from]) => els[id] && fly(els[id], from));
          for (const id of [...added, ...moved.map((m) => m[0])]) (copies[id] || []).forEach((cp) => cp.animate([{ opacity: 0 }, { opacity: 0 , offset: 0.6 }, { opacity: 1 }], { duration: reduce ? 400 : 2100 }));
        }));
      }
    }

    // ----- thao tác của người chủ trì -----
    board.addEventListener("click", (e) => {
      const el = e.target.closest(".card");
      if (!el || !isHost) return;
      const id = el.dataset.id;
      const c = cards[id];
      if (!c) return;
      const moves = h("div", { class: "moves" });
      let dlg;
      groups.forEach((g, i) => moves.append(h("button", { type: "button", style: "--c:" + cfg.colors[i], disabled: c.g === i + 1,
        onclick: async () => { dlg.close(); try { await tr.move(id, i + 1); } catch (err) { notice("Chưa chuyển được thẻ."); } } }, "→ " + g)));
      dlg = dialog(c.n, h("div", {}, c.k ? h("p", {}, h("b", {}, "Chủ đề quan tâm: "), c.k) : null, h("p", {}, "Đang ở Nhóm " + c.g + " · " + groups[c.g - 1] + ". Chuyển sang:"), moves), [
        { label: "Xoá thẻ này", cls: "del", run: async () => { try { await tr.remove(id); } catch (err) { notice("Chưa xoá được thẻ."); } } },
        { label: "Đóng", cls: "pri" }
      ]);
    });

    function showQr() {
      if (!opts.phoneUrl) return;
      const svg = qrSvg(opts.phoneUrl);
      dialog("Quét mã để gửi thẻ", h("div", { class: "qrbig" }, svg || "", h("p", {}, opts.phoneLabel || opts.phoneUrl)), [{ label: "Đóng", cls: "pri" }], "qr");
    }

    function rename() {
      const ti = h("input", { id: "rn-title", maxlength: "60", value: title });
      const ins = groups.map((g, i) => h("input", { id: "rn-g" + i, maxlength: "40", value: g, "aria-label": "Tên nhóm " + (i + 1) }));
      const tps = topics.map((t, i) => { const ta = h("textarea", { id: "rn-t" + i, maxlength: "400", rows: "2", placeholder: "Dòng nhỏ dưới tên nhóm, bắt đầu bằng ~ (có thể để trống)", "aria-label": "Tóm tắt nhóm " + (i + 1), style: "width:100%;font:15px/1.35 inherit;border:1px solid #ccc;border-radius:10px;padding:8px" }); ta.value = t; return ta; });
      const lay = h("select", { id: "rn-cols", style: "min-height:44px;font-size:16px;border-radius:10px;padding:0 10px" },
        h("option", { value: "2" }, "2 cột × 3 hàng"), h("option", { value: "3" }, "3 cột × 2 hàng"));
      lay.value = String(cols);
      const body = h("div", {}, h("label", { class: "fld" }, h("span", {}, "Tiêu đề"), ti),
        ins.map((inp, i) => h("div", { class: "fld" }, h("span", { style: "color:" + cfg.colors[i] }, "Nhóm " + (i + 1)), inp, h("div", { style: "height:6px" }), tps[i])),
        LAYOUT ? null : h("label", { class: "fld" }, h("span", {}, "Bố cục màn chiếu"), lay));
      dialog("Đổi tên nhóm", body, [
        { label: "Huỷ" },
        { label: "Lưu", cls: "pri", run: async () => {
          const m = { title: clean(ti.value, 60) || cfg.title, groups: ins.map((x, i) => clean(x.value, 40) || cfg.groups[i]), topics: tps.map((x) => cleanML(x.value, 400)) };
          if (meta && meta.plan) m.plan = meta.plan;
          setCols(lay.value === "3" ? 3 : 2);
          try { localStorage.setItem(LKEY, String(cols)); } catch (e) { /* bỏ qua */ }
          for (let g = 1; g <= N; g++) fitLater(g);
          try { await tr.saveMeta(m); } catch (err) { notice("Chưa lưu được tên mới lên máy chủ."); return true; }
          meta = m; groups = groupsOf(cfg, m); topics = topicsOf(cfg, m); title = m.title;
          setTitle(title); document.title = title + " · màn chiếu";
          boxes.forEach((b, i) => { b.name.textContent = groups[i]; fillTopic(b.topic, b.tiles ? "" : topics[i]); });
          for (let g = 1; g <= N; g++) fitLater(g);
        } }
      ]);
    }

    // Sửa chủ đề của một nhóm ngay trên màn chiếu (chỉ người chủ trì)
    function editTopics(i) {
      if (!isHost) { notice("Chỉ máy chiếu đã nhận phòng mới sửa được chủ đề."); return; }
      const cur = planOf(cfg, meta, i);
      const hasOwn = !!(meta && meta.plan && typeof meta.plan === "object" && typeof meta.plan[i] === "string" && meta.plan[i]);
      const st = "width:100%;min-height:40px;font:inherit;font-size:15px;border:1px solid #ccc;border-radius:8px;padding:6px 8px;margin-top:4px;resize:vertical";
      const lab = (t, el) => h("label", { class: "fld" }, h("span", {}, t), el);
      const need = h("textarea", { rows: "2", style: st, "aria-label": "Cả nhóm cần" });
      need.value = cur.need.join("\n");
      const rowsEl = h("div", {});
      const rows = [];
      function addRow(it) {
        const r = { o: it ? it.t : null };
        r.t = h("textarea", { rows: "2", maxlength: "200", style: st, "aria-label": "Tên chủ đề" }); r.t.value = it ? it.t : "";
        r.s = h("input", { maxlength: "200", value: it && it.s !== it.t ? it.s : "", placeholder: "Bỏ trống = giống tên chủ đề", style: st, "aria-label": "Chữ trên ô màn chiếu" });
        r.c = h("textarea", { rows: "4", style: st, "aria-label": "Cần thành viên có khả năng" }); r.c.value = it ? it.c.join("\n") : "";
        r.d = h("textarea", { rows: "2", maxlength: "400", style: st, "aria-label": "Mô tả thêm trên điện thoại" }); r.d.value = it ? it.d || "" : "";
        r.el = h("div", { class: "trow" }, h("div", { class: "trh" }, h("b", {}, "Chủ đề"), h("button", { type: "button", class: "tdel", onclick: () => { r.gone = true; r.el.remove(); } }, "Xoá chủ đề")),
          lab("Tên chủ đề", r.t), lab("Chữ trên ô màn chiếu (nếu muốn khác tên)", r.s), lab("Cần thành viên có khả năng (mỗi dòng một tiêu chí)", r.c), lab("Mô tả thêm trên điện thoại", r.d));
        rows.push(r);
        rowsEl.append(r.el);
      }
      cur.items.forEach(addRow);
      async function save(planStr, items, rename) {
        const plan = {};
        const old = meta && meta.plan && typeof meta.plan === "object" ? meta.plan : {};
        for (let g = 0; g < N; g++) if (g !== i && typeof old[g] === "string" && old[g]) plan[g] = old[g];
        if (planStr) plan[i] = planStr;
        const m = { title, groups: groups.slice(), topics: topics.slice() };
        if (Object.keys(plan).length) m.plan = plan;
        try { await tr.saveMeta(m); } catch (err) { notice("Chưa lưu được chủ đề. Nếu vừa cập nhật trang, cần dán lại Rules mới trong Firebase."); return false; }
        meta = m;
        rebuildTiles(i);
        // Cập nhật chủ đề trên các thẻ của nhóm để không thẻ nào bị lạc
        const jobs = [];
        for (const id in cards) {
          const c = cards[id];
          if (c.g !== i + 1) continue;
          const ks = (c.k || "").split(" · ").map((x) => x.trim()).filter(Boolean);
          let next = [];
          for (const k of ks) {
            let hit = items.find((x) => sameTopic(k, x.t));
            if (!hit) for (const [o, n] of rename) if (sameTopic(k, o)) hit = items.find((x) => x.t === n);
            if (hit && !next.includes(hit.t)) next.push(hit.t);
          }
          if (!next.length) next = [items[0].t];
          const nk = topicKey(next);
          if (nk !== c.k && tr.setTopics) jobs.push(tr.setTopics(id, nk).catch(() => null));
        }
        const res = await Promise.all(jobs);
        if (res.some((x) => x === null)) notice("Có thẻ chưa cập nhật được chủ đề, thẻ vẫn ở trong nhóm.");
        return true;
      }
      let dl = null;
      const reset = hasOwn ? h("button", { type: "button", class: "tadd", onclick: async () => {
        if (!confirm("Bỏ các chỗ đã sửa của nhóm này và dùng lại nội dung mặc định?")) return;
        if (await save(null, defaultPlan(cfg, i).items, new Map())) { if (dl) dl.close(); notice("Nhóm " + (i + 1) + " đã dùng lại nội dung mặc định."); }
      } }, "Dùng lại nội dung mặc định") : null;
      const body = h("div", { class: "tedit-body" },
        lab("Cả nhóm cần thành viên có khả năng (mỗi dòng một tiêu chí)", need),
        rowsEl,
        h("button", { type: "button", class: "tadd", onclick: () => { addRow(null); rows[rows.length - 1].t.focus(); } }, "+ Thêm chủ đề"),
        reset,
        h("p", { class: "priv" }, "Thẻ đang nằm ở chủ đề bị xoá sẽ chuyển sang chủ đề đầu tiên của nhóm. Đổi tên chủ đề thì thẻ đi theo tên mới."));
      dl = dialog("Chủ đề Nhóm " + (i + 1) + " · " + groups[i], body, [
        { label: "Huỷ" },
        { label: "Lưu", cls: "pri", run: async () => {
          const items = [];
          const rename = new Map();
          for (const r of rows.filter((x) => !x.gone)) {
            const t = clean(r.t.value, 200) || clean(r.s.value, 200);
            if (!t) continue;
            if (items.some((x) => x.t === t)) { notice("Hai chủ đề trùng tên: " + t); return true; }
            const it = { t, c: critList(cfg, r.c.value) };
            const sv = clean(r.s.value, 200); if (sv && sv !== t) it.s = sv;
            const dv = clean(r.d.value, 400); if (dv) it.d = dv;
            items.push(it);
            if (r.o && r.o !== t) rename.set(r.o, t);
          }
          if (!items.length) { notice("Nhóm cần ít nhất một chủ đề."); return true; }
          const str = JSON.stringify({ need: critCode(cfg, critList(cfg, need.value)), items: items.map((x) => Object.assign({}, x, { c: critCode(cfg, x.c) })) });
          if (str.length > 2000) { notice("Nội dung nhóm này dài quá (" + str.length + "/2000 ký tự), anh rút gọn bớt mô tả."); return true; }
          if (!(await save(str, items, rename))) return true;
        } }
      ]);
    }
    function rebuildTiles(i) {
      const b = boxes[i];
      if (!b.tiles) return;
      const defs = tilesOf(i);
      if (!defs.length) return;
      ({ tiles: b.tiles, other: b.other } = buildTiles(b.list, defs));
      for (const id in cards) if (cards[id].g === i + 1 && els[id]) place(id, cards[id]);
      fitLater(i + 1);
    }

    async function exportList() {
      let contacts = {};
      try { contacts = (await tr.contacts()) || {}; } catch (err) { notice("Chưa đọc được số điện thoại, email."); }
      const q = (s) => '"' + String(s == null ? "" : s).replace(/"/g, '""') + '"';
      const rows = [["Nhóm", "Tên", "Chủ đề quan tâm", "Ghi chú", "Số điện thoại", "Email", "Giờ gửi"]];
      Object.keys(cards).sort((a, b) => cards[a].g - cards[b].g || cards[a].t - cards[b].t).forEach((id) => {
        const c = cards[id];
        const k = contacts[id] || {};
        rows.push(["Nhóm " + c.g + " · " + groups[c.g - 1], c.n, c.k || "", c.r, clean(k.p, 20), clean(k.e, 80), c.t ? new Date(c.t).toLocaleString("vi-VN") : ""]);
      });
      // Thêm dấu ' trước ô bắt đầu bằng = + - @ để Excel không chạy như công thức
      const csv = rows.map((r) => r.map((x) => q(/^[=+\-@]/.test(String(x)) ? "'" + x : x)).join(",")).join("\r\n");
      const ta = h("textarea", { readonly: true, "aria-label": "Danh sách dạng CSV" });
      ta.value = csv;
      const btns = [{ label: "Chép", run: async () => { try { await navigator.clipboard.writeText(csv); notice("Đã chép danh sách."); } catch (err) { ta.select(); } return true; } }];
      if (!opts.demo) btns.push({ label: "Tải file CSV", run: () => {
        const url = URL.createObjectURL(new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8" }));
        const a = h("a", { href: url, download: "danh-sach-nhom.csv" });
        document.body.append(a); a.click(); a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 2000);
        return true;
      } });
      btns.push({ label: "Đóng", cls: "pri" });
      dialog("Danh sách " + (rows.length - 1) + " người", h("div", {}, h("p", { class: "priv" }, "Mở bằng Excel hoặc Google Sheets. Có số điện thoại và email nên đừng chiếu lên màn hình."), ta), btns);
    }

    function clearAll() {
      dialog("Xoá hết thẻ?", h("p", {}, "Tất cả " + Object.keys(cards).length + " thẻ và số điện thoại, email đi kèm sẽ bị xoá, không lấy lại được. Bạn có thể bấm Danh sách để lưu lại trước."), [
        { label: "Huỷ", cls: "pri" },
        { label: "Xoá hết", cls: "del", run: async () => { try { await tr.clear(); } catch (err) { notice("Chưa xoá được."); } } }
      ]);
    }

    let noteEl;
    function notice(text) {
      if (!noteEl) { noteEl = h("div", { class: "banner", role: "status" }); dp.insertBefore(noteEl, board); }
      noteEl.textContent = text;
      clearTimeout(notice.t);
      notice.t = setTimeout(() => { noteEl && noteEl.remove(); noteEl = null; }, 5000);
    }

    const SAMPLES = ["Minh Anh", "Quốc Bảo", "Thu Hà", "Gia Huy", "Ngọc Lan", "Đức Long", "Khánh Linh", "Hoàng Nam", "Thanh Tâm", "Bảo Trâm", "Tuấn Kiệt", "Mai Phương"];
    let si = 0;
    function addSample() {
      const n = SAMPLES[si++ % SAMPLES.length];
      tr.addLocal && tr.addLocal({ id: newId(), n, g: 1 + Math.floor(Math.random() * N), r: "" });
    }

    // ----- kết nối -----
    for (let g = 1; g <= N; g++) fitLater(g);
    addEventListener("resize", () => { for (let g = 1; g <= N; g++) fitLater(g); });
    let first = true;
    tr.watch((next) => { render(next, !first); first = false; }, (st) => {
      dot.className = "dot" + (st === "live" ? " live" : st === "error" ? " err" : "");
      dot.title = st === "live" ? "Đang nhận thẻ" : st === "error" ? "Mất kết nối" : "Đang kết nối lại";
      if (st === "error") notice("Không nhận được thẻ mới. Kiểm tra mạng hoặc cài đặt Firebase.");
    });
    try {
      isHost = await tr.claimHost();
      dp.classList.toggle("host", !!isHost);
    } catch (err) {
      isHost = false;
      notice("Chưa nhận quyền chủ trì (chưa bật đăng nhập ẩn danh trên Firebase?). Màn hình vẫn nhận thẻ bình thường.");
    }
    dp.classList.toggle("host", isHost);
    setTools();
  }

  window.TTN = { phone, display, newId, validCard, qrSvg, h, parseTopic };
})();
