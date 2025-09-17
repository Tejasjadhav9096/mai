import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const menuData = {
  Breakfast: [
    { name: 'Masala Dosa', price: 180, img: 'https://images.unsplash.com/photo-1604908177522-9f4a3a9a3f2b?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=1', desc: 'Crispy rice crepe with spiced potato.' },
    { name: 'Idli Sambar', price: 120, img: 'https://images.unsplash.com/photo-1604908177522-9f4a3a9a3f2b?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=1', desc: 'Steamed rice cakes with lentil stew.' },
  ],
  Lunch: [
    { name: 'Paneer Butter Masala', price: 250, img: 'https://images.unsplash.com/photo-1604908177522-9f4a3a9a3f2b?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=1', desc: 'Cottage cheese in rich tomato gravy.' },
    { name: 'Chicken Biryani', price: 300, img: 'https://images.unsplash.com/photo-1604908177522-9f4a3a9a3f2b?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=1', desc: 'Fragrant layered rice with tender chicken.' },
  ],
  Dinner: [
    { name: 'Dal Tadka', price: 180, img: 'https://images.unsplash.com/photo-1604908177522-9f4a3a9a3f2b?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=1', desc: 'Yellow lentils tempered with spices.' },
    { name: 'Fish Curry', price: 350, img: 'https://images.unsplash.com/photo-1604908177522-9f4a3a9a3f2b?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=1', desc: 'Coastal-style spicy curry.' },
  ],
  Desserts: [
    { name: 'Gulab Jamun', price: 100, img: 'https://images.unsplash.com/photo-1604908177522-9f4a3a9a3f2b?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=1', desc: 'Fried milk dumplings in syrup.' },
    { name: 'Rasmalai', price: 150, img: 'https://images.unsplash.com/photo-1604908177522-9f4a3a9a3f2b?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=1', desc: 'Soft cheese patties in saffron milk.' },
  ],
  Beverages: [
    { name: 'Masala Chai', price: 80, img: 'https://images.unsplash.com/photo-1604908177522-9f4a3a9a3f2b?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=1', desc: 'Spiced Indian tea.' },
    { name: 'Lassi', price: 90, img: 'https://images.unsplash.com/photo-1604908177522-9f4a3a9a3f2b?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=1', desc: 'Refreshing yogurt drink.' },
  ],
}

export default function App() {
  const [selected, setSelected] = useState(null)

  useEffect(() => {
    // prefer reduced motion settings
    if (selected && 'speechSynthesis' in window) {
      const utter = new SpeechSynthesisUtterance(`${selected.name}, Price ${selected.price} Rupees`)
      // try to set a voice that sounds natural for the locale if available
      const voices = window.speechSynthesis.getVoices()
      if (voices && voices.length) {
        const preferred = voices.find(v => v.lang.startsWith('en') || v.lang.startsWith('hi'))
        if (preferred) utter.voice = preferred
      }
      // slight delay to allow modal animation to start
      setTimeout(() => { window.speechSynthesis.cancel(); window.speechSynthesis.speak(utter) }, 250)
    }

    // cleanup on unmount / change
    return () => { if ('speechSynthesis' in window) window.speechSynthesis.cancel() }
  }, [selected])

  return (
    <div className="min-h-screen bg-mai-off text-mai-maroon">
      <header className="sticky top-0 z-40 bg-clip-padding bg-opacity-80 backdrop-blur-sm">
        <nav className="max-w-6xl mx-auto flex items-center justify-between p-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-mai-maroon flex items-center justify-center text-2xl font-bold text-white">M</div>
            <div>
              <h1 className="text-xl font-semibold">Hotel Mai</h1>
              <p className="text-sm text-gray-600">Luxury Digital Menu</p>
            </div>
          </div>

          <ul className="hidden md:flex gap-6">
            {Object.keys(menuData).map(cat => (
              <li key={cat}>
                <a href={`#${cat}`} className="text-sm hover:text-mai-gold transition">{cat}</a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main className="max-w-6xl mx-auto p-6">
        {Object.entries(menuData).map(([cat, dishes]) => (
          <section id={cat} key={cat} className="mb-12">
            <h2 className="text-2xl font-bold mb-4 border-b-2 inline-block border-mai-gold pb-1">{cat}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {dishes.map(d => (
                <motion.button
                  key={d.name}
                  onClick={() => setSelected(d)}
                  whileHover={{ scale: 1.03 }}
                  className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-lg text-left focus:outline-none"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35 }}
                >
                  <div className="w-full h-44 overflow-hidden">
                    <img src={d.img} alt={d.name} className="w-full h-full object-cover transform hover:scale-105 transition duration-300" />
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-lg">{d.name}</h3>
                    <p className="mt-2 text-sm text-gray-600">₹ {d.price}</p>
                  </div>
                </motion.button>
              ))}
            </div>
          </section>
        ))}
      </main>

      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              className="bg-mai-off rounded-3xl max-w-xl w-full p-6 m-4 shadow-2xl"
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="w-full h-64 overflow-hidden rounded-xl mb-4">
                <img src={selected.img} alt={selected.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-2xl font-bold">{selected.name}</h3>
                  <p className="text-2xl text-mai-gold mt-2">₹ {selected.price}</p>
                  {selected.desc && <p className="mt-3 text-gray-700">{selected.desc}</p>}
                </div>
                <div className="ml-auto flex flex-col gap-2">
                  <button
                    className="px-4 py-2 rounded-xl bg-mai-maroon text-white hover:opacity-90"
                    onClick={() => {
                      if ('speechSynthesis' in window) {
                        const u = new SpeechSynthesisUtterance(`${selected.name}, Price ${selected.price} Rupees`)
                        window.speechSynthesis.cancel()
                        window.speechSynthesis.speak(u)
                      }
                    }}
                  >
                    🔊 Speak
                  </button>
                  <button
                    className="px-4 py-2 rounded-xl border border-gray-300"
                    onClick={() => setSelected(null)}
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
