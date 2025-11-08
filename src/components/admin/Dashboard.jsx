import React, { useState, useEffect } from 'react'
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion'
import { UtensilsCrossed, Layers, Package } from 'lucide-react'
import { supabase } from '../../lib/supabaseClient'

const Dashboard = () => {
  const [stats, setStats] = useState({
    categories: 0,
    subcategories: 0,
    menuItems: 0,
  })

  useEffect(() => {
    fetchStats()
  }, [])

  const fetchStats = async () => {
    try {
      const [categoriesRes, subcategoriesRes, itemsRes] = await Promise.all([
        supabase.from('categories').select('id', { count: 'exact', head: true }),
        supabase.from('subcategories').select('id', { count: 'exact', head: true }),
        supabase.from('menu_items').select('id', { count: 'exact', head: true }),
      ])

      setStats({
        categories: categoriesRes.count || 0,
        subcategories: subcategoriesRes.count || 0,
        menuItems: itemsRes.count || 0,
      })
    } catch (error) {
      console.error('Error fetching stats:', error)
    }
  }

  const statCards = [
    {
      icon: <Layers className="w-8 h-8" />,
      title: 'Categories',
      value: stats.categories,
      color: 'bg-blue-500',
    },
    {
      icon: <Package className="w-8 h-8" />,
      title: 'Subcategories',
      value: stats.subcategories,
      color: 'bg-purple-500',
    },
    {
      icon: <UtensilsCrossed className="w-8 h-8" />,
      title: 'Menu Items',
      value: stats.menuItems,
      color: 'bg-green-500',
    },
  ]

  return (
    <div>
      <h2 className="text-3xl font-display font-bold text-coffee-600 mb-8">
        Dashboard Overview
      </h2>

      <div className="grid md:grid-cols-3 gap-6">
        {statCards.map((stat, index) => (
          <motion.div
            key={index}
            className="bg-white rounded-2xl shadow-md p-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-coffee-400 text-sm mb-1">{stat.title}</p>
                <p className="text-3xl font-bold text-coffee-600">{stat.value}</p>
              </div>
              <div className={`${stat.color} text-white p-4 rounded-xl`}>
                {stat.icon}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-12 bg-white rounded-2xl shadow-md p-8">
        <h3 className="text-xl font-semibold text-coffee-600 mb-4">
          Quick Actions
        </h3>
        <p className="text-coffee-400">
          Use the menu management section to add, edit, or delete menu items.
          All changes will be reflected on the public website in real-time.
        </p>
      </div>
    </div>
  )
}

export default Dashboard