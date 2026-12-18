// Nơi lưu dữ liệu: Firebase Realtime Database, gọi bằng REST (không cần thư viện Firebase).
// - Điện thoại chỉ gửi 1 yêu cầu PUT khi bấm Gửi, không giữ kết nối mở.
// - Màn chiếu nghe thay đổi bằng luồng sự kiện (EventSource) của Firebase.
// - Người chủ trì đăng nhập ẩn danh để được đổi, xoá thẻ và xem số điện thoại, email.
(function () {
  "use strict";

  function FirebaseTransport(fb, room) {
    const DB = String(fb.databaseURL || "").replace(/\/+$/, "");
    const base = DB + "/rooms/" + room;
    const KEY = "ttn-auth:" + DB;
    let auth = null;
    try { auth = JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) { auth = null; }

    function save() { try { localStorage.setItem(KEY, JSON.stringify(auth)); } catch (e) { /* bỏ qua */ } }

    async function token() {
      if (!fb.apiKey) throw new Error("no apiKey");
      if (auth && auth.idToken && auth.exp > Date.now() + 120000) return auth.idToken;
      let r, j;
      if (auth && auth.refreshToken) {
        r = await fetch("https://securetoken.googleapis.com/v1/token?key=" + encodeURIComponent(fb.apiKey), {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: "grant_type=refresh_token&refresh_token=" + encodeURIComponent(auth.refreshToken)
        });
        j = await r.json().catch(() => ({}));
        if (r.ok && j.id_token) {
          auth = { uid: j.user_id, idToken: j.id_token, refreshToken: j.refresh_token, exp: Date.now() + Number(j.expires_in || 3600) * 1000 };
          save();
          return auth.idToken;
        }
      }
      r = await fetch("https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=" + encodeURIComponent(fb.apiKey), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ returnSecureToken: true })
      });
      j = await r.json().catch(() => ({}));
      if (!r.ok || !j.idToken) throw new Error("auth " + r.status + " " + (j.error && j.error.message));
      auth = { uid: j.localId, idToken: j.idToken, refreshToken: j.refreshToken, exp: Date.now() + Number(j.expiresIn || 3600) * 1000 };
      save();
      return auth.idToken;
    }

    async function req(path, method, body, withAuth) {
      let url = base + "/" + path + ".json";
      if (withAuth) url += "?auth=" + encodeURIComponent(await token());
      const init = { method };
      if (body !== undefined) init.body = JSON.stringify(body);
      const r = await fetch(url, init);
      if (!r.ok) {
        const e = new Error("db " + r.status);
        e.status = r.status;
        if (r.status === 401 || r.status === 403) e.userMessage = "Máy chủ chưa nhận thẻ này. Quý Thầy/Cô vui lòng tải lại trang và gửi lại.";
        throw e;
      }
      return r.json();
    }

    // Cây dữ liệu thẻ trên máy, cập nhật theo luồng sự kiện
    let tree = {};
    function setAt(path, data) {
      const parts = path.split("/").filter(Boolean);
      if (!parts.length) { tree = data && typeof data === "object" ? data : {}; return; }
      let node = tree;
      for (let i = 0; i < parts.length - 1; i++) {
        if (!node[parts[i]] || typeof node[parts[i]] !== "object") {
          if (data === null) return;
          node[parts[i]] = {};
        }
        node = node[parts[i]];
      }
      const last = parts[parts.length - 1];
      if (data === null) delete node[last]; else node[last] = data;
      // Thẻ còn thiếu tên hay nhóm sau khi xoá một trường thì bỏ hẳn
      if (parts.length >= 2 && tree[parts[0]] && Object.keys(tree[parts[0]]).length === 0) delete tree[parts[0]];
    }

    return {
      kind: "firebase",
      room,
      loadMeta() { return req("meta", "GET"); },
      saveMeta(m) { return req("meta", "PUT", m, true); },
      async send(card, contact) {
        const body = { n: card.n, g: card.g, t: { ".sv": "timestamp" } };
        if (card.r) body.r = card.r;
        if (card.k) body.k = card.k;
        await req("cards/" + card.id, "PUT", body);
        if (contact) {
          const c = {};
          if (contact.p) c.p = contact.p;
          if (contact.e) c.e = contact.e;
          try { await req("contacts/" + card.id, "PUT", c); } catch (e) { /* thẻ đã lên, bỏ qua */ }
        }
      },
      async claimHost() {
        await token();
        const owner = await req("owner", "GET");
        if (owner === auth.uid) return true;
        if (owner === null) {
          await req("owner", "PUT", auth.uid, true);
          return true;
        }
        return false;
      },
      watch(onCards, onStatus) {
        let es;
        let tries = 0;
        function open() {
          es = new EventSource(base + "/cards.json");
          const handle = (kind) => (ev) => {
            let msg;
            try { msg = JSON.parse(ev.data); } catch (e) { return; }
            if (!msg || typeof msg.path !== "string") return;
            if (kind === "put") setAt(msg.path, msg.data);
            else if (msg.data && typeof msg.data === "object") {
              for (const k in msg.data) setAt(msg.path.replace(/\/$/, "") + "/" + k, msg.data[k]);
            }
            tries = 0;
            onStatus("live");
            onCards(JSON.parse(JSON.stringify(tree)));
          };
          es.addEventListener("put", handle("put"));
          es.addEventListener("patch", handle("patch"));
          es.addEventListener("cancel", () => { onStatus("error"); es.close(); });
          es.onopen = () => onStatus("live");
          es.onerror = () => {
            onStatus("wait");
            // Trình duyệt tự nối lại; nếu luồng đã đóng hẳn thì mở lại sau một lúc
            if (es.readyState === 2) { tries++; setTimeout(open, Math.min(30000, 1000 * 2 ** tries)); }
          };
        }
        open();
      },
      move(id, g) { return req("cards/" + id + "/g", "PUT", g, true); },
      setTopics(id, k) { return req("cards/" + id + "/k", "PUT", k, true); },
      async remove(id) {
        await req("cards/" + id, "DELETE", undefined, true);
        await req("contacts/" + id, "DELETE", undefined, true).catch(() => {});
      },
      async clear() {
        await req("cards", "DELETE", undefined, true);
        await req("contacts", "DELETE", undefined, true).catch(() => {});
      },
      contacts() { return req("contacts", "GET", undefined, true); }
    };
  }

  window.FirebaseTransport = FirebaseTransport;
})();
