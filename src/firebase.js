import { initializeApp } from "firebase/app";

// Configuration publique de l'application Web Firebase XPointFusion.org.
const firebaseConfig = {
  apiKey: "AIzaSyCu1PbWWqgKDBDorh525uecKaGZD21FGSoCeR",
  authDomain: "xpointfusion-f93b9.firebaseapp.com",
  projectId: "xpointfusion-f93b9",
  storageBucket: "xpointfusion-f93b9.firebasestorage.app",
  messagingSenderId: "1005472366303",
  appId: "1:1005472366303:web:583440a6aa79920d04f36a",
  measurementId: "G-G784PFGRW2"
};

// Initialise une seule instance Firebase pour toute l'application.
const app = initializeApp(firebaseConfig);

export default app;
