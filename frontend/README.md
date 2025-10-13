# Waste Generation Predictor

A machine learning web application for predicting waste generation levels based on demographic and economic factors.

## Features

- **AI-Powered Predictions**: Uses TensorFlow neural network to predict waste generation levels (Low, Medium, High)
- **Real-time Analysis**: Instant predictions with response times under 100ms
- **Modern UI**: Built with React, TypeScript, and Tailwind CSS
- **Responsive Design**: Works on desktop and mobile devices

## Tech Stack

### Frontend

- React 19 with TypeScript
- Vite for build tooling
- Tailwind CSS for styling
- React Router for navigation
- React Hot Toast for notifications

### Backend

- Python Flask API
- TensorFlow for ML model
- Scikit-learn for preprocessing
- Joblib for model serialization

### Model

- Neural network with 3 dense layers
- 99% test accuracy on synthetic dataset
- Features: Population, GDP per capita, Urbanization rate, Industrial activity index

## Installation

### Prerequisites

- Node.js 18+
- Python 3.8+
- npm or yarn

### Setup

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd WastePredict
   ```

2. **Frontend Setup**

   ```bash
   npm install
   npm run dev
   ```

3. **Backend Setup**

   ```bash
   cd backend
   pip install -r requirements.txt
   python main.py
   ```

4. **Model Training** (optional)
   ```bash
   cd Model
   pip install -r requirements.txt
   python train_waste.py
   ```

## Usage

1. Open http://localhost:5173 in your browser
2. Navigate to the Prediction page
3. Enter demographic and economic data:
   - Population (in millions)
   - GDP per capita (in USD)
   - Urbanization rate (%)
   - Industrial activity index (0-100)
4. Click "Predict Waste Generation" to get results

## API Endpoints

- `GET /` - Health check
- `GET /health` - Health status
- `POST /predict` - Waste generation prediction

### Prediction Request

```json
{
  "population": 10.5,
  "gdp": 45000,
  "urbanization": 75.5,
  "industrialActivity": 60.0
}
```

### Prediction Response

```json
{
  "risk": "medium",
  "message": "Medium Waste Generation - Moderate management needed",
  "probabilities": {
    "low": 0.15,
    "medium": 0.65,
    "high": 0.2
  },
  "predicted_class": 1,
  "model_accuracy": 85.2,
  "response_time_ms": 45.2
}
```

## Model Details

- **Architecture**: 32-24-16-3 dense layers with dropout
- **Activation**: ReLU for hidden, Softmax for output
- **Optimizer**: Adam (lr=0.001)
- **Loss**: Categorical Crossentropy
- **Training**: 100 epochs with early stopping
- **Accuracy**: 99% on test set

## Dataset

Synthetic dataset with 1000 samples featuring:

- Population: 1-50 million
- GDP per capita: $1,000-$100,000
- Urbanization: 10-100%
- Industrial activity: 0-100 index

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## License

MIT License - see LICENSE file for details
