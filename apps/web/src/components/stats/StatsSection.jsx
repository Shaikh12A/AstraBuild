import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Building2, Calendar, Users, Award } from 'lucide-react';

function StatsSection() {
  const stats = [
    { icon: Building2, value: 120, suffix: '+', label: 'Projects Completed' },
    { icon: Calendar, value: 15, suffix: '', label: 'Years Experience' },
    { icon: Users, value: 500, suffix: '+', label: 'Happy Clients' },
    { icon: Award, value: 25, suffix: '', label: 'Industry Awards' }
  ];

  return (
    <section className="py-24 bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <StatCard key={stat.label} stat={stat} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function StatCard({ stat, index }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = stat.value;
      const duration = 2000;
      const increment = end / (duration / 16);

      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);

      return () => clearInterval(timer);
    }
  }, [isInView, stat.value]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ scale: 1.05, y: -5 }}
      className="glass-gold rounded-2xl p-8 text-center glow-gold transition-all duration-300"
    >
      <div className="flex justify-center mb-4">
        <div className="p-4 bg-primary/20 rounded-xl">
          <stat.icon className="text-primary" size={32} />
        </div>
      </div>
      <div className="text-5xl font-bold text-gradient-gold mb-2">
        {count}{stat.suffix}
      </div>
      <div className="text-sm font-medium text-muted-foreground tracking-wide">
        {stat.label}
      </div>
    </motion.div>
  );
}

export default StatsSection;