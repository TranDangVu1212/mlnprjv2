# Dòng Tiền Qua Các Triều Đại
# Vietnamese Currency Exhibition - Digital Museum

> Triển lãm số kết hợp nghệ thuật và câu chuyện dữ liệu về lịch sử tiền tệ Việt Nam từ thời phong kiến đến hiện đại.

## 🎯 Tính năng chính

### ✅ Đã hoàn thành
- ✅ Cấu trúc Next.js 14 với App Router
- ✅ TypeScript cho type safety
- ✅ Tailwind CSS với theme đồng-bạc-fintech
- ✅ Framer Motion cho animations và parallax
- ✅ Context API cho đa ngôn ngữ (VI/EN) và accessibility
- ✅ Components cơ bản: Hero, Navigation, Timeline, ArtifactCard
- ✅ Responsive design
- ✅ Dark mode với metallic theme

### 🚧 Cần hoàn thiện

#### 1. **3D Gallery với Three.js**
Tạo file `src/components/Gallery3D.tsx`:
```tsx
import { Canvas } from '@react-three/fiber'
import { OrbitControls, PerspectiveCamera } from '@react-three/drei'
// Implement 3D corridor with glass cases
```

#### 2. **Data Lens - Biểu đồ & Visualization**
Tạo file `src/app/data-lens/page.tsx`:
```tsx
import { BarChart, LineChart, AreaChart } from 'recharts'
import { csvParse } from 'd3-dsv'
// Parse vietnamese_currency_history.csv
// Create interactive charts
```

#### 3. **Quiz System**
Tạo file `src/components/Quiz.tsx`:
```tsx
// Educational quiz với câu hỏi theo chapter
// Feedback tức thì + liên kết học thêm
```

#### 4. **Compare Tray**
Tạo file `src/components/CompareTray.tsx`:
```tsx
// So sánh 2 hiện vật side-by-side
// Highlight symbols, inscriptions, materials
```

#### 5. **Filter & Search**
Tạo file `src/components/FilterBar.tsx`:
```tsx
// Filter theo period, era, material, year range
// Search theo title/description
```

#### 6. **Educational Blocks**
Bổ sung vào `ArtifactDrawer.tsx`:
- "Vì sao quan trọng" (why-matters)
- "Giải mã thiết kế" (design-analysis)
- "Tranh luận & giai thoại" (debates)
- "So sánh nhanh" (comparison)

#### 7. **PDF Export cho Teacher Pack**
Tạo file `src/lib/pdfExport.ts`:
```tsx
// Export chapter content to PDF
// Include images, educational content
```

## 📦 Cài đặt

```bash
# Install dependencies
npm install

# hoặc
yarn install

# hoặc
pnpm install
```

## 🚀 Chạy Development Server

```bash
npm run dev
# hoặc
yarn dev
# hoặc
pnpm dev
```

