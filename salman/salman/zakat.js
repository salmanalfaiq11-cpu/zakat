var inputGram = document.getElementById('emas-gram');
var tombol = document.getElementById('hitung');
var hasil = document.getElementById('hasil');
var historyList = document.getElementById('history');

var hargaEmasRupiah = 24130000;

function muatHistory() {
  var data = localStorage.getItem('zakatHistory');
  if (data) {
    var daftar = JSON.parse(data);
    historyList.innerHTML = "";
    daftar.forEach(function(item) {
      var li = document.createElement('li');
      li.textContent = item;
      historyList.appendChild(li);
    });
  } else {
    historyList.innerHTML = "<li>Belum ada riwayat perhitungan.</li>";
  }
}

function simpanHistory(text) {
  var data = localStorage.getItem('zakatHistory');
  var daftar = data ? JSON.parse(data) : [];
  daftar.unshift(text);
  if (daftar.length > 10) daftar = daftar.slice(0, 10);
  localStorage.setItem('zakatHistory', JSON.stringify(daftar));
  muatHistory();
}

tombol.addEventListener('click', function() {
  var emas = parseFloat(inputGram.value);
  var nisab = 85;

  if (isNaN(emas) || emas <= 0) {
    hasil.textContent = "Masukkan jumlah emas yang benar!";
    return;
  }

  if (emas < nisab) {
    hasil.textContent = "Belum wajib zakat (emas kurang dari 85 gram).";
    simpanHistory(`Emas: ${emas}g → Belum wajib zakat`);
  } else {
    var zakat = emas * 0.025;
    var nilaiRupiah = zakat * hargaEmasRupiah;
    hasil.textContent = `Wajib zakat: ${zakat.toFixed(2)} gram (≈ Rp ${nilaiRupiah.toLocaleString('id-ID')})`;
    simpanHistory(`Emas: ${emas}g → Zakat: ${zakat.toFixed(2)}g (Rp ${nilaiRupiah.toLocaleString('id-ID')})`);
  }

  inputGram.value = "";
});

muatHistory();
