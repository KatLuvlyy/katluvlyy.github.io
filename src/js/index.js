const loader = document.getElementById('loader');
const video = document.getElementById('loader-video');
const PLAY_MS = 5000; // how long the VHS plays before fading out
let done = false;

function hideLoader() {
    if (done || !loader) return;
    done = true;
    loader.classList.replace('opacity-100', 'opacity-0');
    loader.classList.add('pointer-events-none');
    document.body.classList.remove('overflow-hidden');
    setTimeout(() => loader.remove(), 1000); // matches duration-1000
}

setTimeout(hideLoader, PLAY_MS);
video?.addEventListener('ended', hideLoader);
video?.addEventListener('error', () => setTimeout(hideLoader, 500));

