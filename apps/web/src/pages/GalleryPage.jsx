import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '../components/navbar/Navbar.jsx';
import { X } from 'lucide-react';

function GalleryPage() {
  const [selectedImage, setSelectedImage] = useState(null);

  const images = [
    { id: 1, url: 'https://images.unsplash.com/photo-1506851321937-51fff21bc9a0', title: 'Skyline Heights', category: 'Residential' },
    { id: 2, url: 'https://images.unsplash.com/photo-1563003086-f25c14426ecd', title: 'Astra Towers', category: 'Residential' },
    { id: 3, url: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab', title: 'Tech Park Plaza', category: 'Commercial' },
    { id: 4, url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c', title: 'Garden Estate', category: 'Villa' },
    { id: 5, url: 'https://images.unsplash.com/photo-1628199995070-6ea370dc9efc', title: 'Modern Architecture', category: 'Design' },
    { id: 6, url: 'https://images.unsplash.com/photo-1520106186493-2f6f882d6b09', title: 'Luxury Villa', category: 'Villa' },
    { id: 7, url: 'https://images.unsplash.com/photo-1659064907427-c18a487a096c', title: 'Urban Vista', category: 'Residential' },
    { id: 8, url: 'https://images.unsplash.com/photo-1582407947304-fd86f028f716', title: 'Metro Mall', category: 'Commercial' },
    { id: 9, url: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c', title: 'Urban Apartment', category: 'Residential' },
    { id: 10, url: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3', title: 'Riverside Villa', category: 'Villa' },
    { id: 11, url: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00', title: 'Corporate Hub', category: 'Commercial' },
    { id: 12, url: 'https://images.unsplash.com/photo-1654796413975-cef9a826b6f9', title: 'Luxury Penthouse', category: 'Residential' }
  ];

  return (
    <>
      <Helmet>
        <title>Gallery - AstraBuild</title>
        <meta name="description" content="Explore AstraBuild's gallery of stunning architectural projects, luxury properties, and construction excellence." />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Navbar />

        <section className="pt-32 pb-12 bg-secondary">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <h1 className="text-5xl md:text-6xl font-bold mb-6" style={{ letterSpacing: '-0.02em' }}>
                Project <span className="text-gradient-gold">Gallery</span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                A visual journey through our architectural masterpieces
              </p>
            </motion.div>
          </div>
        </section>

        <section className="py-12 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
              {images.map((image, index) => (
                <motion.div
                  key={image.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                  onClick={() => setSelectedImage(image)}
                  className="break-inside-avoid cursor-pointer group relative overflow-hidden rounded-2xl"
                >
                  <img
                    src={image.url}
                    alt={image.title}
                    className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <h3 className="text-xl font-bold text-white mb-1">{image.title}</h3>
                      <p className="text-sm text-gray-300">{image.category}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <AnimatePresence>
          {selectedImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedImage(null)}
              className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
            >
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setSelectedImage(null)}
                className="absolute top-8 right-8 p-3 bg-white/10 rounded-full hover:bg-white/20 transition-colors duration-200"
              >
                <X size={24} className="text-white" />
              </motion.button>

              <motion.div
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.8 }}
                onClick={(e) => e.stopPropagation()}
                className="max-w-6xl w-full"
              >
                <img
                  src={selectedImage.url}
                  alt={selectedImage.title}
                  className="w-full h-auto rounded-2xl"
                />
                <div className="mt-6 text-center">
                  <h2 className="text-3xl font-bold text-white mb-2">{selectedImage.title}</h2>
                  <p className="text-lg text-gray-300">{selectedImage.category}</p>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}

export default GalleryPage;