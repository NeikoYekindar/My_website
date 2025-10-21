# 🎬 Video Background Setup Guide

## 📁 Cách thêm video làm nền cho website

### 1. **Chuẩn bị video**
Đặt file video của bạn vào thư mục gốc của website với tên:
- `background-video.mp4` (định dạng chính)
- `background-video.webm` (định dạng fallback - tùy chọn)

### 2. **Định dạng video được khuyến nghị**
- **Độ phân giải**: 1920x1080 (Full HD) hoặc cao hơn
- **Định dạng**: MP4 (H.264) hoặc WebM
- **Thời lượng**: 10-60 giây (sẽ tự động lặp lại)
- **Kích thước file**: Dưới 50MB để tải nhanh
- **Âm thanh**: Có thể có hoặc không (sẽ được tự động tắt tiếng)

### 3. **Tối ưu hóa video**
```bash
# Sử dụng FFmpeg để tối ưu video (tùy chọn)
ffmpeg -i input.mp4 -vcodec libx264 -crf 23 -preset medium -vf scale=1920:1080 -acodec aac -b:a 128k background-video.mp4
```

### 4. **Cấu trúc thư mục**
```
Flutter_web_spotify/
├── index.html
├── style.css  
├── script.js
├── background-video.mp4  ← Video của bạn
└── background-video.webm (tùy chọn)
```

### 5. **Tính năng điều khiển video**

#### 🎮 **Nút điều khiển** (góc dưới bên phải):
- **⏸️/▶️ Play/Pause**: Phát/tạm dừng video
- **🔊/🔇 Mute/Unmute**: Bật/tắt âm thanh
- **🎬/🎨 Toggle**: Chuyển đổi giữa video và background gradient

#### ✨ **Tự động ẩn/hiện**:
- Nút điều khiển tự động mờ đi sau 3 giây không hoạt động
- Di chuyển chuột để hiện lại nút điều khiển

### 6. **Fallback system**
Nếu video không tải được, hệ thống sẽ tự động chuyển về:
- Background gradient với hiệu ứng động
- Floating shapes và particles
- Không ảnh hưởng đến trải nghiệm người dùng

### 7. **Performance optimization**
- Video sẽ tự động giảm độ sáng và tăng contrast
- Overlay gradient để đảm bảo text có thể đọc được
- Tự động tắt video trên thiết bị có hiệu năng thấp
- Responsive design cho mọi kích thước màn hình

### 8. **Các video gợi ý**
Một số loại video phù hợp làm background:
- 🌌 **Space/Galaxy animations**: Hiệu ứng vũ trụ, sao, tinh vân
- 💫 **Particle effects**: Hạt ánh sáng chuyển động
- 🌊 **Abstract fluid motions**: Chuyển động lỏng trừu tượng  
- ⚡ **Digital/Tech animations**: Hiệu ứng công nghệ, matrix
- 🔥 **Energy/Lightning effects**: Năng lượng, tia chớp

### 9. **Troubleshooting**
- **Video không hiện**: Kiểm tra đường dẫn file và định dạng
- **Video lag**: Giảm kích thước file hoặc độ phân giải
- **Không tương thích**: Thêm định dạng WebM làm fallback
- **Mobile issues**: Video sẽ tự động tối ưu trên mobile

### 10. **Tùy chỉnh thêm**
Bạn có thể chỉnh sửa trong file `style.css`:
```css
#bg-video {
    filter: brightness(0.3) saturate(1.2) contrast(1.1);
    /* Điều chỉnh độ sáng, độ bão hòa, tương phản */
}

.video-overlay {
    background: /* Thay đổi màu overlay */
}
```

## 🚀 **Kết quả**
- ✅ Video background động mượt mà
- ✅ Điều khiển video dễ sử dụng  
- ✅ Fallback system thông minh
- ✅ Tối ưu cho mọi thiết bị
- ✅ Performance cao

**Chỉ cần đặt file video vào thư mục và mở website để thưởng thức! 🎉**