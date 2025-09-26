from flask import Flask, render_template, request, jsonify
import your_caption_generator_module  # Import your caption generation logic here

app = Flask(__name__)

@app.route('/')
def home():
    return render_template('index.html')  # This is your front-end HTML file

@app.route('/generate_caption', methods=['POST'])
def generate_caption():
    # Get the image file from the request
    image_file = request.files['image']

    # Call the function that processes the image and generates a caption
    caption = your_caption_generator_module.generate_caption(image_file)

    # Return the caption as a JSON response
    return jsonify({'caption': caption})

if __name__ == '__main__':
    app.run(debug=True)
