import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Publish = ({ token }) => {
  const navigate = useNavigate();

  
  useEffect(() => {
    if (!token) {
      navigate("/login");
    }
  }, [token, navigate]);

  const [picture, setPicture] = useState(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [brand, setBrand] = useState("");
  const [size, setSize] = useState("");
  const [color, setColor] = useState("");
  const [condition, setCondition] = useState("");
  const [city, setCity] = useState("");
  const [price, setPrice] = useState("");

  const [errorMessage, setErrorMessage] = useState("");

  const handlePublish = async (event) => {
    event.preventDefault();
    setErrorMessage("");

    try {
      const formData = new FormData();

      formData.append("picture", picture);
      formData.append("title", title);
      formData.append("description", description);
      formData.append("brand", brand);
      formData.append("size", size);
      formData.append("color", color);
      formData.append("condition", condition);
      formData.append("city", city);
      formData.append("price", price);

      const response = await axios.post(
        "https://lereacteur-vinted-api.herokuapp.com/offer/publish",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );

    
      navigate(`/offer/${response.data._id}`);
    } catch (error) {
      console.log(error.response?.data || error);
      setErrorMessage("Une erreur est survenue");
    }
  };

  return (
    <main
  style={{
    padding: "20px",
    backgroundColor: "#f5f5f5",
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
  }}
>

      <h1 style={{ marginBottom: "20px", fontSize: "26px" }}>
        Vends tes articles
      </h1>

     <form
  onSubmit={handlePublish}
  style={{
    width: "100%",
    maxWidth: "600px",
    display: "flex",
    flexDirection: "column",
    gap: "20px",
  }}
>

        {/* Bloc 1 : Photo */}
        <section
          style={{
            backgroundColor: "white",
            padding: "20px",
            borderRadius: "6px",
            border: "1px solid #ddd",
          }}
        >
          <h2 style={{ marginBottom: "10px", fontSize: "18px" }}>
            Ajoute une photo
          </h2>
          <div
            style={{
              border: "2px dashed #ccc",
              borderRadius: "6px",
              padding: "20px",
              textAlign: "center",
            }}
          >
            <input
              type="file"
              onChange={(e) => setPicture(e.target.files[0])}
              required
            />
          </div>
        </section>

        {/* Bloc 2 : Titre / Description */}
        <section
          style={{
            backgroundColor: "white",
            padding: "20px",
            borderRadius: "6px",
            border: "1px solid #ddd",
            display: "flex",
            flexDirection: "column",
            gap: "10px",
          }}
        >
          <div>
            <label style={{ display: "block", marginBottom: "4px" }}>
              Titre
            </label>
            <input
              type="text"
              placeholder="ex : Chemise Sézane verte"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              style={{ width: "100%", padding: "8px" }}
              required
            />
          </div>

          <div>
            <label style={{ display: "block", marginBottom: "4px" }}>
              Description
            </label>
            <textarea
              placeholder="Décris ton article"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              style={{ width: "100%", padding: "8px", minHeight: "80px" }}
              required
            />
          </div>
        </section>

        {/* Bloc 3 : Détails */}
        <section
          style={{
            backgroundColor: "white",
            padding: "20px",
            borderRadius: "6px",
            border: "1px solid #ddd",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "15px",
          }}
        >
          <div>
            <label style={{ display: "block", marginBottom: "4px" }}>
              Marque
            </label>
            <input
              type="text"
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              style={{ width: "100%", padding: "8px" }}
            />
          </div>

          <div>
            <label style={{ display: "block", marginBottom: "4px" }}>
              Taille
            </label>
            <input
              type="text"
              value={size}
              onChange={(e) => setSize(e.target.value)}
              style={{ width: "100%", padding: "8px" }}
            />
          </div>

          <div>
            <label style={{ display: "block", marginBottom: "4px" }}>
              Couleur
            </label>
            <input
              type="text"
              value={color}
              onChange={(e) => setColor(e.target.value)}
              style={{ width: "100%", padding: "8px" }}
            />
          </div>

          <div>
            <label style={{ display: "block", marginBottom: "4px" }}>
              État
            </label>
            <input
              type="text"
              value={condition}
              onChange={(e) => setCondition(e.target.value)}
              style={{ width: "100%", padding: "8px" }}
            />
          </div>

          <div>
            <label style={{ display: "block", marginBottom: "4px" }}>
              Ville
            </label>
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              style={{ width: "100%", padding: "8px" }}
            />
          </div>
        </section>

        {/* Bloc 4 : Prix */}
        <section
          style={{
            backgroundColor: "white",
            padding: "20px",
            borderRadius: "6px",
            border: "1px solid #ddd",
          }}
        >
          <div style={{ marginBottom: "10px" }}>
            <label style={{ display: "block", marginBottom: "4px" }}>
              Prix
            </label>
            <input
              type="number"
              placeholder="0,00 €"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              style={{ width: "100%", padding: "8px", maxWidth: "200px" }}
              required
            />
          </div>

          {errorMessage && (
            <p style={{ color: "red", marginBottom: "10px" }}>
              {errorMessage}
            </p>
          )}

          <button
            type="submit"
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
            Publier
          </button>
        </section>
      </form>
    </main>
  );
};

export default Publish;
