from flask import Flask, request, jsonify
from flask_cors import CORS
import tensorflow as tf
from PIL import Image
import numpy as np

app = Flask(__name__)
CORS(app)

# Load model
model = tf.keras.models.load_model("resnet50_skin_disease_model.keras")

# Define class labels (CHANGE THIS according to your model)

class_names = [
    "Atopic Dermatitis",
    "Basal Cell Carcinoma",
    "Benign Keratosis-like Lesions",
    "Eczema",
    "Melanocytic Nevi",
    "Melanoma",
    "Psoriasis Lichen Planus",
    "Seborrheic Keratoses",
    "Tinea Ringworm Candidiasis",
    "Warts Molluscum"
]

# Image preprocessing function
from tensorflow.keras.applications.resnet50 import preprocess_input

def preprocess_image(image):
    image = image.resize((224, 224))
    image = np.array(image)
    image = preprocess_input(image)
    image = np.expand_dims(image, axis=0)
    return image

# API route
@app.route("/predict", methods=["POST"])
def predict():
    if "file" not in request.files:
        return jsonify({"error": "No file uploaded"}), 400

    file = request.files["file"]

    try:
        image = Image.open(file).convert("RGB")
        processed = preprocess_image(image)

        predictions = model.predict(processed)
        predicted_class = np.argmax(predictions[0])
        confidence = float(np.max(predictions[0]))

        result = {
            "disease": class_names[predicted_class],
            "confidence": confidence
        }

        return jsonify(result)

    except Exception as e:
        return jsonify({"error": str(e)}), 500

# Run server
if __name__ == "__main__":
    app.run(debug=True)