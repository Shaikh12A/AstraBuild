import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Calendar, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

function FeaturedProjects() {
  const projects = [
    {
      id: 1,
      title: 'Skyline Heights',
      location: 'Mumbai, Maharashtra',
      year: '2025',
      status: 'Completed',
      image: 'https://images.unsplash.com/photo-1506851321937-51fff21bc9a0'
    },
    {
      id: 2,
      title: 'Astra Towers',
      location: 'Bangalore, Karnataka',
      year: '2024',
      status: 'Completed',
      image: 'https://images.unsplash.com/photo-1563003086-f25c14426ecd'
    },
    {
      id: 3,
      title: 'Urban Vista',
      location: 'Pune, Maharashtra',
      year: '2024',
      status: 'Ongoing',
      image: 'https://images.unsplash.com/photo-1659064907427-c18a487a096c'
    },
    {
      id: 4,
      title: 'Royal Habitat',
      location: 'Hyderabad, Telangana',
      year: '2023',
      status: 'Completed',
      image: 'https://images.unsplash.com/photo-1697315489353-b011e474f095'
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
            Featured <span className="text-gradient-gold">Projects</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore our portfolio of iconic developments that redefine urban living
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="group relative rounded-2xl overflow-hidden glass cursor-pointer transition-all duration-300"
            >
              <div className="relative h-80 overflow-hidden">
                <motion.img
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300" />
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-6 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl font-bold">{project.title}</h3>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    project.status === 'Completed' 
                      ? 'bg-primary/20 text-primary' 
                      : 'bg-secondary text-secondary-foreground'
                  }`}>
                    {project.status}
                  </span>
                </div>

                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <MapPin size={16} />
                    <span>{project.location}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar size={16} />
                    <span>{project.year}</span>
                  </div>
                </div>

                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  whileHover={{ opacity: 1, x: 0 }}
                  className="flex items-center gap-2 text-primary font-medium"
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
          <Link to="/projects">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 glass-gold rounded-xl font-semibold flex items-center gap-2 mx-auto transition-all duration-200 glow-gold"
            >
              View All Projects
              <ArrowRight size={20} />
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

export default FeaturedProjects;