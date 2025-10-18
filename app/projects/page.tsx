'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import { FaFilter } from 'react-icons/fa';
import SectionHeading from '@/components/SectionHeading';
import ProjectCard from '@/components/ProjectCard';
import Button from '@/components/Button';

const projects = [
  {
    title: 'E-Commerce Platform',
    description: 'A full-stack e-commerce solution with real-time inventory management, payment processing, and admin dashboard.',
    image: '/demo_img.jpg',
    technologies: ['Next.js', 'TypeScript', 'Stripe', 'PostgreSQL', 'Prisma'],
    link: '/projects/ecommerce-platform',
    category: 'web',
    featured: true,
    client: 'TechStore Inc.',
    duration: '3 months',
    results: '40% increase in conversion rate'
  },
  {
    title: 'SaaS Analytics Dashboard',
    description: 'A comprehensive analytics dashboard for SaaS businesses with real-time data visualization and reporting.',
    image: '/demo_img.jpg',
    technologies: ['React', 'D3.js', 'Node.js', 'MongoDB', 'AWS'],
    link: '/projects/saas-dashboard',
    category: 'web',
    featured: true,
    client: 'DataFlow Solutions',
    duration: '4 months',
    results: '60% reduction in reporting time'
  },
  {
    title: 'Mobile Banking App',
    description: 'Secure mobile banking application with biometric authentication, real-time transactions, and financial insights.',
    image: '/demo_img.jpg',
    technologies: ['React Native', 'TypeScript', 'Firebase', 'AWS', 'Stripe'],
    link: '/projects/mobile-banking',
    category: 'mobile',
    featured: true,
    client: 'SecureBank',
    duration: '6 months',
    results: '95% user satisfaction rate'
  },
  {
    title: 'Healthcare Management System',
    description: 'Comprehensive healthcare management platform for patient records, appointments, and telemedicine.',
    image: '/demo_img.jpg',
    technologies: ['Next.js', 'TypeScript', 'PostgreSQL', 'Docker', 'AWS'],
    link: '/projects/healthcare-system',
    category: 'web',
    client: 'MediCare Plus',
    duration: '5 months',
    results: '50% improvement in patient workflow'
  },
  {
    title: 'Fitness Tracking App',
    description: 'Cross-platform fitness tracking application with workout plans, progress monitoring, and social features.',
    image: '/demo_img.jpg',
    technologies: ['React Native', 'Firebase', 'Node.js', 'MongoDB'],
    link: '/projects/fitness-app',
    category: 'mobile',
    client: 'FitLife',
    duration: '4 months',
    results: '2M+ downloads in first year'
  },
  {
    title: 'Real Estate Platform',
    description: 'Property listing and management platform with virtual tours, mortgage calculator, and agent tools.',
    image: '/demo_img.jpg',
    technologies: ['Next.js', 'TypeScript', 'PostgreSQL', 'AWS', 'Stripe'],
    link: '/projects/real-estate',
    category: 'web',
    client: 'PropertyPro',
    duration: '4 months',
    results: '300% increase in property views'
  },
  {
    title: 'Food Delivery App',
    description: 'Multi-vendor food delivery platform with real-time tracking, payment processing, and restaurant management.',
    image: '/demo_img.jpg',
    technologies: ['React Native', 'Node.js', 'MongoDB', 'AWS', 'Stripe'],
    link: '/projects/food-delivery',
    category: 'mobile',
    client: 'QuickBite',
    duration: '5 months',
    results: '500+ restaurants onboarded'
  },
  {
    title: 'Learning Management System',
    description: 'Online education platform with course creation, video streaming, assessments, and progress tracking.',
    image: '/demo_img.jpg',
    technologies: ['Next.js', 'TypeScript', 'PostgreSQL', 'AWS', 'Vimeo'],
    link: '/projects/lms',
    category: 'web',
    client: 'EduTech Academy',
    duration: '6 months',
    results: '10,000+ students enrolled'
  }
];

const categories = [
  { id: 'all', name: 'All Projects' },
  { id: 'web', name: 'Web Applications' },
  { id: 'mobile', name: 'Mobile Apps' },
  { id: 'ecommerce', name: 'E-commerce' },
  { id: 'saas', name: 'SaaS Platforms' }
];

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [filteredProjects, setFilteredProjects] = useState(projects);

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    if (category === 'all') {
      setFilteredProjects(projects);
    } else {
      setFilteredProjects(projects.filter(project => project.category === category));
    }
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-[#1A1A1A] to-[#2A1A3A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              <span className="gradient-text">Our Projects</span>
            </h1>
            <p className="text-xl text-[#4D4D4D] mb-8 max-w-3xl mx-auto">
              Explore our portfolio of successful projects that showcase our expertise in modern web and mobile development.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-12 bg-[#1A1A1A] border-b border-[#4D4D4D]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <FaFilter className="text-[#C4FF4D]" />
              <span className="text-white font-medium">Filter by category:</span>
            </div>
            <div className="flex flex-wrap gap-3">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => handleCategoryChange(category.id)}
                  className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                    selectedCategory === category.id
                      ? 'bg-[#C4FF4D] text-[#1A1A1A]'
                      : 'bg-[#4D4D4D]/20 text-[#4D4D4D] hover:bg-[#C4FF4D]/20 hover:text-[#C4FF4D]'
                  }`}
                >
                  {category.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-[#1A1A1A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            layout
          >
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <ProjectCard
                  {...project}
                  className="h-full hover:scale-105 transition-transform duration-300"
                />
              </motion.div>
            ))}
          </motion.div>

          {filteredProjects.length === 0 && (
            <motion.div
              className="text-center py-20"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <h3 className="text-2xl font-bold text-white mb-4">
                No projects found
              </h3>
              <p className="text-[#4D4D4D] mb-8">
                Try selecting a different category to see more projects.
              </p>
              <Button onClick={() => handleCategoryChange('all')}>
                View All Projects
              </Button>
            </motion.div>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-r from-[#1A1A1A] to-[#2A1A3A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Project Statistics"
            subtitle="Our Impact"
            centered
            className="mb-16"
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { number: '50+', label: 'Projects Completed' },
              { number: '100%', label: 'Client Satisfaction' },
              { number: '2M+', label: 'Users Reached' },
              { number: '5+', label: 'Years Experience' }
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                className="text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
              >
                <div className="text-4xl md:text-5xl font-bold gradient-text mb-2">
                  {stat.number}
                </div>
                <div className="text-[#4D4D4D] font-medium">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-[#C4FF4D] to-[#BA8CFF]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-[#1A1A1A] mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="text-xl text-[#1A1A1A]/80 mb-8">
              Let&apos;s create something amazing together. Get in touch to discuss your project.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="secondary" size="lg" href="/contact">
                Start Your Project
              </Button>
              <Button variant="outline" size="lg" href="/services">
                View Our Services
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
