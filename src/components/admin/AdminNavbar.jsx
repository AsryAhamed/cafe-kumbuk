import React from 'react'
import { Coffee, LogOut } from 'lucide-react'
import { supabase } from '../../lib/supabaseClient'

const AdminNavbar = ({ session }) => {
  const handleLogout = async () => {
    await supabase.auth.signOut()
  }

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-2">
            <Coffee className="w-8 h-8 text-coffee-500" />
            <span className="text-xl font-display font-bold text-coffee-600">
              Café Kumbuk Admin
            </span>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-sm text-coffee-400">
              {session?.user?.email}
            </span>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default AdminNavbar