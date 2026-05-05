# 🚀 Portfolio – Trần Hồng Sơn | Marketing Manager

Website portfolio cá nhân, built với Node.js + Express. Deploy lên Vercel.

---

## 📁 Cấu trúc thư mục

```
portfolio/
├── server.js              # Express server (entry point)
├── vercel.json            # Cấu hình Vercel
├── package.json
├── .gitignore
└── public/
    ├── index.html         # Trang chính
    ├── css/
    │   └── style.css      # Toàn bộ styles
    ├── js/
    │   └── main.js        # Animations, interactions
    └── media/             # ← GIỮ TẤT CẢ MEDIA TẠI ĐÂY
        ├── images/
        │   └── avatar.jpg         # Ảnh cá nhân (thêm vào đây)
        └── CV_TranHongSon.pdf     # File CV để download
```

---

## 🖼️ Thêm ảnh cá nhân

1. Copy ảnh của bạn vào: `public/media/images/avatar.jpg`
2. Mở `public/index.html`, tìm đoạn comment `ĐỂ THÊM ẢNH CÁ NHÂN`
3. Thay thẻ `.avatar-placeholder` bằng:
   ```html
   <img src="/media/images/avatar.jpg" alt="Trần Hồng Sơn" class="avatar-img" />
   ```

## 📄 Thêm file CV PDF

Copy file CV của bạn vào: `public/media/CV_TranHongSon.pdf`

Nút "Tải CV xuống" sẽ tự động hoạt động.

---

## 💻 Chạy local

```bash
# Cài dependencies
npm install

# Chạy development server
npm run dev

# Hoặc production
npm start
```

Mở trình duyệt: http://localhost:3000

---

## 🚀 Deploy lên Vercel (qua GitHub)

### Bước 1: Push lên GitHub

```bash
git init
git add .
git commit -m "feat: initial portfolio"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/portfolio.git
git push -u origin main
```

### Bước 2: Deploy trên Vercel

1. Vào [vercel.com](https://vercel.com) → Đăng nhập bằng GitHub
2. Click **"Add New Project"**
3. Chọn repo `portfolio` vừa push
4. Vercel tự detect Node.js — click **"Deploy"**
5. ✅ Xong! Website sống tại `https://your-portfolio.vercel.app`

### Bước 3: Custom domain (tuỳ chọn)

Trong Vercel Dashboard → Settings → Domains → Thêm domain của bạn.

---

## ✏️ Tuỳ chỉnh nội dung

| Muốn thay đổi | Chỉnh sửa tại |
|---|---|
| Thông tin cá nhân, KPI | `public/index.html` |
| Màu sắc, font chữ | `public/css/style.css` (phần `:root`) |
| Animations | `public/js/main.js` |
| Ảnh, video, media | `public/media/` |

---

## 🎨 Màu sắc chính

- **Background:** `#0d0b09` (Dark ink)
- **Accent:** `#C8922A` (Gold)
- **Text:** `#f0ebe0` (Warm white)

Đổi màu accent: trong `style.css` tìm `--gold: #C8922A` và thay màu mới.

---

## 📱 Responsive

- ✅ Desktop (1200px+)
- ✅ Tablet (768px – 960px)
- ✅ Mobile (< 600px)
- ✅ Mobile menu hamburger
