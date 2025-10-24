# StudyNotion Landing Page

A beautiful, responsive landing page for StudyNotion - an online learning platform. This is a simplified version containing only the landing page UI without backend functionality.

## Features

- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Modern UI**: Clean, professional design with smooth animations
- **Interactive Components**: 
  - Hero section with video background
  - Code blocks with type animation
  - Course exploration cards
  - Timeline section
  - Instructor section
  - Review slider
  - Footer with comprehensive links

## Technologies Used

- **React 18**: Modern React with hooks
- **Tailwind CSS**: Utility-first CSS framework
- **React Router**: Client-side routing
- **React Icons**: Beautiful icons
- **Swiper**: Touch slider component
- **React Type Animation**: Text animation effects
- **React Rating Stars**: Star rating component

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. **Clone or download this project**

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000` to view the landing page.

### Building for Production

```bash
npm run build
```

This creates a `build` folder with optimized production files.

## Project Structure

```
src/
├── components/
│   ├── common/
│   │   ├── Navbar.jsx          # Navigation bar
│   │   ├── Footer.jsx          # Footer component
│   │   └── ReveiwSlider.jsx    # Review slider
│   └── core/
│       └── Home/
│           ├── HighLightText.jsx
│           ├── CTAbutton.jsx
│           ├── CodeBlocks.jsx
│           ├── LearningLanguageSection.jsx
│           ├── TimeLineSection.jsx
│           ├── InstructorSection.jsx
│           ├── ExploreMore.jsx
│           ├── CourseCard.jsx
│           ├── FooterText.jsx
│           └── FooterHeading.jsx
├── pages/
│   └── Home.jsx               # Main landing page
├── data/
│   ├── navbar-links.js        # Navigation links
│   ├── footer-links.js        # Footer links
│   └── homepage-explore.js    # Course data
├── assets/
│   ├── Images/                # All images
│   ├── Logo/                  # Logo files
│   └── TimeLineLogo/          # Timeline icons
├── App.jsx                    # Main app component
├── App.css                    # Custom styles
└── index.js                   # Entry point
```

## Customization

### Colors
The project uses a custom color palette defined in `tailwind.config.js`. You can modify the colors to match your brand.

### Content
- Update text content in the component files
- Replace images in the `src/assets/` folder
- Modify course data in `src/data/homepage-explore.js`
- Update navigation links in `src/data/navbar-links.js`

### Styling
- Custom styles are in `src/App.css`
- Tailwind configuration is in `tailwind.config.js`
- Global styles are in `src/index.css`

## Features Included

✅ **Hero Section**: Eye-catching banner with video background
✅ **Code Blocks**: Interactive code examples with animations
✅ **Course Exploration**: Tabbed interface for different course categories
✅ **Timeline Section**: Company milestones and achievements
✅ **Learning Tools**: Visual representation of learning features
✅ **Instructor Section**: Call-to-action for instructors
✅ **Reviews**: Customer testimonials slider
✅ **Footer**: Comprehensive footer with links and social media

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is for educational purposes. Feel free to use and modify as needed.

## Support

If you encounter any issues or have questions, please check the component files for implementation details.