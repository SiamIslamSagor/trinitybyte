'use client';

import { motion } from 'motion/react';
import { FaArrowLeft, FaCalendarAlt, FaUser, FaTag } from 'react-icons/fa';
import Link from 'next/link';
import Button from '@/components/Button';

// This would typically come from a CMS or API
const projectData: Record<string, {
  title: string;
  description: string;
  longDescription: string;
  image: string;
  technologies: string[];
  client: string;
  duration: string;
  team: string;
  category: string;
  results: string[];
  features: string[];
  challenges: string[];
  solutions: string[];
}> = {
  'ecommerce-platform': {
    title: 'E-Commerce Platform',
    description: 'A comprehensive e-commerce solution built with modern technologies, featuring real-time inventory management, secure payment processing, and an intuitive admin dashboard.',
    longDescription: 'This project involved creating a full-stack e-commerce platform from scratch. The solution includes a customer-facing store, admin dashboard, inventory management system, and payment processing integration. Built with Next.js and TypeScript for type safety and performance.',
    image: '/demo_img.jpg',
    technologies: ['Next.js', 'TypeScript', 'Stripe', 'PostgreSQL', 'Prisma', 'Tailwind CSS'],
    client: 'TechStore Inc.',
    duration: '3 months',
    team: '4 developers',
    category: 'Web Application',
    results: [
      '40% increase in conversion rate',
      '60% reduction in checkout time',
      '99.9% uptime achieved',
      '50% improvement in admin efficiency'
    ],
    features: [
      'Real-time inventory tracking',
      'Secure payment processing with Stripe',
      'Advanced search and filtering',
      'Mobile-responsive design',
      'Admin dashboard with analytics',
      'Order management system',
      'Customer account management',
      'Email notifications'
    ],
    challenges: [
      'Implementing real-time inventory updates across multiple users',
      'Ensuring PCI compliance for payment processing',
      'Optimizing performance for large product catalogs',
      'Creating an intuitive admin interface for non-technical users'
    ],
    solutions: [
      'Used WebSocket connections for real-time updates',
      'Integrated Stripe for secure payment handling',
      'Implemented database indexing and caching strategies',
      'Conducted user testing to refine the admin interface'
    ]
  },
  'saas-dashboard': {
    title: 'SaaS Analytics Dashboard',
    description: 'A comprehensive analytics dashboard for SaaS businesses with real-time data visualization, custom reporting, and user behavior tracking.',
    longDescription: 'This project involved creating a sophisticated analytics platform that helps SaaS businesses understand their user behavior, track key metrics, and make data-driven decisions. The dashboard features interactive charts, custom report builders, and real-time data updates.',
    image: '/demo_img.jpg',
    technologies: ['React', 'D3.js', 'Node.js', 'MongoDB', 'AWS', 'WebSocket'],
    client: 'DataFlow Solutions',
    duration: '4 months',
    team: '3 developers',
    category: 'SaaS Platform',
    results: [
      '60% reduction in reporting time',
      '80% increase in data accuracy',
      'Real-time dashboard updates',
      'Custom report generation'
    ],
    features: [
      'Interactive data visualizations',
      'Custom report builder',
      'Real-time data updates',
      'User behavior tracking',
      'Export capabilities',
      'Role-based access control',
      'API integrations',
      'Mobile-responsive design'
    ],
    challenges: [
      'Handling large datasets efficiently',
      'Creating intuitive data visualizations',
      'Implementing real-time updates',
      'Ensuring data security and privacy'
    ],
    solutions: [
      'Used MongoDB aggregation pipelines for efficient data processing',
      'Leveraged D3.js for custom visualizations',
      'Implemented WebSocket connections for real-time updates',
      'Applied encryption and access controls for data security'
    ]
  },
  'mobile-banking': {
    title: 'Mobile Banking App',
    description: 'A secure mobile banking application with biometric authentication, real-time transactions, financial insights, and comprehensive security features.',
    longDescription: 'This project involved developing a complete mobile banking solution that prioritizes security and user experience. The app includes features like biometric authentication, real-time transaction processing, financial analytics, and secure communication with banking systems.',
    image: '/demo_img.jpg',
    technologies: ['React Native', 'TypeScript', 'Firebase', 'AWS', 'Stripe', 'Biometric Auth'],
    client: 'SecureBank',
    duration: '6 months',
    team: '5 developers',
    category: 'Mobile Application',
    results: [
      '95% user satisfaction rate',
      '99.9% security compliance',
      '50% faster transaction processing',
      'Zero security breaches'
    ],
    features: [
      'Biometric authentication',
      'Real-time transaction processing',
      'Financial insights and analytics',
      'Bill payment system',
      'Money transfer capabilities',
      'Transaction history',
      'Security notifications',
      'Offline transaction queuing'
    ],
    challenges: [
      'Implementing bank-level security',
      'Ensuring cross-platform compatibility',
      'Handling offline scenarios',
      'Meeting regulatory compliance requirements'
    ],
    solutions: [
      'Used end-to-end encryption for all communications',
      'Leveraged React Native for cross-platform development',
      'Implemented offline-first architecture',
      'Conducted security audits and compliance reviews'
    ]
  }
};

