// Firebase Console > Project Settings > Your apps > Web app bölümündeki bilgileri buraya yapıştırın.
// Bu bilgiler tarayıcı tarafı için standarttır; veri ve moderatör güvenliği `database.rules.json` kuralları ile sağlanır.

window.TOMBALA_FIREBASE_CONFIG = {
  apiKey: "BURAYA_API_KEY",
  authDomain: "BURAYA_PROJE_ID.firebaseapp.com",
  databaseURL: "https://BURAYA_PROJE_ID-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "BURAYA_PROJE_ID",
  storageBucket: "BURAYA_PROJE_ID.firebasestorage.app",
  messagingSenderId: "BURAYA_SENDER_ID",
  appId: "BURAYA_APP_ID"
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
