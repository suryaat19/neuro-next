from fastapi import FastAPI
from pydantic import BaseModel
import tensorflow as tf
import numpy as np
import base64
import io
from PIL import Image, ImageOps
from mapping import MAPPING

app = FastAPI()

try:
    model = tf.keras.models.load_model('api/emnist_cnn.h5')
except Exception as e:
    print(f"Error loading model: {e}")
    model = None

class ImageRequest(BaseModel):
    imageData: str

def preprocess_image(base64_string: str):
    if ',' in base64_string:
        base64_string = base64_string.split(',')[1]
        
    image_data = base64.b64decode(base64_string)
    
    image = Image.open(io.BytesIO(image_data))

    bg = Image.new("RGBA", image.size, "WHITE")
    bg.paste(image, (0, 0), image)

    image = bg.convert('L')
    
    image = ImageOps.invert(image)
    
    image = image.resize((28, 28))
    
    image_array = np.array(image) / 255.0
    
    return image_array.reshape(1, 28, 28, 1)

@app.post("/api/predict")
async def predict(request: ImageRequest):
    if model is None:
        return {"error": "Model not loaded"}, 500
        
    try:

        processed_image = preprocess_image(request.imageData)
        
        prediction = model.predict(processed_image)
        
        predicted_index = np.argmax(prediction)
        
        predicted_character = MAPPING[predicted_index]
        
        return {"prediction": predicted_character}
    except Exception as e:
        return {"error": str(e)}, 400

@app.get("/api/hello")
def hello():
    return {"message": "Hello from FastAPI!"}