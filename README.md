# Han Bui portfolio, V7

Bản V7 (gọn hơn, ít chữ, Inter Tight). Giữ nguyên cách chạy như V1: `npm install`, `npm run dev`, `npm run build`. Nội dung nằm hết ở `src/data.js`, ảnh ở `public/work/<slug>/`.

---

# Han Bui, portfolio 2026

Black and white archive portfolio. Two equal halves: index on the left, preview and case study on the right.

## Chạy trên máy (localhost)

```bash
npm install
npm run dev
```

Mở http://localhost:5173

## Thêm ảnh và nội dung

Toàn bộ nội dung nằm trong `src/data.js`.

1. Bỏ ảnh vào `public/work/<slug>/` (ví dụ `public/work/localizedirect/flow-before.jpg`).
2. Trong `src/data.js`, ở project tương ứng, thêm `src`, `w`, `h` (chiều rộng, cao thật của ảnh) vào mục `media`. Mục nào không có `src` sẽ hiện khung "Image to be added".
3. Muốn đổi ảnh hiện khi hover bên phải, sửa `preview: { src, w, h }`.
4. Project đang để `status: 'soon'` sẽ hiện chữ "Soon". Khi có đủ ảnh, đổi thành `status: 'live'` và điền `lede`, `sections`, `media`.
5. Ảnh chân dung nằm ở `public/about/han.jpg`. Thay bằng ảnh nét hơn (tỉ lệ 3:4) cùng tên file.

## Đưa lên Vercel

1. Đẩy thư mục này lên GitHub.
2. Vào vercel.com, Add New Project, chọn repo. Vercel tự nhận Vite, không cần chỉnh gì.
3. Sau khi deploy sẽ có địa chỉ `tên-project.vercel.app`. Muốn dùng `hanbui.vercel.app`, đặt tên project là `hanbui` (nếu còn trống).
4. Muốn tên miền riêng: mua domain, rồi Project Settings, Domains, Add.

## Phím tắt

Lên xuống để duyệt project, Enter để mở, Esc để đóng, trái phải để chuyển project khi panel đang mở.
