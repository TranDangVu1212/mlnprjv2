# HƯỚNG DẪN HOÀN THIỆN DỰ ÁN

## 🎯 Các bước tiếp theo

### 1. Cài đặt dependencies
```bash
cd e:\mlnprjv2
npm install
```

### 2. Chạy development server
```bash
npm run dev
```

### 3. Các components cần hoàn thiện (theo thứ tự ưu tiên)

#### A. FilterBar Component (PRIORITY: HIGH)
**File:** `src/components/FilterBar.tsx`

```tsx
'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Filter, Search, X } from 'lucide-react'
import { useLanguage } from '@/contexts/LanguageContext'

export default function FilterBar({ onFilterChange }: { onFilterChange: (filters: any) => void }) {
  const { t } = useLanguage()
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedPeriods, setSelectedPeriods] = useState<string[]>([])
  const [selectedEras, setSelectedEras] = useState<string[]>([])
  const [yearRange, setYearRange] = useState<[number, number]>([970, 2025])

  // Implementation...
  return (
    <div className="glass-panel p-6 mb-8">
      {/* Search input */}
      {/* Period checkboxes */}
      {/* Era select */}
      {/* Year range slider */}
      {/* Apply/Reset buttons */}
    </div>
  )
}
```

#### B. DataLens Page (PRIORITY: HIGH)
**File:** `src/app/data-lens/page.tsx`

```tsx
'use client'

import { useEffect, useState } from 'react'
import { BarChart, LineChart, AreaChart, Bar, Line, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import { csvParse } from 'd3-dsv'

export default function DataLensPage() {
  const [csvData, setCSVData] = useState<any[]>([])

  useEffect(() => {
    fetch('/data/vietnamese_currency_history.csv')
      .then(res => res.text())
      .then(text => {
        const parsed = csvParse(text)
        setCSVData(parsed)
      })
  }, [])

  // Process data for charts
  // Create interactive visualizations
  return (
    <div className="min-h-screen py-24 px-4">
      <h1>Ống kính dữ liệu</h1>
      {/* Charts here */}
    </div>
  )
}
```

#### C. Gallery3D Component (PRIORITY: MEDIUM)
**File:** `src/components/Gallery3D.tsx`

```tsx
'use client'

import dynamic from 'next/dynamic'
import { Suspense } from 'react'

const Gallery3DInner = dynamic(() => import('./Gallery3DInner'), { 
  ssr: false,
  loading: () => <div>Loading 3D...</div>
})

export default function Gallery3D({ artifacts }: { artifacts: any[] }) {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Gallery3DInner artifacts={artifacts} />
    </Suspense>
  )
}
```

**File:** `src/components/Gallery3DInner.tsx`
```tsx
import { Canvas } from '@react-three/fiber'
import { OrbitControls, PerspectiveCamera } from '@react-three/drei'

export default function Gallery3DInner({ artifacts }: { artifacts: any[] }) {
  return (
    <div className="h-screen">
      <Canvas>
        <PerspectiveCamera makeDefault position={[0, 1.6, 5]} />
        <ambientLight intensity={0.5} />
        <OrbitControls />
        {/* 3D corridor and display cases */}
      </Canvas>
    </div>
  )
}
```

#### D. Quiz Component (PRIORITY: MEDIUM)
**File:** `src/components/Quiz.tsx`

```tsx
'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, X } from 'lucide-react'

const quizData = {
  'feudal': [
    {
      question: { vi: 'Tiền Thái Bình Hưng Bảo được đúc năm nào?', en: 'When was Thai Binh Hung Bao minted?' },
      options: { vi: ['968', '970', '980', '1000'], en: ['968', '970', '980', '1000'] },
      correctAnswer: 1,
      explanation: { vi: 'Năm 970...', en: 'In 970...' }
    }
  ]
}

export default function Quiz({ chapterId }: { chapterId: string }) {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [showExplanation, setShowExplanation] = useState(false)

  // Implementation...
}
```

#### E. CompareTray Component (PRIORITY: LOW)
**File:** `src/components/CompareTray.tsx`

```tsx
'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'

export default function CompareTray() {
  const [compareItems, setCompareItems] = useState<any[]>([])

  // Drag and drop functionality
  // Side-by-side comparison view
  return (
    <div className="fixed bottom-0 left-0 right-0 glass-panel p-4">
      {/* Compare slots */}
    </div>
  )
}
```

#### F. PDF Export (PRIORITY: LOW)
**File:** `src/lib/pdfExport.ts`

```tsx
// Use libraries like jsPDF or react-pdf
export async function exportChapterToPDF(chapterId: string) {
  // Gather chapter content
  // Generate PDF
  // Trigger download
}
```

