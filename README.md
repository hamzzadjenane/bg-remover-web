# Background Remover — Website

A small website: a Flask backend does the actual background removal
(using the `rembg` library), and the page in your browser just uploads
the image and shows the result. This fixes the problem you hit before —
browsers themselves can't run background-removal models, so the removal
has to happen on a server, not in JavaScript.

## 1. Install Python

You need Python 3.9–3.11 (3.12 also usually works, but rembg/onnxruntime
support newer versions a bit later than they release). Check with:

```
python --version
```

## 2. Open a terminal in this folder

```
cd bg-remover-web
```

## 3. Create a virtual environment (recommended)

Windows:
```
python -m venv venv
venv\Scripts\activate
```

Mac/Linux:
```
python3 -m venv venv
source venv/bin/activate
```

You'll know it worked because your terminal prompt will show `(venv)`.

## 4. Install the dependencies

```
pip install -r requirements.txt
```

This installs Flask, rembg, onnxruntime (the engine that runs the AI
model), and Pillow.

## 5. Run the app

```
python app.py
```

You should see something like:
```
 * Running on http://127.0.0.1:5000
```

## 6. Open it in your browser

Go to: http://127.0.0.1:5000

Upload or drag an image in — it'll show the original, process it, then
show the background-removed result with a download button.

## Notes / things to expect

- **First run downloads a model (~176 MB)**. rembg downloads its default
  AI model (`u2net`) the first time you remove a background, and caches
  it in a folder like `~/.u2net`. You need internet access for this
  first run only — after that it works offline.
- **First image is slow, later ones are faster** because the model is
  loaded into memory once and reused.
- **This runs locally on your machine** — only you can access
  `127.0.0.1:5000`. If you want other people to use it over the internet,
  you'd deploy `app.py` to a real server (e.g. Render, Railway, a VPS)
  since it needs Python running continuously — a static site host
  (like GitHub Pages) won't work for this, only for pure front-end sites.
- If `pip install` fails on `onnxruntime`, make sure you're on a
  64-bit Python install (32-bit isn't supported).

## Why your old PC app (.exe) probably broke

When you freeze a Python app with PyInstaller/cx_Freeze, tools like
`rembg` and `onnxruntime` often fail silently because:
- The `.onnx` model file / rembg's model-download step isn't bundled or
  isn't allowed to write to the frozen app's folder.
- Some of onnxruntime's binary dependencies (hidden imports/DLLs) don't
  get picked up automatically by PyInstaller and need to be added
  manually with `--collect-all onnxruntime --collect-all rembg`.

If you'd rather fix the desktop app instead of using this website, tell
me and I'll rebuild the PyInstaller spec file properly instead.
