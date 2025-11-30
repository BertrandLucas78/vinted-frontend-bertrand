import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useStripe, useElements, CardElement } from "@stripe/react-stripe-js";
import axios from "axios";

const Payment = ({ token }) => {
  const stripe = useStripe();
  const elements = useElements();
  const location = useLocation();
  const navigate = useNavigate();

  const { title, price } = location.state || {};

  const [isLoading, setIsLoading] = useState(false);
  const [succeeded, setSucceeded] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    if (!token) {
      navigate("/login");
    }
  }, [token, navigate]);

  if (!title || !price) {
    return (
      <main style={{ padding: "20px" }}>
        <p>Aucune information de commande.</p>
      </main>
    );
  }

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrorMessage("");

    if (!stripe || !elements) {
      return;
    }

    try {
      setIsLoading(true);


      const cardElement = elements.getElement(CardElement);
      const stripeResponse = await stripe.createToken(cardElement);

      if (stripeResponse.error) {
        setErrorMessage(stripeResponse.error.message);
        setIsLoading(false);
        return;
      }

      const stripeToken = stripeResponse.token.id;
      const response = await axios.post(
        "https://lereacteur-vinted-api.herokuapp.com/v2/payment",
        {
          token: stripeToken,
          title: title,
          amount: Number(price),
        }
      );

      console.log("Réponse paiement :", response.data);

      setSucceeded(true);

    } catch (error) {
      console.log(error.response?.data || error);
      setErrorMessage("Une erreur est survenue.");
    }

    setIsLoading(false);
  };

  const total = (Number(price) + 0.4 + 0.8).toFixed(2);

    return (
    <main
      style={{
        padding: "20px",
        minHeight: "100vh",
        backgroundColor: "#f5f5f5",
        display: "flex",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          backgroundColor: "white",
          padding: "20px",
          borderRadius: "6px",
          border: "1px solid #ddd",
          maxWidth: "500px",
          width: "100%",
        }}
      >
        <h1 style={{ marginBottom: "20px" }}>Résumé de la commande</h1>

        <div style={{ marginBottom: "20px" }}>
          <p>
            Commande : <strong>{price} €</strong>
          </p>
          <p>Frais de protection acheteurs : 0.40 €</p>
          <p>Frais de port : 0.80 €</p>
          <hr />
          <p>
            Total : <strong>{total} €</strong>
          </p>
        </div>

        <p style={{ marginBottom: "10px" }}>
          Il ne vous reste plus qu’une étape pour acheter{" "}
          <strong>{title}</strong>.
        </p>

        <form onSubmit={handleSubmit}>
          <div
            style={{
              padding: "10px",
              border: "1px solid #ccc",
              borderRadius: "4px",
              marginBottom: "10px",
            }}
          >
            <CardElement />
          </div>

          {errorMessage && (
            <p style={{ color: "red", marginBottom: "10px" }}>
              {errorMessage}
            </p>
          )}

          {succeeded ? (
            <p style={{ color: "green", marginTop: "15px" }}>
              Paiement réussi 🎉
            </p>
          ) : (
            <button
              type="submit"
              disabled={isLoading}
              style={{
                marginTop: "10px",
                padding: "10px 20px",
                borderRadius: "20px",
                border: "none",
                backgroundColor: "#09b1ba",
                color: "white",
                fontWeight: "bold",
                cursor: "pointer",
              }}
            >
              {isLoading ? "Paiement en cours..." : "Pay"}
            </button>
          )}
        </form>
      </div>
    </main>
  );
};

export default Payment;
