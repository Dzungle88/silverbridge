# 🎯 HƯỚNG DẪN CÀI ĐẶT CHI TIẾT

## Bước 1: Chuẩn bị

### 1.1 Cài đặt Node.js
1. Truy cập: https://nodejs.org/
2. Download bản **LTS** (khuyên dùng)
3. Cài đặt bình thường (Next → Next → Finish)
4. Kiểm tra đã cài thành công:
   - Mở **Command Prompt** (Windows) hoặc **Terminal** (Mac)
   - Gõ: `node --version`
   - Nếu hiện ra số phiên bản (vd: v18.17.0) → Thành công!

### 1.2 Cài đặt VSCode (Khuyên dùng)
1. Truy cập: https://code.visualstudio.com/
2. Download và cài đặt
3. Mở VSCode

## Bước 2: Mở project trong VSCode

1. Giải nén folder `tin-tuc-kinh-doanh`
2. Mở VSCode
3. Chọn **File → Open Folder**
4. Chọn folder `tin-tuc-kinh-doanh`

## Bước 3: Cài đặt dependencies

1. Trong VSCode, mở **Terminal** (Ctrl + ` hoặc View → Terminal)
2. Gõ lệnh:
   ```bash
   npm install
   ```
3. Đợi 1-2 phút để cài đặt hoàn tất

## Bước 4: Chạy website

1. Trong Terminal, gõ:
   ```bash
   npm run dev
   ```
2. Đợi vài giây, bạn sẽ thấy thông báo:
   ```
   Local:   http://localhost:5173/
   ```
3. Mở trình duyệt và truy cập: **http://localhost:5173**

## Bước 5: Sử dụng CMS Admin

1. Truy cập: http://localhost:5173/admin
2. Click **"+ Thêm bài viết mới"**
3. Điền thông tin:
   - **Tiêu đề**: "10 Bí quyết khởi nghiệp thành công"
   - **Danh mục**: Chọn "Khởi nghiệp"
   - **Tác giả**: "Nguyễn Văn A"
   - **URL Hình ảnh**: Paste link ảnh (vd từ Unsplash)
   - **Mô tả ngắn**: "Khám phá những bí quyết giúp startup của bạn thành công"
   - **Nội dung**: Viết nội dung bài viết (hỗ trợ HTML)
   - ✅ Check **"Xuất bản bài viết"**
4. Click **"Lưu bài viết"**
5. Về trang chủ để xem bài viết vừa tạo!

## Bước 6: Upload lên host của bạn

### Cách 1: Upload thủ công

1. Build project:
   ```bash
   npm run build
   ```
2. Sau khi build xong, folder **dist** sẽ xuất hiện
3. Upload toàn bộ nội dung trong folder **dist** lên host của bạn qua:
   - FTP (FileZilla)
   - cPanel File Manager
   - SSH

### Cách 2: Deploy lên Netlify (Miễn phí + Dễ nhất)

1. Truy cập: https://netlify.com
2. Đăng ký tài khoản (dùng GitHub hoặc Email)
3. Kéo thả folder **dist** vào trang Netlify
4. Đợi 30 giây → Website online!
5. Bạn sẽ có domain miễn phí dạng: `abc123.netlify.app`

### Cách 3: Deploy lên Vercel (Miễn phí)

1. Cài Vercel CLI:
   ```bash
   npm install -g vercel
   ```
2. Chạy lệnh:
   ```bash
   vercel
   ```
3. Follow hướng dẫn trên màn hình
4. Website sẽ online sau vài giây!

## 🎨 Tùy chỉnh giao diện

### Đổi màu sắc chính
Mở file: `src/App.css`

Tìm dòng `:root {` và thay đổi:
```css
:root {
  --primary: #2D5F8D;      /* Đổi mã màu này */
  --accent: #E76F51;       /* Và mã màu này */
}
```

Tool chọn màu: https://coolors.co/

### Đổi logo và tên
Mở file: `src/App.jsx`

Tìm dòng:
```javascript
<div className="logo-icon">📈</div>
<span className="logo-text">BizNews</span>
```

Thay đổi emoji và tên theo ý bạn!

### Thêm danh mục mới
Mở file: `src/App.jsx`

Tìm hàm `getCategories()` và thêm danh mục:
```javascript
const getCategories = () => JSON.parse(
  localStorage.getItem('categories') || 
  '["Khởi nghiệp", "Đầu tư", "Marketing", "Danh mục của bạn"]'
);
```

## 📸 Upload hình ảnh

Website cần URL hình ảnh. Bạn có thể upload ảnh lên:

### Option 1: Imgur (Khuyên dùng)
1. Truy cập: https://imgur.com/
2. Upload ảnh
3. Click chuột phải vào ảnh → Copy image address
4. Paste vào trường "URL Hình ảnh"

### Option 2: Cloudinary (Chuyên nghiệp)
1. Đăng ký: https://cloudinary.com/
2. Upload ảnh
3. Copy URL
4. Paste vào trường "URL Hình ảnh"

### Option 3: Dùng ảnh từ Unsplash
1. Truy cập: https://unsplash.com/
2. Tìm ảnh đẹp
3. Click "Download" → Copy URL
4. Paste vào trường "URL Hình ảnh"

## ❓ Xử lý lỗi

### Lỗi: "npm: command not found"
**Nguyên nhân**: Chưa cài Node.js  
**Giải pháp**: Cài Node.js tại https://nodejs.org/

### Lỗi: "Cannot find module"
**Nguyên nhân**: Dependencies chưa được cài  
**Giải pháp**: Chạy lại `npm install`

### Lỗi: "Port 5173 is already in use"
**Nguyên nhân**: Cổng 5173 đang được sử dụng  
**Giải pháp**: 
1. Tắt terminal cũ
2. Hoặc đổi port trong `vite.config.js`:
```javascript
export default defineConfig({
  plugins: [react()],
  server: { port: 3000 }
})
```

### Lỗi: Hình ảnh không hiển thị
**Nguyên nhân**: URL ảnh không đúng hoặc bị chặn CORS  
**Giải pháp**: Dùng Imgur hoặc Cloudinary thay vì link ảnh từ Google

### Lỗi: Dữ liệu bị mất khi refresh
**Nguyên nhân**: Đang dùng localStorage, data chỉ lưu trên máy  
**Giải pháp**: Đây là tính năng bình thường. Để lưu lâu dài, cần database (MongoDB, Firebase, v.v.)

## 🚀 Tips & Tricks

### 1. Backup dữ liệu
Mở Console (F12) → gõ:
```javascript
console.log(localStorage.getItem('articles'))
```
Copy và lưu text này để backup!

### 2. Import dữ liệu
Paste đoạn text vào Console:
```javascript
localStorage.setItem('articles', 'PASTE_TEXT_HERE')
```

### 3. Reset toàn bộ dữ liệu
```javascript
localStorage.clear()
```

## 📞 Liên hệ hỗ trợ

Nếu gặp khó khăn, hãy:
1. Kiểm tra lại từng bước
2. Mở Developer Console (F12) xem lỗi
3. Google lỗi để tìm giải pháp
4. Hỏi ChatGPT hoặc Claude!

---

**Chúc bạn thành công! 🎉**
