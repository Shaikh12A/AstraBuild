import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import Navbar from '../components/navbar/Navbar.jsx';
import { Award, Users, Target, TrendingUp } from 'lucide-react';

function AboutPage() {
  const timeline = [
    { year: '2010', event: 'AstraBuild founded with a vision to transform urban landscapes' },
    { year: '2013', event: 'Completed first major residential project - Skyline Heights' },
    { year: '2016', event: 'Expanded to commercial construction and infrastructure' },
    { year: '2019', event: 'Received Industry Excellence Award for sustainable building' },
    { year: '2022', event: 'Launched luxury property division with premium villas' },
    { year: '2025', event: 'Celebrating 15 years of architectural excellence' }
  ];

  const team = [
    { name: 'Raj Malhotra', role: 'Founder & CEO', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d' },
    { name: 'Priya Sharma', role: 'Chief Architect', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330' },
    { name: 'Vikram Singh', role: 'Head of Construction', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e' },
    { name: 'Ananya Reddy', role: 'Design Director', image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80' }
  ];

  return (
    <>
      <Helmet>
        <title>About Us - AstraBuild</title>
        <meta name="description" content="Learn about AstraBuild's 15-year journey in creating iconic architectural landmarks and premium living spaces across India." />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Navbar />

        <section className="pt-32 pb-20 bg-secondary">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center max-w-3xl mx-auto"
            >
              <h1 className="text-5xl md:text-6xl font-bold mb-6" style={{ letterSpacing: '-0.02em' }}>
                Building the <span className="text-gradient-gold">Future</span>
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                For 15 years, AstraBuild has been at the forefront of architectural innovation, creating spaces that inspire and endure.
              </p>
            </motion.div>
          </div>
        </section>

        <section className="py-20 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-4xl font-bold mb-6">Our Story</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Founded in 2010, AstraBuild emerged from a simple vision: to create architectural landmarks that stand the test of time. What started as a small construction firm has grown into one of India's most trusted names in premium real estate development.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Our journey has been marked by innovation, quality, and an unwavering commitment to excellence. From residential complexes to commercial towers, each project reflects our dedication to pushing boundaries and exceeding expectations.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Today, we stand proud with over 120 completed projects, 500+ satisfied clients, and a team of passionate professionals who share our vision of building tomorrow's landmarks.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="relative"
              >
                <img
                  src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab"
                  alt="Modern architecture"
                  className="rounded-2xl shadow-2xl"
                />
              </motion.div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
              {[
                { icon: Award, title: 'Excellence', desc: 'Award-winning designs and construction' },
                { icon: Users, title: 'Expert Team', desc: 'Skilled professionals across disciplines' },
                { icon: Target, title: 'Quality Focus', desc: 'Premium materials and craftsmanship' },
                { icon: TrendingUp, title: 'Innovation', desc: 'Cutting-edge building techniques' }
              ].map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="glass rounded-2xl p-6 text-center"
                >
                  <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <item.icon className="text-primary" size={32} />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 bg-secondary">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl font-bold mb-4">Our Journey</h2>
              <p className="text-muted-foreground">15 years of milestones and achievements</p>
            </motion.div>

            <div className="space-y-8">
              {timeline.map((item, index) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="flex items-center gap-8"
                >
                  <div className="w-24 text-right">
                    <span className="text-2xl font-bold text-primary">{item.year}</span>
                  </div>
                  <div className="w-4 h-4 bg-primary rounded-full" />
                  <div className="flex-1 glass rounded-xl p-6">
                    <p className="text-foreground">{item.event}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl font-bold mb-4">Leadership Team</h2>
              <p className="text-muted-foreground">Meet the visionaries behind AstraBuild</p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {team.map((member, index) => (
                <motion.div
                  key={member.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="glass rounded-2xl overflow-hidden"
                >
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-64 object-cover"
                  />
                  <div className="p-6 text-center">
                    <h3 className="text-xl font-semibold mb-1">{member.name}</h3>
                    <p className="text-sm text-muted-foreground">{member.role}</p>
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

export default AboutPage;