import { useState } from "react";
import InputField from "../components/InputField";
import Result from "../components/Result";
import Loader from "../components/Loader";
import { FaHeartbeat } from "react-icons/fa";

function Heart({ goBack }) {
  const [form, setForm] = useState({
    age: "",
    sex: "",
    cp: "",
    trestbps: "",
    chol: "",
    fbs: "",
    restecg: "",
    thalach: "",
    exang: "",
    oldpeak: "",
    slope: "",
    ca: "",
    thal: ""
  });

  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  // 🔥 REAL BACKEND CONNECTION
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResult("");

    try {
      const response = await fetch("http://127.0.0.1:5000/predict/heart", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(form)
      });

      const data = await response.json();
      setResult(data.prediction);
    } catch (error) {
      console.error(error);
      setResult("❌ Server error. Please try again.");
    }

    setLoading(false);
  };

  return (
    <div className="container">
      <button className="back-btn" onClick={goBack}>⬅ Back</button>

      <h2 style={{ display: "flex", alignItems: "center", gap: "8px" }}>
        <FaHeartbeat color="#0b5ed7" size={26} />
        Heart Disease Prediction
      </h2>

      <form onSubmit={handleSubmit}>
        {Object.keys(form).map((key) => (
          <InputField
            key={key}
            label={key}
            value={form[key]}
            onChange={(e) =>
              setForm({ ...form, [key]: e.target.value })
            }
          />
        ))}

        <button type="submit" disabled={loading}>
          {loading ? "Predicting..." : "Predict"}
        </button>
      </form>

      {loading && <Loader />}
      <Result result={result} />
    </div>
  );
}

export default Heart;
