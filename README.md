# 🌍 Waste Management System

An AI-powered waste management platform with dual functionality for predicting waste generation and optimizing waste management strategies.

![React](https://img.shields.io/badge/React-19.1.1-blue)
![Python](https://img.shields.io/badge/Python-3.13+-green)
![TensorFlow](https://img.shields.io/badge/TensorFlow-2.20.0-orange)
![License](https://img.shields.io/badge/License-MIT-yellow)

## 🎯 Features

### 1. **Waste Generation Prediction** 🎯

- Predict future waste generation levels based on demographic and economic factors
- **Model Accuracy**: 85.2%
- **Input Parameters**: Population, GDP per capita, Urbanization rate, Industrial activity
- **Output**: Classification into Low/Medium/High waste generation with confidence scores

### 2. **Waste Management Optimization** 💡

- Get AI-powered recommendations for optimal waste management strategies
- **Model Accuracy**: 94.0%
- **Input Parameters**: Current waste level, Budget, Recycling rate, Population density, Infrastructure score
- **Output**: Customized strategy from 6 specialized optimization approaches with detailed action plans

### 3. **Stunning User Interface** ✨

- Glass morphism design with smooth animations
- Responsive layout for all devices
- Interactive forms with real-time validation
- Beautiful gradient effects and color-coded systems

## 🧠 Machine Learning Models

### Prediction Model

- **Architecture**: Neural Network (3 hidden layers)
- **Training Data**: 5,000 synthetic samples
- **Accuracy**: 85.2%
- **Classes**: Low, Medium, High waste generation

### Optimization Model

- **Architecture**: Neural Network with Batch Normalization + Dropout
- **Training Data**: 5,000 synthetic samples
- **Accuracy**: 94.0%
- **Strategies**: 6 optimization approaches
  - Focus on Recycling Programs
  - Improve Collection Infrastructure
  - Waste-to-Energy Solutions
  - Composting & Organic Waste Management
  - Landfill Optimization
  - Multi-Strategy Approach

## 📁 Project Structure

```
WastePredict/
├── backend/                  # Flask API server
│   ├── main.py              # Main API with endpoints
│   ├── requirements.txt     # Python dependencies
│   ├── waste_model.h5       # Prediction model
│   ├── waste_scaler.pkl     # Prediction feature scaler
│   ├── optimization_model.h5       # Optimization model
│   ├── optimization_scaler.pkl     # Optimization feature scaler
│   └── optimization_strategies.json # Strategy descriptions
│
├── frontend/                 # React frontend
│   ├── src/
│   │   ├── components/      # React components
│   │   │   ├── Navbar.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── Hero.tsx
│   │   │   ├── PredictionForm.tsx
│   │   │   └── OptimizationForm.tsx
│   │   ├── pages/           # Page components
│   │   │   ├── LandingPage.tsx
│   │   │   ├── PredictionPage.tsx
│   │   │   └── OptimizationPage.tsx
│   │   ├── App.tsx          # Main app component
│   │   └── index.css        # Custom styles with animations
│   ├── package.json
│   └── vite.config.ts
│
└── Model/                    # ML training scripts
    ├── train_waste.py       # Prediction model training
    ├── train_optimization.py # Optimization model training
    ├── waste.csv            # Prediction training data
    └── waste_optimization.csv # Optimization training data
```

## 🚀 Installation & Setup

### Prerequisites

- **Python**: 3.13 or higher
- **Node.js**: 18.x or higher
- **npm**: 9.x or higher

### 1. Clone the Repository

```bash
git clone https://github.com/Bhuvan-1005/Waste-Prediction.git
cd Waste-Prediction
```

### 2. Backend Setup

#### For Windows PowerShell:

```powershell
cd backend
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
python main.py
```

#### For Linux/Mac:

```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python main.py
```

The backend server will start at **http://localhost:8000**

### 3. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

The frontend will start at **http://localhost:5173**

## 🎮 Usage

### Waste Prediction

1. Navigate to **http://localhost:5173/prediction**
2. Enter the following parameters:
   - **Population** (in millions)
   - **GDP per capita** (in USD)
   - **Urbanization rate** (0-100%)
   - **Industrial activity** (0-100%)
3. Click **"Predict Waste Generation"**
4. View the prediction result with confidence scores

### Waste Optimization

1. Navigate to **http://localhost:5173/optimization**
2. Enter the following parameters:
   - **Current Waste Level** (0-100 scale)
   - **Budget** (in USD)
   - **Recycling Rate** (0-100%)
   - **Population Density** (people per km²)
   - **Infrastructure Score** (0-100 scale)
3. Click **"Get Optimization Strategy"**
4. View the recommended strategy with:
   - Detailed action plan
   - Expected waste reduction
   - Implementation timeframe
   - Cost efficiency rating

## 🔌 API Endpoints

### Backend API (Port 8000)

#### 1. Health Check

```http
GET /health
```

**Response:**

```json
{
  "status": "healthy",
  "message": "Waste Management API is running"
}
```

#### 2. Waste Prediction

```http
POST /predict
Content-Type: application/json

{
  "population": 10.0,
  "gdp": 45000.0,
  "urbanization": 75.0,
  "industrialActivity": 60.0
}
```

**Response:**

```json
{
  "prediction": "Low",
  "confidence": 85.5,
  "probabilities": {
    "low": 85.5,
    "medium": 10.2,
    "high": 4.3
  }
}
```

#### 3. Waste Optimization

```http
POST /optimize
Content-Type: application/json

{
  "currentWasteLevel": 75.0,
  "budget": 5000000.0,
  "recyclingRate": 25.0,
  "populationDensity": 2500.0,
  "infrastructureScore": 60.0
}
```

**Response:**

```json
{
  "strategy": "Focus on Recycling Programs",
  "description": "Implement comprehensive recycling programs...",
  "actions": [
    "Set up community recycling centers",
    "Launch public awareness campaigns",
    "Provide incentives for recycling",
    "Partner with recycling companies"
  ],
  "expectedReduction": "20-35%",
  "timeframe": "6-12 months",
  "costEfficiency": "High",
  "confidence": 92.5
}
```

## 🛠️ Technology Stack

### Frontend

- **React** 19.1.1 - UI library
- **TypeScript** 5.9.3 - Type safety
- **Vite** 7.1.14 - Build tool
- **Tailwind CSS** 4.1.14 - Styling
- **React Router** 7.9.4 - Routing
- **Lucide React** - Icons
- **React Hot Toast** - Notifications

### Backend

- **Flask** 3.0.0 - Web framework
- **Flask-CORS** - Cross-origin support
- **TensorFlow** 2.20.0 - Deep learning
- **Scikit-learn** 1.7.2 - ML utilities
- **NumPy** 2.2.4 - Numerical computing
- **Pandas** 2.3.2 - Data manipulation

### Machine Learning

- **Neural Networks** - Sequential models with Keras
- **Batch Normalization** - Training stability
- **Dropout** - Regularization
- **StandardScaler** - Feature preprocessing
- **Early Stopping** - Prevent overfitting

## 📊 Model Performance

### Prediction Model

| Metric           | Value |
| ---------------- | ----- |
| Accuracy         | 85.2% |
| Classes          | 3     |
| Training Samples | 5,000 |
| Features         | 4     |

### Optimization Model

| Metric            | Value |
| ----------------- | ----- |
| Accuracy          | 94.0% |
| Classes           | 6     |
| Training Samples  | 5,000 |
| Features          | 5     |
| Weighted F1-Score | 0.94  |

## 🎨 UI Features

- ✨ **Glass Morphism Effects** - Frosted glass design
- 🌈 **Gradient Backgrounds** - Beautiful color transitions
- 💫 **Smooth Animations** - Floating blobs, fade effects
- 📱 **Responsive Design** - Works on all devices
- 🎯 **Color-Coded System** - Easy visual identification
- ⚡ **Fast Loading** - Optimized performance
- 🔔 **Toast Notifications** - Real-time feedback

## 🧪 Training Models

To retrain the models with your own data:

### Prediction Model

```bash
cd Model
python train_waste.py
```

### Optimization Model

```bash
cd Model
python train_optimization.py
```

The trained models will be saved in the `Model/` directory and need to be copied to the `backend/` directory.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👥 Authors

- **Bhuvan** - [GitHub](https://github.com/Bhuvan-1005)

## 🙏 Acknowledgments

- TensorFlow team for the amazing deep learning framework
- React team for the powerful UI library
- Tailwind CSS for the utility-first styling approach
- The open-source community for inspiration and support

## 📞 Support

If you encounter any issues or have questions, please:

1. Check the existing issues on GitHub
2. Create a new issue with detailed information
3. Contact the maintainer

## 🌟 Show Your Support

Give a ⭐️ if this project helped you!

---

**Made with ❤️ for a sustainable future** 🌍♻️
