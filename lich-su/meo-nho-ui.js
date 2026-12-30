/* Khung "Mẹo ghi nhớ" trong từng bài: xem, che để tự thử, chỉnh sửa, chép hành trình sang app PAO.
   Mẹo gốc: SU.meo (meo-nho.js). Bản sửa của người dùng: localStorage 'bk-meo' = {id:{ve,tr,so,lt,cung:[{t,h,n,y}],gc,last} | {del:true,last}} (đồng bộ mapLast).
   Bản đang sửa dở: 'bk-meo-nhap' (chỉ ở máy này). */
window.MEO = (() => {
  const K = "bk-meo", KN = "bk-meo-nhap", G = () => (window.SU && SU.meo) || {}, PAO = () => (window.SU && SU.pao) || {};
  const rd = k => { try { return JSON.parse(localStorage.getItem(k)) || null; } catch (_) { return null; } };
  const wr = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (_) { return false; } };
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const own = id => { const o = (rd(K) || {})[id]; return o && !o.del ? o : null; };
  const copy = x => JSON.parse(JSON.stringify(x));
  /* bản đang dùng: bản sửa nếu có, không thì bản gốc. Vị trí trong cung điện luôn lấy từ bản gốc */
  function get(id) {
    const g = G()[id], o = own(id); if (!g && !o) return null;
    const m = Object.assign({ ve: [], so: [], lt: [], gc: "" }, g ? copy(g) : {});
    if (o) { m.ve = o.ve || []; m.so = o.so || []; m.lt = o.lt || []; m.gc = o.gc || ""; if (typeof o.tr === "string") m.tr = o.tr; m.sua = true;
      if (m.cung && Array.isArray(o.cung)) m.cung.sc.forEach((s, i) => o.cung[i] && Object.assign(s, o.cung[i])); }
    return m;
  }
  const code = c => { const d = String(c || "").replace(/\D/g, ""); return d.length >= 2 ? d.slice(-2) : ""; };
  /* s = phần mượn vào cảnh: P người, A hành động, O đồ vật; để trống = cả bộ */
  const who = (c, s) => { const k = code(c), p = PAO()[k]; if (!p) return "";
    if (!s) return `<span class="mn-pao"><b>${k}</b> ${esc(p[0])} <small>${esc(p[1])} · ${esc(p[2])}</small></span>`;
    return `<span class="mn-pao"><b>${k}</b> ${["P", "A", "O"].map((x, i) => s.includes(x) ? `<em>${esc(p[i])}</em>` : `<small>${esc(p[i])}</small>`).join(" · ")}</span>`; };
  const ke = t => esc(t).replace(/\[\[(\d\d)\|([^\[\]]+)\]\]/g, '<mark>$2<sup>$1</sup></mark>');
  const hid = h => `<span class="mn-an">${h}</span>`;

  function view(id) {
    const m = get(id);
    if (!m) return `<div class="mn-bar"><button class="btn" type="button" data-mn="sua">🧠 Tự thêm mẹo nhớ cho bài này</button></div>`;
    const c = m.cung;
    return `<div class="mn-top"><h4>🧠 Mẹo ghi nhớ${m.sua ? ` <small>bản của bạn</small>` : ""}</h4><button class="btn" type="button" data-mn="che" aria-pressed="false">Che để tự thử</button><button class="btn" type="button" data-mn="sua">✏️ Sửa</button></div>
      ${m.ve.length ? `<div class="mn-ve">${m.ve.map((l, i) => `<span class="${i % 2 ? "b" : "a"}">${hid(esc(l))}</span>`).join("")}</div>` : ""}
      ${m.tr ? `<h5>Câu chuyện dễ nhớ</h5><p class="mn-tr">${hid(ke(m.tr))}</p>` : ""}
      ${m.so.length ? `<h5>${m.tr ? "Giải mã số trong chuyện (PAO)" : "Số thành người (PAO)"}</h5><ul class="mn-so">${m.so.map(s => `<li><b>${esc(s[0])}</b>${who(s[1], s[3])}<span>${hid(esc(s[2]))}</span></li>`).join("")}</ul>` : ""}
      ${m.lt.length ? `<details open><summary>Liên tưởng, chơi chữ</summary><ul class="mn-lt">${m.lt.map(s => `<li><b>${esc(s[0])}</b> ${hid(esc(s[1]))}</li>`).join("")}</ul></details>` : ""}
      ${c ? `<details><summary>Cung điện trí nhớ: ${esc(c.ten)}, ${c.sc.length} cảnh</summary><p class="mn-hd">Bài dài nên đi theo hành trình, bắt đầu từ vị trí ${c.start + 1}. Nhắm mắt đi qua từng chỗ rồi mới đọc cảnh.</p><ol class="mn-cung">${c.sc.map((s, i) => `<li><div class="mn-vt"><i>${c.start + i + 1}</i>${esc(s.l)}</div><p class="mn-t">${hid(esc(s.t))}</p><p>${hid(esc(s.h))}</p>${who(s.y, s.s)}${s.n ? `<p class="mn-n">➜ ${esc(s.n)}</p>` : ""}</li>`).join("")}</ol>
        <div class="mn-bar"><button class="btn" type="button" data-mn="chep">Sao chép mã cho PAO</button></div><p class="mn-hd">Trong app PAO: Câu chuyện → + Thêm truyện → dán mã → ✂️ Chia cảnh. Lưu xong, cung điện này sẽ được giữ riêng cho truyện, không dùng để luyện số.</p></details>` : ""}
      ${m.pao ? `<p class="mn-hd">Hành trình cung điện của bài này đã có trong app PAO: <a href="../pao/index.html#cau-chuyen">${esc(m.pao)}</a>.</p>` : ""}
      ${m.gc ? `<h5>Ghi chú của bạn</h5><p class="mn-gc">${esc(m.gc)}</p>` : ""}
      <p class="mn-msg" role="status"></p><p class="mn-hd">Vè và hình ảnh là đặt ra để dễ nhớ, không phải sử liệu. Sự kiện chính xác xem ở phần bài viết.</p>`;
  }

  const inp = (n, v, ph, w) => `<input data-f="${n}" value="${esc(v)}" placeholder="${ph}" aria-label="${ph}" class="${w || ""}">`;
  const area = (n, v, ph, r) => `<textarea data-f="${n}" rows="${r}" placeholder="${ph}" aria-label="${ph}">${esc(v)}</textarea>`;
  const rowSo = s => `<div class="mn-r" data-r="so" data-s="${esc(s[3] || "")}"><div class="mn-r2">${inp("a", s[0], "Mốc, ví dụ: Năm 1010")}${inp("b", s[1], "Số 00–99", "so").replace("<input", '<input inputmode="numeric" maxlength="4"')}<button class="btn" type="button" data-mn="xoa" aria-label="Xóa dòng">✕</button></div><div class="mn-ai">${who(s[1])}</div>${area("c", s[2], "Số này ẩn ở đâu trong cảnh: người, hành động hay đồ vật", 2)}</div>`;
  const rowLt = s => `<div class="mn-r" data-r="lt"><div class="mn-r2">${inp("a", s[0], "Điều cần nhớ")}<button class="btn" type="button" data-mn="xoa" aria-label="Xóa dòng">✕</button></div>${area("c", s[1], "Liên tưởng, chơi chữ", 2)}</div>`;
  function edit(id, d) {
    const g = G()[id], m = d || get(id) || { ve: [], so: [], lt: [], gc: "" }, c = g && g.cung;
    const sc = c ? c.sc.map((s, i) => Object.assign({}, s, (Array.isArray(m.cung) ? m.cung : (m.cung || {}).sc || [])[i])) : [];
    return `<div class="mn-top"><h4>✏️ Sửa mẹo ghi nhớ</h4></div>
      <h5>Vè, thơ (mỗi câu một dòng)</h5>${area("ve", m.ve.join("\n"), "Ví dụ: Bốn mươi Trưng Trắc dựng cờ", 5)}
      <h5>Câu chuyện dễ nhớ</h5>${area("tr", m.tr || "", "Kể một câu chuyện lạ, liền mạch. Muốn tô số thì gõ [[54|chiếc sofa]]", 7)}
      <h5>Số thành người (PAO)</h5><div data-ds="so">${m.so.map(rowSo).join("")}</div><button class="btn" type="button" data-mn="them-so">+ Thêm mốc</button>
      <h5>Liên tưởng, chơi chữ</h5><div data-ds="lt">${m.lt.map(rowLt).join("")}</div><button class="btn" type="button" data-mn="them-lt">+ Thêm liên tưởng</button>
      ${c ? `<h5>Cung điện: ${esc(c.ten)}</h5>${sc.map((s, i) => `<details class="mn-r" data-r="sc"><summary>${c.start + i + 1}. ${esc(s.l)}</summary><label>Điều cần nhớ${area("t", s.t, "Điều cần nhớ", 3)}</label><label>Hình ảnh${area("h", s.h, "Hình ảnh gắn với vị trí", 4)}</label><label>Số PAO${inp("y", s.y, "Năm hoặc ngày")}</label><label>Câu nối${inp("n", s.n, "Câu nối sang cảnh sau")}</label></details>`).join("")}` : ""}
      <h5>Ghi chú riêng</h5>${area("gc", m.gc || "", "Viết thêm gì cũng được", 3)}
      <p class="mn-msg" role="status"></p>
      <div class="mn-bar"><button class="btn mn-luu" type="button" data-mn="luu">Lưu</button><button class="btn" type="button" data-mn="huy">Hủy</button>${own(id) ? `<button class="btn" type="button" data-mn="goc">${g ? "Về mẹo gốc" : "Xóa mẹo này"}</button>` : ""}</div>`;
  }
  function read(box) {
    const v = (r, f) => { const x = r.querySelector(`[data-f="${f}"]`); return x ? x.value.trim() : ""; }, all = k => [...box.querySelectorAll(`[data-r="${k}"]`)];
    const o = { tr: v(box, "tr"), ve: v(box, "ve").split("\n").map(x => x.trim()).filter(Boolean), so: all("so").map(r => [v(r, "a"), v(r, "b"), v(r, "c"), r.dataset.s || ""]).filter(r => r.some(Boolean)), lt: all("lt").map(r => [v(r, "a"), v(r, "c")]).filter(r => r.some(Boolean)), gc: v(box, "gc") };
    const sc = all("sc"); if (sc.length) o.cung = sc.map(r => ({ t: v(r, "t"), h: v(r, "h"), n: v(r, "n"), y: v(r, "y") }));
    return o;
  }
  const toPao = c => "PAO-CC1:" + JSON.stringify({ t: c.t, pal: c.pal, start: c.start, sc: c.sc.map(s => ({ t: s.t, h: s.h, n: s.n, y: s.y })) });

  function mount(box, id, changed) {
    const msg = t => { const p = box.querySelector(".mn-msg"); if (p) p.textContent = t; };
    const show = t => { box.className = "mn" + (get(id) ? "" : " mn-trong"); box.innerHTML = view(id); if (t) msg(t); };
    const open = d => { box.className = "mn mn-sua"; box.innerHTML = edit(id, d); };
    const save = o => { const all = rd(K) || {}; all[id] = Object.assign(o, { last: Date.now() }); if (!wr(K, all)) return false; localStorage.removeItem(KN); changed(id); return true; };
    const nhap = rd(KN); if (nhap && nhap.id === id) open(nhap.d); else show();
    box.oninput = ev => {
      if (!box.classList.contains("mn-sua")) return;
      if (ev.target.dataset.f === "b") { const r = ev.target.closest("[data-r]"); r.querySelector(".mn-ai").innerHTML = who(ev.target.value); }
      wr(KN, { id, d: read(box) });
    };
    box.onclick = ev => {
      const b = ev.target.closest("[data-mn]");
      if (!b) { const a = ev.target.closest(".mn-an"); if (a && box.classList.contains("mn-che")) a.classList.toggle("mo"); return; }
      const k = b.dataset.mn;
      if (k === "che") { const on = box.classList.toggle("mn-che"); b.setAttribute("aria-pressed", on); b.textContent = on ? "Hiện tất cả" : "Che để tự thử"; box.querySelectorAll(".mn-an.mo").forEach(x => x.classList.remove("mo")); if (on) box.querySelectorAll("details").forEach(d => d.open = true); msg(on ? "Tự đọc thầm trước, rồi chạm vào chỗ mờ để kiểm tra." : ""); }
      if (k === "sua") open();
      if (k === "them-so" || k === "them-lt") { const s = k === "them-so", ds = box.querySelector(`[data-ds="${s ? "so" : "lt"}"]`); ds.insertAdjacentHTML("beforeend", s ? rowSo(["", "", ""]) : rowLt(["", ""])); ds.lastElementChild.querySelector("input").focus(); }
      if (k === "xoa") { b.closest("[data-r]").remove(); wr(KN, { id, d: read(box) }); }
      if (k === "huy") { localStorage.removeItem(KN); show(); }
      if (k === "luu") { const o = read(box); if (!G()[id] && !o.ve.length && !o.so.length && !o.lt.length && !o.gc && !o.tr) return msg("Hãy viết ít nhất một mẹo rồi lưu."); if (save(o)) { show("Đã lưu bản của bạn."); box.scrollIntoView({ block: "nearest" }); } else msg("Máy hết chỗ lưu, chưa lưu được."); }
      if (k === "goc" && confirm(G()[id] ? "Bỏ bản bạn đã sửa và quay về mẹo gốc?" : "Xóa mẹo bạn đã thêm cho bài này?")) { if (save({ del: true })) show(G()[id] ? "Đã quay về mẹo gốc." : ""); }
      if (k === "chep") { const t = toPao(get(id).cung); navigator.clipboard.writeText(t).then(() => { b.textContent = "Đã sao chép ✓"; setTimeout(() => b.textContent = "Sao chép mã cho PAO", 2500); }, () => msg("Không sao chép được. Hãy thử lại.")); }
    };
  }
  return { get, has: id => !!(G()[id] || own(id)), mount, toPao };
})();
