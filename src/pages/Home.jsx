import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import hero from "../assets/hero.jpg";

const Home = () => {
  const [offers, setOffers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const API_URL = "https://lereacteur-vinted-api.herokuapp.com/offers";

  useEffect(() => {
    const fetchOffers = async () => {
      try {
        const response = await axios.get(API_URL);
        setOffers(response.data.offers);
      } catch (error) {
        console.log(error.response?.data || error.message);
      }
      setIsLoading(false);
    };

    fetchOffers();
  }, []);

  if (isLoading) {
    return (
      <main style={{ padding: "20px" }}>
        <p>Chargement...</p>
      </main>
    );
  }

  return (
    <main>
      {/* Bandeau / Hero */}
      <section
        style={{
          width: "100%",
          height: "300px",
          position: "relative",
          marginBottom: "30px",
          overflow: "hidden",
        }}
      >
        <img
          src={hero}
          alt="Vinted hero"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: "block",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: "10%",
            top: "50%",
            transform: "translateY(-50%)",
            backgroundColor: "white",
            padding: "20px",
            borderRadius: "6px",
            maxWidth: "320px",
            boxShadow: "0 2px 6px rgba(0,0,0,0.15)",
          }}
        >
          <h1 style={{ marginBottom: "10px", fontSize: "24px" }}>
            Prêts à faire du tri dans vos placards ?
          </h1>
          <p style={{ fontSize: "14px", lineHeight: "1.4" }}>
            Vends les pièces que tu ne portes plus, pour acheter celles dont tu
            rêves.
          </p>
        </div>
      </section>

      {/* Liste des offres */}
      <section
        style={{
          maxWidth: "1100px",
          margin: "0 auto 40px",
          padding: "0 20px",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
          gap: "20px",
        }}
      >
        {offers.map((offer) => (
          <Link
            key={offer._id}
            to={`/offer/${offer._id}`}
            style={{ textDecoration: "none", color: "inherit" }}
          >
            <article
              style={{
                border: "1px solid #ddd",
                borderRadius: "6px",
                padding: "10px",
                minHeight: "250px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              {offer.product_image && (
                <img
                  src={offer.product_image.secure_url}
                  alt={offer.product_name}
                  style={{
                    width: "100%",
                    height: "180px",
                    objectFit: "cover",
                    borderRadius: "4px",
                    marginBottom: "10px",
                  }}
                />
              )}

              <p
                style={{
                  fontWeight: "bold",
                  marginBottom: "6px",
                  fontSize: "14px",
                }}
              >
                {offer.product_price} €
              </p>

              {offer.product_details && offer.product_details[1]?.TAILLE && (
                <p style={{ fontSize: "12px", color: "#665" }}>
                  Taille : {offer.product_details[1].TAILLE}
                </p>
              )}

              {offer.product_details && offer.product_details[0]?.MARQUE && (
                <p style={{ fontSize: "12px", color: "#665" }}>
                  {offer.product_details[0].MARQUE}
                </p>
              )}
            </article>
          </Link>
        ))}
      </section>
    </main>
  );
};

export default Home;




