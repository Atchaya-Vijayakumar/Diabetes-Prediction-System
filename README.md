# 🩺 Diabetes Prediction System

An end-to-end **Machine Learning-based Diabetes Prediction System** that predicts the likelihood of diabetes based on patient health information using a trained Random Forest Classifier.

The application is developed using Python and Flask, with an interactive frontend built using HTML, CSS, and JavaScript.

## 🚀 Project Overview

The Diabetes Prediction System analyzes important health indicators and predicts whether a person is likely to have diabetes based on the information provided.

The system uses a pre-trained Machine Learning model to generate predictions through a simple and user-friendly web interface.

## ✨ Features

- Diabetes prediction using Machine Learning.
- Random Forest classification model.
- Interactive web interface.
- Patient health information input.
- Prediction results with probability percentage.
- Risk status visualization.
- Data preprocessing and exploratory data analysis.
- Model serialization and loading using Joblib.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| Python | Programming language |
| Flask | Backend web framework |
| Pandas | Data manipulation |
| NumPy | Numerical operations |
| Scikit-learn | Machine Learning |
| Joblib | Model saving and loading |
| HTML | Frontend structure |
| CSS | Frontend styling |
| JavaScript | Client-side functionality |

## 📊 Dataset

The project uses a Diabetes Prediction Dataset containing **100,000 records**.

### Input Features

1. Gender
2. Age
3. Hypertension
4. Heart Disease
5. Smoking History
6. BMI (Body Mass Index)
7. HbA1c Level
8. Blood Glucose Level

### Target Variable

- `0` – Not Diabetic
- `1` – Diabetic

## 🤖 Machine Learning Model

**Algorithm:** Random Forest Classifier

The model development process includes:

1. Dataset loading.
2. Data preprocessing.
3. Exploratory Data Analysis (EDA).
4. Categorical feature encoding.
5. Training and testing data splitting.
6. Machine Learning model training.
7. Model evaluation.
8. Model saving using Joblib.

The trained model is stored in `Diabetes.pkl` and loaded by the Flask application to generate predictions.

## 📁 Project Structure

```text
Diabetes-Prediction-System/
│
├── app.py
├── Diabetes.pkl
├── requirements.txt
├── README.md
├── .gitignore
│
├── templates/
│   └── index.html
│
└── static/
    ├── doctor.png
    ├── style.css
    └── script.js
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Atchaya-Vijayakumar/Diabetes-Prediction-System.git
```

### 2. Navigate to the Project Directory

```bash
cd Diabetes-Prediction-System
```

### 3. Create a Virtual Environment

```bash
python -m venv .venv
```

### 4. Activate the Virtual Environment

For Windows PowerShell:

```powershell
.\.venv\Scripts\Activate.ps1
```

### 5. Install Dependencies

```bash
pip install -r requirements.txt
```

### 6. Run the Application

```bash
python app.py
```

### 7. Open in Browser

Visit:

```text
http://127.0.0.1:5000
```

## 🔍 How to Use

1. Open the application in your browser.
2. Enter the patient's health information.
3. Select gender, hypertension, heart disease, and smoking history.
4. Enter age, BMI, HbA1c level, and blood glucose level.
5. Click the **Predict** button.
6. View the prediction result and probability percentage.

## 📈 Future Improvements

- Integrate Explainable AI using SHAP.
- Compare multiple Machine Learning algorithms.
- Add interactive model performance visualizations.
- Improve prediction explanations.
- Add downloadable prediction reports.
- Implement an advanced healthcare analytics dashboard.

## ⚠️ Disclaimer

This project is developed for educational and Machine Learning demonstration purposes only.

The predictions are not medical diagnoses and should not replace professional medical advice or clinical testing.

## 👩‍💻 Author

**Atchaya V.**

AI & Data Science Graduate

Interested in Artificial Intelligence, Machine Learning, Deep Learning, and Generative AI.

