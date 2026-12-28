(function () {
  const $ = s => document.querySelector(s);
  if (typeof DATA === "undefined") { $("#galat").hidden = false; return; }
  const el = (tag, props = {}, ...anak) => { const e = Object.assign(document.createElement(tag), props); e.append(...anak.filter(Boolean)); return e; };
  const link = (teks, href, cls = "btn garis") => el("a", { textContent: teks, href, className: cls, target: "_blank", rel: "noopener" });
  if (DATA.analitik) { const g = document.createElement("script"); g.async = true; g.src = "//gc.zgo.at/count.js"; g.dataset.goatcounter = "https://" + DATA.analitik + ".goatcounter.com/count"; document.head.append(g); }
  const { profil: p, kontak: k, layanan } = DATA;
  // Proyek diurutkan otomatis: tahun terbaru di depan (urutan di data.js tidak berpengaruh).
  const proyek = [...DATA.proyek].sort((a, b) => (parseInt(b.tahun) || 0) - (parseInt(a.tahun) || 0));

  $(".nama").textContent = p.nama;
  $("#headline").textContent = p.headline;
  $("#sub").textContent = p.subheadline;
  const gambar = [].concat(p.fotoHero), rel = el("div", {}, ...gambar.map(src => el("img", { src, alt: "" })));
  $("#slide").append(rel);
  let aktif = 0, jam;
  function ke(n) {
    aktif = (n + gambar.length) % gambar.length;
    rel.style.transform = "translateX(-" + aktif * 100 + "%)";
    [...$("#titik").children].forEach((t, j) => t.setAttribute("aria-current", j === aktif));
    clearTimeout(jam);
    if (gambar.length > 1 && !matchMedia("(prefers-reduced-motion: reduce)").matches) jam = setTimeout(() => ke(aktif + 1), (p.jedaSlide || 5) * 1000);
  }
  if (gambar.length > 1) gambar.forEach((_, j) => $("#titik").append(el("button", { ariaLabel: "Foto " + (j + 1), onclick: () => ke(j) })));
  ke(0);
  $("#profil").textContent = p.tentang;
  $("footer").textContent = "© " + new Date().getFullYear() + " " + p.nama;
  layanan.forEach(l => $("#layanan").append(el("article", {}, el("h3", { textContent: l.judul }), el("p", { textContent: l.isi }))));

  const bio = DATA.biodata;
  $("#bioFoto").src = bio.foto;
  $("#bioNama").textContent = bio.namaLengkap;
  $("#bioPeran").textContent = bio.peran;
  bio.riwayat.forEach(r => $("#riwayat").append(el("li", { textContent: r })));
  $("#software").textContent = "Software: " + bio.software;
  if (bio.cv) $("#cv").href = bio.cv; else $("#cv").hidden = true;

  const h = DATA.beranda;
  $("#kecil").textContent = h.pengantarKecil;
  $("#besar").textContent = h.pengantarBesar;
  $("#judulLayanan").textContent = h.judulLayanan;
  $("#fotoLayanan").src = h.fotoLayanan;
  h.statistik.filter(x => x.angka).forEach(x => $("#statistik").append(el("div", {}, el("strong", { textContent: x.angka }), el("p", { textContent: x.keterangan }))));
  const geser = arah => $("#grid").scrollBy({ left: arah * $("#grid").clientWidth * .8, behavior: "smooth" });
  $("#mundur").onclick = () => geser(-1);
  $("#maju").onclick = () => geser(1);

  const wa = k.whatsapp ? "https://wa.me/" + k.whatsapp.replace(/\D/g, "") + "?text=" + encodeURIComponent(k.pesanWhatsapp) : "";
  const tombolWa = $(".wa");
  if (wa) Object.assign(tombolWa, { href: wa, target: "_blank", rel: "noopener" }); else tombolWa.hidden = true;
  [["WhatsApp", wa], ["Email", k.email && "mailto:" + k.email], ["Instagram", k.instagram], ["LinkedIn", k.linkedin], ["Behance / Pinterest", k.behance]]
    .forEach(([t, h]) => h && $("#sosial").append(link(t, h)));
  if (!$("#sosial").children.length) $("#sosial").textContent = "Isi kontak di data.js agar tombol muncul di sini.";

  let sesudahTampil = () => {};
  function tampil(kat) {
    $("#grid").replaceChildren(...proyek.filter(x => kat === "Semua" || x.kategori === kat).map(x =>
      el("button", { className: "kartu", onclick: () => buka(x) },
        el("img", { src: x.foto[0], alt: x.judul, loading: "lazy" }),
        el("h3", { textContent: x.judul }),
        el("p", { textContent: [x.lokasi, x.tahun].filter(Boolean).join(" · ") }))));
    document.querySelectorAll("#filter button").forEach(b => b.setAttribute("aria-pressed", b.textContent === kat));
    sesudahTampil();
  }
  ["Semua", ...new Set(proyek.map(x => x.kategori))].forEach(t => $("#filter").append(el("button", { textContent: t, onclick: () => tampil(t) })));
  tampil("Semua");

  // Efek halus saat digulir (fade-up, muncul berurutan, foto terbuka, garis menggambar, angka naik).
  // Mati otomatis jika pengunjung memilih "kurangi gerakan"; matikan manual lewat efekGulir: false di data.js.
  if (DATA.efekGulir !== false && "IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting || (e.intersectionRatio < .15 && !e.target.classList.contains("tirai"))) return;
      io.unobserve(e.target);
      e.target.classList.add("tampak");
      if (e.target.matches("#statistik > div")) hitung(e.target.querySelector("strong"));
    }), { threshold: [0, .15], rootMargin: "0px 0px -6% 0px" });
    const pantau = (daftar, kelas = "ef") => daftar.forEach((n, j) => {
      if (n.classList.contains(kelas)) return;
      n.classList.add(kelas); n.style.setProperty("--d", Math.min(j, 5)); io.observe(n);
    });
    const grup = (sel, kelas) => document.querySelectorAll(sel).forEach((_, j, a) => j === 0 && pantau([...a], kelas));
    function hitung(n) {
      const m = n.textContent.match(/^(\D*)([\d.,]+)(.*)$/);
      if (!m) return;
      const akhir = parseFloat(m[2].replace(/\./g, "").replace(",", ".")); if (!akhir) return;
      const mulai = performance.now(), lama = 1400;
      const langkah = t => {
        const r = Math.min((t - mulai) / lama, 1), v = Math.round(akhir * (1 - Math.pow(1 - r, 3)));
        n.textContent = m[1] + v.toLocaleString("id-ID") + m[3];
        if (r < 1) requestAnimationFrame(langkah);
      };
      n.textContent = m[1] + "0" + m[3]; requestAnimationFrame(langkah);
    }
    ["#proyek h2", "#filter", ".intro p", "#statistik > div", "#judulLayanan", "#layananBlok .btn", "#layanan article",
      "#tentang h2", ".bio > div > *", "#kontak h2", "#kontak .aksi"].forEach(sel => pantau([...document.querySelectorAll(sel)]));
    pantau([...document.querySelectorAll("#fotoLayanan, #bioFoto")], "tirai");
    pantau([...document.querySelectorAll("#grid .kartu")]);
    sesudahTampil = () => pantau([...document.querySelectorAll("#grid .kartu")]);
    document.documentElement.classList.add("efek");
  }


  let foto = [], i = 0;
  const lb = $("#lightbox"), modal = $("#modal");
  const lihat = n => { i = (n + foto.length) % foto.length; lb.querySelector("img").src = foto[i]; };
  function buka(x) {
    foto = x.foto;
    const info = [["Lokasi", x.lokasi], ["Luas", x.luas], ["Tahun", x.tahun], ["Peran Saya", x.peran]]
      .filter(r => r[1]).map(([a, b]) => el("div", {}, el("dt", { textContent: a }), el("dd", { textContent: b })));
    $("#detail").replaceChildren(...[
      el("h2", { textContent: x.judul }),
      el("div", { className: "galeri" }, ...foto.map((f, n) => el("button", { onclick: () => { lihat(n); lb.showModal(); } }, el("img", { src: f, alt: x.judul + " foto " + (n + 1) })))),
      x.video ? el("video", { className: "video", src: x.video, controls: true, preload: "metadata", playsInline: true, poster: x.foto[0] }) : null,
      el("dl", {}, ...info),
      el("p", { textContent: x.deskripsi }),
      x.pdf && x.pdf !== "#" ? link("See more", x.pdf, "btn") : null].filter(Boolean));
    modal.showModal(); modal.scrollTop = 0;
    modal.addEventListener("close", () => modal.querySelectorAll("video").forEach(v => v.pause()), { once: true });
  }
  document.querySelectorAll("dialog").forEach(d => {
    d.querySelector(".tutup").onclick = () => d.close();
    d.addEventListener("click", e => { if (e.target === d) d.close(); });
  });
  lb.querySelector("img").addEventListener("contextmenu", e => e.preventDefault());
  $(".kiri").onclick = () => lihat(i - 1);
  $(".kanan").onclick = () => lihat(i + 1);
  lb.addEventListener("keydown", e => { if (e.key === "ArrowLeft") lihat(i - 1); if (e.key === "ArrowRight") lihat(i + 1); });
})();
