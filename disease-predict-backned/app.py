from flask import Flask, request, jsonify
from flask_cors import CORS
import pickle
import numpy as np

app = Flask(__name__)
CORS(app)

# Load models
diabetes_model = pickle.load(open("diabetes_model.pkl", "rb"))
heart_model = pickle.load(open("heart_model.pkl", "rb"))

@app.route("/")
def home():
    return "Backend is running..."

# ------------------ DIABETES ------------------
@app.route("/predict/diabetes", methods=["POST"])
def predict_diabetes():
    data = request.json

    features = [
        float(data["Pregnancies"]),
        float(data["Glucose"]),
        float(data["BloodPressure"]),
        float(data["SkinThickness"]),
        float(data["Insulin"]),
        float(data["BMI"]),
        float(data["DiabetesPedigreeFunction"]),
        float(data["Age"])
    ]

    final_input = np.array(features).reshape(1, -1)
    prediction = diabetes_model.predict(final_input)[0]

    result = "Diabetes Detected" if prediction == 1 else "No Diabetes"

    return jsonify({
        "prediction": result
    })

# ------------------ HEART ------------------
@app.route("/predict/heart", methods=["POST"])
def predict_heart():
    data = request.json

    features = [
        float(data["age"]),
        float(data["sex"]),
        float(data["cp"]),
        float(data["trestbps"]),
        float(data["chol"]),
        float(data["fbs"]),
       float(data["restecg"]),
        float(data["thalach"]),
       float(data["exang"]),
        float(data["oldpeak"]),
        float(data["slope"]),
        float(data["ca"]),
        float(data["thal"])
    ]

    final_input = np.array(features).reshape(1, -1)
    prediction = heart_model.predict(final_input)[0]

    result = "Heart Disease Detected" if prediction == 1 else "No Heart Disease"

    return jsonify({
        "prediction": result
    })

if __name__ == "__main__":
    app.run(debug=True)
