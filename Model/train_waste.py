import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
import tensorflow as tf  # type: ignore
import joblib

from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler, LabelEncoder
from imblearn.over_sampling import RandomOverSampler
from tensorflow.keras.callbacks import EarlyStopping  # type: ignore

# ---- 1) Load data ----
df = pd.read_csv('waste.csv')
print("Dataset shape:", df.shape)
print("Original waste_level distribution:")
print(df['waste_level'].value_counts())

# ---- 2) Prepare X and y ----
X = df.drop(columns=['waste_level']).values
y = df['waste_level'].values

# ---- 3) Convert labels to one-hot encoding ----
from tensorflow.keras.utils import to_categorical  # type: ignore
y_categorical = to_categorical(y, num_classes=3)

# ---- 4) Split the data ----
X_train, X_temp, y_train, y_temp = train_test_split(X, y_categorical, test_size=0.4, random_state=0, stratify=y)
X_val, X_test, y_val, y_test = train_test_split(X_temp, y_temp, test_size=0.5, random_state=0, stratify=np.argmax(y_temp, axis=1))

# ---- 5) Oversample training data ----
over = RandomOverSampler(random_state=0)
X_train_res, y_train_res_indices = over.fit_resample(X_train, np.argmax(y_train, axis=1))
y_train_res = to_categorical(y_train_res_indices, num_classes=3)

# ---- 6) Scale features ----
scaler = StandardScaler()
X_train_res = scaler.fit_transform(X_train_res)
X_val = scaler.transform(X_val)
X_test = scaler.transform(X_test)

# ---- 7) Build model for 3-class classification ----
model = tf.keras.Sequential([
    tf.keras.layers.Dense(32, activation='relu', input_shape=(X_train_res.shape[1],)),
    tf.keras.layers.Dropout(0.2),
    tf.keras.layers.Dense(24, activation='relu'),
    tf.keras.layers.Dropout(0.2),
    tf.keras.layers.Dense(16, activation='relu'),
    tf.keras.layers.Dense(3, activation='softmax')  # 3 output classes
])

model.compile(
    optimizer=tf.keras.optimizers.Adam(learning_rate=0.001),
    loss=tf.keras.losses.CategoricalCrossentropy(),
    metrics=['accuracy']
)

model.summary()

# ---- 8) Add early stopping ----
early = tf.keras.callbacks.EarlyStopping(monitor='val_loss', patience=20, restore_best_weights=True)

# ---- 9) Train the model ----
print("\n🧠 Training the 3-class waste model...\n")
history = model.fit(
    X_train_res, y_train_res,
    validation_data=(X_val, y_val),
    epochs=300,
    batch_size=16,
    callbacks=[early],
    verbose=2
)

# ---- ✅ 10) Show final accuracies ----
train_acc = history.history['accuracy'][-1]
val_acc = history.history['val_accuracy'][-1]

print(f"\n✅ Training accuracy: {train_acc*100:.2f}%")
print(f"✅ Validation accuracy: {val_acc*100:.2f}%")

# ---- 11) Evaluate on test data ----
test_loss, test_acc = model.evaluate(X_test, y_test, verbose=0)
print(f"✅ Test accuracy: {test_acc*100:.2f}%")

# ---- 12) Predictions ----
probs = model.predict(X_test)
preds = np.argmax(probs, axis=1)
true_labels = np.argmax(y_test, axis=1)

print("\nFirst 10 predictions (0=Low, 1=Medium, 2=High):")
class_names = ['Low', 'Medium', 'High']
for i in range(min(10, len(preds))):
    pred_class = class_names[preds[i]]
    true_class = class_names[true_labels[i]]
    prob_str = f"[{probs[i][0]:.3f}, {probs[i][1]:.3f}, {probs[i][2]:.3f}]"
    print(f"Sample {i+1}: Predicted={pred_class}, True={true_class}, Probabilities={prob_str}")

# ---- 13) Confusion Matrix ----
from sklearn.metrics import confusion_matrix, classification_report
print("\n📊 Confusion Matrix:")
cm = confusion_matrix(true_labels, preds)
print("Predicted: Low, Medium, High")
print("Actual:")
for i, row in enumerate(cm):
    print(f"  {class_names[i]}: {row}")

print("\n📈 Classification Report:")
print(classification_report(true_labels, preds, target_names=class_names))
print("\n💾 Saving 3-class waste model and scaler...")
model.save('waste_model.h5')
joblib.dump(scaler, 'waste_scaler.pkl')