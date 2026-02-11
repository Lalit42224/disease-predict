import { useState } from "react";
import Diabetes from "./Diabetes";
import Heart from "./Heart";
import { GiMedicalDrip } from "react-icons/gi";
import { FaHeartbeat } from "react-icons/fa";

function Home() {
  const [page, setPage] = useState("home");

  if (page === "diabetes") return <Diabetes goBack={() => setPage("home")} />;
  if (page === "heart") return <Heart goBack={() => setPage("home")} />;

  return (
    <div className="container" style={{ textAlign: "center" }}>
      <h1>Disease Prediction System</h1>
      <p>
        Predict Diabetes & Heart Disease using{" "}
        <strong>Machine Learning</strong>
      </p>

      <div
        style={{
          marginTop: "40px",
          display: "flex",
          justifyContent: "center",
          gap: "20px",
          flexWrap: "wrap"
        }}
      >
        <button onClick={() => setPage("diabetes")}>
          <GiMedicalDrip style={{ marginRight: "8px" }} />
          Diabetes Prediction
        </button>

        <button onClick={() => setPage("heart")}>
          <FaHeartbeat style={{ marginRight: "8px" }} />
          Heart Disease Prediction
        </button>
      </div>
    </div>
  );
}

export default Home;
