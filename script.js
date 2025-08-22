let saldo = 0;

function formatRupiah(angka) {
  return angka.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

function updateSaldo() {
  document.getElementById("saldo").innerText = formatRupiah(saldo);
}

function getInputJumlah() {
  let jumlah = document.getElementById("jumlah").value;
  return parseInt(jumlah);
}

function isiSaldo() {
  let jumlah = getInputJumlah();
  if (!isNaN(jumlah) && jumlah > 0) {
    saldo += jumlah;
    updateSaldo();
    alert("Saldo berhasil ditambahkan Rp " + formatRupiah(jumlah));
    document.getElementById("jumlah").value = "";
  } else {
    alert("Masukkan jumlah yang valid ❗");
  }
}

function tarikTunai() {
  let jumlah = getInputJumlah();
  if (!isNaN(jumlah) && jumlah > 0) {
    if (jumlah <= saldo) {
      saldo -= jumlah;
      updateSaldo();
      alert("Berhasil tarik tunai Rp " + formatRupiah(jumlah));
      document.getElementById("jumlah").value = "";
    } else {
      alert("Saldo tidak mencukupi ❗");
    }
  } else {
    alert("Masukkan jumlah yang valid ❗");
  }
}

function cekSaldo() {
  alert("Saldo Anda saat ini adalah Rp " + formatRupiah(saldo));
}