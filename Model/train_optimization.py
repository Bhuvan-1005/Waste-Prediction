"""
Waste Management Optimization Model Training
This model recommends optimal waste management strategies based on:
- Current waste generation level
- Available budget
- Current recycling rate
- Population density
- Available infrastructure
"""

import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.ensemble import RandomForestClassifier
import tensorflow as tf
from tensorflow import keras
from tensorflow.keras import layers
import joblib
import json

# Set random seeds for reproducibility
np.random.seed(42)
tf.random.set_seed(42)

# Generate synthetic optimization dataset
def generate_optimization_data(n_samples=5000):
    """
    Generate synthetic waste optimization data
    
    Features:
    - current_waste_level: 0-100 (current waste generation index)
    - budget: 10000-10000000 (available budget in USD)
    - recycling_rate: 0-100 (current recycling percentage)
    - population_density: 10-10000 (people per sq km)
    - infrastructure_score: 0-100 (current infrastructure quality)
    
    Target (Optimization Strategy):
    - 0: Focus on Recycling Programs
    - 1: Improve Collection Infrastructure
    - 2: Waste-to-Energy Solutions
    - 3: Composting and Organic Waste Management
    - 4: Landfill Optimization
    - 5: Comprehensive Multi-Strategy Approach
    """
    
    data = {
        'current_waste_level': np.random.uniform(10, 100, n_samples),
        'budget': np.random.uniform(10000, 10000000, n_samples),
        'recycling_rate': np.random.uniform(0, 100, n_samples),
        'population_density': np.random.uniform(10, 10000, n_samples),
        'infrastructure_score': np.random.uniform(0, 100, n_samples)
    }
    
    df = pd.DataFrame(data)
    
    # Define optimization strategy based on characteristics
    strategies = []
    
    for idx, row in df.iterrows():
        waste = row['current_waste_level']
        budget = row['budget']
        recycling = row['recycling_rate']
        density = row['population_density']
        infra = row['infrastructure_score']
        
        # Strategy decision logic
        if recycling < 30 and budget > 500000 and infra > 50:
            # Low recycling, good budget, good infrastructure -> Focus on Recycling
            strategy = 0
        elif infra < 40 and budget > 1000000:
            # Poor infrastructure, good budget -> Improve Infrastructure
            strategy = 1
        elif waste > 70 and budget > 2000000 and density > 1000:
            # High waste, good budget, high density -> Waste-to-Energy
            strategy = 2
        elif recycling > 60 and waste < 50 and infra > 60:
            # Good recycling, moderate waste -> Focus on Composting
            strategy = 3
        elif waste > 80 and budget < 500000:
            # Very high waste, low budget -> Landfill Optimization
            strategy = 4
        else:
            # Complex situations -> Multi-Strategy
            strategy = 5
        
        strategies.append(strategy)
    
    df['optimization_strategy'] = strategies
    
    return df

# Strategy descriptions
STRATEGY_DESCRIPTIONS = {
    0: {
        "name": "Focus on Recycling Programs",
        "description": "Implement comprehensive recycling programs with public education campaigns",
        "actions": [
            "Launch public awareness campaigns",
            "Install recycling bins in strategic locations",
            "Partner with recycling companies",
            "Implement sorting facilities"
        ],
        "expected_reduction": "20-35%",
        "timeframe": "6-12 months",
        "cost_efficiency": "High"
    },
    1: {
        "name": "Improve Collection Infrastructure",
        "description": "Upgrade waste collection systems and transportation infrastructure",
        "actions": [
            "Purchase modern collection vehicles",
            "Optimize collection routes",
            "Install smart bins with sensors",
            "Upgrade transfer stations"
        ],
        "expected_reduction": "15-25%",
        "timeframe": "12-18 months",
        "cost_efficiency": "Medium"
    },
    2: {
        "name": "Waste-to-Energy Solutions",
        "description": "Convert waste into renewable energy through incineration or gasification",
        "actions": [
            "Build waste-to-energy plants",
            "Implement gasification technology",
            "Generate electricity from waste",
            "Create district heating systems"
        ],
        "expected_reduction": "40-60%",
        "timeframe": "24-36 months",
        "cost_efficiency": "High (long-term)"
    },
    3: {
        "name": "Composting and Organic Waste Management",
        "description": "Focus on organic waste composting and agricultural applications",
        "actions": [
            "Set up community composting centers",
            "Distribute home composting bins",
            "Partner with local farms",
            "Create biogas from organic waste"
        ],
        "expected_reduction": "25-40%",
        "timeframe": "6-12 months",
        "cost_efficiency": "Very High"
    },
    4: {
        "name": "Landfill Optimization",
        "description": "Optimize landfill operations with modern techniques",
        "actions": [
            "Implement proper waste compaction",
            "Install methane capture systems",
            "Create leachate treatment facilities",
            "Plan future landfill expansion"
        ],
        "expected_reduction": "10-20%",
        "timeframe": "3-6 months",
        "cost_efficiency": "Low"
    },
    5: {
        "name": "Comprehensive Multi-Strategy Approach",
        "description": "Implement multiple strategies for maximum impact",
        "actions": [
            "Combine recycling and composting programs",
            "Upgrade infrastructure while implementing WtE",
            "Public-private partnerships",
            "Integrated waste management system"
        ],
        "expected_reduction": "45-70%",
        "timeframe": "18-36 months",
        "cost_efficiency": "Very High (long-term)"
    }
}

