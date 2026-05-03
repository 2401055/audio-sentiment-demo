document.addEventListener('DOMContentLoaded', () => {
    const dropZone = document.getElementById('drop-zone');
    const fileInput = document.getElementById('file-input');
    const fileInfo = document.getElementById('file-info');
    const filenameDisplay = document.getElementById('filename');
    const analyzeBtn = document.getElementById('analyze-btn');
    const loader = document.getElementById('loader');
    const loaderText = document.getElementById('loader-text');
    const result = document.getElementById('result');
    const emotionDisplay = document.getElementById('emotion-display');
    const confidenceDisplay = document.getElementById('confidence-display');
    const resetBtn = document.getElementById('reset-btn');
    const errorMessage = document.getElementById('error-message');

    let selectedFile = null;

    // Handle drag & drop
    dropZone.addEventListener('click', () => fileInput.click());

    dropZone.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropZone.classList.add('drop-zone--over');
    });

    ['dragleave', 'dragend'].forEach(type => {
        dropZone.addEventListener(type, () => {
            dropZone.classList.remove('drop-zone--over');
        });
    });

    dropZone.addEventListener('drop', (e) => {
        e.preventDefault();
        dropZone.classList.remove('drop-zone--over');

        if (e.dataTransfer.files.length) {
            handleFile(e.dataTransfer.files[0]);
        }
    });

    fileInput.addEventListener('change', (e) => {
        if (fileInput.files.length) {
            handleFile(fileInput.files[0]);
        }
    });

    function handleFile(file) {
        // Support common audio formats for the demo
        const validTypes = ['audio/wav', 'audio/mpeg', 'audio/mp3', 'audio/x-m4a', 'audio/m4a'];
        const extension = file.name.split('.').pop().toLowerCase();
        const validExtensions = ['wav', 'mp3', 'm4a', 'ogg'];

        if (validTypes.includes(file.type) || validExtensions.includes(extension)) {
            selectedFile = file;
            filenameDisplay.textContent = file.name;
            fileInfo.classList.remove('hidden');
            dropZone.classList.add('hidden');
            errorMessage.classList.add('hidden');
        } else {
            showError('Please upload a valid audio file (.wav, .mp3, .m4a).');
        }
    }

    function showError(msg) {
        errorMessage.textContent = msg;
        errorMessage.classList.remove('hidden');
    }

    analyzeBtn.addEventListener('click', async () => {
        if (!selectedFile) return;

        // UI Transition
        fileInfo.classList.add('hidden');
        loader.classList.remove('hidden');
        errorMessage.classList.add('hidden');

        // Simulate multi-step analysis process
        const steps = [
            'Loading audio buffer...',
            'Extracting MFCC features...',
            'Normalizing feature vectors...',
            'Running neural network inference...',
            'Finalizing results...'
        ];

        for (let i = 0; i < steps.length; i++) {
            loaderText.textContent = steps[i];
            await new Promise(resolve => setTimeout(resolve, 600 + Math.random() * 400));
        }

        // Simulate results
        const emotions = ['Happy', 'Sad', 'Angry', 'Neutral'];
        const colors = {
            'Happy': '#10b981',
            'Sad': '#3b82f6',
            'Angry': '#ef4444',
            'Neutral': '#64748b'
        };

        const randomEmotion = emotions[Math.floor(Math.random() * emotions.length)];
        const randomConfidence = (85 + Math.random() * 14).toFixed(2);

        // Final UI update
        loader.classList.add('hidden');
        result.classList.remove('hidden');
        
        emotionDisplay.textContent = randomEmotion;
        emotionDisplay.style.color = colors[randomEmotion];
        confidenceDisplay.textContent = `${randomConfidence}%`;
    });

    resetBtn.addEventListener('click', () => {
        selectedFile = null;
        fileInput.value = '';
        result.classList.add('hidden');
        dropZone.classList.remove('hidden');
        loaderText.textContent = 'Analyzing audio features...';
    });
});
