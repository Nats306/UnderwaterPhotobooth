const cameraBtn = document.getElementById('menu-camera-button');
const uploadBtn = document.getElementById('menu-upload-button');

function addSafeNavigation(button, url, id) {
    if (!button) return;

    button.addEventListener('click', e => {
        if (typeof gtag === 'function') {
            gtag('event', 'button-click', {
                button_id: id || button.id || 'no-text',
                button_text: button.innerText || 'no-text',
        });
        console.log('GA event sent:', id || button.id);
        }

        e.preventDefault();
        setTimeout(() => (window.location.href = url), 100);
    });
}

addSafeNavigation(cameraBtn, 'camera.html');
addSafeNavigation(uploadBtn, 'upload.html');