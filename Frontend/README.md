# AI Skin Disease Detector — Frontend

A modern React frontend for the skin disease prediction system, connecting to the Flask backend at `http://localhost:5000/predict`.

---

## Tech Stack

| Layer      | Technology                       |
|------------|----------------------------------|
| Framework  | React 18 (functional + hooks)    |
| Styling    | Tailwind CSS                     |
| HTTP       | Axios                            |
| Fonts      | DM Serif Display + DM Sans + DM Mono |

---

## Project Structure

```
skin-detector/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── UploadBox.jsx    — drag-and-drop image upload
│   │   ├── ResultCard.jsx   — prediction result display
│   │   └── Loader.jsx       — animated scan loader
│   ├── App.jsx              — root component + API logic
│   ├── index.js             — React entry point
│   └── index.css            — Tailwind + custom animations
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

---

## Quick Start

### 1. Install dependencies

```bash
npm install
```

### 2. Start the React app

```bash
npm start
```

The app runs at **http://localhost:3000**

### 3. Start the Flask backend (separate terminal)

```bash
pip install flask flask-cors tensorflow pillow numpy
python app.py
```

The backend runs at **http://localhost:5000**

---

## API Contract

**Endpoint:** `POST http://localhost:5000/predict`  
**Content-Type:** `multipart/form-data`  
**Key:** `file` (image file — JPG or PNG)

**Response:**
```json
{
  "disease": "Melanoma",
  "confidence": 0.94
}
```

**Error response:**
```json
{
  "error": "Description of the error"
}
```

---

## Supported Conditions

The model classifies 10 skin conditions:

1. Atopic Dermatitis
2. Basal Cell Carcinoma
3. Benign Keratosis-like Lesions
4. Eczema
5. Melanocytic Nevi
6. Melanoma
7. Psoriasis Lichen Planus
8. Seborrheic Keratoses
9. Tinea Ringworm Candidiasis
10. Warts Molluscum

---

## Features

- Drag-and-drop or click-to-upload image input
- JPG / JPEG / PNG validation
- Image preview with scan animation
- POST to `/predict` via Axios with `multipart/form-data`
- Animated loader during inference
- Confidence progress bar with color tiers (high / moderate / low)
- Risk classification badge per disease
- Friendly error messages for all failure modes
- Reset button to clear and start over
- Fully responsive (mobile + desktop)

---

> **Disclaimer:** This tool is for educational and research purposes only.  
> It is **not** a substitute for professional medical diagnosis.
