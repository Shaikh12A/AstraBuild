import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import Navbar from '../components/navbar/Navbar.jsx';
import { MapPin, Maximize, Bed, Bath, Search, SlidersHorizontal } from 'lucide-react';

function PropertiesPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [priceFilter, setPriceFilter] = useState('All');

  const properties = [
    {
      id: 1,
      title: 'Luxury Penthouse',
      location: 'Bandra West, Mumbai',
      price: 8.5,
      area: '3,200 sq.ft',
      bedrooms: 4,
      bathrooms: 4,
      status: 'Available',
      type: 'Apartment',
      image: 'https://images.unsplash.com/photo-1654796413975-cef9a826b6f9'
    },
    {
      id: 2,
      title: 'Modern Villa',
      location: 'Whitefield, Bangalore',
      price: 6.2,
      area: '4,500 sq.ft',
      bedrooms: 5,
      bathrooms: 5,
      status: 'Available',
      type: 'Villa',
      image: 'https://images.unsplash.com/photo-1520106186493-2f6f882d6b09'
    },
    {
      id: 3,
      title: 'Sky Residence',
      location: 'Koramangala, Bangalore',
      price: 4.8,
      area: '2,800 sq.ft',
      bedrooms: 3,
      bathrooms: 3,
      status: 'Sold',
      type: 'Apartment',
      image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9'
    },
    {
      id: 4,
      title: 'Garden Estate',
      location: 'Jubilee Hills, Hyderabad',
      price: 7.1,
      area: '5,000 sq.ft',
      bedrooms: 5,
      bathrooms: 6,
      status: 'Available',
      type: 'Villa',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c'
    },
    {
      id: 5,
      title: 'Urban Apartment',
      location: 'Powai, Mumbai',
      price: 3.2,
      area: '2,100 sq.ft',
      bedrooms: 3,
      bathrooms: 3,
      status: 'Available',
      type: 'Apartment',
      image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c'
    },
    {
      id: 6,
      title: 'Riverside Villa',
      location: 'Kharadi, Pune',
      price: 5.5,
      area: '3,800 sq.ft',
      bedrooms: 4,
      bathrooms: 4,
      status: 'Available',
      type: 'Villa',
      image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3'
    },
    {
      id: 7,
      title: 'Downtown Loft',
      location: 'Indiranagar, Bangalore',
      price: 2.8,
      area: '1,800 sq.ft',
      bedrooms: 2,
      bathrooms: 2,
      status: 'Available',
      type: 'Apartment',
      image: 'https://images.unsplash.com/photo-1600607687644-c7171b42498b'
    },
    {
      id: 8,
      title: 'Hillside Mansion',
      location: 'Lonavala, Maharashtra',
      price: 9.2,
      area: '6,000 sq.ft',
      bedrooms: 6,
      bathrooms: 7,
      status: 'Available',
      type: 'Villa',
      image: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde'
    }
  ];

  const priceRanges = ['All', 'Under ₹5 Cr', '₹5-8 Cr', 'Above ₹8 Cr'];

  const filteredProperties = properties.filter(property => {
    const matchesSearch = property.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         property.location.toLowerCase().includes(searchTerm.toLowerCase());
    
    let matchesPrice = true;
    if (priceFilter === 'Under ₹5 Cr') matchesPrice = property.price < 5;
    if (priceFilter === '₹5-8 Cr') matchesPrice = property.price >= 5 && property.price <= 8;
    if (priceFilter === 'Above ₹8 Cr') matchesPrice = property.price > 8;

    return matchesSearch && matchesPrice;
  });

  return (
    <>
      <Helmet>
        <title>Properties - AstraBuild</title>
        <meta name="description" content="Browse premium luxury properties from AstraBuild. Find your dream home among our exclusive collection of apartments, villas, and estates." />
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
                Premium <span className="text-gradient-gold">Properties</span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Discover luxury living spaces designed for the discerning few
              </p>
            </motion.div>
          </div>
        </section>

        <section className="py-12 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-12 space-y-6">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
                  <input
                    type="text"
                    placeholder="Search by location or property name..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 bg-secondary text-foreground rounded-xl focus:outline-none focus:ring-2 focus:ring-primary transition-all duration-200"
                  />
                </div>
              </div>

              <div className="flex items-center gap-4 overflow-x-auto pb-2">
                <SlidersHorizontal className="text-muted-foreground" size={20} />
                {priceRanges.map((range) => (
                  <motion.button
                    key={range}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setPriceFilter(range)}
                    className={`px-6 py-2 rounded-xl font-medium whitespace-nowrap transition-all duration-200 ${
                      priceFilter === range
                        ? 'bg-primary text-primary-foreground'
                        : 'glass hover:bg-secondary'
                    }`}
                  >
                    {range}
                  </motion.button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProperties.map((property, index) => (
                <motion.div
                  key={property.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -8 }}
                  className="glass rounded-2xl overflow-hidden group cursor-pointer"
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
                      ₹{property.price} Cr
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
                  </div>
                </motion.div>
              ))}
            </div>

            {filteredProperties.length === 0 && (
              <div className="text-center py-20">
                <p className="text-xl text-muted-foreground">No properties found matching your criteria</p>
              </div>
            )}
          </div>
        </section>
      </div>
    </>
  );
}

export default PropertiesPage;