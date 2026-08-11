const dropZone = document.getElementById('drop-zone');
const fileInput = document.getElementById('file-input');
const statusEl = document.getElementById('status');
const originalImg = document.getElementById('original-img');
const resultImg = document.getElementById('result-img');
const downloadLink = document.getElementById('download-link');

dropZone.addEventListener('click', () => fileInput.click());

dropZone.addEventListener('dragover', (e) => {
  e.preventDefault();
  dropZone.classList.add('dragover');
});

dropZone.addEventListener('dragleave', () => {
  dropZone.classList.remove('dragover');
});

dropZone.addEventListener('drop', (e) => {
  e.preventDefault();
  dropZone.classList.remove('dragover');
  if (e.dataTransfer.files.length) {
    handleFile(e.dataTransfer.files[0]);
  }
});

fileInput.addEventListener('change', () => {
  if (fileInput.files.length) {
    handleFile(fileInput.files[0]);
  }
});

async function handleFile(file) {
  if (!file.type.startsWith('image/')) {
    statusEl.textContent = 'Please choose an image file.';
    return;
  }

  originalImg.src = URL.createObjectURL(file);
  resultImg.src = '';
  downloadLink.style.display = 'none';
  statusEl.textContent = 'Removing background... this can take a few seconds.';

  const formData = new FormData();
  formData.append('image', file);

  try {
    const response = await fetch('/remove-bg', {
      method: 'POST',
      body: formData
    });

    if (!response.ok) {
      const err = await response.json().catch(() => ({}));
      throw new Error(err.error || 'Server error');
    }

    const blob = await response.blob();
    const url = URL.createObjectURL(blob);
    resultImg.src = url;
    downloadLink.href = url;
    downloadLink.style.display = 'inline-block';
    statusEl.textContent = 'Done!';
  } catch (err) {
    statusEl.textContent = 'Error: ' + err.message;
  }
}
