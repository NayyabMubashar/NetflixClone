import { initializeApp } from "firebase/app";
import { getAuth, signOut } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBMw1MoRFOsb90d0-O74cKfeX6MfldijSc",
  authDomain: "netflix-clone-d37cd.firebaseapp.com",
  projectId: "netflix-clone-d37cd",
  appId: "963604908513"
};

const logout=()=>{
  signOut(auth);
}

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export {logout} ;
