from flask import Flask, request, send_file, render_template, jsonify
from rembg import remove
import io

app = Flask(__name__)

# Limit uploads to 15 MB
app.config['MAX_CONTENT_LENGTH'] = 15 * 1024 * 1024


@app.route('/')
def index():
    return render_template('index.html')


@app.route('/remove-bg', methods=['POST'])
def remove_bg():
    if 'image' not in request.files:
        return jsonify({'error': 'No image uploaded'}), 400

    file = request.files['image']
    if file.filename == '':
        return jsonify({'error': 'Empty filename'}), 400

    try:
        input_bytes = file.read()
        output_bytes = remove(input_bytes)  # this is where the magic happens
        return send_file(
            io.BytesIO(output_bytes),
            mimetype='image/png',
            as_attachment=False,
            download_name='no-background.png'
        )
    except Exception as e:
        return jsonify({'error': str(e)}), 500


if __name__ == '__main__':
    # debug=True is fine for local use, turn off before real deployment
    app.run(host='0.0.0.0', debug=True, port=5000)
