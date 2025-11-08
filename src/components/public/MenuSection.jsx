import React, { useState, useEffect } from 'react'
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion'
import { supabase } from '../../lib/supabaseClient'
import LoadingSpinner from '../common/LoadingSpinner'

const MenuSection = () => {
  const [categories, setCategories] = useState([])
  const [selectedCategory, setSelectedCategory] = useState(null)
  const [menuItems, setMenuItems] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchCategories()
  }, [])

  useEffect(() => {
    if (selectedCategory) {
      fetchMenuItems(selectedCategory.id)
    }
  }, [selectedCategory])

  const fetchCategories = async () => {
    try {
      const { data, error } = await supabase
        .from('categories')
        .select('*')
        .order('name')

      if (error) throw error
      setCategories(data || [])
      if (data && data.length > 0) {
        setSelectedCategory(data[0])
      }
    } catch (error) {
      console.error('Error fetching categories:', error)
    } finally {
      setLoading(false)
    }
  }

  const fetchMenuItems = async (categoryId) => {
    try {
      setLoading(true)
      const { data: subcategories, error: subError } = await supabase
        .from('subcategories')
        .select('*')
        .eq('category_id', categoryId)

      if (subError) throw subError

      const subcategoryIds = subcategories?.map(s => s.id) || []

      const { data: items, error: itemsError } = await supabase
        .from('menu_items')
        .select('*, subcategories(name)')
        .in('subcategory_id', subcategoryIds)

      if (itemsError) throw itemsError

      // Group by subcategory
      const grouped = subcategories?.map(sub => ({
        ...sub,
        items: items?.filter(item => item.subcategory_id === sub.id) || []
      })) || []

      setMenuItems(grouped)
    } catch (error) {
      console.error('Error fetching menu items:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading && categories.length === 0) {
    return <LoadingSpinner message="Loading menu..." />
  }

  return (
    <section className="section-padding bg-cream-50" id="menu">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold text-coffee-600 mb-4">
            Our Menu
          </h2>
          <p className="text-lg text-coffee-400">
            Explore our carefully crafted plant-based delights
          </p>
        </motion.div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                selectedCategory?.id === category.id
                  ? 'bg-sage-500 text-white shadow-lg'
                  : 'bg-white text-coffee-600 hover:bg-sage-100'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Menu Items */}
        {loading ? (
          <LoadingSpinner />
        ) : (
          <div className="space-y-12">
            {menuItems.map((subcategory, index) => (
              subcategory.items.length > 0 && (
                <motion.div
                  key={subcategory.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <h3 className="text-2xl font-display font-semibold text-coffee-600 mb-6">
                    {subcategory.name}
                  </h3>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {subcategory.items.map((item) => (
                      <div key={item.id} className="card overflow-hidden group">
                        {item.image_url && (
                          <div className="relative h-48 overflow-hidden">
                            <img
                              src={item.image_url}
                              alt={item.name}
                              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                              loading="lazy"
                            />
                          </div>
                        )}
                        <div className="p-6">
                          <div className="flex justify-between items-start mb-2">
                            <h4 className="text-lg font-semibold text-coffee-600">
                              {item.name}
                            </h4>
                            <span className="text-sage-500 font-bold">
                              LKR {item.price}
                            </span>
                          </div>
                          {item.description && (
                            <p className="text-sm text-coffee-400">
                              {item.description}
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

export default MenuSection