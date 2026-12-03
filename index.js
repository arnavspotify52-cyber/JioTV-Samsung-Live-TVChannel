// 1. Auto-click "Try anyway" on subscription popups & auto-fullscreen video
setInterval(() => {
document.querySelectorAll('button').forEach(btn => {
if (btn.textContent && btn.textContent.trim() === 'Try anyway') {
btn.click();
}
});

const video = document.querySelector('video');
if (video && !video.dataset.tvReady) {
video.dataset.tvReady = 'true';
setTimeout(() => {
if (!document.fullscreenElement && video.requestFullscreen) {
video.requestFullscreen().catch(() => {});
}
}, 1200);
}
}, 400);

// 2. Fix Samsung TV Remote Back button & Yellow button for Fullscreen toggle
window.addEventListener('keydown', (e) => {
// Back button (10009 on Tizen)
if (e.keyCode === 10009 || e.key === 'Escape' || e.key === 'Backspace') {
if (document.fullscreenElement) {
document.exitFullscreen().catch(() => {});
e.preventDefault();
} else if (window.location.pathname !== '/') {
window.history.back();
e.preventDefault();
}
}
// Yellow button (405) toggles Fullscreen anytime
if (e.keyCode === 405) {
const video = document.querySelector('video');
if (document.fullscreenElement) {
document.exitFullscreen().catch(() => {});
} else if (video && video.requestFullscreen) {
video.requestFullscreen().catch(() => {});
}
}
}, true);
