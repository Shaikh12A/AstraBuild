import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import Navbar from '../components/navbar/Navbar.jsx';
import { Star, Quote } from 'lucide-react';

function TestimonialsPage() {
  const testimonials = [
    {
      id: 1,
      name: 'Arjun Mehta',
      role: 'CEO, Tech Innovations',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d',
      rating: 5,
      text: 'AstraBuild transformed our vision into reality. The attention to detail and commitment to quality is unmatched. Our new office space has become a landmark in the city.',
      project: 'Corporate Hub, Hyderabad'
    },
    {
      id: 2,
      name: 'Priya Kapoor',
      role: 'Homeowner',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330',
      rating: 5,
      text: 'From design to delivery, every step was handled with professionalism. Our dream home exceeded all expectations. The team\'s expertise in luxury construction is evident in every corner.',
      project: 'Garden Estate, Jubilee Hills'
    },
    {
      id: 3,
      name: 'Vikram Reddy',
      role: 'Real Estate Investor',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e',
      rating: 5,
      text: 'Working with AstraBuild has been a game-changer for my investment portfolio. Their market insights and quality construction ensure excellent returns. Highly recommended.',
      project: 'Skyline Heights, Mumbai'
    },
    {
      id: 4,
      name: 'Ananya Sharma',
      role: 'Interior Designer',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80',
      rating: 5,
      text: 'The collaboration with AstraBuild on multiple projects has been seamless. Their understanding of modern architecture and willingness to innovate makes them stand out.',
      project: 'Astra Towers, Bangalore'
    },
    {
      id: 5,
      name: 'Rajesh Kumar',
      role: 'Business Owner',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e',
      rating: 5,
      text: 'The commercial space AstraBuild created for us is both functional and aesthetically stunning. Their project management and timely delivery were impressive.',
      project: 'Tech Park Plaza, Bangalore'
    },
    {
      id: 6,
      name: 'Kavya Iyer',
      role: 'Homeowner',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb',
      rating: 5,
      text: 'Our villa is a masterpiece. AstraBuild\'s attention to sustainable design and premium finishes has created a home that\'s both beautiful and eco-friendly.',
      project: 'Riverside Villa, Pune'
    }
  ];

  return (
    <>
      <Helmet>
        <title>Testimonials - AstraBuild</title>
        <meta name="description" content="Read what our clients say about AstraBuild's construction excellence, quality service, and commitment to delivering dream projects." />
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
                Client <span className="text-gradient-gold">Testimonials</span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Hear from those who trusted us to build their dreams
              </p>
            </motion.div>
          </div>
        </section>

        <section className="py-20 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {testimonials.map((testimonial, index) => (
                <motion.div
                  key={testimonial.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="glass rounded-2xl p-8 space-y-6"
                >
                  <div className="flex items-center gap-4">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-16 h-16 rounded-xl object-cover"
                    />
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold">{testimonial.name}</h3>
                      <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                    </div>
                    <Quote className="text-primary/20" size={40} />
                  </div>

                  <div className="flex gap-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="text-primary fill-primary" size={20} />
                    ))}
                  </div>

                  <p className="text-muted-foreground leading-relaxed">
                    {testimonial.text}
                  </p>

                  <div className="pt-4 border-t border-border">
                    <p className="text-sm font-medium text-primary">
                      Project: {testimonial.project}
                    </p>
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

export default TestimonialsPage;