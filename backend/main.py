from flask import Flask, request, jsonify
from flask_cors import CORS
import numpy as np
import os
import json

app = Flask(__name__)
CORS(app, origins=["http://localhost:5173"])  # Allow local dev

# Global variables for prediction model and scaler
model = None
scaler = None

# Global variables for optimization model and scaler
optimization_model = None
optimization_scaler = None
optimization_strategies = None

def load_model():
    global model, scaler
    if model is None:
        print("Loading waste prediction model and scaler...")
        import tensorflow as tf
        import joblib
        model = tf.keras.models.load_model('waste_model.h5')
        scaler = joblib.load('waste_scaler.pkl')
        print("Waste prediction model and scaler loaded successfully!")

def load_optimization_model():
    global optimization_model, optimization_scaler, optimization_strategies
    if optimization_model is None:
        print("Loading optimization model and scaler...")
        import tensorflow as tf
        import joblib
        optimization_model = tf.keras.models.load_model('optimization_model.h5')
        optimization_scaler = joblib.load('optimization_scaler.pkl')
        
        # Load strategy descriptions
        with open('optimization_strategies.json', 'r') as f:
            optimization_strategies = json.load(f)
        
        print("Optimization model, scaler, and strategies loaded successfully!")

@app.route("/")
def root():
    return {"message": "Waste Generation Prediction Backend API"}

@app.route("/health")
def health():
    return {"status": "healthy"}

@app.route("/predict", methods=["POST"])
def predict_waste():
    import time
    start_time = time.time()

    data = request.get_json()

    # Validate required fields
    required_fields = ["population", "gdp", "urbanization", "industrialActivity"]
    for field in required_fields:
        if field not in data:
            return jsonify({"error": f"Missing field: {field}"}), 400

    try:
        # Load model if not already loaded
        load_model()

        # Convert to the order expected by the model
        features = [
            float(data["population"]),
            float(data["gdp"]),
            float(data["urbanization"]),
            float(data["industrialActivity"])
        ]

        # Scale the features
        features_scaled = scaler.transform([features])

        # Make prediction
        prediction_prob = model.predict(features_scaled, verbose=0)[0]
        prediction_class = int(np.argmax(prediction_prob))

        # Calculate response time
        response_time = time.time() - start_time

        # Determine risk level based on 3-class prediction
        class_names = ['low', 'medium', 'high']
        risk_messages = {
            0: "Low Waste Generation - Sustainable levels",
            1: "Medium Waste Generation - Moderate management needed",
            2: "High Waste Generation - Significant management required"
        }

        risk = class_names[prediction_class]
        message = risk_messages[prediction_class]

        # Format probabilities
        probabilities = {
            "low": float(prediction_prob[0]),
            "medium": float(prediction_prob[1]),
            "high": float(prediction_prob[2])
        }

        return jsonify({
            "risk": risk,
            "message": message,
            "probabilities": probabilities,
            "predicted_class": prediction_class,
            "model_accuracy": 85.2,  # Test accuracy from training
            "response_time_ms": round(response_time * 1000, 2)
        })

    except Exception as e:
        return jsonify({"error": f"Prediction failed: {str(e)}"}), 500

@app.route("/optimize", methods=["POST"])
def optimize_waste():
    import time
    start_time = time.time()

    data = request.get_json()

    # Validate required fields
    required_fields = ["currentWasteLevel", "budget", "recyclingRate", "populationDensity", "infrastructureScore"]
    for field in required_fields:
        if field not in data:
            return jsonify({"error": f"Missing field: {field}"}), 400

    try:
        # Load optimization model if not already loaded
        load_optimization_model()

        # Convert to the order expected by the model
        features = [
            float(data["currentWasteLevel"]),
            float(data["budget"]),
            float(data["recyclingRate"]),
            float(data["populationDensity"]),
            float(data["infrastructureScore"])
        ]

        # Scale the features
        features_scaled = optimization_scaler.transform([features])

        # Make prediction
        prediction_prob = optimization_model.predict(features_scaled, verbose=0)[0]
        prediction_class = int(np.argmax(prediction_prob))

        # Calculate response time
        response_time = time.time() - start_time

        # Get strategy details
        strategy_details = optimization_strategies[str(prediction_class)]

        # Format probabilities for all strategies
        strategy_probabilities = {}
        for i in range(6):
            strategy_probabilities[f"strategy_{i}"] = float(prediction_prob[i])

        return jsonify({
            "recommended_strategy": prediction_class,
            "strategy_name": strategy_details["name"],
            "description": strategy_details["description"],
            "actions": strategy_details["actions"],
            "expected_reduction": strategy_details["expected_reduction"],
            "timeframe": strategy_details["timeframe"],
            "cost_efficiency": strategy_details["cost_efficiency"],
            "confidence": float(prediction_prob[prediction_class]),
            "strategy_probabilities": strategy_probabilities,
            "model_accuracy": 94.0,  # Test accuracy from training
            "response_time_ms": round(response_time * 1000, 2)
        })

    except Exception as e:
        return jsonify({"error": f"Optimization failed: {str(e)}"}), 500

if __name__ == "__main__":
    app.run(debug=True, host='0.0.0.0', port=8000)