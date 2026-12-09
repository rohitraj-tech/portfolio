# Portfolio Website

> **Development status:** Source is available for development and review. Runtime functionality, production readiness and performance have not been independently verified. See [engineering review, architecture and release gates](docs/ENGINEERING_REVIEW.md). Automated checks are configured in [GitHub Actions](../../actions).


A modern, fully functional portfolio website built with React, Three.js, and Framer Motion. Features interactive 3D elements, smooth animations, and a responsive design.

## 🚀 Features

- **Interactive 3D Background**: Three.js powered 3D scene with floating shapes and particle effects
- **Smooth Animations**: Framer Motion animations throughout the site
- **Responsive Design**: Mobile-first approach with full responsiveness
- **Modern UI/UX**: Clean, professional design with glass morphism effects
- **Smooth Scrolling**: Seamless navigation between sections
- **Contact Form**: Functional contact form with validation
- **Project Showcase**: Filterable project gallery
- **Skills Section**: Interactive skills display with progress bars
- **Loading Screen**: Elegant loading animation

## 🛠️ Technologies Used

- **React 19** - Frontend framework
- **Three.js** - 3D graphics and animations
- **@react-three/fiber** - React renderer for Three.js
- **@react-three/drei** - Useful helpers for Three.js
- **Framer Motion** - Animation library
- **Vite** - Build tool and development server
- **CSS3** - Styling with modern CSS features

## 📦 Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## 🏗️ Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## 📁 Project Structure

```
portfolio/
├── public/
│   └── vite.svg
├── src/
│   ├── components/
│   │   ├── Navigation.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Projects.jsx
│   │   ├── Skills.jsx
│   │   ├── Contact.jsx
│   │   └── Scene3D.jsx
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
└── README.md
```

## 🎨 Customization

### Personal Information
Update the following files with your personal information:

1. **Hero Section** (`src/components/Hero.jsx`):
   - Change name, title, and description
   - Update statistics

2. **About Section** (`src/components/About.jsx`):
   - Update personal description
   - Modify skills and experience

3. **Projects Section** (`src/components/Projects.jsx`):
   - Add your projects
   - Update project details and links

4. **Contact Section** (`src/components/Contact.jsx`):
   - Update contact information
   - Add social media links

5. **HTML Meta Tags** (`index.html`):
   - Update title, description, and meta tags

### Styling
- **Colors**: Update CSS variables in `src/index.css`
- **Fonts**: Change font imports in `src/index.css`
- **3D Scene**: Modify `src/components/Scene3D.jsx` for different 3D elements

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically

### Netlify
1. Build the project: `npm run build`
2. Upload the `dist` folder to Netlify
3. Configure build settings if needed

### GitHub Pages
1. Install gh-pages: `npm install --save-dev gh-pages`
2. Add deploy script to package.json:
   ```json
   "scripts": {
     "deploy": "gh-pages -d dist"
   }
   ```
3. Build and deploy: `npm run build && npm run deploy`

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit your changes: `git commit -m 'Add some feature'`
4. Push to the branch: `git push origin feature-name`
5. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- Three.js community for amazing 3D graphics library
- Framer Motion team for smooth animations
- React team for the excellent framework
- Vite team for the fast build tool

## 📞 Support

If you have any questions or need help, feel free to reach out:

- Email: your.email@example.com
- LinkedIn: [Your LinkedIn Profile]
- GitHub: [Your GitHub Profile]

---

Made with ❤️ and React