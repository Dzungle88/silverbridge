# 🚀 Website Tin Tức Kinh Doanh - BizNews

Website tin tức kinh doanh, khởi nghiệp và đầu tư với CMS quản lý đầy đủ.

## ✨ Tính năng

### Giao diện người dùng:
- ✅ Trang chủ với Hero section ấn tượng
- ✅ Hiển thị bài viết nổi bật
- ✅ Lọc bài viết theo danh mục
- ✅ Trang chi tiết bài viết
- ✅ Trang tài nguyên với tìm kiếm
- ✅ Trang giới thiệu & liên hệ
- ✅ Responsive 100% (mobile, tablet, desktop)
- ✅ Animation mượt mà, hiện đại

### CMS Admin:
- ✅ Quản lý bài viết (Thêm/Sửa/Xóa)
- ✅ Quản lý danh mục
- ✅ Upload hình ảnh (URL)
- ✅ Editor soạn thảo nội dung
- ✅ Xuất bản/Lưu nháp
- ✅ Dữ liệu lưu trong localStorage (không cần database)

## 🎨 Thiết kế

Lấy cảm hứng từ website LifeCare với:
- Spacing rộng rãi, thoáng đãng
- Typography đẹp, dễ đọc
- Màu sắc chuyên nghiệp
- Cards với hover effects
- Gradient accents
- Icons SVG

## 📦 Cài đặt

### Yêu cầu:
- Node.js (phiên bản 16 trở lên)
- npm hoặc yarn

### Bước 1: Cài đặt Node.js
Tải tại: https://nodejs.org/ (chọn bản LTS)

### Bước 2: Giải nén project và cài dependencies

```bash
# Di chuyển vào thư mục project
cd tin-tuc-kinh-doanh

# Cài đặt dependencies
npm install
```

### Bước 3: Chạy website

```bash
# Development mode
npm run dev
```

Website sẽ chạy tại: **http://localhost:5173**

## 🌐 Deploy lên Host của bạn

### Option 1: Build và upload lên host

```bash
# Build production
npm run build
```

Sau khi build xong, folder `dist` sẽ chứa toàn bộ file static. Upload folder này lên host của bạn.

### Option 2: Deploy lên Netlify (Miễn phí)

1. Tạo tài khoản tại: https://netlify.com
2. Kéo thả folder `dist` vào Netlify Drop
3. Xong! Website của bạn đã online

### Option 3: Deploy lên Vercel (Miễn phí)

1. Cài Vercel CLI:
```bash
npm install -g vercel
```

2. Deploy:
```bash
vercel
```

## 📝 Hướng dẫn sử dụng

### 1. Truy cập Admin
- Vào: `http://localhost:5173/admin`
- Click "Thêm bài viết mới"

### 2. Tạo bài viết
- Điền tiêu đề, danh mục, tác giả
- Thêm URL hình ảnh (từ Imgur, Cloudinary, v.v.)
- Viết mô tả ngắn
- Viết nội dung (hỗ trợ HTML)
- Check "Xuất bản bài viết"
- Lưu

### 3. Quản lý bài viết
- Sửa: Click nút "Sửa"
- Xóa: Click nút "Xóa"
- Tất cả dữ liệu lưu trong localStorage của trình duyệt

## 🎯 Cấu trúc thư mục

```
tin-tuc-kinh-doanh/
├── public/             # Static files
├── src/
│   ├── App.jsx        # Component chính (tất cả logic)
│   ├── App.css        # Styling đầy đủ
│   └── main.jsx       # Entry point
├── index.html         # HTML template
├── package.json       # Dependencies
└── vite.config.js     # Vite config
```

## 🔧 Tùy chỉnh

### Đổi màu sắc
Mở `src/App.css`, tìm phần `:root` và thay đổi:

```css
:root {
  --primary: #2D5F8D;      /* Màu chính */
  --secondary: #F4A261;    /* Màu phụ */
  --accent: #E76F51;       /* Màu accent */
  --success: #2A9D8F;      /* Màu thành công */
}
```

### Thêm danh mục mới
Mở `src/App.jsx`, tìm hàm `getCategories()` và thêm danh mục:

```javascript
const getCategories = () => JSON.parse(
  localStorage.getItem('categories') || 
  '["Khởi nghiệp", "Đầu tư", "Marketing", "Danh mục mới"]'
);
```

### Thay đổi font chữ
Mở `index.html`, thay đổi Google Fonts:

```html
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
```

Sau đó trong `src/App.css`:

```css
body {
  font-family: 'Poppins', sans-serif;
}
```

## 🐛 Xử lý lỗi thường gặp

### Lỗi: "npm: command not found"
→ Chưa cài Node.js. Cài tại: https://nodejs.org/

### Lỗi: Port 5173 đã được sử dụng
→ Đổi port trong `vite.config.js`:
```javascript
export default defineConfig({
  plugins: [react()],
  server: { port: 3000 }
})
```

### Lỗi: Hình ảnh không hiển thị
→ Kiểm tra URL hình ảnh có đúng không. Nên dùng:
- Imgur: https://imgur.com/
- Cloudinary: https://cloudinary.com/
- Unsplash: https://unsplash.com/

## 📞 Hỗ trợ

Nếu gặp vấn đề, hãy:
1. Kiểm tra console trong trình duyệt (F12)
2. Đảm bảo đã cài Node.js đúng cách
3. Xóa `node_modules` và chạy lại `npm install`

## 📄 License

MIT License - Tự do sử dụng cho mục đích cá nhân và thương mại.

---

**Made with ❤️ by Claude AI**
