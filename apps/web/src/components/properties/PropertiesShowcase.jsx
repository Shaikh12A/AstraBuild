import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Maximize, Bed, Bath, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

function PropertiesShowcase() {
  const properties = [
    {
      id: 1,
      title: 'Luxury Penthouse',
      location: 'Bandra West, Mumbai',
      price: '₹8.5 Cr',
      area: '3,200 sq.ft',
      bedrooms: 4,
      bathrooms: 4,
      status: 'Available',
      image: 'https://images.unsplash.com/photo-1654796413975-cef9a826b6f9'
    },
    {
      id: 2,
      title: 'Modern Villa',
      location: 'Whitefield, Bangalore',
      price: '₹6.2 Cr',
      area: '4,500 sq.ft',
      bedrooms: 5,
      bathrooms: 5,
      status: 'Available',
      image: 'https://images.unsplash.com/photo-1520106186493-2f6f882d6b09'
    },
    {
      id: 3,
      title: 'Sky Residence',
      location: 'Koramangala, Bangalore',
      price: '₹4.8 Cr',
      area: '2,800 sq.ft',
      bedrooms: 3,
      bathrooms: 3,
      status: 'Sold',
      image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9'
    },
    {
      id: 4,
      title: 'Garden Estate',
      location: 'Jubilee Hills, Hyderabad',
      price: '₹7.1 Cr',
      area: '5,000 sq.ft',
      bedrooms: 5,
      bathrooms: 6,
      status: 'Available',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c'
    },
    {
      id: 5,
      title: 'Urban Apartment',
      location: 'Powai, Mumbai',
      price: '₹3.2 Cr',
      area: '2,100 sq.ft',
      bedrooms: 3,
      bathrooms: 3,
      status: 'Available',
      image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c'
    },
    {
      id: 6,
      title: 'Riverside Villa',
      location: 'Kharadi, Pune',
      price: '₹5.5 Cr',
      area: '3,800 sq.ft',
      bedrooms: 4,
      bathrooms: 4,
      status: 'Available',
      image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3'
    }
  ];

  return (
    <section className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ letterSpacing: '-0.02em' }}>
            Premium <span className="text-gradient-gold">Properties</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover luxury living spaces designed for the discerning few
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {properties.map((property, index) => (
            <motion.div
              key={property.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="glass rounded-2xl overflow-hidden group cursor-pointer transition-all duration-300"
            >
              <div className="relative h-64 overflow-hidden">
                <motion.img
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                  src={property.image}
                  alt={property.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 right-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    property.status === 'Available'
                      ? 'bg-primary/90 text-primary-foreground'
                      : 'bg-muted/90 text-muted-foreground'
                  }`}>
                    {property.status}
                  </span>
                </div>
              </div>

              <div className="p-6 space-y-4">
                <div>
                  <h3 className="text-2xl font-bold mb-2">{property.title}</h3>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <MapPin size={16} />
                    <span>{property.location}</span>
                  </div>
                </div>

                <div className="text-3xl font-bold text-primary">
                  {property.price}
                </div>

                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Maximize size={16} />
                    <span>{property.area}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Bed size={16} />
                    <span>{property.bedrooms} Beds</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Bath size={16} />
                    <span>{property.bathrooms} Baths</span>
                  </div>
                </div>

                <motion.div
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  className="flex items-center gap-2 text-primary font-medium pt-2"
                >
                  View Details
                  <ArrowRight size={18} />
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <Link to="/properties">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 glass-gold rounded-xl font-semibold flex items-center gap-2 mx-auto transition-all duration-200 glow-gold"
            >
              View All Properties
              <ArrowRight size={20} />
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

export default PropertiesShowcase;