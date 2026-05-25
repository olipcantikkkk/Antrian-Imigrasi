let currentNumber = 0;
let lastIssuedNumber = 0;

function formatNomor(n) {
  return "A-" + String(n).padStart(3, '0');
}

function updateAdmin() {
  document.getElementById("adminNomor").innerText = formatNomor(currentNumber);
}

startQueueListener((state) => {
  currentNumber = state.currentNumber;
  lastIssuedNumber = state.lastIssuedNumber;
  updateAdmin();
});

async function panggilBerikutnya() {
  try {
    if (currentNumber < lastIssuedNumber) {
      await updateQueueState({ currentNumber: currentNumber + 1 });
    } else {
      alert('Tidak ada antrian berikutnya.');
    }
  } catch (error) {
    console.error('Gagal panggil berikutnya:', error);
    alert('Gagal memanggil antrian. Silakan coba lagi.');
  }
}

async function lewatiAntrian() {
  try {
    if (currentNumber < lastIssuedNumber) {
      const skippedNumber = currentNumber + 1;
      await updateQueueState({ currentNumber: skippedNumber });
      alert('Nomor ' + formatNomor(skippedNumber) + ' dilewati.');
    } else {
      alert('Tidak ada antrian untuk dilewati.');
    }
  } catch (error) {
    console.error('Gagal lewati antrian:', error);
    alert('Gagal melewati antrian. Silakan coba lagi.');
  }
}

async function resetAntrian() {
  if (confirm("Reset semua nomor antrian?")) {
    try {
      await updateQueueState({ currentNumber: 0, lastIssuedNumber: 0 });
    } catch (error) {
      console.error('Gagal reset antrian:', error);
      alert('Gagal mereset antrian. Silakan coba lagi.');
    }
  }
}
