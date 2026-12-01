from flask import Flask, render_template, request
import pandas as pd
import joblib

app = Flask(__name__)

# Load model
model = joblib.load("Diabetes.pkl")

# Smoking history encoding
smoking_map = {
    "No Info": 0,
    "current": 1,
    "ever": 2,
    "former": 3,
    "never": 4,
    "not current": 5
}


@app.route("/")
def home():
    return render_template(
        "index.html",
        prediction=None,
        probability=None,
        message=None,
        color=None
    )


@app.route("/predict", methods=["POST"])
def predict():

    try:
        gender = request.form["gender"]
        age = float(request.form["age"])
        hypertension = request.form["hypertension"]
        heart = request.form["heart"]
        smoking = request.form["smoking"]
        bmi = float(request.form["bmi"])
        hba1c = float(request.form["hba1c"])
        glucose = float(request.form["glucose"])

        gender = 1 if gender == "Male" else 0
        hypertension = 1 if hypertension == "Yes" else 0
        heart = 1 if heart == "Yes" else 0
        smoking = smoking_map[smoking]

        df = pd.DataFrame([[
            gender,
            age,
            hypertension,
            heart,
            smoking,
            bmi,
            hba1c,
            glucose
        ]], columns=[
            "gender",
            "age",
            "hypertension",
            "heart_disease",
            "smoking_history",
            "bmi",
            "HbA1c_level",
            "blood_glucose_level"
        ])

        prediction = model.predict(df)[0]
        probability = model.predict_proba(df)[0][1] * 100

        if prediction == 1:
            result = "Diabetic"
            message = "⚠️ High Risk of Diabetes"
            color = "danger"
        else:
            result = "Not Diabetic"
            message = "✅ Low Risk of Diabetes"
            color = "success"

        return render_template(
            "index.html",
            prediction=result,
            probability=round(probability, 2),
            message=message,
            color=color
        )

    except Exception as e:
        return render_template(
            "index.html",
            prediction="Error",
            probability=0,
            message=str(e),
            color="warning"
        )


if __name__ == "__main__":
    app.run(debug=False, use_reloader=False)