import React from 'react';
import { motion } from 'framer-motion';
import { Award, Users, Target } from 'lucide-react';

function AboutSection() {
  const features = [
    {
      icon: Award,
      title: '15 Years Experience',
      description: 'Over a decade of excellence in construction and real estate development'
    },
    {
      icon: Users,
      title: 'Expert Team',
      description: 'Skilled architects, engineers, and designers working together'
    },
    {
      icon: Target,
      title: 'Quality First',
      description: 'Committed to delivering premium quality in every project'
    }
  ];

  return (
    <section className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1628199995070-6ea370dc9efc"
                alt="Premium architecture showcase"
                className="w-full h-[600px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            </div>
            <div className="absolute -bottom-8 -right-8 w-48 h-48 glass-gold rounded-2xl glow-gold" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <h2 className="text-4xl md:text-5xl font-bold leading-tight" style={{ letterSpacing: '-0.02em' }}>
                Crafting Excellence in{' '}
                <span className="text-gradient-gold">Every Build</span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed max-w-prose">
                AstraBuild stands at the forefront of modern construction and real estate development. With 15 years of experience, we transform visions into architectural masterpieces that define skylines and create lasting value.
              </p>
            </div>

            <div className="space-y-4">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  className="glass rounded-xl p-6 hover:bg-secondary transition-all duration-200"
                >
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-primary/10 rounded-lg">
                      <feature.icon className="text-primary" size={24} />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                      <p className="text-muted-foreground">{feature.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;