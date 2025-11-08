# Café Kumbuk - Full Stack Plant-Based Café Website

A modern, responsive café website built with React, Vite, Tailwind CSS, and Supabase, featuring a complete admin dashboard for menu management.

## 🚀 Features

- **Responsive Design**: Mobile-first approach with optimized layouts for all screen sizes
- **Dynamic Menu System**: Real-time menu management through admin dashboard
- **Authentication**: Secure admin login/signup with Supabase Auth
- **Image Upload**: Direct image upload to Supabase Storage
- **Smooth Animations**: Framer Motion for engaging user experiences
- **SEO Optimized**: React Helmet Async for meta tags
- **Modern UI**: Tailwind CSS with custom color palette

## 📋 Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Supabase account

## 🛠️ Setup Instructions

### 1. Clone and Install
```bash
# Navigate to project directory
cd cafe-kumbuk

# Install dependencies
npm install
```

### 2. Configure Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to **Settings** > **API** and copy your project URL and anon key
3. Create `.env` file in the root directory:
```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 3. Set Up Database

Run the SQL schema provided in this README (Database Schema section) in your Supabase SQL Editor to create all necessary tables and policies.

### 4. Create Storage Bucket

1. Go to **Storage** in your Supabase dashboard
2. Create a new public bucket named `menu-images`
3. Set the bucket to public access

### 5. Run Development Server
```bash
npm run dev
```

Visit `http://localhost:5173` to see your site!

## 📦 Build for Production
```bash
npm run build
```

The build files will be in the `dist` folder, ready for deployment.

## 🚀 Deployment

### Netlify

1. Push code to GitHub
2. Connect repository to Netlify
3. Set environment variables in Netlify dashboard
4. Deploy!

### Vercel

1. Push code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy!

## 🔑 Default Admin Setup

After running the database schema, you can create an admin account by:

1. Visit `/admin/login`
2. Click "Sign Up"
3. Enter email and password
4. Check email for confirmation link
5. After confirmation, login to access the dashboard

## 📱 Pages

- **/** - Home page with hero, about, menu preview, and contact
- **/menu** - Full menu with category filtering
- **/contact** - Contact information and map
- **/admin/login** - Admin authentication
- **/admin/dashboard** - Admin panel with menu management

## 🎨 Customization

### Colors

Edit `tailwind.config.js` to change the color scheme:
```javascript
colors: {
  cream: { /* ... */ },
  coffee: { /* ... */ },
  sage: { /* ... */ },
}
```

### Contact Information

Update contact details in:
- `src/components/public/Contact.jsx`
- `src/components/common/FloatingReserveButton.jsx`
- `src/components/public/Footer.jsx`

### Google Maps

Replace the iframe src in `Contact.jsx` with your location's embed code.

## 📚 Tech Stack

- **React 18** - UI library
- **Vite** - Build tool
- **Tailwind CSS 3.3** - Styling
- **Framer Motion** - Animations
- **Supabase** - Backend (Database, Auth, Storage)
- **React Router** - Routing
- **Lucide React** - Icons
- **React Helmet Async** - SEO

## 🤝 Contributing

Feel free to submit issues and enhancement requests!

## 📄 License

MIT License - feel free to use this project for your café!

---

Built with ❤️ for Café Kumbuk