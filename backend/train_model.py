"""
KisanAI — Crop Disease Detection Model Training
Uses PlantVillage + Rice Leaf Diseases datasets
Trains EfficientNetV2-B0 for real-time inference
"""

import os
import sys
import json
import shutil
import numpy as np

# Check dependencies
try:
    import tensorflow as tf
    from tensorflow import keras
    from tensorflow.keras import layers
    print(f"✅ TensorFlow {tf.__version__} loaded")
    print(f"   GPU: {tf.config.list_physical_devices('GPU')}")
except ImportError:
    print("❌ TensorFlow not installed. Installing...")
    os.system(f"{sys.executable} -m pip install tensorflow")
    import tensorflow as tf
    from tensorflow import keras
    from tensorflow.keras import layers

# ===== CONFIG =====
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
PROJECT_DIR = os.path.dirname(BASE_DIR)
PLANTVILLAGE_DIR = os.path.join(PROJECT_DIR, "plantvillage dataset", "color")
RICE_DIR = os.path.join(PROJECT_DIR, "rice_leaf_diseases")
MODEL_DIR = os.path.join(BASE_DIR, "models")
os.makedirs(MODEL_DIR, exist_ok=True)

IMG_SIZE = 224
BATCH_SIZE = 32
EPOCHS = 15
LEARNING_RATE = 0.001

# ===== STEP 1: Prepare Combined Dataset =====
print("\n" + "="*60)
print("STEP 1: Preparing combined dataset...")
print("="*60)

COMBINED_DIR = os.path.join(PROJECT_DIR, "combined_dataset")
os.makedirs(COMBINED_DIR, exist_ok=True)

# Copy PlantVillage classes
if os.path.exists(PLANTVILLAGE_DIR):
    for cls in os.listdir(PLANTVILLAGE_DIR):
        src = os.path.join(PLANTVILLAGE_DIR, cls)
        dst = os.path.join(COMBINED_DIR, cls)
        if os.path.isdir(src) and not os.path.exists(dst):
            print(f"  Copying: {cls} (This may take a moment...)")
            shutil.copytree(src, dst)

# Copy Rice disease classes
if os.path.exists(RICE_DIR):
    for cls in os.listdir(RICE_DIR):
        src = os.path.join(RICE_DIR, cls)
        safe_name = f"Rice___{cls.replace(' ', '_')}"
        dst = os.path.join(COMBINED_DIR, safe_name)
        if os.path.isdir(src) and not os.path.exists(dst):
            print(f"  Copying: {safe_name} (This may take a moment...)")
            shutil.copytree(src, dst)

# Count classes
all_classes = sorted([d for d in os.listdir(COMBINED_DIR) 
                      if os.path.isdir(os.path.join(COMBINED_DIR, d))])
NUM_CLASSES = len(all_classes)
print(f"\n✅ Total classes: {NUM_CLASSES}")
for i, cls in enumerate(all_classes):
    count = len(os.listdir(os.path.join(COMBINED_DIR, cls)))
    print(f"   {i+1:2d}. {cls}: {count} images")

# Save class mapping
class_map = {i: name for i, name in enumerate(all_classes)}
with open(os.path.join(MODEL_DIR, "class_map.json"), "w") as f:
    json.dump(class_map, f, indent=2)
print(f"\n💾 Class map saved to models/class_map.json")

# ===== STEP 2: Create Data Pipeline =====
print("\n" + "="*60)
print("STEP 2: Building data pipeline...")
print("="*60)

# Training dataset with augmentation
train_ds = keras.utils.image_dataset_from_directory(
    COMBINED_DIR,
    validation_split=0.2,
    subset="training",
    seed=42,
    image_size=(IMG_SIZE, IMG_SIZE),
    batch_size=BATCH_SIZE,
    label_mode="int"
)

# Validation dataset
val_ds = keras.utils.image_dataset_from_directory(
    COMBINED_DIR,
    validation_split=0.2,
    subset="validation",
    seed=42,
    image_size=(IMG_SIZE, IMG_SIZE),
    batch_size=BATCH_SIZE,
    label_mode="int"
)

# Performance optimization (Memory-safe for Windows)
AUTOTUNE = tf.data.AUTOTUNE
train_ds = train_ds.shuffle(300).prefetch(buffer_size=AUTOTUNE)
val_ds = val_ds.prefetch(buffer_size=AUTOTUNE)

print(f"✅ Train batches: {len(train_ds)}, Val batches: {len(val_ds)}")

# ===== STEP 3: Build Model =====
print("\n" + "="*60)
print("STEP 3: Building EfficientNetV2-B0 model...")
print("="*60)

