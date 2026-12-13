### Website link bio tĩnh (HTML/CSS/JS thuần, không thư viện, không cần build).

## Cấu trúc
```
index.html
style.css
script.js
Assets/
  background.gif   ← nền toàn màn hình
  logo.png         ← avatar + favicon
  music.mp3        ← nhạc nền
  icons/           ← icon riêng của bạn (svg/png)
```
> Bạn tự thêm 3 file `background.gif`, `logo.png`, `music.mp3` vào thư mục `Assets/` (đúng tên, phân biệt hoa/thường).

## Cách đổi thông tin (chỉ sửa khối `CONFIG` đầu file `script.js`)
| Muốn đổi | Cách làm |
|---|---|
| **Logo** | Thay file `Assets/logo.png` (nên vuông, 512×512, dưới 200 KB) |
| **Background** | Thay file `Assets/background.gif` giữ nguyên tên. Màu chủ đạo của giao diện tự đổi theo GIF |
| **Độ mờ / độ tối nền** | `bg: { blur: 6, overlay: 0.45 }` |
| **Nhạc** | Thay `Assets/music.mp3`, sửa tên bài ở `song` |
| **Tên, mô tả, trạng thái** | `name`, `bio`, `status` |
| **Múi giờ đồng hồ** | `timezone` (vd `"Asia/Ho_Chi_Minh"`) |
| **Link** | Sửa/thêm dòng trong `links` (không giới hạn số lượng) |
| **Nút tròn mạng xã hội** | Sửa mảng `socials` |

Mỗi link:
```js
{ icon: "youtube", title: "YouTube", desc: "Kênh chính", url: "https://youtube.com/@abc", color: "#ff0033", fx: "float" }
```
- `icon`: `facebook`, `tiktok`, `youtube`, `discord`, `zalo`, `web`, hoặc đường dẫn ảnh như `"Assets/icons/shop.svg"`
- `fx` (hiệu ứng riêng): `shine`, `pulse`, `float`, `wave`
- Link luôn mở ở **tab mới**.

> Các URL trong `CONFIG` đang là địa chỉ gốc của từng nền tảng – hãy thay bằng link thật của bạn.

## Chạy thử trên máy
Mở `index.html` trực tiếp là chạy được. Để đầy đủ tính năng (tự lấy màu từ GIF), nên chạy server cục bộ:
```
python -m http.server 8000      # rồi mở http://localhost:8000
```

## Đưa lên GitHub Pages
1. Tạo repository mới trên GitHub, tải toàn bộ file lên (giữ nguyên thư mục `Assets/`).
2. Vào **Settings → Pages**.
3. Mục **Build and deployment**: chọn **Deploy from a branch**, branch `main`, thư mục `/ (root)` → **Save**.
4. Sau 1–2 phút, truy cập `https://<tên-github>.github.io/<tên-repo>/`.

## Đưa lên Hosting (cPanel / DirectAdmin / VPS)
1. Nén toàn bộ thư mục thành `.zip`, tải lên `public_html` rồi giải nén (hoặc upload bằng FTP).
2. Đảm bảo `index.html` nằm trực tiếp trong `public_html` cùng với `Assets/`.
3. Bật HTTPS (SSL miễn phí) để tải nhanh và hoạt động ổn định.

## Tối ưu tốc độ
- GIF nên dưới **5 MB**, độ phân giải 720p–1080p dọc/ngang tùy thiết bị. Có thể nén tại ezgif.com hoặc đổi sang WebP động.
- Nhạc nên dưới **4 MB** (128 kbps). Nhạc chỉ tải khi bấm Play.
- Logo dưới 200 KB.

## Ghi chú hành vi
- Nhạc **không tự phát** – chỉ phát khi người dùng bấm Play. Âm lượng và chế độ Sáng/Tối được ghi nhớ.
- iOS (Safari) không cho trang web chỉnh âm lượng bằng thanh trượt; người dùng dùng nút âm lượng của máy.
- Hiệu ứng giảm tự động nếu máy bật "Giảm chuyển động".
