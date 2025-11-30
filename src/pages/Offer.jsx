import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const Offer = ({ token }) => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchOffer = async () => {
      try {
        const response = await axios.get(
          `https://lereacteur-vinted-api.herokuapp.com/offer/${id}`
        );
        setData(response.data);
      } catch (error) {
        console.log(error.response?.data || error.message);
      }
      setIsLoading(false);
    };

    fetchOffer();
  }, [id]);

  if (isLoading) {
    return (
      <main style={{ padding: "20px" }}>
        <p>Chargement...</p>
      </main>
    );
  }

  if (!data) {
    return (
      <main style={{ padding: "20px" }}>
        <p>Annonce introuvable.</p>
      </main>
    );
  }

  const product = data.product_name;
  const price = data.product_price;

  return (
    <main
      style={{
        padding: "20px",
        minHeight: "100vh",
      }}
    >
      <div
        style={{
          maxWidth: "900px",
          margin: "0 auto",
          display: "flex",
          gap: "30px",
          flexWrap: "wrap",
        }}
      >
        {}
        <div style={{ flex: "1 1 300px" }}>
          <img
            src={data.product_image.secure_url}
            alt={product}
            style={{ width: "100%", objectFit: "cover" }}
          />
        </div>

        {}
        <div
          style={{
            flex: "1 1 300px",
            display: "flex",
            flexDirection: "column",
            gap: "10px",
          }}
        >
          <h2 style={{ margin: 0 }}>{product}</h2>
          <p
            style={{
              fontSize: "24px",
              fontWeight: "bold",
              margin: "5px 0 10px",
            }}
          >
            {price} €
          </p>

          {data.product_details &&
            data.product_details.map((detail, index) => {
              const key = Object.keys(detail)[0];
              return (
                <p key={index} style={{ margin: 0, fontSize: "14px" }}>
                  <strong>{key.toUpperCase()} :</strong> {detail[key]}
                </p>
              );
            })}

          {data.product_description && (
            <p style={{ marginTop: "15px" }}>{data.product_description}</p>
          )}

          {}
          <button
            style={{
              marginTop: "20px",
              padding: "10px 20px",
              borderRadius: "20px",
              border: "none",
              backgroundColor: "#09b1ba",
              color: "white",
              fontWeight: "bold",
              cursor: "pointer",
              alignSelf: "flex-start",
            }}
            onClick={() => {
              if (token) {
                navigate("/payment", {
                  state: {
                    title: product,
                    price: price,
                  },
                });
              } else {
                navigate("/login");
              }
            }}
          >
            Acheter
          </button>
        </div>
      </div>
    </main>
  );
};

export default Offer;




