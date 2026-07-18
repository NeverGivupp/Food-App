import React, { useEffect, useState } from "react";
import Navbar from "./component/Navbar/Navbar";
import { Route, Routes, Navigate } from "react-router-dom";
import Home from "./pages/Home/Home";
import Cart from "./pages/Cart/Cart";
import PlaceOrder from "./pages/placeOrder/PlaceOrder";
import Footer from "./component/Footer/Footer";
import LoginPopUp from "./component/login-popUp/LoginPopUp";

import { auth } from "./firebase";
import { onAuthStateChanged } from "firebase/auth";
/*
function App() {
  const [showLogin, setShowLogin] = useState(false);

  return (
    <>
      {showLogin && <LoginPopUp setShowLogin={setShowLogin} />}
      <div className="app">
        <Navbar setShowLogin={setShowLogin} />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/order" element={<PlaceOrder />} />
        </Routes>
      </div>
      <Footer />
    </>
  );
}

export default App;
*/
// function App() {
//   const [user, setUser] = useState(null); // track logged-in user
//   const [loading, setLoading] = useState(true); // to handle initial auth check
//   const [showLogin, setShowLogin] = useState(true); // show login first

//   useEffect(() => {
//     const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
//       setUser(currentUser);
//       setLoading(false);
//       if (currentUser) setShowLogin(false); // hide login popup if logged in
//       else setShowLogin(true); // show login if not logged in
//     });

//     return () => unsubscribe();
//   }, []);

//   if (loading) return <p>Loading...</p>; // optional loading screen

//   return (
//     <>
//       {/* Show login/signup page if user is not logged in */}
//       {showLogin && !user && <LoginPopUp setShowLogin={setShowLogin} />}

//       {/* Only render main app if logged in */}
//       {!showLogin && user && (
//         <>
//           <Navbar setShowLogin={setShowLogin} />
//           <Routes>
//             <Route path="/" element={<Home />} />
//             <Route path="/cart" element={<Cart />} />
//             <Route path="/order" element={<PlaceOrder />} />

//             {/* Redirect unknown paths to home */}
//             <Route path="*" element={<Navigate to="/" replace />} />
//           </Routes>
//           <Footer />
//         </>
//       )}
//     </>
//   );
// }

// export default App;

function App() {
  const [showLogin, setShowLogin] = useState(true); // show login first
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      if (currentUser) setShowLogin(false); // hide popup if logged in
    });

    return () => unsubscribe();
  }, []);

  return (
    <>
      {showLogin && !user && <LoginPopUp setShowLogin={setShowLogin} />}
      <div className="app">
        <Navbar setShowLogin={setShowLogin} user={user} />
        <Routes>
          {/* Only allow routes if user is logged in */}
          {user ? (
            <>
              <Route path="/" element={<Home />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/order" element={<PlaceOrder />} />
            </>
          ) : (
            <Route path="*" element={<Home />} /> // optional redirect
          )}
        </Routes>
      </div>
      <Footer />
    </>
  );
}
export default App;
