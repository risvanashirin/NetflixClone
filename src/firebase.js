import { initializeApp } from "firebase/app";
import { 
     createUserWithEmailAndPassword,
     getAuth, 
     signInWithEmailAndPassword, 
     signOut} from "firebase/auth";
import { 
    addDoc, 
    collection, 
    getFirestore } from "firebase/firestore";
import { toast } from "react-toastify";

const firebaseConfig = {
  apiKey: "AIzaSyDz_pIUw03qJ93UAYGEUQ5_TKFX68C1LF4",
  authDomain: "netflix-clone-5d947.firebaseapp.com",
  projectId: "netflix-clone-5d947",
  storageBucket: "netflix-clone-5d947.firebasestorage.app",
  messagingSenderId: "802408126236",
  appId: "1:802408126236:web:60dbe23cdc077eaa4fccd9"
};

const app = initializeApp(firebaseConfig);
const auth= getAuth(app)
const db=getFirestore(app)

const signup = async (name,email,password)=>{
  try {
    const res = await createUserWithEmailAndPassword(auth,email,password)
    const user = res.user

    await addDoc(collection(db,'user'),{
      uid:user.uid,
      name,
      authProvider:'local',
      email,
    })

    return true

  } catch (error) {
    console.log(error)
    toast.error(error.code.split('/')[1].split('-').join(' '))
    return false
  }
}

const login = async (email,password)=>{
  try {
    await signInWithEmailAndPassword(auth,email,password)
    return true
  } catch (error) {
    console.log(error)
    toast.error(error.code.split('/')[1].split('-').join(' '))
    return false
  }
}

const logout = async ()=>{
  await signOut(auth)
}

export {auth,db,login,signup,logout}






