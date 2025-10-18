'use client';

import { motion } from 'motion/react';
import { FaCode, FaMobile, FaCloud, FaPalette, FaRocket, FaShieldAlt, FaChartLine, FaUsers } from 'react-icons/fa';
import SectionHeading from '@/components/SectionHeading';
import Button from '@/components/Button';

const services = [
  {
    icon: <FaCode />,
    title: 'Web Development',
    description: 'Custom web applications built with modern frameworks and best practices. We create scalable, performant solutions that grow with your business.',
    features: [
      'React & Next.js Development',
      'TypeScript Implementation',
      'Responsive Design',
      'Performance Optimization',
      'SEO Optimization',
      'Cross-browser Compatibility'
    ],
    technologies: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Node.js'],
    process: [
      { step: 'Discovery', description: 'Understanding your requirements and goals' },
      { step: 'Planning', description: 'Creating detailed project roadmap and architecture' },
      { step: 'Development', description: 'Building your application with clean, maintainable code' },
      { step: 'Testing', description: 'Comprehensive testing to ensure quality and reliability' },
      { step: 'Deployment', description: 'Launching your application with monitoring and support' }
    ]
  },
  {
    icon: <FaMobile />,
    title: 'Mobile App Development',
    description: 'Cross-platform mobile applications that deliver native performance. We build apps that users love and businesses rely on.',
    features: [
      'React Native Development',
      'iOS & Android Apps',
      'App Store Deployment',
      'Push Notifications',
      'Offline Functionality',
      'Biometric Authentication'
    ],
    technologies: ['React Native', 'TypeScript', 'Expo', 'Firebase', 'AWS'],
    process: [
      { step: 'Research', description: 'Analyzing target audience and market requirements' },
      { step: 'Design', description: 'Creating intuitive user interfaces and experiences' },
      { step: 'Development', description: 'Building cross-platform mobile applications' },
      { step: 'Testing', description: 'Rigorous testing across devices and platforms' },
      { step: 'Launch', description: 'App store submission and ongoing maintenance' }
    ]
  },
  {
    icon: <FaCloud />,
    title: 'Cloud Solutions',
    description: 'Scalable cloud infrastructure and deployment solutions. We help you leverage the power of cloud computing for your business.',
    features: [
      'AWS & Azure Services',
      'Docker & Kubernetes',
      'CI/CD Pipelines',
      'Monitoring & Analytics',
      'Auto-scaling',
      'Security & Compliance'
    ],
    technologies: ['AWS', 'Azure', 'Docker', 'Kubernetes', 'Terraform'],
    process: [
      { step: 'Assessment', description: 'Evaluating current infrastructure and requirements' },
      { step: 'Architecture', description: 'Designing scalable cloud architecture' },
      { step: 'Migration', description: 'Moving applications to cloud infrastructure' },
      { step: 'Optimization', description: 'Fine-tuning for performance and cost' },
      { step: 'Support', description: 'Ongoing monitoring and maintenance' }
    ]
  },
  {
    icon: <FaPalette />,
    title: 'UI/UX Design',
    description: 'Beautiful, intuitive user interfaces that enhance user experience. We design interfaces that users love and businesses benefit from.',
    features: [
      'User Research & Analysis',
      'Wireframing & Prototyping',
      'Visual Design',
      'Design Systems',
      'Usability Testing',
      'Accessibility Compliance'
    ],
    technologies: ['Figma', 'Adobe Creative Suite', 'Sketch', 'Principle', 'InVision'],
    process: [
      { step: 'Research', description: 'Understanding users and their needs' },
      { step: 'Strategy', description: 'Defining design goals and approach' },
      { step: 'Design', description: 'Creating beautiful, functional interfaces' },
      { step: 'Prototyping', description: 'Building interactive prototypes' },
      { step: 'Testing', description: 'Validating designs with real users' }
    ]
  }
];

const additionalServices = [
  {
    icon: <FaRocket />,
    title: 'Digital Transformation',
    description: 'Modernizing legacy systems and processes for the digital age.'
  },
  {
    icon: <FaShieldAlt />,
    title: 'Security Consulting',
    description: 'Protecting your applications and data with enterprise-grade security.'
  },
  {
    icon: <FaChartLine />,
    title: 'Analytics & Insights',
    description: 'Data-driven solutions to help you make informed business decisions.'
  },
  {
    icon: <FaUsers />,
    title: 'Team Augmentation',
    description: 'Extending your development team with experienced professionals.'
  }
];

export default function Services() {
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
              <span className="gradient-text">Our Services</span>
            </h1>
            <p className="text-xl text-[#4D4D4D] mb-8 max-w-3xl mx-auto">
              We offer comprehensive digital solutions to help your business thrive in the modern world.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-20 bg-[#1A1A1A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Core Services"
            subtitle="What We Offer"
            centered
            className="mb-16"
          />
          
          <div className="space-y-20">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                className={`flex flex-col lg:flex-row gap-12 items-center ${
                  index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
              >
                <div className="flex-1">
                  <div className="flex items-center mb-6">
                    <div className="text-[#C4FF4D] text-4xl mr-4">
                      {service.icon}
                    </div>
                    <h3 className="text-3xl font-bold text-white">
                      {service.title}
                    </h3>
                  </div>
                  <p className="text-[#4D4D4D] text-lg mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  
                  <div className="mb-6">
                    <h4 className="text-white font-semibold mb-3">Key Features:</h4>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {service.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center text-[#4D4D4D]">
                          <div className="w-2 h-2 bg-[#C4FF4D] rounded-full mr-3 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="mb-6">
                    <h4 className="text-white font-semibold mb-3">Technologies:</h4>
                    <div className="flex flex-wrap gap-2">
                      {service.technologies.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="px-3 py-1 bg-[#C4FF4D]/20 text-[#C4FF4D] text-sm rounded-full"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <Button href="/contact">
                    Get Started
                  </Button>
                </div>
                
                <div className="flex-1">
                  <div className="glass-effect rounded-xl p-6">
                    <h4 className="text-white font-semibold mb-4">Our Process:</h4>
                    <div className="space-y-4">
                      {service.process.map((step, stepIndex) => (
                        <motion.div
                          key={stepIndex}
                          className="flex items-start"
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: stepIndex * 0.1, duration: 0.4 }}
                        >
                          <div className="w-8 h-8 bg-gradient-to-r from-[#C4FF4D] to-[#BA8CFF] rounded-full flex items-center justify-center text-[#1A1A1A] font-bold text-sm mr-4 flex-shrink-0">
                            {stepIndex + 1}
                          </div>
                          <div>
                            <h5 className="text-white font-medium mb-1">
                              {step.step}
                            </h5>
                            <p className="text-[#4D4D4D] text-sm">
                              {step.description}
                            </p>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-20 bg-gradient-to-r from-[#1A1A1A] to-[#2A1A3A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Additional Services"
            subtitle="More Solutions"
            centered
            className="mb-16"
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {additionalServices.map((service, index) => (
              <motion.div
                key={service.title}
                className="glass-effect rounded-xl p-6 text-center hover:scale-105 transition-all duration-300"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
              >
                <div className="text-[#C4FF4D] text-3xl mb-4">
                  {service.icon}
                </div>
                <h3 className="text-white font-semibold mb-3">
                  {service.title}
                </h3>
                <p className="text-[#4D4D4D] text-sm">
                  {service.description}
                </p>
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
              Let&apos;s discuss how we can help you achieve your digital goals.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="secondary" size="lg" href="/contact">
                Get Free Consultation
              </Button>
              <Button variant="outline" size="lg" href="/projects">
                View Our Work
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