Mở [http://localhost:3000](http://localhost:3000) để xem kết quả.

## 📁 Cấu trúc thư mục

```
mlnprjv2/
├── data/
│   ├── currency_data.json          # Dữ liệu hiện vật
│   └── vietnamese_currency_history.csv  # Dữ liệu thống kê
├── public/
│   └── images/                     # Ảnh hiện vật
│       ├── feudal/
│       │   ├── nha-dinh/
│       │   ├── nha-tien-le/
│       │   ├── nha-ly/
│       │   ├── nha-ho/
│       │   ├── hau-le-mac-le-trung-hung/
│       │   ├── tay-son/
│       │   └── nha-nguyen/
│       ├── french-colonial/
│       ├── post-revolution/
│       └── modern/
├── src/
│   ├── app/
│   │   ├── layout.tsx              # Root layout
│   │   ├── page.tsx                # Homepage
│   │   └── globals.css             # Global styles
│   ├── components/
│   │   ├── Hero.tsx                # Hero section
│   │   ├── Navigation.tsx          # Top navigation
│   │   ├── TimelineView.tsx        # Timeline container
│   │   ├── ChapterScene.tsx        # Chapter với parallax
│   │   ├── ArtifactCard.tsx        # Card hiện vật
│   │   ├── ArtifactDrawer.tsx      # Panel chi tiết
│   │   └── TimelineRail.tsx        # Progress rail
│   ├── contexts/
│   │   ├── LanguageContext.tsx     # VI/EN context
│   │   └── AccessibilityContext.tsx # A11y settings
│   ├── types/
│   │   └── index.ts                # TypeScript types
│   └── lib/
│       └── utils.ts                # Utility functions
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── next.config.js
```

## 🎨 Design Tokens

### Màu sắc
- `--c-copper-gold: #b87333` - Điểm nhấn đồng
- `--c-silver-gray: #bfc5cc` - Bề mặt bạc
- `--c-fintech-blue: #1f6feb` - Tương tác hiện đại
- `--c-bg: #0e0e0e` - Nền tối
- `--c-text: #e7e7e7` - Text chính

### Fonts
- **Serif:** Cormorant Garamond (tiêu đề, museum feel)
- **Sans:** Inter (nội dung, dễ đọc)

### Animations
- Cubic-bezier(0.2, 0.8, 0.2, 1) - Smooth easing
- Parallax: 6-18vh displacement
- 3D tilt: max 6° rotation

## 📝 Thêm hiện vật mới

### 1. Cập nhật JSON
Thêm vào `data/currency_data.json`:
```json
{
  "id": "unique-id",
  "period": "feudal|french-colonial|post-revolution|modern",
  "era": "Tên triều đại",
  "year": "YYYY",
  "yearStart": 970,
  "yearEnd": 970,
  "images": {
    "thumbnail": "/images/period/era/filename.jpg",
    "gallery": ["/images/..."]
  },
  "title": "English Title",
  "titleVietnamese": "Tên tiếng Việt",
  "description": "Mô tả chi tiết...",
  "tags": ["tag1", "tag2"]
}
```

### 2. Thêm ảnh
Đặt file ảnh vào thư mục đúng:
```
/public/images/{period}/{era}/filename.jpg
```

### 3. Cập nhật CSV (tùy chọn)
Thêm dòng vào `vietnamese_currency_history.csv` nếu cần thống kê.

## 🌐 i18n - Đa ngôn ngữ

Dùng `useLanguage` hook:
```tsx
const { t, language, setLanguage } = useLanguage()

// Usage
<h1>{t('Tiêu đề tiếng Việt', 'English Title')}</h1>
```

## ♿ Accessibility

### Keyboard Navigation
- Tab/Shift+Tab: Di chuyển giữa các elements
- Enter/Space: Kích hoạt buttons/links
- Esc: Đóng modals/drawers
- Arrow keys: Navigate galleries

### Screen Reader Support
- Semantic HTML với proper landmarks
- Alt text cho tất cả images
- ARIA labels cho interactive elements

### Reduce Motion
```tsx
const { reduceMotion, setReduceMotion } = useAccessibility()
// Disable animations khi reduceMotion = true
```

## 📊 Performance Optimization

### Image Optimization
- Dùng Next.js `<Image>` component
- Responsive images với `sizes` prop
- WebP/AVIF format

### Code Splitting
- Dynamic imports cho heavy components
- Lazy load charts và 3D scenes
- Prefetch next chapter

### Bundle Size
```bash
# Analyze bundle
npm run build
# Check .next/analyze
```

## 🧪 Testing

```bash
# Run linter
npm run lint

# Build test
npm run build

# Production test
npm start
```

## 🚀 Deployment

### Vercel (Recommended)
```bash
vercel
```

### Netlify
```bash
netlify deploy --prod
```

### Docker
```bash
docker build -t currency-exhibition .
docker run -p 3000:3000 currency-exhibition
```

## 📚 Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Animation:** Framer Motion
- **3D:** Three.js + React Three Fiber
- **Charts:** Recharts + D3
- **Icons:** Lucide React
- **Data:** JSON + CSV parsing

## 🎓 Educational Features

### Quiz System
- 3-5 câu hỏi mỗi chapter
- Multiple choice với feedback
- Link "Tìm hiểu thêm"

### Comparison Tool
- So sánh 2 hiện vật
- Highlight differences
- Side-by-side view

### Teacher Pack
- PDF export cho mỗi chapter
- Slide format
- Educational content

### Interactive Activities
- "Nếu bạn là quan đúc tiền?"
- Chọn materials → Simulate trade-offs
- Gamification elements

## 🐛 Known Issues

1. **Three.js SSR:** 3D components cần dynamic import với `ssr: false`
2. **CSV Encoding:** Đảm bảo UTF-8 encoding cho tiếng Việt
3. **Image Paths:** Public folder paths phải bắt đầu với `/`

## 🤝 Contributing

1. Fork repo
2. Create feature branch
3. Commit changes
4. Push to branch
5. Create Pull Request

## 📄 License

MIT License - Tự do sử dụng cho mục đích giáo dục và phi lợi nhuận.

## 📧 Contact

Questions? Open an issue hoặc contact maintainers.

## 🙏 Credits

- Data sources: Bảo tàng Lịch sử Quốc gia, Ngân hàng Nhà nước VN
- Images: Public domain / museum collections
- Design inspiration: Modern digital museums

---

**Happy Coding! 🎨💰🏛️**