### 4. Tích hợp components vào pages

**Update `src/app/page.tsx`:**
```tsx
import FilterBar from '@/components/FilterBar'
import Gallery3D from '@/components/Gallery3D'

export default function Home() {
  return (
    <main>
      <Navigation />
      <Hero />
      <FilterBar onFilterChange={(filters) => console.log(filters)} />
      <TimelineView />
      <Gallery3D artifacts={[]} />
    </main>
  )
}
```

### 5. Educational Content Integration

**Update `src/components/ArtifactDrawer.tsx`** để thêm educational blocks:

```tsx
// Trong tab 'story'
<div className="space-y-8">
  {/* Why it matters */}
  <section>
    <h4 className="text-lg font-semibold mb-3">Vì sao quan trọng</h4>
    <p>...</p>
  </section>

  {/* Design analysis */}
  <section>
    <h4 className="text-lg font-semibold mb-3">Giải mã thiết kế</h4>
    <ul>
      <li>Chữ viết: ...</li>
      <li>Biểu tượng: ...</li>
      <li>Niên hiệu: ...</li>
    </ul>
  </section>

  {/* Debates & myths */}
  <section>
    <h4 className="text-lg font-semibold mb-3">Tranh luận & giai thoại</h4>
    <p>...</p>
  </section>

  {/* Quick comparison */}
  <section>
    <h4 className="text-lg font-semibold mb-3">So sánh nhanh</h4>
    {/* Comparison widget */}
  </section>
</div>
```

### 6. Responsive & Mobile Optimization

- Test trên mobile (< 768px)
- Adjust parallax displacement cho mobile
- Optimize image loading
- Touch gestures cho gallery

### 7. SEO & Meta Tags

**Update each page metadata:**
```tsx
export const metadata = {
  title: 'Chapter Title | Currency Exhibition',
  description: '...',
  openGraph: { ... }
}
```

### 8. Performance Checklist

- [ ] Images optimized (WebP/AVIF)
- [ ] Code splitting implemented
- [ ] Lazy loading for below-fold content
- [ ] Prefetch next chapter
- [ ] Bundle size < 200KB (gzipped)
- [ ] Lighthouse score > 90

### 9. Accessibility Checklist

- [ ] Keyboard navigation works
- [ ] Screen reader tested
- [ ] Focus indicators visible
- [ ] Color contrast ratio > 4.5:1
- [ ] Reduced motion respected
- [ ] Alt text for all images

### 10. Testing

```bash
# Lint
npm run lint

# Build test
npm run build

# Check bundle size
npm run build -- --analyze
```

## 🎨 Customization Tips

### Thay đổi màu theme:
Edit `tailwind.config.ts`:
```ts
colors: {
  'copper-gold': '#YOUR_COLOR',
  // ...
}
```

### Thêm fonts:
Edit `src/app/layout.tsx`:
```tsx
import { Your_Font } from 'next/font/google'
```

### Adjust parallax:
Edit `src/components/ChapterScene.tsx`:
```tsx
const y1 = useTransform(scrollYProgress, [0, 1], [0, -150]) // Increase displacement
```

## 📦 Deployment

### Vercel (Recommended):
```bash
npm i -g vercel
vercel
```

### Build for production:
```bash
npm run build
npm start
```

## 🐛 Troubleshooting

### "Cannot find module 'react'":
```bash
npm install react react-dom @types/react @types/react-dom
```

### Three.js SSR errors:
Use dynamic import with `ssr: false`

### CSV encoding issues:
Ensure UTF-8 encoding:
```bash
iconv -f ISO-8859-1 -t UTF-8 input.csv > output.csv
```

## 📚 Resources

- [Next.js Docs](https://nextjs.org/docs)
- [Framer Motion](https://www.framer.com/motion/)
- [Three.js Journey](https://threejs-journey.com/)
- [Recharts](https://recharts.org/)
- [Tailwind CSS](https://tailwindcss.com/)

## ✅ Final Checklist

- [ ] All dependencies installed
- [ ] Dev server runs without errors
- [ ] All images loaded correctly
- [ ] Multilingual (VI/EN) working
- [ ] Accessibility toggles working
- [ ] Timeline scrolling smooth
- [ ] Cards flip on hover
- [ ] Drawer opens on click
- [ ] Filters working
- [ ] Charts rendering
- [ ] 3D gallery (if implemented)
- [ ] Quiz functional
- [ ] Compare tool working
- [ ] Mobile responsive
- [ ] Performance optimized
- [ ] SEO meta tags
- [ ] README complete

---

**Good luck with your Vietnamese Currency Exhibition! 🎨💰🏛️**
