import React, { useState } from 'react'
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion'
import AdminNavbar from '../components/admin/AdminNavbar'
import Dashboard from '../components/admin/Dashboard'
import MenuManagement from '../components/admin/MenuManagement'
import { LayoutDashboard, UtensilsCrossed } from 'lucide-react'

const AdminDashboard = ({ session }) => {
  const [activeTab, setActiveTab] = useState('dashboard')

  const tabs = [
    { id: 'dashboard', name: 'Dashboard', icon: <LayoutDashboard className="w-5 h-5" /> },
    { id: 'menu', name: 'Menu Management', icon: <UtensilsCrossed className="w-5 h-5" /> },
  ]

  return (
    <div className="min-h-screen bg-cream-50">
      <AdminNavbar session={session} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tab Navigation */}
        <div className="bg-white rounded-2xl shadow-md mb-8 p-2">
          <div className="flex gap-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                  activeTab === tab.id
                    ? 'bg-sage-500 text-white shadow-lg'
                    : 'text-coffee-600 hover:bg-cream-100'
                }`}
              >
                {tab.icon}
                {tab.name}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
        >
          {activeTab === 'dashboard' && <Dashboard />}
          {activeTab === 'menu' && <MenuManagement />}
        </motion.div>
      </div>
    </div>
  )
}

export default AdminDashboard