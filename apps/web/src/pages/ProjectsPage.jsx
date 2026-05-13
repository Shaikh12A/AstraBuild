import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import Navbar from '../components/navbar/Navbar.jsx';
import { MapPin, Calendar, Filter } from 'lucide-react';

function ProjectsPage() {
  const [filter, setFilter] = useState('All');

  const projects = [
    {
      id: 1,
      title: 'Skyline Heights',
      location: 'Mumbai, Maharashtra',
      year: '2025',
      status: 'Completed',
      category: 'Residential',
      image: 'https://images.unsplash.com/photo-1506851321937-51fff21bc9a0',
      description: 'Luxury residential tower with 45 floors and premium amenities'
    },
    {
      id: 2,
      title: 'Astra Towers',
      location: 'Bangalore, Karnataka',
      year: '2024',
      status: 'Completed',
      category: 'Residential',
      image: 'https://images.unsplash.com/photo-1563003086-f25c14426ecd',
      description: 'Modern twin towers with smart home technology'
    },
    {
      id: 3,
      title: 'Urban Vista',
      location: 'Pune, Maharashtra',
      year: '2024',
      status: 'Ongoing',
      category: 'Residential',
      image: 'https://images.unsplash.com/photo-1659064907427-c18a487a096c',
      description: 'Contemporary residential complex with green spaces'
    },
    {
      id: 4,
      title: 'Royal Habitat',
      location: 'Hyderabad, Telangana',
      year: '2023',
      status: 'Completed',
      category: 'Residential',
      image: 'https://images.unsplash.com/photo-1697315489353-b011e474f095',
      description: 'Premium gated community with world-class facilities'
    },
    {
      id: 5,
      title: 'Tech Park Plaza',
      location: 'Bangalore, Karnataka',
      year: '2023',
      status: 'Completed',
      category: 'Commercial',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab',
      description: 'State-of-the-art commercial complex in IT corridor'
    },
    {
      id: 6,
      title: 'Metro Mall',
      location: 'Mumbai, Maharashtra',
      year: '2022',
      status: 'Completed',
      category: 'Commercial',
      image: 'https://images.unsplash.com/photo-1582407947304-fd86f028f716',
      description: 'Premium shopping and entertainment destination'
    },
    {
      id: 7,
      title: 'Green Valley Villas',
      location: 'Pune, Maharashtra',
      year: '2024',
      status: 'Ongoing',
      category: 'Residential',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c',
      description: 'Eco-friendly villa community with sustainable design'
    },
    {
      id: 8,
      title: 'Corporate Hub',
      location: 'Hyderabad, Telangana',
      year: '2023',
      status: 'Completed',
      category: 'Commercial',
      image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00',
      description: 'Modern office complex with premium infrastructure'
    }
  ];

  const categories = ['All', 'Residential', 'Commercial', 'Ongoing', 'Completed'];

  const filteredProjects = projects.filter(project => {
    if (filter === 'All') return true;
    if (filter === 'Ongoing' || filter === 'Completed') return project.status === filter;
    return project.category === filter;
  });

  return (
    <>
      <Helmet>
        <title>Projects - AstraBuild</title>
        <meta name="description" content="Explore AstraBuild's portfolio of completed and ongoing construction projects across India. From luxury residences to commercial complexes." />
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
                Our <span className="text-gradient-gold">Projects</span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Discover our portfolio of iconic developments that redefine urban living
              </p>
            </motion.div>
          </div>
        </section>

        <section className="py-12 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-4 mb-12 overflow-x-auto pb-2">
              <Filter className="text-muted-foreground" size={20} />
              {categories.map((category) => (
                <motion.button
                  key={category}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setFilter(category)}
                  className={`px-6 py-2 rounded-xl font-medium whitespace-nowrap transition-all duration-200 ${
                    filter === category
                      ? 'bg-primary text-primary-foreground'
                      : 'glass hover:bg-secondary'
                  }`}
                >
                  {category}
                </motion.button>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={project.id}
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
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-80" />
                    <div className="absolute top-4 right-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        project.status === 'Completed'
                          ? 'bg-primary/90 text-primary-foreground'
                          : 'bg-secondary/90 text-secondary-foreground'
                      }`}>
                        {project.status}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 space-y-3">
                    <h3 className="text-2xl font-bold">{project.title}</h3>
                    <p className="text-sm text-muted-foreground">{project.description}</p>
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

export default ProjectsPage;