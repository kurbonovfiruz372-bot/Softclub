# SoftClub - IT Education Platform

A modern, multi-page website for SoftClub, an online platform where users can browse and purchase IT courses.

## 🌟 Features

- **Multi-page Architecture**: Separate pages for Home, Courses, Course Details, About, Reviews, and Contact
- **Modern UI/UX**: Professional design inspired by Stripe, Apple, and Notion
- **Fully Responsive**: Optimized for mobile, tablet, and desktop devices
- **Dark/Light Mode**: Theme toggle with persistent preference storage
- **Course Filtering**: Filter courses by category (Frontend, Backend, Design, AI, DevOps)
- **Search Functionality**: Real-time search across course titles and descriptions
- **Smooth Animations**: Fade-in animations and hover effects throughout
- **Contact Form**: Validated form with loading states and notifications
- **Interactive Components**: Accordion curriculum, rating breakdown, and more

## 📁 Project Structure

```
softclub-website/
├── index.html              # Home page
├── courses.html            # Courses listing page
├── course-details.html     # Individual course details
├── about.html              # About page
├── reviews.html            # Reviews/testimonials page
├── contact.html            # Contact page with form
├── css/
│   └── styles.css          # Main stylesheet with all styles
├── js/
│   ├── main.js             # Core JavaScript (theme, navigation, animations)
│   ├── courses.js          # Course filtering and search
│   └── contact.js          # Contact form handling
└── README.md               # This file
```

## 🎨 Design System

### Colors
- **Primary**: Dark Navy (#0a1628)
- **Accent**: Blue (#3b82f6)
- **Text**: White (dark mode) / Dark (light mode)
- **Background**: Dark navy (dark mode) / White (light mode)

### Typography
- **Font Family**: System fonts (San Francisco, Segoe UI, Roboto)
- **Headings**: Bold, tight letter-spacing
- **Body**: 16px base size, 1.6 line height

### Components
- **Cards**: Rounded corners, soft shadows, hover effects
- **Buttons**: Gradient backgrounds, smooth transitions
- **Forms**: Clean inputs with focus states
- **Navigation**: Sticky header with active state indicators

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- A local web server (optional, for development)

### Installation

1. **Clone or download the project**
   ```bash
   cd C:\Users\Администратор\CascadeProjects\softclub-website
   ```

2. **Open the website**
   - Simply open `index.html` in your web browser
   - Or use a local server for better development experience:
     ```bash
     # Using Python
     python -m http.server 8000
     
     # Using Node.js (with http-server)
     npx http-server
     ```

3. **Navigate to pages**
   - Home: `index.html`
   - Courses: `courses.html`
   - About: `about.html`
   - Reviews: `reviews.html`
   - Contact: `contact.html`

## 📄 Page Descriptions

### Home Page (`index.html`)
- Hero section with call-to-action buttons
- Statistics section (students, courses, success rate)
- Featured courses preview
- About section preview
- Testimonials preview
- Call-to-action section

### Courses Page (`courses.html`)
- Course grid with filtering by category
- Real-time search functionality
- Course cards with images, ratings, and pricing
- Responsive grid layout

### Course Details Page (`course-details.html`)
- Large banner image
- Course information and metadata
- Learning objectives and prerequisites
- Curriculum with accordion modules
- Student reviews
- Pricing card with enrollment button
- Instructor information

### About Page (`about.html`)
- Company story and history
- Mission and values
- Team member profiles
- Statistics and achievements
- Call-to-action

### Reviews Page (`reviews.html`)
- Overall rating summary with breakdown
- Student testimonials with avatars
- Star ratings and course references
- Load more functionality

### Contact Page (`contact.html`)
- Contact form with validation
- Contact information (address, email, phone)
- Social media links
- Map placeholder
- FAQ section

## 🔧 Customization

### Changing Colors
Edit the CSS variables in `css/styles.css`:
```css
:root {
  --primary-color: #0a1628;
  --accent-color: #3b82f6;
  /* ... other variables */
}
```

### Adding New Courses
Add course cards to `courses.html`:
```html
<div class="course-card" data-category="category">
  <div class="course-image">
    <img src="image-url" alt="Course Title">
    <span class="badge badge-primary">Category</span>
  </div>
  <div class="course-content">
    <h3>Course Title</h3>
    <p>Course description</p>
    <!-- ... -->
  </div>
</div>
```

### Modifying Theme
The dark/light mode is controlled by the `data-theme` attribute on the `<html>` element. Theme preference is stored in `localStorage`.

## 🎯 JavaScript Features

### Main JavaScript (`js/main.js`)
- Theme toggle with localStorage persistence
- Mobile menu toggle
- Active navigation link highlighting
- Smooth scroll for anchor links
- Scroll-triggered animations
- Curriculum accordion toggle
- Form validation helpers
- Notification system

### Courses JavaScript (`js/courses.js`)
- Category filtering
- Real-time search
- Hover effects
- No results handling

### Contact JavaScript (`js/contact.js`)
- Form validation
- Email validation
- Loading states
- Success/error notifications

## 📱 Responsive Breakpoints

- **Desktop**: 1024px and above
- **Tablet**: 768px - 1023px
- **Mobile**: Below 768px

## 🔒 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📸 Images

All images are sourced from Unsplash and are free to use. To replace images:
1. Find new images on Unsplash or similar
2. Update the `src` attributes in HTML files
3. Ensure images are optimized for web

## 🚦 Performance

- Minimal JavaScript dependencies
- CSS animations instead of heavy libraries
- Optimized image loading
- Efficient DOM manipulation

## 📝 License

This project is created for demonstration purposes.

## 🤝 Contributing

This is a demonstration project. For production use, consider:
- Adding a backend API
- Implementing user authentication
- Adding payment processing
- Setting up a database
- Adding analytics

## 📞 Support

For questions or issues, please refer to the contact information on the website or open an issue in the repository.

---

**Built with ❤️ for SoftClub**