export default function ProjectDetail({ params }: { params: { slug: string } }) {
  const project = projectData[params.slug];

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white mb-4">Project Not Found</h1>
          <p className="text-[#4D4D4D] mb-8">The project you&apos;re looking for doesn&apos;t exist.</p>
          <Button href="/projects">Back to Projects</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-[#1A1A1A] to-[#2A1A3A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Link
              href="/projects"
              className="inline-flex items-center text-[#C4FF4D] hover:text-white transition-colors duration-200 mb-8"
            >
              <FaArrowLeft className="mr-2" />
              Back to Projects
            </Link>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h1 className="text-4xl md:text-5xl font-bold mb-6">
                  <span className="gradient-text">{project.title}</span>
                </h1>
                <p className="text-xl text-[#4D4D4D] mb-8 leading-relaxed">
                  {project.description}
                </p>
                
                <div className="grid grid-cols-2 gap-6 mb-8">
                  <div className="flex items-center">
                    <FaUser className="text-[#C4FF4D] mr-3" />
                    <div>
                      <div className="text-[#4D4D4D] text-sm">Client</div>
                      <div className="text-white font-medium">{project.client}</div>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <FaCalendarAlt className="text-[#C4FF4D] mr-3" />
                    <div>
                      <div className="text-[#4D4D4D] text-sm">Duration</div>
                      <div className="text-white font-medium">{project.duration}</div>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <FaTag className="text-[#C4FF4D] mr-3" />
                    <div>
                      <div className="text-[#4D4D4D] text-sm">Category</div>
                      <div className="text-white font-medium">{project.category}</div>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <FaUser className="text-[#C4FF4D] mr-3" />
                    <div>
                      <div className="text-[#4D4D4D] text-sm">Team Size</div>
                      <div className="text-white font-medium">{project.team}</div>
                    </div>
                  </div>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button href="/contact">
                    Start Similar Project
                  </Button>
                  <Button variant="outline" href="/projects">
                    View All Projects
                  </Button>
                </div>
              </div>
              
              <div className="relative">
                <div className="glass-effect rounded-2xl p-8">
                <div className="w-full h-64 bg-gradient-to-br from-[#C4FF4D]/20 to-[#BA8CFF]/20 rounded-lg mb-6 flex items-center justify-center">
                  <span className="text-[#4D4D4D] text-lg">Project Image</span>
                </div>
                  <div>
                    <h3 className="text-white font-semibold mb-4">Technologies Used</h3>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech: string, index: number) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-[#C4FF4D]/20 text-[#C4FF4D] text-sm rounded-full"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Project Details */}
      <section className="py-20 bg-[#1A1A1A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-12">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <h2 className="text-3xl font-bold text-white mb-6">Project Overview</h2>
                <p className="text-[#4D4D4D] text-lg leading-relaxed">
                  {project.longDescription}
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <h2 className="text-3xl font-bold text-white mb-6">Key Features</h2>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {project.features.map((feature: string, index: number) => (
                    <li key={index} className="flex items-start">
                      <div className="w-2 h-2 bg-[#C4FF4D] rounded-full mr-3 mt-2 flex-shrink-0" />
                      <span className="text-[#4D4D4D]">{feature}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                <h2 className="text-3xl font-bold text-white mb-6">Challenges & Solutions</h2>
                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-3">Challenges</h3>
                    <ul className="space-y-2">
                      {project.challenges.map((challenge: string, index: number) => (
                        <li key={index} className="flex items-start">
                          <div className="w-2 h-2 bg-[#BA8CFF] rounded-full mr-3 mt-2 flex-shrink-0" />
                          <span className="text-[#4D4D4D]">{challenge}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-3">Solutions</h3>
                    <ul className="space-y-2">
                      {project.solutions.map((solution: string, index: number) => (
                        <li key={index} className="flex items-start">
                          <div className="w-2 h-2 bg-[#C4FF4D] rounded-full mr-3 mt-2 flex-shrink-0" />
                          <span className="text-[#4D4D4D]">{solution}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              <motion.div
                className="glass-effect rounded-xl p-6"
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <h3 className="text-xl font-bold text-white mb-4">Project Results</h3>
                <ul className="space-y-3">
                  {project.results.map((result: string, index: number) => (
                    <li key={index} className="flex items-start">
                      <div className="w-2 h-2 bg-[#C4FF4D] rounded-full mr-3 mt-2 flex-shrink-0" />
                      <span className="text-[#4D4D4D] text-sm">{result}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>

              <motion.div
                className="glass-effect rounded-xl p-6"
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <h3 className="text-xl font-bold text-white mb-4">Get Started</h3>
                <p className="text-[#4D4D4D] text-sm mb-6">
                  Ready to start a similar project? Let&apos;s discuss your requirements.
                </p>
                <Button href="/contact" className="w-full">
                  Start Your Project
                </Button>
              </motion.div>
            </div>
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
              Ready to Build Something Similar?
            </h2>
            <p className="text-xl text-[#1A1A1A]/80 mb-8">
              Let&apos;s discuss how we can help you create a custom solution tailored to your needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="secondary" size="lg" href="/contact">
                Start Your Project
              </Button>
              <Button variant="outline" size="lg" href="/projects">
                View More Projects
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
