
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getStorage } from "firebase/storage";
import { collection, getDocs, getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAtZkbfnfOj-0y9VcWYkXFpDYoV1dDgK2c",
  authDomain: "olxclone-ae598.firebaseapp.com",
  projectId: "olxclone-ae598",
  storageBucket: "olxclone-ae598.firebasestorage.app",
  messagingSenderId: "741777800002",
  appId: "1:741777800002:web:c90542b3d41b35ce1fe6db"
};


const app = initializeApp(firebaseConfig);
const auth=getAuth(app);
const provider=new GoogleAuthProvider();
const storage=getStorage();
const firestore=getFirestore();

const fetchFromFireStore=async () => {
    try {
        const productCollection=collection(firestore,'products');
        const productSnapShot=await getDocs(productCollection);
        const productList=productSnapShot.docs.map(d=>({
            id:d.id,
            ...d.data
        }))
        console.log("Fetched products from firestore",productList);
        return productList
        
    } catch (error) {
        console.error("Error fetching the products")
        return []
    }
}

export {
    auth,
    provider,
    firestore,
    storage,
    fetchFromFireStore,

}