import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: 'AIzaSyCh-5ZeCKjkF2htar7-LgDess1VwTxWkn4',
  authDomain: 'devlinks-d9aa2.firebaseapp.com',
  projectId: 'devlinks-d9aa2',
  storageBucket: 'devlinks-d9aa2.firebasestorage.app',
  messagingSenderId: '466003342655',
  appId: '1:466003342655:web:2ceea140125703d6088f8a',
  measurementId: 'G-76N0X3J0N7',
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { db, auth };
