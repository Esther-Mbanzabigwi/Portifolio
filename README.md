# Esther Mbanzabigwi - Portfolio

A modern, responsive portfolio website showcasing software engineering and AI research work, built with Next.js, TypeScript, and Tailwind CSS.

## 🚀 Features

- **Modern Design**: Clean, professional layout with smooth animations
- **Responsive**: Optimized for all devices (mobile, tablet, desktop)
- **Performance**: Built with Next.js for optimal loading speeds
- **Accessibility**: WCAG compliant with proper semantic HTML
- **SEO Optimized**: Meta tags and structured data for better search visibility

## 📋 Sections

1. **Hero Section**: Introduction and call-to-action
2. **Skills**: Organized by categories (AI/ML, Software Development, etc.)
3. **Projects**: Major projects with impact statements and tech stacks
4. **Achievements**: Notable accomplishments and recognitions
5. **Education**: Academic background and specialized training
6. **Vision & Mission**: Personal "Why" and future plans
7. **Contact**: Professional contact information and social links

## 🛠️ Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Font**: Inter (Google Fonts)

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd my-portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📝 Customization

### Personal Information

Update the following files with your information:

1. **`src/app/layout.tsx`**: Update metadata (title, description, keywords)
2. **`src/app/page.tsx`**: Update personal details in the hero section
3. **`package.json`**: Update author and project information

### Content Updates

The main content is in `src/app/page.tsx`. You can easily update:

- **Skills**: Modify the skills array in the Skills section
- **Projects**: Update the projects array with your own projects
- **Achievements**: Add your accomplishments to the achievements array
- **Education**: Update education and training information
- **Contact**: Update email and social media links

### Styling

- **Colors**: Customize the color scheme in `tailwind.config.js`
- **Fonts**: Change fonts in `tailwind.config.js` and `src/app/globals.css`
- **Layout**: Modify spacing and layout in the component classes

## 🎨 Design System

### Colors
- **Primary**: Blue gradient (#0ea5e9 to #d946ef)
- **Secondary**: Purple accent (#d946ef)
- **Background**: Light gray (#f9fafb)
- **Text**: Dark gray (#111827)

### Typography
- **Font Family**: Inter
- **Headings**: Bold weights (600-700)
- **Body**: Regular weight (400)

### Spacing
- **Section Padding**: 4rem (64px) vertical, responsive horizontal
- **Component Spacing**: Consistent 1.5rem (24px) increments

## 📱 Responsive Design

The portfolio is fully responsive with breakpoints:
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🚀 Deployment

### Vercel (Recommended)

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Initial portfolio commit"
   git push origin main
   ```

2. **Deploy to Vercel**
   - Connect your GitHub repository to Vercel
   - Vercel will automatically detect Next.js and deploy

### Other Platforms

- **Netlify**: Use the Netlify CLI or connect via Git
- **AWS Amplify**: Connect your repository for automatic deployments
- **Custom Server**: Build and deploy the static files

## 🔧 Build Commands

```bash
# Development
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Lint code
npm run lint
```

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Contact

- **Email**: esther.mbanzabigwi@example.com
- **GitHub**: [@esther-mbanzabigwi](https://github.com/esther-mbanzabigwi)

---

Built with ❤️ using Next.js and Tailwind CSS
