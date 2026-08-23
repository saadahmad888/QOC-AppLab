const resumeInput = document.getElementById('resume');

resumeInput.addEventListener('change', function () {
    if (!this.files.length) return;

    const file = this.files[0];
    const box = this.closest('.upload-file-box');

    // update text with file name
    const textP = box.querySelector('p');
    textP.textContent = file.name;

    // hide span (keep layout space)
    const span = box.querySelector('span');
    if (span) span.style.visibility = 'hidden';
});
