let currentNumber = 0;
let lastIssuedNumber = 0;

function formatNomor(n) {
  return "A-" + String(n).padStart(3, '0');
}

function updateDisplay() {
  document.getElementById("nomorDisplay").innerText = formatNomor(currentNumber);
}

function showPopup(number) {
  document.getElementById("popupNomor").innerText = formatNomor(number);

  const sekarang = new Date();
  const tanggal = sekarang.toLocaleDateString('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });
  const jam = sekarang.toLocaleTimeString('id-ID', {
    hour: '2-digit',
    minute: '2-digit'
  });

  document.getElementById("tanggal").innerText = tanggal + " pukul " + jam;
  document.getElementById("popup").style.display = "flex";
}

function refreshState(state) {
  currentNumber = state.currentNumber;
  lastIssuedNumber = state.lastIssuedNumber;
  updateDisplay();
}

startQueueListener(refreshState);

async function ambilAntrian() {
  try {
    const snapshot = await firebase.database().ref('queue/state').once('value');
    const state = snapshot.exists() ? snapshot.val() : { lastIssuedNumber: 0 };
    const nextNumber = (state.lastIssuedNumber || 0) + 1;

    await updateQueueState({ lastIssuedNumber: nextNumber });
    showPopup(nextNumber);
  } catch (error) {
    console.error('Gagal ambil antrian:', error);
    alert('Gagal mengambil nomor antrian. Silakan coba lagi.');
  }
}

function tutupPopup() {
  document.getElementById("popup").style.display = "none";
}
