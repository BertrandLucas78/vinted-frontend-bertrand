import { Routes, Route } from "react-router-dom";
import { useState } from "react";
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import Header from "./components/Header.jsx";
import Home from "./pages/Home.jsx";
import Offer from "./pages/Offer.jsx";
import Signup from "./pages/Signup.jsx";
import Login from "./pages/Login.jsx";
import Publish from "./pages/Publish.jsx";
import "./App.css";
import Payment from "./pages/Payment.jsx";


const App = () => {
const stripePromise = loadStripe(
  "pk_test_51HCObyDVswqktOkX6VVcoA7V2sjOJCUB4FBt3EOiAdSz5vWudpWxwcSY8z2feWXBq6lwMgAb5IVZZ1p84ntLq03H00LDVc2RwP"
);


  const [token, setToken] = useState(
    localStorage.getItem("vintedToken") || null
  );

  const handleToken = (newToken) => {
    if (newToken) {
      setToken(newToken);
      localStorage.setItem("vintedToken", newToken);
    } else {
      setToken(null);
      localStorage.removeItem("vintedToken");
    }
  };

  return (
    <div className="app-container">
      <Header token={token} handleToken={handleToken} />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/offer/:id" element={<Offer token={token} />} />
        <Route
          path="/signup"
          element={<Signup handleToken={handleToken} />}
        />
        <Route
          path="/login"
          element={<Login handleToken={handleToken} />}
        />
        <Route path="/publish" element={<Publish token={token} />} />
        <Route
  path="/payment"
  element={
    <Elements stripe={stripePromise}>
      <Payment token={token} />
    </Elements>  }/>
 </Routes>
    </div>
  );
};

export default App;








