# 🚀 DEPLOYMENT GUIDE

## Deployment Options

### Option 1: Vercel (Recommended) ⭐

Vercel là nền tảng tốt nhất cho Next.js deployment - zero configuration!

**Steps:**

1. **Push to GitHub**
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/your-username/mlnprjv2.git
git push -u origin main
```

2. **Deploy on Vercel**
- Truy cập [vercel.com](https://vercel.com)
- Click "Import Project"
- Chọn GitHub repository
- Vercel tự động detect Next.js
- Click "Deploy"

3. **Environment Variables** (if needed)
```
# Không cần env vars cho version hiện tại
# Nếu thêm API sau này, configure tại Vercel dashboard
```

4. **Domain**
- Vercel cung cấp `your-project.vercel.app` miễn phí
- Có thể add custom domain sau

**Build Time:** ~2-3 phút  
**Deploy Time:** ~30 giây  
**Cost:** FREE (Hobby tier)

---

### Option 2: Netlify

**Steps:**

1. **Build Configuration**
Tạo file `netlify.toml`:
```toml
[build]
  command = "npm run build"
  publish = ".next"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

2. **Deploy**
```bash
npm install -g netlify-cli
netlify login
netlify init
netlify deploy --prod
```

**Cost:** FREE (100GB bandwidth/month)

---

### Option 3: Docker Container

**Dockerfile:**
```dockerfile
FROM node:18-alpine AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci

FROM node:18-alpine AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

FROM node:18-alpine AS runner
WORKDIR /app
ENV NODE_ENV production
COPY --from=builder /app/public ./public
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static

EXPOSE 3000
CMD ["node", "server.js"]
```

**Build & Run:**
```bash
docker build -t mlnprjv2 .
docker run -p 3000:3000 mlnprjv2
```

---

### Option 4: Static Export (GitHub Pages, S3)

⚠️ **Note:** Một số features cần Server Components (không work với static export):
- API routes
- Server-side rendering
- Dynamic routing (nếu có)

**Build Static:**
```bash
# Thêm vào next.config.js
output: 'export'

# Build
npm run build

# Deploy folder `out/` lên hosting
```

---

## Pre-Deployment Checklist

### 1. Code Quality ✅
```bash
# Check lint
npm run lint

# Fix auto-fixable issues
npm run lint -- --fix

# Type check
npx tsc --noEmit
```

### 2. Build Test ✅
```bash
# Test production build locally
npm run build
npm start

# Check http://localhost:3000
```

### 3. Performance Optimization 🚀

**Images:**
```bash
# Install sharp for image optimization
npm install sharp
```

**Bundle Analysis:**
```bash
# Add to package.json scripts
"analyze": "ANALYZE=true npm run build"

# Run analysis
npm run analyze
```

### 4. Environment Configuration 🔧

**next.config.js:**
```javascript
module.exports = {
  images: {
    domains: [], // Add external image domains if needed
    formats: ['image/avif', 'image/webp'],
  },
  compress: true,
  poweredByHeader: false,
  reactStrictMode: true,
}
```

### 5. SEO Setup 📈

**Add to layout.tsx:**
```typescript
export const metadata: Metadata = {
  title: 'Dòng Tiền Qua Các Triều Đại | Vietnamese Currency Museum',
  description: 'Digital exhibition of Vietnamese currency from 970 to present',
  keywords: 'Vietnamese currency, museum, exhibition, history',
  openGraph: {
    title: 'Dòng Tiền Qua Các Triều Đại',
    description: 'Digital exhibition of Vietnamese currency',
    images: ['/og-image.jpg'],
  },
}
```

### 6. Analytics (Optional) 📊

**Google Analytics:**
```tsx
// app/layout.tsx
<Script
  src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"
  strategy="afterInteractive"
/>
```

---

## Post-Deployment

### 1. Performance Check
- Run Lighthouse audit (DevTools → Lighthouse)
- Target: 90+ Performance, 100 Accessibility, 100 Best Practices, 100 SEO

### 2. Browser Testing
- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Android)

### 3. Monitoring
- Set up error tracking (Sentry, Bugsnag)
- Monitor Core Web Vitals
- Check analytics for user behavior

---

## Troubleshooting

### Build Fails

**Error: "Module not found"**
```bash
rm -rf node_modules package-lock.json
npm install
```

**Error: "Out of memory"**
```bash
# Increase Node memory
NODE_OPTIONS="--max-old-space-size=4096" npm run build
```

### Images Not Loading

**Fix paths:**
- Ensure all images in `/public/images/`
- Use `/images/...` NOT `./images/...` in JSON
- Check file names (case-sensitive)

### 3D Gallery Not Working

**Issue:** Three.js SSR errors
**Solution:** Already handled với dynamic import
```tsx
const Gallery3D = dynamic(() => import('./Gallery3D'), { ssr: false })
```

### Slow Build Times

**Optimize:**
```bash
# Use SWC compiler (already enabled in Next.js 14)
# Enable experimental features in next.config.js
experimental: {
  optimizePackageImports: ['recharts', 'framer-motion'],
}
```

---

## Production URLs

After deployment, your app will be available at:

- **Vercel:** `https://mlnprjv2.vercel.app`
- **Netlify:** `https://mlnprjv2.netlify.app`
- **Custom Domain:** Configure trong platform settings

---

## Maintenance

### Update Dependencies
```bash
# Check outdated packages
npm outdated

# Update all (be careful!)
npm update

# Update specific package
npm update next@latest
```

### Monitor Performance
- Set up Vercel Analytics
- Use Lighthouse CI for regression testing
- Monitor bundle size với bundlephobia.com

---

## Security

### Headers (next.config.js)
```javascript
async headers() {
  return [
    {
      source: '/:path*',
      headers: [
        {
          key: 'X-Frame-Options',
          value: 'DENY',
        },
        {
          key: 'X-Content-Type-Options',
          value: 'nosniff',
        },
        {
          key: 'Referrer-Policy',
          value: 'origin-when-cross-origin',
        },
      ],
    },
  ]
},
```

### Content Security Policy
```javascript
// Add to layout.tsx <head>
<meta
  httpEquiv="Content-Security-Policy"
  content="default-src 'self'; script-src 'self' 'unsafe-eval'; style-src 'self' 'unsafe-inline';"
/>
```

---

## Cost Estimates

| Platform | Free Tier | Paid (if needed) |
|----------|-----------|------------------|
| **Vercel** | 100GB bandwidth, unlimited projects | $20/month Pro |
| **Netlify** | 100GB bandwidth, 300 build minutes | $19/month Pro |
| **AWS Amplify** | 5GB bandwidth, 1000 build minutes | Pay as you go |
| **Cloudflare Pages** | Unlimited bandwidth | $20/month Pro |

**Recommended:** Start với Vercel free tier - đủ cho traffic vừa và nhỏ.

---

## Support

- **Vercel Docs:** [vercel.com/docs](https://vercel.com/docs)
- **Next.js Docs:** [nextjs.org/docs](https://nextjs.org/docs)
- **Deployment Issues:** Check Vercel/Netlify logs
- **Build Logs:** Available in platform dashboard

---

**Ready to Deploy!** 🚀🎉

Để bắt đầu, recommend:
1. Push code lên GitHub
2. Deploy trên Vercel (1 click)
3. Test thoroughly
4. Share link! 🎨💰
