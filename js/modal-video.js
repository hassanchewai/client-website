document.addEventListener('DOMContentLoaded', function () {
    var videoModal = document.getElementById('videoModal');
    var videoFrame = document.getElementById('videoFrame');

    videoModal.addEventListener('show.bs.modal', function (event) {
        var trigger = event.relatedTarget;
        var videoURL = trigger.getAttribute('data-video');
        videoFrame.src = videoURL + "?autoplay=1";
    });

    videoModal.addEventListener('hidden.bs.modal', function () {
        videoFrame.src = "";
    });
});
