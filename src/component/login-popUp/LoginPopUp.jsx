/*import React, { useState } from "react";
import "./LoginPopUp.css";
import { assets } from "../../assets/assets";

function LoginPopUp({ setShowLogin }) {
  const [currentState, setCurrentState] = useState("Login");

  return (
    <div className="login-popUp">
      <form className="login-popup-container">
        <div className="login-popUp-title">
          <h2>{currentState}</h2>
          <img
            src={assets.cross_icon}
            alt=""
            onClick={() => setShowLogin(false)}
          />
        </div>
        <div className="login-popup-input">
          {currentState === "Login" ? (
            <></>
          ) : (
            <input type="text" placeholder="Your Name" required />
          )}

          <input type="email" placeholder="Your Email ID" required />
          <input type="password" placeholder="Password" required />
        </div>
        <button>
          {currentState === "Sign up" ? "Create account" : "Login"}
        </button>
        <div className="login-popup-condition">
          <input type="checkbox" required />
          <p>By continuing, i agree to the terms of use & privacy policy</p>
        </div>
        {currentState === "Login" ? (
          <p>
            a new account?{" "}
            <span onClick={() => setCurrentState("Sign up")}> Click here</span>
          </p>
        ) : (
          <p>
            Already have an account?{" "}
            <span onClick={() => setCurrentState("Login")}>Login here</span>
          </p>
        )}
      </form>
    </div>
  );
}

export default LoginPopUp;
*/

import React, { useState } from "react";
import "./LoginPopUp.css";
import { assets } from "../../assets/assets";
import { auth } from "../../firebase"; // <-- import Firebase auth
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  updateProfile,
} from "firebase/auth";

function LoginPopUp({ setShowLogin }) {
  const [currentState, setCurrentState] = useState("Login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState(""); // used only in Sign Up
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      if (currentState === "Login") {
        // Firebase Login
        await signInWithEmailAndPassword(auth, email, password);
        alert("✅ Login successful!");
        setShowLogin(false);
      } else {
        // // Firebase Sign Up Old
        // await createUserWithEmailAndPassword(auth, email, password);
        // alert("🎉 Account created successfully!");
        // setShowLogin(false);

        // SIGN UP New
        const userCredential = await createUserWithEmailAndPassword(
          auth,
          email,
          password
        );

        // Update displayName with the name entered
        await updateProfile(userCredential.user, {
          displayName: name,
        });

        alert("🎉 Account created successfully!");
        setShowLogin(false);
      }
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="login-popUp">
      <form className="login-popup-container" onSubmit={handleSubmit}>
        <div className="login-popUp-title">
          <h2>{currentState}</h2>
          <img
            src={assets.cross_icon}
            alt="close"
            onClick={() => setShowLogin(false)}
          />
        </div>

        <div className="login-popup-input">
          {currentState === "Sign up" && (
            <input
              type="text"
              placeholder="Your Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          )}

          <input
            type="email"
            placeholder="Your Email ID"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button type="submit">
          {currentState === "Sign up" ? "Create account" : "Login"}
        </button>

        <div className="login-popup-condition">
          <input type="checkbox" required />
          <p>By continuing, I agree to the terms of use & privacy policy</p>
        </div>

        {error && <p style={{ color: "red" }}>{error}</p>}

        {currentState === "Login" ? (
          <p>
            New here?{" "}
            <span onClick={() => setCurrentState("Sign up")}>Click here</span>
          </p>
        ) : (
          <p>
            Already have an account?{" "}
            <span onClick={() => setCurrentState("Login")}>Login here</span>
          </p>
        )}
      </form>
    </div>
  );
}

export default LoginPopUp;
