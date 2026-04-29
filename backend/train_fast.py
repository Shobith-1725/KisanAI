"""
KisanAI — FAST Model Training (~45 min on CPU)
Optimized: MobileNetV2, 128px, 150 imgs/class, 8 epochs
"""

import os, sys, json, shutil, random
import numpy as np

print("⏳ Loading TensorFlow (this takes ~30 seconds)...")
import tensorflow as tf
from tensorflow import keras
from tensorflow.keras import layers
print(f"✅ TensorFlow {tf.__version__} loaded (GPU: {tf.config.list_physical_devices('GPU')})")

# ===== CONFIG =====
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
PROJECT_DIR = os.path.dirname(BASE_DIR)
PLANTVILLAGE_DIR = os.path.join(PROJECT_DIR, "plantvillage dataset", "color")
RICE_DIR = os.path.join(PROJECT_DIR, "rice_leaf_diseases")
MODEL_DIR = os.path.join(BASE_DIR, "models")
FAST_DATA = os.path.join(PROJECT_DIR, "fast_dataset")
os.makedirs(MODEL_DIR, exist_ok=True)

IMG_SIZE = 128          # Smaller = faster
BATCH_SIZE = 32
EPOCHS = 8             # Fewer epochs
MAX_PER_CLASS = 150    # Limit images per class

# ===== STEP 1: Build fast dataset (150 imgs per class) =====
print(f"\n{'='*50}")
print("STEP 1: Building fast dataset (max {MAX_PER_CLASS} per class)...")
print(f"{'='*50}")

if os.path.exists(FAST_DATA):
    print("  Fast dataset already exists, reusing it.")
else:
    os.makedirs(FAST_DATA)

    # PlantVillage
    if os.path.exists(PLANTVILLAGE_DIR):
        for cls in sorted(os.listdir(PLANTVILLAGE_DIR)):
            src = os.path.join(PLANTVILLAGE_DIR, cls)
            if not os.path.isdir(src):
                continue
            dst = os.path.join(FAST_DATA, cls)
            os.makedirs(dst, exist_ok=True)
            imgs = [f for f in os.listdir(src) if f.lower().endswith(('.jpg','.jpeg','.png'))]
            selected = random.sample(imgs, min(MAX_PER_CLASS, len(imgs)))
            for img in selected:
                shutil.copy2(os.path.join(src, img), os.path.join(dst, img))
            print(f"  ✓ {cls}: {len(selected)} images")

    # Rice diseases
    if os.path.exists(RICE_DIR):
        for cls in sorted(os.listdir(RICE_DIR)):
            src = os.path.join(RICE_DIR, cls)
            if not os.path.isdir(src):
                continue
            safe = f"Rice___{cls.replace(' ', '_')}"
            dst = os.path.join(FAST_DATA, safe)
            os.makedirs(dst, exist_ok=True)
            imgs = [f for f in os.listdir(src) if f.lower().endswith(('.jpg','.jpeg','.png'))]
            selected = random.sample(imgs, min(MAX_PER_CLASS, len(imgs)))
            for img in selected:
                shutil.copy2(os.path.join(src, img), os.path.join(dst, img))
            print(f"  ✓ {safe}: {len(selected)} images")

# Count
all_classes = sorted([d for d in os.listdir(FAST_DATA) if os.path.isdir(os.path.join(FAST_DATA, d))])
NUM_CLASSES = len(all_classes)
total_imgs = sum(len(os.listdir(os.path.join(FAST_DATA, c))) for c in all_classes)
print(f"\n✅ {NUM_CLASSES} classes, {total_imgs} total images")

# Save class map
class_map = {i: name for i, name in enumerate(all_classes)}
with open(os.path.join(MODEL_DIR, "class_map.json"), "w") as f:
    json.dump(class_map, f, indent=2)

# ===== STEP 2: Data Pipeline =====
print(f"\n{'='*50}")
print("STEP 2: Building data pipeline...")
print(f"{'='*50}")

train_ds = keras.utils.image_dataset_from_directory(
    FAST_DATA, validation_split=0.2, subset="training", seed=42,
    image_size=(IMG_SIZE, IMG_SIZE), batch_size=BATCH_SIZE, label_mode="int"
)
val_ds = keras.utils.image_dataset_from_directory(
    FAST_DATA, validation_split=0.2, subset="validation", seed=42,
    image_size=(IMG_SIZE, IMG_SIZE), batch_size=BATCH_SIZE, label_mode="int"
)

