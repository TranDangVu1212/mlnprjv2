# 🚀 QUICKSTART GUIDE

## Cách chạy dự án trong 5 phút

### Windows

**Cách 1: Dùng script tự động**
```bash
# Double-click file này trong Windows Explorer
start.bat
```

**Cách 2: Command line**
```bash
# Mở PowerShell hoặc Command Prompt
cd e:\mlnprjv2

# Install dependencies
npm install

# Run dev server
npm run dev
```

### macOS / Linux

**Cách 1: Dùng script tự động**
```bash
chmod +x start.sh
./start.sh
```

**Cách 2: Command line**
```bash
cd /path/to/mlnprjv2

npm install
npm run dev
```

---

## 🌐 Mở trình duyệt

Sau khi server khởi động, truy cập:
```
http://localhost:3000
```

---

## 📝 Các lệnh hữu ích

```bash
# Development
npm run dev          # Start dev server (port 3000)

# Production
npm run build        # Build for production
npm start            # Start production server

# Utilities
npm run lint         # Check code quality
```

---

## ⚠️ Troubleshooting

### Lỗi: "Cannot find module 'react'"
**Giải pháp:**
```bash
npm install
```

### Lỗi: "Port 3000 is already in use"
**Giải pháp:**
```bash
# Dùng port khác
npm run dev -- -p 3001
```

### Lỗi: "Module not found" khi import
**Giải pháp:**
```bash
# Xóa node_modules và reinstall
rm -rf node_modules
npm install
```

### Images không load
**Kiểm tra:**
1. File ảnh có trong `public/images/`?
2. Path trong JSON có `/` đầu tiên?
3. File name có đúng (case-sensitive)?

---

## 📂 Cấu trúc quan trọng

```
mlnprjv2/
├── src/app/page.tsx           ← Homepage
├── src/components/            ← React components
├── data/currency_data.json    ← Dữ liệu hiện vật
└── public/images/             ← Ảnh hiện vật
```

---

## 🎯 Các trang chính

- `/` - Homepage với Hero + Timeline + Filter
- `/data-lens` - Charts & Data Visualization
- Compare Tray - So sánh hiện vật (inline component)
- 3D Gallery - Phòng trưng bày 3D (modal)

---

## 🎨 Tính năng đã hoàn thành

### ✅ Core Components
- ✓ Hero với parallax effects
- ✓ Navigation bar bilingual (VI/EN)
- ✓ Timeline view với chapter scenes
- ✓ Artifact cards với flip animation
- ✓ Artifact drawer với 4 tabs (Story/Design/Gallery/Sources)
- ✓ Timeline rail với date markers

### ✅ Advanced Features  
- ✓ **FilterBar**: Tìm kiếm + Lọc theo period/era/material/năm
- ✓ **Quiz**: Câu hỏi trắc nghiệm giáo dục cho từng chapter
- ✓ **CompareTray**: So sánh tối đa 4 hiện vật cùng lúc, export CSV
- ✓ **Gallery3D**: Phòng trưng bày 3D với Three.js (WebGL)
- ✓ **DataLens**: Dashboard với Recharts (Bar/Area/Pie charts)
- ✓ **Educational Content**: Blocks mở rộng (Why matters/Design/Debates)

### ✅ Data & Context
- ✓ Language Context (VI/EN switching)
- ✓ Accessibility Context (reduce motion, high contrast)
- ✓ Currency data JSON (40 artifacts)
- ✓ Historical CSV data parsing
- ✓ Educational blocks data

---

## 🔥 Hot Tips

1. **Auto reload**: Save file → trình duyệt tự reload
2. **Console errors**: F12 → Console tab
3. **Mobile view**: F12 → Toggle device toolbar
4. **Language**: Click VI/EN ở navigation

---

## ✅ Checklist sau khi cài

- [ ] `npm install` chạy thành công
- [ ] `npm run dev` khởi động OK
- [ ] Mở được http://localhost:3000
- [ ] Hero section hiển thị
- [ ] Navigation bar hoạt động
- [ ] Click artifact card mở drawer
- [ ] Chuyển được VI/EN

---

## 🆘 Cần giúp?

1. Đọc `README.md` - Hướng dẫn đầy đủ
2. Đọc `IMPLEMENTATION_GUIDE.md` - Chi tiết kỹ thuật
3. Đọc `PROJECT_SUMMARY.md` - Tổng quan dự án
4. Check console errors trong browser (F12)

---

**Happy Coding! 🎨💰**
