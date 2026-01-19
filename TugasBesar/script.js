function pesanWhatsApp(produk = "") {
  const nomor = "08987489968";
  let pesan = "Halo Kedai Barmud, saya ingin memesan";

  if (produk) {
    pesan += " " + produk;
  }

  const url = `https://wa.me/${nomor}?text=${encodeURIComponent(pesan)}`;
  window.open(url, "_blank");
}