# Save strategy descriptions
with open('optimization_strategies.json', 'w') as f:
    json.dump(STRATEGY_DESCRIPTIONS, f, indent=2)

print("📊 Generating optimization dataset...")
df = generate_optimization_data(5000)

# Display data info
print(f"\n📈 Dataset shape: {df.shape}")
print(f"\n🎯 Strategy distribution:")
print(df['optimization_strategy'].value_counts().sort_index())
print(f"\n📋 Sample data:")
print(df.head())

# Save dataset
df.to_csv('waste_optimization.csv', index=False)
print("\n✅ Dataset saved to: waste_optimization.csv")

# Prepare features and target
X = df.drop('optimization_strategy', axis=1)
y = df['optimization_strategy']

# Split data
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42, stratify=y
)

# Scale features
scaler = StandardScaler()
X_train_scaled = scaler.fit_transform(X_train)
X_test_scaled = scaler.transform(X_test)

# Save scaler
joblib.dump(scaler, 'optimization_scaler.pkl')
print("\n✅ Scaler saved to: optimization_scaler.pkl")

# Build Neural Network Model
print("\n🧠 Building Neural Network model...")

model = keras.Sequential([
    layers.Dense(128, activation='relu', input_shape=(X_train_scaled.shape[1],)),
    layers.BatchNormalization(),
    layers.Dropout(0.3),
    
    layers.Dense(64, activation='relu'),
    layers.BatchNormalization(),
    layers.Dropout(0.3),
    
    layers.Dense(32, activation='relu'),
    layers.Dropout(0.2),
    
    layers.Dense(6, activation='softmax')  # 6 optimization strategies
])

model.compile(
    optimizer=keras.optimizers.Adam(learning_rate=0.001),
    loss='sparse_categorical_crossentropy',
    metrics=['accuracy']
)

print("\n📝 Model Architecture:")
model.summary()

# Train model
print("\n🚀 Training model...")
history = model.fit(
    X_train_scaled, y_train,
    validation_split=0.2,
    epochs=50,
    batch_size=32,
    verbose=1,
    callbacks=[
        keras.callbacks.EarlyStopping(
            monitor='val_loss',
            patience=10,
            restore_best_weights=True
        ),
        keras.callbacks.ReduceLROnPlateau(
            monitor='val_loss',
            factor=0.5,
            patience=5,
            min_lr=0.00001
        )
    ]
)

# Evaluate model
print("\n📊 Evaluating model...")
test_loss, test_accuracy = model.evaluate(X_test_scaled, y_test, verbose=0)
print(f"\n✅ Test Accuracy: {test_accuracy*100:.2f}%")
print(f"✅ Test Loss: {test_loss:.4f}")

# Make predictions
y_pred = model.predict(X_test_scaled, verbose=0)
y_pred_classes = np.argmax(y_pred, axis=1)

# Classification report
from sklearn.metrics import classification_report, confusion_matrix

print("\n📋 Classification Report:")
print(classification_report(y_test, y_pred_classes, 
                          target_names=[f"Strategy {i}" for i in range(6)]))

print("\n🎯 Confusion Matrix:")
print(confusion_matrix(y_test, y_pred_classes))

# Save model
model.save('optimization_model.h5')
print("\n✅ Model saved to: optimization_model.h5")

# Test prediction
print("\n🧪 Testing prediction with sample data...")
sample_data = pd.DataFrame({
    'current_waste_level': [75.0],
    'budget': [5000000.0],
    'recycling_rate': [25.0],
    'population_density': [2500.0],
    'infrastructure_score': [60.0]
})

sample_scaled = scaler.transform(sample_data)
prediction = model.predict(sample_scaled, verbose=0)
predicted_strategy = np.argmax(prediction[0])

print(f"\n🎯 Sample Input:")
print(sample_data)
print(f"\n✅ Predicted Strategy: {predicted_strategy}")
print(f"📊 Strategy: {STRATEGY_DESCRIPTIONS[predicted_strategy]['name']}")
print(f"📝 Description: {STRATEGY_DESCRIPTIONS[predicted_strategy]['description']}")

print("\n" + "="*60)
print("🎉 OPTIMIZATION MODEL TRAINING COMPLETED!")
print("="*60)
print("\nFiles created:")
print("  ✅ waste_optimization.csv - Dataset")
print("  ✅ optimization_model.h5 - Trained model")
print("  ✅ optimization_scaler.pkl - Feature scaler")
print("  ✅ optimization_strategies.json - Strategy descriptions")
print(f"\n📊 Model Accuracy: {test_accuracy*100:.2f}%")
print("="*60)
