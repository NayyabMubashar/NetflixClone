import React, { useState } from "react";
import "./Login.css";
import logo from "../../assets/logo.png";
import { auth } from "../../firebase";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { toast } from "react-toastify";
import netflix_spinner from '../../assets/netflix_spinner.gif'


const Login = () => {
  const [signState, setSignState] = useState("Sign In");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

const handleAuth = async (e) => {
  e.preventDefault();
  setLoading(true);

  try {
    if (signState === "Sign Up") {
      await createUserWithEmailAndPassword(auth, email, password);
      toast.success("Account created successfully");
    } else {
      await signInWithEmailAndPassword(auth, email, password);
      toast.success("Logged in successfully");
    }
  } catch (error) {
    toast.error(error.code.split("/")[1].split("-").join(" "));
  } finally {
    setLoading(false); 
  }
};

  return (
    loading?<div className="login-spinner">
<img src={netflix_spinner} alt=""/>
    </div>:(
    <div className="login">
      <img src={logo} className="login-logo" alt="" />

      <div className="login-form">
        <h1>{signState}</h1>

        <form onSubmit={handleAuth}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit">{signState}</button>
        </form>

        <div className="form-switch">
          {signState === "Sign In" ? (
            <p>
              New to Netflix?
              <span onClick={() => setSignState("Sign Up")}> Sign Up</span>
            </p>
          ) : (
            <p>
              Already have an account?
              <span onClick={() => setSignState("Sign In")}> Sign In</span>
            </p>
          )}
        </div>
      </div>
    </div>)
  );
};

export default Login;
