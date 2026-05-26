document.addEventListener('DOMContentLoaded', () => {
    const video = document.getElementById('bg-video');
    const btn = document.getElementById('mute-toggle');
    const muteIcon = btn.querySelector('.img-mute');
    const soundIcon = btn.querySelector('.img-play');

    video.muted = true;
    muteIcon.classList.add('active');
    soundIcon.classList.remove('active');

    btn.addEventListener('click', () => {
      video.muted = !video.muted;

      muteIcon.classList.toggle('active', video.muted);
      soundIcon.classList.toggle('active', !video.muted);

      if (video.paused) {
        video.play().catch(() => {});
      }
    });
});