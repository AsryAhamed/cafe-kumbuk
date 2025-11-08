import React, { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { supabase } from './lib/supabaseClient'

// Public Pages
import Home from './pages/Home'
import Menu from './pages/Menu'
import ContactPage from './pages/ContactPage'

// Admin Pages
import AdminDashboard from './pages/AdminDashboard'
import AdminLogin from './pages/AdminLogin'

// Common Components
import FloatingReserveButton from './components/common/FloatingReserveButton'

// Wrapper component to handle floating button
function AppContent({ session }) {
  const location = useLocation()
  const isAdminRoute = location.pathname.includes('/admin')

  return (
    <>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/contact" element={<ContactPage />} />

        {/* Admin Routes */}
        <Route
          path="/admin/login"
          element={!session ? <AdminLogin /> : <Navigate to="/admin/dashboard" />}
        />
        <Route
          path="/admin/dashboard"
          element={session ? <AdminDashboard session={session} /> : <Navigate to="/admin/login" />}
        />
      </Routes>

      {/* Floating Reserve Button (only on public pages) */}
      {!isAdminRoute && <FloatingReserveButton />}
    </>
  )
}

function App() {
  const [session, setSession] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check active sessions
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session)
      setLoading(false)
    })

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session)
    })

    return () => subscription.unsubscribe()
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cream-50">
        <div className="animate-pulse text-coffee-500 text-2xl font-display">
          Loading...
        </div>
      </div>
    )
  }

  return (
    <Router>
      <div className="min-h-screen bg-cream-50">
        <AppContent session={session} />
      </div>
    </Router>
  )
}

export default App