// Firebase Console > Project Settings > Your apps > Web app bilgileri (tombala-95c14)
// Veri ve moderatör güvenliği `database.rules.json` kuralları ile sağlanır.

window.TOMBALA_FIREBASE_CONFIG = {
  apiKey: "AIzaSyCexNzG5NfFF0O8cSYsmErCpHq8Lqi1BOg",
  authDomain: "tombala-95c14.firebaseapp.com",
  databaseURL: "https://tombala-95c14-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "tombala-95c14",
  storageBucket: "tombala-95c14.firebasestorage.app",
  messagingSenderId: "959186642417",
  appId: "1:959186642417:web:dc1cfd6bb63cf0286f1050",
  measurementId: "G-Y1CYK2HMS1"
};

window.isTombalaFirebaseConfigured = function () {
  const cfg = window.TOMBALA_FIREBASE_CONFIG;
  return Boolean(
    cfg &&
    cfg.apiKey &&
    !cfg.apiKey.startsWith("BURAYA_") &&
    cfg.databaseURL &&
    !cfg.databaseURL.includes("BURAYA_")
  );
};
