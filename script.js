// ===== PENGATURAN =====
const NOMOR_WA = "6285198347791";
const PESAN = "Halo, saya tertarik menggunakan jasa desain dan editing Anda. Boleh saya mendapatkan informasi lebih lanjut?";
const EMAIL = "rnadesain29@gmail.com";

// ===== PORTOFOLIO =====
// Ganti contoh dengan karya Anda:
// gambar: "images/karya1.jpg"  |  video (opsional): "images/video1.mp4"
const KARYA = [
  { judul: "Contoh konsep desain studio", kategori: "Branding", teks: "", gambar: "showcase.jpg", lebar: true },
  { judul: "Logo kedai kopi", kategori: "Logo", teks: "KOPI\nSORE", gambar: "" },
  { judul: "Poster festival musik", kategori: "Poster", teks: "NADA\nKOTA", gambar: "" },
  { judul: "Identitas merek skincare", kategori: "Branding", teks: "lumi", gambar: "" },
  { judul: "Retouch foto produk", kategori: "Editing Foto", teks: "RAW → HD", gambar: "" },
  { judul: "Video promosi Reels", kategori: "Editing Video", teks: "▶ 00:30", gambar: "", video: "" },
  { judul: "Logo toko busana", kategori: "Logo", teks: "AYU&CO", gambar: "" },
  { judul: "Poster promo kuliner", kategori: "Poster", teks: "DISKON\n30%", gambar: "" },
  { judul: "Kemasan dan kartu nama", kategori: "Branding", teks: "ruma.", gambar: "" }
];

const waLink = (pesan) => `https://wa.me/${NOMOR_WA}?text=${encodeURIComponent(pesan)}`;
const $ = (id) => document.getElementById(id);

document.querySelectorAll("[data-wa]").forEach((a) => (a.href = waLink(a.dataset.wa || PESAN)));

// Menu HP
$("menuBtn").onclick = () => $("menuBtn").setAttribute("aria-expanded", $("menu").classList.toggle("open"));
$("menu").onclick = () => {
  $("menu").classList.remove("open");
  $("menuBtn").setAttribute("aria-expanded", "false");
};

// Galeri
function visual(k, i, besar) {
  if (besar && k.video) {
    const v = document.createElement("video");
    v.src = k.video;
    v.controls = true;
    return v;
  }
  const el = document.createElement(k.gambar ? "img" : "div");
  if (k.gambar) {
    el.src = k.gambar;
    el.alt = k.judul;
    el.loading = "lazy";
  } else {
    el.className = `art a${i % 4}`;
    el.textContent = k.teks;
  }
  return el;
}

function buka(k, i) {
  $("viewArt").replaceChildren(visual(k, i, true));
  $("viewTitle").textContent = `${k.judul} (${k.kategori})`;
  $("viewOrder").href = waLink(`Halo, saya ingin memesan desain seperti "${k.judul}". Boleh saya mendapatkan informasi lebih lanjut?`);
  $("viewer").showModal();
}

function tampil(filter) {
  $("gallery").replaceChildren(
    ...KARYA.map((k, i) => {
      if (filter !== "Semua" && k.kategori !== filter) return "";
      const b = document.createElement("button");
      b.className = k.lebar ? "work wide" : "work";
      const p = document.createElement("p");
      p.textContent = k.judul;
      b.append(visual(k, i), p);
      b.onclick = () => buka(k, i);
      return b;
    })
  );
}

["Semua", "Logo", "Poster", "Branding", "Editing Foto", "Editing Video"].forEach((nama) => {
  const b = document.createElement("button");
  b.textContent = nama;
  b.setAttribute("aria-pressed", nama === "Semua");
  b.onclick = () => {
    [...$("filters").children].forEach((x) => x.setAttribute("aria-pressed", x === b));
    tampil(nama);
  };
  $("filters").append(b);
});
tampil("Semua");

$("closeBtn").onclick = () => $("viewer").close();
$("viewer").onclick = (e) => { if (e.target === $("viewer")) $("viewer").close(); };
$("viewer").onclose = () => $("viewArt").replaceChildren();

// Salin email
$("copyBtn").onclick = async () => {
  try {
    await navigator.clipboard.writeText(EMAIL);
    $("copyBtn").textContent = "Email tersalin";
  } catch {
    $("copyBtn").textContent = EMAIL;
  }
};
