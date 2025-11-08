import React, { useState, useEffect } from 'react'
import { Helmet } from 'react-helmet-async'
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion'
import Navbar from '../components/public/Navbar'
import Footer from '../components/public/Footer'
import LoadingSpinner from '../components/common/LoadingSpinner'
import { supabase } from '../lib/supabaseClient'

const Menu = () => {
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

      const subcategoryIds = subcategories?.map((s) => s.id) || []

      const { data: items, error: itemsError } = await supabase
        .from('menu_items')
        .select('*, subcategories(name)')
        .in('subcategory_id', subcategoryIds)

      if (itemsError) throw itemsError

      const grouped =
        subcategories?.map((sub) => ({
          ...sub,
          items: items?.filter((item) => item.subcategory_id === sub.id) || [],
        })) || []

      setMenuItems(grouped)
    } catch (error) {
      console.error('Error fetching menu items:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <Helmet>
        <title>Menu | Café Kumbuk</title>
        <meta
          name="description"
          content="Explore our full menu of plant-based delights, from all-day breakfast to desserts and specialty drinks."
        />
      </Helmet>

      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-coffee-500 to-coffee-600">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <motion.h1
            className="text-5xl md:text-6xl font-display font-bold text-cream-50 mb-4"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Our Menu
          </motion.h1>
          <motion.p
            className="text-xl text-cream-100"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Discover our plant-based culinary creations
          </motion.p>
        </div>
      </section>

      {/* Menu Content */}
      <section className="section-padding bg-cream-50">
        <div className="max-w-7xl mx-auto">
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
              {menuItems.map((subcategory, index) =>
                subcategory.items.length > 0 ? (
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
                ) : null
              )}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </>
  )
}

export default Menu