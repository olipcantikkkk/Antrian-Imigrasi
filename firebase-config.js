const firebaseConfig = {
  apiKey: "AIzaSyCerf-EoafAF1EnY5bz142rRpnxLuCzOpU",
  authDomain: "antrian-8dfa1.firebaseapp.com",
  databaseURL: "https://antrian-8dfa1-default-rtdb.firebaseio.com",
  projectId: "antrian-8dfa1",
  storageBucket: "antrian-8dfa1.firebasestorage.app",
  messagingSenderId: "293803836153",
  appId: "1:293803836153:web:dc350b558617bb684a5828",
  measurementId: "G-J3B0E0RYHX"
};

firebase.initializeApp(firebaseConfig);

const db = firebase.database();
const queueRef = db.ref('queue/state');

function ensureQueueState(onReady) {
  queueRef.once('value').then((snapshot) => {
    if (!snapshot.exists()) {
      queueRef.set({
        currentNumber: 0,
        lastIssuedNumber: 0,
        updatedAt: Date.now()
      }).then(() => onReady({ currentNumber: 0, lastIssuedNumber: 0 }));
    } else {
      onReady(snapshot.val());
    }
  }).catch((error) => {
    console.error('Firebase queue initialization error:', error);
  });
}

function startQueueListener(onUpdate) {
  queueRef.on('value', (snapshot) => {
    const data = snapshot.val() || { currentNumber: 0, lastIssuedNumber: 0 };
    onUpdate({
      currentNumber: data.currentNumber || 0,
      lastIssuedNumber: data.lastIssuedNumber || 0
    });
  }, (error) => {
    console.error('Firebase queue listener error:', error);
  });
}

function updateQueueState(update) {
  return queueRef.update({
    ...update,
    updatedAt: Date.now()
  });
}
