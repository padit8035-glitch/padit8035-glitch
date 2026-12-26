const phone = "6280000000000"; // Isi nomor WhatsApp toko dengan kode negara, contoh 628...
const items = ["Geprek Original", "Geprek Ijo", "Geprek Mozza", "Geprek Matah"],
  prices = [15000, 16000, 20000, 18000];
const $ = (id) => document.getElementById(id),
  money = (x) => "Rp" + x.toLocaleString("id-ID");
const modal = $("modal"),
  content = $("content");
let current = 0,
  basket = JSON.parse(localStorage.geprek || "{}"),
  mode = "Antar",
  address = "",
  customer = "";
const photos = items.map((_, i) => "dish" + i + ".webp");
const descriptions = [
  "Ayam krispi digeprek dengan sambal bawang yang baru diulek. Pilih pedasnya dari level 0 sampai 5.",
  "Cabai hijau dan bawang diulek kasar, lalu dituang di atas ayam yang baru digoreng.",
  "Lelehan mozzarella di atas ayam krispi dan sambal bawang. Gurih dulu, baru terasa pedasnya.",
  "Irisan bawang merah, cabai rawit, dan serai segar disiram minyak panas di atas ayam geprek.",
];
function show(i) {
  current = (i + 4) % 4;
  $("heroDish").src = photos[current];
  $("heroDish").alt = items[current];
  $("flavour").textContent = items[current].split(" ")[1];
  $("cost").textContent = money(prices[current]);
  $("description").textContent = descriptions[current];
  $("page").textContent = "0" + (current + 1);
  $("dots").style.setProperty("--progress", 25 * (current + 1) + "%");
}
let start;
$("heroDish").ontouchstart = (e) => (start = e.touches[0].clientX);
$("heroDish").ontouchend = (e) => {
  const dx = start - e.changedTouches[0].clientX;
  if (Math.abs(dx) > 48) show(current + Math.sign(dx));
};
show(0);
$("prev").onclick = () => show(current - 1);
$("next").onclick = () => show(current + 1);
$("hamb").onclick = () =>
  document.querySelector("nav").classList.toggle("open");
document.querySelector("nav").onclick = (e) =>
  e.currentTarget.classList.remove("open");
$("cards").innerHTML = items
  .map(
    (name, i) =>
      `<article><img src="${photos[i]}" alt="${name}"><div><h3>${name}</h3><b>${money(prices[i])}</b></div><button class=red aria-label="Tambah ${name}" onclick="choose(${i})">+</button></article>`,
  )
  .join("");
$("close").onclick = () => modal.close();
function openBox(html) {
  content.innerHTML = html;
  if (!modal.open) modal.showModal();
  modal.scrollTop = 0;
}
function save() {
  localStorage.geprek = JSON.stringify(basket);
  $("count").textContent = Object.values(basket).reduce((a, b) => a + b, 0);
}
save();
function choose(i) {
  openBox(
    `<img alt="" src="${photos[i]}"><h3>${items[i]}</h3><label>Level pedas<select id="level">${["Tanpa sambal", "Ringan", "Sedang", "Pedas", "Ekstra pedas", "Super pedas"].map((v, j) => '<option value="' + j + '" ' + (j === 2 ? "selected" : "") + ">" + j + " – " + v + "</option>").join("")}</select></label><div class=row>Jumlah<div class=qty><button id=sub>−</button><span id=n>1</span><button id=plus>+</button></div></div><button class=red id=add></button>`,
  );
  let n = 1;
  function update(d) {
    n = Math.max(1, n + d);
    $("n").textContent = n;
    $("add").textContent = "Tambah • " + money(n * prices[i]);
  }
  update(0);
  $("sub").onclick = () => update(-1);
  $("plus").onclick = () => update(1);
  $("add").onclick = () => {
    let key = i + "-" + $("level").value;
    basket[key] = (basket[key] || 0) + n;
    save();
    checkout();
  };
}
function change(key, d) {
  if (!(basket[key] += d)) delete basket[key];
  save();
  checkout();
}
function menu() {
  modal.close();
  location.hash = "menu";
  $("menu").scrollIntoView();
}
function checkout() {
  let lines = [],
    sum = 0;
  let rows = Object.entries(basket)
    .map(([k, n]) => {
      let [i, l] = k.split("-"),
        cost = prices[i] * n;
      sum += cost;
      lines.push(
        n + "x " + items[i] + " level " + l + " (" + money(cost) + ")",
      );
      return `<div class=row><div>${items[i]}<small>Level ${l} • ${money(cost)}</small></div><div class=qty><button aria-label="Kurangi" onclick="change('${k}',-1)">−</button>${n}<button aria-label="Tambah" onclick="change('${k}',1)">+</button></div></div>`;
    })
    .join("");
  if (!sum)
    return openBox(
      '<h3>Keranjang</h3>Keranjang masih kosong.<button class=red onclick="menu()">Pilih Menu</button>',
    );
  openBox(
    `<h3>Keranjang</h3>${rows}<button onclick="menu()">+ Tambah menu</button><div class=row>Subtotal <b>${money(sum)}</b></div><form id=order><label>Nama<input id=customer required maxlength=80 pattern=".*\\S.*" autocomplete=name></label><label>Metode pesanan<select id=mode><option>Antar</option><option>Ambil sendiri</option></select></label><label id=destination>Alamat antar<textarea id=address maxlength=450></textarea><small>Ongkir dikonfirmasi lewat WhatsApp.</small></label><button class=red><svg><use href="#wa"/></svg>Pesan via WA</button>${phone === "6280000000000" ? "<small>Mode demo · Lihat contoh pesan tanpa mengirimnya.</small>" : phone ? "" : "<small>Pilih kontak penjual saat WhatsApp terbuka.</small>"}</form>`,
  );
  $("customer").value = customer;
  $("customer").oninput = (e) => (customer = e.target.value);
  $("mode").value = mode;
  $("address").value = address;
  $("address").oninput = (e) => {
    address = e.target.value;
    e.target.setCustomValidity("");
  };
  $("mode").onchange = () => {
    mode = $("mode").value;
    $("destination").hidden = mode != "Antar";
    $("address").required = mode == "Antar";
    $("address").setCustomValidity("");
  };
  $("mode").onchange();
  $("order").onsubmit = (e) => {
    e.preventDefault();
    if (mode == "Antar" && !address.trim()) {
      $("address").setCustomValidity("Isi alamat antar");
      $("address").reportValidity();
      return;
    }
    const msg = [
      "Halo Geprek Gacor, saya " + customer.trim() + " mau pesan:",
      ...lines,
      "Subtotal: " + money(sum),
      mode == "Antar"
        ? "Antar ke: " + address.trim() + ". Mohon info ongkirnya."
        : mode,
    ].join("\n");
    if (phone === "6280000000000") {
      openBox(
        '<h3>Pratinjau WA</h3><p>Ini contoh pesan untuk penjual. Mode demo tidak mengirim data.</p><textarea id="sample" readonly rows="7"></textarea><button class="red" id="back">Kembali ke keranjang</button>',
      );
      $("sample").value = msg;
      $("back").onclick = checkout;
      return;
    }
    window.open(
      "https://wa.me/" + phone + "?text=" + encodeURIComponent(msg),
      "_blank",
      "noopener",
    );
  };
}
$("cart").onclick = checkout;
$("quick").onclick = () => choose(current);
$("delivery").onclick = () => {
  mode = "Antar";
  Object.keys(basket).length ? checkout() : menu();
};
document
  .querySelectorAll("article img")
  .forEach((img, i) => (img.onclick = () => choose(i)));