AUTOTUNE = tf.data.AUTOTUNE
train_ds = train_ds.shuffle(200).prefetch(AUTOTUNE)
val_ds = val_ds.prefetch(AUTOTUNE)
print(f"✅ Train: {len(train_ds)} batches, Val: {len(val_ds)} batches")

# ===== STEP 3: Build Model (MobileNetV2 - fast!) =====
print(f"\n{'='*50}")
print("STEP 3: Building MobileNetV2 model...")
print(f"{'='*50}")

aug = keras.Sequential([
    layers.RandomFlip("horizontal"),
    layers.RandomRotation(0.2),
    layers.RandomZoom(0.15),
])

base = keras.applications.MobileNetV2(
    include_top=False, weights="imagenet",
    input_shape=(IMG_SIZE, IMG_SIZE, 3)
)
base.trainable = False

model = keras.Sequential([
    layers.InputLayer(input_shape=(IMG_SIZE, IMG_SIZE, 3)),
    layers.Rescaling(1./255),
    aug,
    base,
    layers.GlobalAveragePooling2D(),
    layers.Dropout(0.3),
    layers.Dense(256, activation='relu'),
    layers.Dropout(0.2),
    layers.Dense(NUM_CLASSES, activation='softmax')
])

model.compile(
    optimizer=keras.optimizers.Adam(0.001),
    loss='sparse_categorical_crossentropy',
    metrics=['accuracy']
)
model.summary()

# ===== STEP 4: Train =====
print(f"\n{'='*50}")
print(f"STEP 4: Training {EPOCHS} epochs...")
print(f"{'='*50}")

cbs = [
    keras.callbacks.EarlyStopping(monitor='val_accuracy', patience=4, restore_best_weights=True),
    keras.callbacks.ReduceLROnPlateau(monitor='val_loss', factor=0.5, patience=2),
    keras.callbacks.ModelCheckpoint(
        os.path.join(MODEL_DIR, "best_model.keras"),
        monitor='val_accuracy', save_best_only=True
    )
]

history = model.fit(train_ds, validation_data=val_ds, epochs=EPOCHS, callbacks=cbs)

# ===== STEP 5: Quick fine-tune (3 epochs) =====
print(f"\n{'='*50}")
print("STEP 5: Fine-tuning (3 epochs)...")
print(f"{'='*50}")

for layer in base.layers[-30:]:
    layer.trainable = True

model.compile(
    optimizer=keras.optimizers.Adam(0.0001),
    loss='sparse_categorical_crossentropy',
    metrics=['accuracy']
)
history2 = model.fit(train_ds, validation_data=val_ds, epochs=3, callbacks=cbs)

# ===== STEP 6: Save =====
print(f"\n{'='*50}")
print("STEP 6: Saving model...")
print(f"{'='*50}")

model.save(os.path.join(MODEL_DIR, "kisanai_model.keras"))

converter = tf.lite.TFLiteConverter.from_keras_model(model)
converter.optimizations = [tf.lite.Optimize.DEFAULT]
tflite = converter.convert()
tflite_path = os.path.join(MODEL_DIR, "kisanai_model.tflite")
with open(tflite_path, "wb") as f:
    f.write(tflite)

acc = history2.history['val_accuracy'][-1]
results = {
    "classes": NUM_CLASSES, "class_names": all_classes,
    "val_accuracy": round(float(acc), 4),
    "img_size": IMG_SIZE,
    "model_file": "kisanai_model.keras",
    "tflite_file": "kisanai_model.tflite"
}
with open(os.path.join(MODEL_DIR, "training_results.json"), "w") as f:
    json.dump(results, f, indent=2)

print(f"\n{'='*50}")
print(f"🎉 TRAINING COMPLETE!")
print(f"{'='*50}")
print(f"   Classes:      {NUM_CLASSES}")
print(f"   Val Accuracy: {acc:.2%}")
print(f"   Model:        models/kisanai_model.keras")
print(f"   TFLite:       models/kisanai_model.tflite ({len(tflite)/1024/1024:.1f} MB)")
print(f"{'='*50}")
