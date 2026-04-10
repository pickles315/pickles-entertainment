const video = document.getElementById("video");

function playVideo(fileName) {
  video.src = fileName;
  video.load();

  video.play().then(() => {
    if (video.requestFullscreen) {
      video.requestFullscreen();
    }
  });
}