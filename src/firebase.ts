import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyC55Y4nmzq-6yaLYkYJQ4qqKJJ070lGwuU",
  authDomain: "cmdstr-faf0a.firebaseapp.com",
  projectId: "cmdstr-faf0a",
  storageBucket: "cmdstr-faf0a.firebasestorage.app",
  messagingSenderId: "528911441488",
  appId: "1:528911441488:web:f30f3952da79678b48bb55",
  measurementId: "G-TKGGBGT68K",
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export { app, analytics };
