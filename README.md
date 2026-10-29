# 🩺 Dermasense AI — Skin Disease Predictor

Dermasense AI is a full-stack machine learning project that analyzes a skin image and predicts the most likely disease using deep learning models.

The project includes:
- a Flask backend that loads trained TensorFlow models and serves predictions
- a React frontend that allows users to upload an image and view results
- deep learning models trained on skin disease categories

> ⚠️ Educational and research use only. This project is not a medical diagnosis system and should not replace consultation with a qualified dermatologist.

---

## Project overview

This application is designed to:
- accept a user-uploaded skin image
- preprocess the image for the model
- predict the disease class
- return the predicted label and confidence score to the frontend

The project uses transfer learning with models such as ResNet50 and InceptionV3 to classify common skin conditions.

Supported disease categories include:
- Atopic Dermatitis
- Basal Cell Carcinoma
- Benign Keratosis-like Lesions
- Eczema
- Melanocytic Nevi
- Melanoma
- Psoriasis / Lichen Planus
- Seborrheic Keratoses
- Tinea / Ringworm / Candidiasis
- Warts / Molluscum

---

## Tech stack

- Python
- TensorFlow / Keras
- Flask
- React
- Axios
- Pillow
- NumPy
- scikit-learn

---

## Repository structure

```text
SkinDiseasePredictor/
├── Backend/
│   ├── app.py                     # Flask API that loads the model and handles predictions
│   ├── resnet50_skin_disease_model.keras
│   ├── inception_v3_skin_disease.keras
│   └── requirements.txt
├── Frontend/
│   ├── package.json
│   ├── public/
│   └── src/
├── Dataset/
│   └── skin disease dataset files
├── Notebooks/
│   └── model-related notebooks / experiments
├── images/
│   └── UI screenshots and flowchart assets
├── .venv/
│   └── local virtual environment
├── main.py
├── verification.py
├── requirements.txt
├── README.md
└── .gitignore
```

---

## How the app works

1. The user uploads an image through the React UI.
2. The frontend sends the image to the Flask backend at `http://localhost:5000/predict`.
3. The backend loads the trained TensorFlow model.
4. The image is resized and preprocessed.
5. The model predicts the class.
6. The result is returned to the frontend with the disease name and confidence score.

---

## Startup guide

### 1) Clone the repository

```bash
git clone https://github.com/vinaykumarng/Skin_disease_predictor.git
cd Skin_disease_predictor
```

### 2) Create and activate a Python virtual environment

On Windows:

```bash
python -m venv .venv
.venv\Scripts\activate
```

On macOS/Linux:

```bash
python3 -m venv .venv
source .venv/bin/activate
```

### 3) Install backend dependencies

```bash
pip install -r Backend\requirements.txt
```

If you prefer to use the root file only, note that the project currently uses the backend requirements under `Backend/`, and the model files are also located there.

### 4) Start the backend server

```bash
cd Backend
python app.py
```

This starts the Flask API on:

```text
http://localhost:5000
```

The backend exposes the prediction endpoint:

```text
POST http://localhost:5000/predict
```

### 5) Start the frontend

Open a second terminal, keep the backend running, then run:

```bash
cd Frontend
npm install
npm start
```

This starts the React application on:

```text
http://localhost:3000
```

Open that URL in the browser to use the app.

---

## Important notes for running locally

- The backend must be running before the frontend sends prediction requests.
- The frontend is configured to call `http://localhost:5000/predict`.
- The model files are expected to exist in the `Backend/` folder.
- If TensorFlow or model-loading errors occur, verify that the virtual environment contains the required packages and that Python version compatibility is correct.
- If you are on Windows, use `\` in commands for the backend requirements path, as shown above.

---

## Screenshots

<div align="center">
  <img src="images/initial.png" width="280" alt="Initial UI" />
  <img src="images/middle.png" width="280" alt="Prediction screen" />
  <img src="images/final.png" width="280" alt="Final result" />
</div>

---

## Flow chart

![Flowchart](images/flowchart.png)

---

## Disclaimer

This project is intended to demonstrate a practical AI-driven skin disease classification workflow for learning and experimentation. It is not a certified clinical diagnostic tool and should not be used as a substitute for medical advice, a dermatologist’s opinion, or formal diagnosis.

---

## Future improvements

Possible enhancements include:
- adding more disease classes
- improving model accuracy with larger datasets
- adding image augmentation and preprocessing optimization
- adding a disease history dashboard
- deploying the backend and frontend separately in production
- adding user authentication and secure file handling
