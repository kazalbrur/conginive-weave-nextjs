# CognitiveWeave - AI & Full Stack Development Solutions

A modern, responsive website for CognitiveWeave - a leading AI, Full Stack Web Application, Mobile Application Development and UI/UX Development firm.

## 🚀 Features

- **Modern Design**: Beautiful, professional UI with smooth animations and responsive layout
- **Fully Responsive**: Optimized for all devices (mobile, tablet, desktop)
- **Performance Optimized**: Built with Next.js 14 for optimal performance
- **Contact Form**: Integrated EmailJS for seamless contact form functionality
- **Smooth Navigation**: Scroll-to-section navigation with mobile-friendly menu
- **Professional Sections**: Hero, Services, About, Pricing, Testimonials, Blog, and Contact
- **SEO Optimized**: Meta tags, structured data, and semantic HTML
- **Modular Architecture**: Clean, maintainable component structure

## 🛠️ Technologies Used

- **Framework**: Next.js 14
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Fonts**: Google Fonts (Sora, Manrope, DM Sans, Plus Jakarta Sans)
- **Email**: EmailJS for contact form
- **Animations**: CSS animations and Framer Motion ready

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (version 18 or higher)
- npm or yarn
- Git

## 🚀 Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/your-username/cognitiveweave.git
cd cognitiveweave
```

### 2. Install dependencies
```bash
npm install
# or
yarn install
```

### 3. Set up environment variables
```bash
cp .env.example .env.local
```

Edit `.env.local` with your EmailJS credentials:
```env
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key
```

### 4. Run the development server
```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📧 EmailJS Setup

1. Create an account at [EmailJS](https://www.emailjs.com/)
2. Create an email service (Gmail, Outlook, etc.)
3. Create an email template
4. Get your Service ID, Template ID, and Public Key
5. Add them to your `.env.local` file

### Email Template Variables
Your EmailJS template should include these variables:
- `{{from_name}}` - Sender's name
- `{{from_email}}` - Sender's email
- `{{subject}}` - Email subject
- `{{message}}` - Email message
- `{{to_email}}` - Your business email

## 🏗️ Project Structure

```
src/
├── app/
│   ├── globals.css          # Global styles
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Homepage
├── components/
│   ├── Header.tsx           # Navigation header
│   ├── Hero.tsx             # Hero section
│   ├── FeatureBanners.tsx   # Service feature banners
│   ├── Capabilities.tsx     # About/capabilities section
│   ├── HowItWorks.tsx       # Process section
│   ├── PricingPlans.tsx     # Pricing section
│   ├── Testimonials.tsx     # Client testimonials
│   ├── Blog.tsx             # Blog/insights section
│   ├── Partners.tsx         # Technologies section
│   ├── ContactForm.tsx      # Contact form with EmailJS
│   └── Footer.tsx           # Footer with contact info
└── lib/
    └── utils.ts             # Utility functions
```

## 🎨 Customization

### Colors
The website uses a custom color palette defined in `tailwind.config.js`:
- `ai-purple`: #8258C8
- `ai-blue`: #6766C8
- `ai-cyan`: #2C84C8
- `ai-teal`: #45D0BD
- `ai-light-blue`: #44B6E9
- `ai-dark`: #1F1F1F

### Content
Update the following files to customize content:
- Component files in `src/components/` for section content
- `src/app/layout.tsx` for meta tags and SEO
- `src/app/globals.css` for global styles

### Fonts
The project uses Google Fonts. Update the font imports in:
- `src/app/layout.tsx` (HTML head)
- `tailwind.config.js` (font families)

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to [Vercel](https://vercel.com)
3. Add your environment variables in Vercel dashboard
4. Deploy automatically

### Netlify
1. Build the project: `npm run build`
2. Upload the `out` folder to Netlify
3. Add environment variables in Netlify dashboard

### Other Platforms
The project exports as static files (`output: 'export'`), so it can be deployed to any static hosting service.

## 🔧 Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 📱 Responsive Design

The website is fully responsive with breakpoints:
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

## ♿ Accessibility

- Semantic HTML structure
- Proper ARIA labels
- Keyboard navigation support
- High contrast ratios
- Screen reader friendly

## 🔍 SEO Features

- Meta tags and Open Graph data
- Structured data markup
- Semantic HTML
- Optimized images
- Fast loading times

## 🐛 Troubleshooting

### Common Issues

1. **EmailJS not working**
   - Check environment variables
   - Verify EmailJS service status
   - Check browser console for errors

2. **Styles not loading**
   - Clear browser cache
   - Restart development server
   - Check Tailwind configuration

3. **Build errors**
   - Check Node.js version (18+)
   - Clear node_modules and reinstall
   - Check for TypeScript errors

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📞 Support

For support, email contact@cognitiveweave.com or create an issue in the GitHub repository.

## 🙏 Acknowledgments

- Design inspiration from modern AI and tech companies
- Icons by [Lucide](https://lucide.dev/)
- Fonts by [Google Fonts](https://fonts.google.com/)
- Email service by [EmailJS](https://www.emailjs.com/)

---

Built with ❤️ by CognitiveWeave