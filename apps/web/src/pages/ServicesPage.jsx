import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import Navbar from '../components/navbar/Navbar.jsx';
import { Building2, Ruler, Palette, MessageSquare, Wrench, Network, CheckCircle } from 'lucide-react';

function ServicesPage() {
  const services = [
    {
      icon: Building2,
      title: 'Construction',
      description: 'End-to-end construction services with modern techniques and quality materials for residential and commercial projects.',
      features: [
        'Residential construction',
        'Commercial buildings',
        'High-rise towers',
        'Quality assurance',
        'Timely delivery',
        'Safety compliance'
      ]
    },
    {
      icon: Ruler,
      title: 'Architecture',
      description: 'Innovative architectural design that blends aesthetics with functionality, creating timeless structures.',
      features: [
        'Conceptual design',
        '3D visualization',
        'Sustainable architecture',
        'Interior planning',
        'Landscape design',
        'Regulatory approvals'
      ]
    },
    {
      icon: Palette,
      title: 'Interior Design',
      description: 'Premium interior solutions that transform spaces into luxurious, comfortable living environments.',
      features: [
        'Space planning',
        'Custom furniture',
        'Lighting design',
        'Material selection',
        'Color consultation',
        'Turnkey solutions'
      ]
    },
    {
      icon: MessageSquare,
      title: 'Property Consultation',
      description: 'Expert guidance on property investment, market analysis, and real estate portfolio management.',
      features: [
        'Investment advisory',
        'Market research',
        'Property valuation',
        'Legal assistance',
        'Documentation support',
        'Portfolio management'
      ]
    },
    {
      icon: Wrench,
      title: 'Renovation',
      description: 'Complete renovation services to modernize and enhance the value of existing properties.',
      features: [
        'Home renovation',
        'Office remodeling',
        'Structural repairs',
        'Modernization',
        'Energy efficiency',
        'Value enhancement'
      ]
    },
    {
      icon: Network,
      title: 'Infrastructure Planning',
      description: 'Strategic infrastructure development and urban planning for sustainable community growth.',
      features: [
        'Urban planning',
        'Road development',
        'Utility systems',
        'Smart city solutions',
        'Environmental planning',
        'Community facilities'
      ]
    }
  ];

  return (
    <>
      <Helmet>
        <title>Services - AstraBuild</title>
        <meta name="description" content="Comprehensive construction and real estate services from AstraBuild. From architecture to property consultation, we deliver excellence." />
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
                Our <span className="text-gradient-gold">Services</span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Comprehensive solutions for all your construction and real estate needs
              </p>
            </motion.div>
          </div>
        </section>

        <section className="py-20 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="space-y-20">
              {services.map((service, index) => (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                    index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                  }`}
                >
                  <div className={`space-y-6 ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                    <div className="w-20 h-20 bg-primary/10 rounded-2xl flex items-center justify-center">
                      <service.icon className="text-primary" size={40} />
                    </div>
                    <h2 className="text-4xl font-bold">{service.title}</h2>
                    <p className="text-lg text-muted-foreground leading-relaxed">
                      {service.description}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4">
                      {service.features.map((feature) => (
                        <div key={feature} className="flex items-center gap-2">
                          <CheckCircle className="text-primary flex-shrink-0" size={20} />
                          <span className="text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className={`${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      transition={{ duration: 0.3 }}
                      className="glass rounded-2xl p-8 h-full"
                    >
                      <img
                        src={`https://images.unsplash.com/photo-${
                          index === 0 ? '1541888946425-d81bb19240f5' :
                          index === 1 ? '1503387762-592deb58ef4e' :
                          index === 2 ? '1618221195710-dd6b41faaea6' :
                          index === 3 ? '1560518883-ce09059eeffa' :
                          index === 4 ? '1581858726788-75bc0f1a4e1b' :
                          '1486406146926-c627a92ad1ab'
                        }`}
                        alt={service.title}
                        className="w-full h-80 object-cover rounded-xl"
                      />
                    </motion.div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

export default ServicesPage;