# Data augmentation layer
data_augmentation = keras.Sequential([
    layers.RandomFlip("horizontal_and_vertical"),
    layers.RandomRotation(0.3),
    layers.RandomZoom(0.2),
    layers.RandomContrast(0.2),
])

# Build model with transfer learning
base_model = keras.applications.EfficientNetV2B0(
    include_top=False,
    weights="imagenet",
    input_shape=(IMG_SIZE, IMG_SIZE, 3)
)

# Freeze base initially
base_model.trainable = False

model = keras.Sequential([
    layers.InputLayer(input_shape=(IMG_SIZE, IMG_SIZE, 3)),
    # Rescale to [0, 1] then to EfficientNet expected range
    layers.Rescaling(1./255),
    data_augmentation,
    base_model,
    layers.GlobalAveragePooling2D(),
    layers.BatchNormalization(),
    layers.Dropout(0.3),
    layers.Dense(256, activation='relu'),
    layers.BatchNormalization(),
    layers.Dropout(0.2),
    layers.Dense(NUM_CLASSES, activation='softmax')
])

model.compile(
    optimizer=keras.optimizers.Adam(learning_rate=LEARNING_RATE),
    loss='sparse_categorical_crossentropy',
    metrics=['accuracy']
)

model.summary()

# ===== STEP 4: Train =====
print("\n" + "="*60)
print("STEP 4: Training model...")
print("="*60)

callbacks = [
    keras.callbacks.EarlyStopping(
        monitor='val_accuracy', patience=5, restore_best_weights=True
    ),
    keras.callbacks.ReduceLROnPlateau(
        monitor='val_loss', factor=0.5, patience=2, min_lr=1e-6
    ),
    keras.callbacks.ModelCheckpoint(
        os.path.join(MODEL_DIR, "best_model.keras"),
        monitor='val_accuracy', save_best_only=True
    )
]

print(f"🚀 Starting training: {EPOCHS} epochs, {NUM_CLASSES} classes")
history = model.fit(
    train_ds,
    validation_data=val_ds,
    epochs=EPOCHS,
    callbacks=callbacks
)

# ===== STEP 5: Fine-tune (unfreeze top layers) =====
print("\n" + "="*60)
print("STEP 5: Fine-tuning top layers...")
print("="*60)

base_model.trainable = True
# Freeze all except last 20 layers
for layer in base_model.layers[:-20]:
    layer.trainable = False

model.compile(
    optimizer=keras.optimizers.Adam(learning_rate=LEARNING_RATE / 10),
    loss='sparse_categorical_crossentropy',
    metrics=['accuracy']
)

history_fine = model.fit(
    train_ds,
    validation_data=val_ds,
    epochs=10,
    callbacks=callbacks
)

# ===== STEP 6: Save Model =====
print("\n" + "="*60)
print("STEP 6: Saving model...")
print("="*60)

# Save as Keras model
model.save(os.path.join(MODEL_DIR, "kisanai_model.keras"))
print(f"✅ Keras model saved: models/kisanai_model.keras")

# Save as TFLite for mobile/edge
converter = tf.lite.TFLiteConverter.from_keras_model(model)
converter.optimizations = [tf.lite.Optimize.DEFAULT]
tflite_model = converter.convert()

tflite_path = os.path.join(MODEL_DIR, "kisanai_model.tflite")
with open(tflite_path, "wb") as f:
    f.write(tflite_model)
print(f"✅ TFLite model saved: models/kisanai_model.tflite ({len(tflite_model)/1024/1024:.1f} MB)")

# Save training history
final_acc = history_fine.history['accuracy'][-1]
final_val_acc = history_fine.history['val_accuracy'][-1]
results = {
    "classes": NUM_CLASSES,
    "class_names": all_classes,
    "final_train_accuracy": round(float(final_acc), 4),
    "final_val_accuracy": round(float(final_val_acc), 4),
    "img_size": IMG_SIZE,
    "model_file": "kisanai_model.keras",
    "tflite_file": "kisanai_model.tflite"
}
with open(os.path.join(MODEL_DIR, "training_results.json"), "w") as f:
    json.dump(results, f, indent=2)

print(f"\n{'='*60}")
print(f"🎉 TRAINING COMPLETE!")
print(f"{'='*60}")
print(f"   Classes: {NUM_CLASSES}")
print(f"   Train Accuracy: {final_acc:.2%}")
print(f"   Val Accuracy: {final_val_acc:.2%}")
print(f"   Model: models/kisanai_model.keras")
print(f"   TFLite: models/kisanai_model.tflite")
print(f"{'='*60}")
