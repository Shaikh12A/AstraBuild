import React from 'react';
import { motion } from 'framer-motion';
import { Building2, Ruler, Palette, MessageSquare, Wrench, Network } from 'lucide-react';

function ServicesShowcase() {
  const services = [
    {
      icon: Building2,
      title: 'Construction',
      description: 'End-to-end construction services with modern techniques and quality materials for residential and commercial projects.'
    },
    {
      icon: Ruler,
      title: 'Architecture',
      description: 'Innovative architectural design that blends aesthetics with functionality, creating timeless structures.'
    },
    {
      icon: Palette,
      title: 'Interior Design',
      description: 'Premium interior solutions that transform spaces into luxurious, comfortable living environments.'
    },
    {
      icon: MessageSquare,
      title: 'Property Consultation',
      description: 'Expert guidance on property investment, market analysis, and real estate portfolio management.'
    },
    {
      icon: Wrench,
      title: 'Renovation',
      description: 'Complete renovation services to modernize and enhance the value of existing properties.'
    },
    {
      icon: Network,
      title: 'Infrastructure Planning',
      description: 'Strategic infrastructure development and urban planning for sustainable community growth.'
    }
  ];

  return (
    <section className="py-24 bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ letterSpacing: '-0.02em' }}>
            Our <span className="text-gradient-gold">Services</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive solutions for all your construction and real estate needs
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="glass rounded-2xl p-8 hover:bg-card transition-all duration-300 group"
            >
              <div className="mb-6">
                <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                  <service.icon className="text-primary" size={32} />
                </div>
              </div>

              <h3 className="text-2xl font-semibold mb-3">{service.title}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ServicesShowcase;