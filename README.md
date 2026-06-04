# 🩺 DERMASENSE AI — Skin Disease Predictor

An AI-powered web app that detects skin diseases from images using deep learning.

> ⚠️ For research purposes only. Not a substitute for professional medical advice.

---

## What it does

Upload a dermoscopic skin image → get an instant prediction of the skin disease along with remedies and a confidence score.

The system compares two deep learning models — **ResNet50** and **InceptionV3** — with ResNet50 achieving **77% accuracy** on the test set.

---

## Supported Diseases

Atopic Dermatitis · Basal Cell Carcinoma · Eczema · Melanoma · Melanocytic Nevi · Psoriasis · Seborrheic Keratoses · Tinea / Fungal Infections · Warts & Viral Infections · Benign Keratosis-like Lesions

---

## Screenshots

<table>
  <tr>
    <td><img src="images/initial.png" width="300" alt="Image 1"></td>
    <td><img src="images/middle.png" width="300" alt="Image 2"></td>
  </tr>
</table>
<table>
  <tr>
    <td><img src="images/final.png" width="300" alt="Image 3"></td>
  </tr>
</table>



---

## Getting Started

```bash
git clone https://github.com/vinaykumarng/Skin_disease_predictor.git
cd Skin_disease_predictor
pip install -r requirements.txt
python app.py
```

Then open `http://localhost:5000` in your browser.

---

## Tech Stack

- **Model**: ResNet50 + InceptionV3 (Transfer Learning via ImageNet)
- **Framework**: TensorFlow / Keras
- **Web App**: Flask
- **Training**: NVIDIA GPU, Adam optimizer, 10 epochs, batch size 32

---

## FlowChart

![Flowchart](images/flowchart.png)


----