# Long-Scale Website

Professional website for Long-Scale - Global Engineering & Market Entry Solutions

## 🚀 Quick Deploy to Vercel (Recommended)

### Method 1: One-Click Deploy
1. Push this folder to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project" → Import from GitHub
4. Select this repository
5. Click "Deploy"
6. Done! Your site is live at `your-project.vercel.app`

### Method 2: Deploy via Vercel CLI
```bash
# Install Vercel CLI
npm i -g vercel

# In this directory, run:
cd ~/long-scale-website
vercel

# Follow the prompts, then:
vercel --prod
```

### Method 3: Manual Deploy
```bash
# Build the project
npm run build

# The output is in .next folder
# Upload to any static hosting service
```

## 🔗 Custom Domain Setup

After deploying to Vercel:
1. Go to your project on Vercel Dashboard
2. Settings → Domains
3. Add `www.long-scale.com`
4. Vercel will provide DNS records
5. Update your domain's DNS settings at your registrar
6. Wait for DNS propagation (usually 5-30 minutes)
7. SSL is automatically configured ✅

## 📝 Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## 📂 Project Structure

```
long-scale-website/
├── src/
│   └── app/
│       ├── layout.tsx    # Root layout
│       ├── page.tsx      # Homepage (single-page app)
│       └── globals.css   # Global styles
├── public/               # Static assets
├── next.config.js        # Next.js config
├── tailwind.config.js    # Tailwind CSS config
└── package.json          # Dependencies
```

## 🎨 Customization

### Update Content
Edit `src/app/page.tsx` to update:
- Company information
- Services
- Case studies
- Contact details

### Update Styles
- Colors: Edit `tailwind.config.js` (primary color palette)
- Fonts: Update Google Fonts import in `globals.css`
- Layout: Modify Tailwind classes in `page.tsx`

### Add Images
1. Put images in `public/` folder
2. Reference as `/image-name.jpg` in code

## 📦 What's Included

- ✅ Responsive design (mobile-friendly)
- ✅ Modern UI with smooth animations
- ✅ SEO optimized
- ✅ Fast loading (Next.js optimization)
- ✅ Contact form (ready for backend integration)
- ✅ All 6 sections from your framework:
  - Home
  - About Us
  - Services
  - Case Studies
  - Partners
  - Contact

## 🔧 Next Steps

1. **Deploy to Vercel** (free, fast, reliable)
2. **Connect your domain** www.long-scale.com
3. **Customize content** with your actual company info
4. **Add real images** (team photos, office, projects)
5. **Set up contact form backend** (optional)
6. **Add analytics** (Google Analytics, optional)

## 💡 Tips

- Vercel free tier is perfect for this website
- Automatic SSL/HTTPS included
- Automatic deployments when you push to GitHub
- Preview deployments for every branch
- Global CDN for fast loading worldwide

---

**Need help?** Just ask! 🚀
