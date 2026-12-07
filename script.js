const SUPABASE_URL = "https://nugatsjcenmnopwjadkq.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_Ie0OzeBh9trMDyxcnoRiAA_3H1WvBUO";

const db = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_ANON_KEY
);

const defaultMaterials = [
  {
    nomor: 1,
    judul: "Dasar Jaringan Komputer",
    isi: "Jaringan komputer adalah hubungan antara dua atau lebih perangkat untuk berbagi data dan sumber daya.\n\nJenis jaringan:\n1. LAN\n2. MAN\n3. WAN"
  },
  {
    nomor: 2,
    judul: "IP Address dan Subnetting",
    isi: "IP Address adalah alamat unik perangkat dalam jaringan komputer.\n\nSubnetting adalah proses membagi jaringan menjadi beberapa jaringan yang lebih kecil."
  },
  {
    nomor: 3,
    judul: "Perangkat Jaringan",
    isi: "Perangkat jaringan antara lain:\n1. Router\n2. Switch\n3. Hub\n4. Access Point\n5. Modem"
  }
];

let materials = defaultMaterials;

async function loadMaterials() {
  try {
    const { data, error } = await db
      .from("materi_tkj")
      .select("*")
      .order("nomor", { ascending: true });

    if (error) throw error;
    if (data && data.length > 0) materials = data;
  } catch (error) {
    console.error("Gagal mengambil materi:", error.message);
  }

  renderMaterials();
}

function renderMaterials() {
  const container = document.getElementById("material-cards");
  container.innerHTML = "";

  const icons = ["⌘", "◎", "⌁"];

  materials.forEach((item, index) => {
    const card = document.createElement("button");
    card.className = "material-card";
    card.type = "button";

    const icon = document.createElement("span");
    icon.className = "material-icon";
    icon.textContent = icons[index % icons.length];

    const number = document.createElement("span");
    number.className = "material-number";
    number.textContent = String(item.nomor).padStart(2, "0");

    const info = document.createElement("span");
    info.className = "material-info";

    const title = document.createElement("h3");
    title.textContent = item.judul;

    const description = document.createElement("p");
    description.textContent = "Pelajari materi jaringan komputer";

    info.append(title, description);

    const arrow = document.createElement("span");
    arrow.className = "material-arrow";
    arrow.textContent = "→";

    card.append(icon, number, info, arrow);
    card.addEventListener("click", () => showPage(item.nomor));

    container.appendChild(card);
  });
}

function showPage(page) {
  const home = document.getElementById("home-page");
  const detail = document.getElementById("detail-page");

  document.querySelectorAll(".nav-btn").forEach(button => {
    button.classList.toggle("active", button.dataset.page === String(page));
  });

  if (page === "home") {
    home.classList.remove("hidden");
    detail.classList.add("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }

  const selected = materials.find(
    item => String(item.nomor) === String(page)
  );

  if (!selected) return;

  home.classList.add("hidden");
  detail.classList.remove("hidden");

  document.getElementById("detail-title").textContent = selected.judul;
  document.getElementById("detail-content").textContent = selected.isi;

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function goToMaterials() {
  document.getElementById("materials").scrollIntoView({
    behavior: "smooth"
  });
}

document.querySelectorAll(".nav-btn").forEach(button => {
  button.addEventListener("click", () => showPage(button.dataset.page));
});

loadMaterials();
