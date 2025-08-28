export function initVideo() {
    const video = document.getElementById('hero-video');
    
    if (video) {
        // Xử lý lỗi video
        video.addEventListener('error', function(e) {
            console.error('Error loading video:', e);
            video.style.display = 'none';
        });

        // Kiểm tra khi video đã sẵn sàng
        video.addEventListener('canplay', function() {
            video.style.display = 'block';
        });

        // Kiểm tra nếu video bị dừng
        video.addEventListener('suspend', function() {
            console.log('Video suspended');
        });

        // Tự động phát lại nếu video kết thúc
        video.addEventListener('ended', function() {
            video.play().catch(function(error) {
                console.log("Video autoplay failed:", error);
            });
        });
    }
}
