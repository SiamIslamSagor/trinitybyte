'use client';

import { motion } from 'motion/react';
import { ReactNode } from 'react';

interface ServiceCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  features: string[];
  className?: string;
}

export default function ServiceCard({
  icon,
  title,
  description,
  features,
  className = ''
}: ServiceCardProps) {
  return (
    <motion.div
      className={`glass-effect rounded-xl p-6 hover:shadow-lg hover:shadow-[#C4FF4D]/10 transition-all duration-300 ${className}`}
      whileHover={{ 
        y: -8,
        scale: 1.02,
        boxShadow: '0 20px 40px rgba(196, 255, 77, 0.1)'
      }}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <div className="text-[#C4FF4D] text-4xl mb-4">
        {icon}
      </div>
      
      <h3 className="text-xl font-bold text-white mb-3">
        {title}
      </h3>
      
      <p className="text-[#4D4D4D] mb-4 leading-relaxed">
        {description}
      </p>
      
      <ul className="space-y-2">
        {features.map((feature, index) => (
          <motion.li
            key={index}
            className="flex items-center text-sm text-[#4D4D4D]"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.4 }}
          >
            <div className="w-2 h-2 bg-[#C4FF4D] rounded-full mr-3 flex-shrink-0" />
            {feature}
          </motion.li>
        ))}
      </ul>
    </motion.div>
  );
}
