import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyDL2_RhPFFdJSXgU4iynwfgn4QDvShf1Mo",
  authDomain: "morya-home-bussiness.firebaseapp.com",
  projectId: "morya-home-bussiness",
  storageBucket: "morya-home-bussiness.firebasestorage.app",
  messagingSenderId: "1047672958124",
  appId: "1:1047672958124:web:33092a557f2ef9facdc309",
  measurementId: "G-SSNY49J1TE"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

export { db, auth };


// thise is the process whch is allowed the deytail which is gette 