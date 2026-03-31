import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
    apiKey: "AIzaSyD7J0r1cwWWMgPCu6ADZa8Q-kAcM7ubnik",
    authDomain: "e-commerce-wish-list-b7d56.firebaseapp.com",
    projectId: "e-commerce-wish-list-b7d56",
    storageBucket: "e-commerce-wish-list-b7d56.firebasestorage.app",
    messagingSenderId: "845454088595",
    appId: "1:845454088595:web:07c878c480e00b93e57066"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth();