'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaClock, FaLinkedin, FaTwitter, FaGithub } from 'react-icons/fa';
import SectionHeading from '@/components/SectionHeading';
import Button from '@/components/Button';

const contactInfo = [
  {
    icon: <FaEnvelope />,
    title: 'Email',
    details: 'hello@trinitybyte.com',
    description: 'Send us an email anytime'
  },
  {
    icon: <FaPhone />,
    title: 'Phone',
    details: '+1 (555) 123-4567',
    description: 'Mon-Fri from 9am to 6pm'
  },
  {
    icon: <FaMapMarkerAlt />,
    title: 'Office',
    details: '123 Tech Street, San Francisco, CA 94105',
    description: 'Visit us at our office'
  },
  {
    icon: <FaClock />,
    title: 'Business Hours',
    details: 'Monday - Friday: 9:00 AM - 6:00 PM',
    description: 'Pacific Standard Time'
  }
];

const socialLinks = [
  { name: 'LinkedIn', icon: FaLinkedin, href: 'https://linkedin.com/company/trinitybyte' },
  { name: 'Twitter', icon: FaTwitter, href: 'https://twitter.com/trinitybyte' },
  { name: 'GitHub', icon: FaGithub, href: 'https://github.com/trinitybyte' }
];

const projectTypes = [
  'Web Application',
  'Mobile App',
  'E-commerce Platform',
  'SaaS Platform',
  'UI/UX Design',
  'Cloud Migration',
  'Other'
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    projectType: '',
    budget: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Reset form
    setFormData({
      name: '',
      email: '',
      company: '',
      projectType: '',
      budget: '',
      message: ''
    });
    setIsSubmitting(false);
    
    // Show success message (you can implement a toast notification here)
    alert('Thank you for your message! We\'ll get back to you soon.');
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-[#1A1A1A] to-[#2A1A3A] overflow-hidden">
        {/* Animated Background Grid */}
        <div className="absolute inset-0 opacity-20">
          <div className="w-full h-full bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23C4FF4D%22%20fill-opacity%3D%220.03%22%3E%3Cpath%20d%3D%22M36%2034v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6%2034v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6%204V0H4v4H0v2h4v4h2V6h4V4H6z%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] bg-repeat" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              <span className="gradient-text">Get In Touch</span>
            </h1>
            <p className="text-xl text-[#4D4D4D] mb-8 max-w-3xl mx-auto">
              Ready to start your next project? We&apos;d love to hear from you. 
              Let&apos;s discuss how we can help bring your ideas to life.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-20 bg-[#1A1A1A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="glass-effect rounded-2xl p-8">
                <h2 className="text-3xl font-bold text-white mb-6">
                  Send us a message
                </h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-white font-medium mb-2">
                        Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 bg-[#4D4D4D]/20 border border-[#4D4D4D]/30 rounded-lg text-white placeholder-[#4D4D4D] focus:outline-none focus:border-[#C4FF4D] transition-colors duration-200"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-white font-medium mb-2">
                        Email *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 bg-[#4D4D4D]/20 border border-[#4D4D4D]/30 rounded-lg text-white placeholder-[#4D4D4D] focus:outline-none focus:border-[#C4FF4D] transition-colors duration-200"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="company" className="block text-white font-medium mb-2">
                        Company
                      </label>
                      <input
                        type="text"
                        id="company"
                        name="company"
                        value={formData.company}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-[#4D4D4D]/20 border border-[#4D4D4D]/30 rounded-lg text-white placeholder-[#4D4D4D] focus:outline-none focus:border-[#C4FF4D] transition-colors duration-200"
                        placeholder="Your company"
                      />
                    </div>
                    <div>
                      <label htmlFor="projectType" className="block text-white font-medium mb-2">
                        Project Type
                      </label>
                      <select
                        id="projectType"
                        name="projectType"
                        value={formData.projectType}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-[#4D4D4D]/20 border border-[#4D4D4D]/30 rounded-lg text-white focus:outline-none focus:border-[#C4FF4D] transition-colors duration-200"
                      >
                        <option value="">Select project type</option>
                        {projectTypes.map((type) => (
                          <option key={type} value={type} className="bg-[#1A1A1A]">
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                  
                  <div>
                    <label htmlFor="budget" className="block text-white font-medium mb-2">
                      Budget Range
                    </label>
                    <select
                      id="budget"
                      name="budget"
                      value={formData.budget}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-[#4D4D4D]/20 border border-[#4D4D4D]/30 rounded-lg text-white focus:outline-none focus:border-[#C4FF4D] transition-colors duration-200"
                    >
                      <option value="">Select budget range</option>
                      <option value="under-10k" className="bg-[#1A1A1A]">Under $10,000</option>
                      <option value="10k-25k" className="bg-[#1A1A1A]">$10,000 - $25,000</option>
                      <option value="25k-50k" className="bg-[#1A1A1A]">$25,000 - $50,000</option>
                      <option value="50k-100k" className="bg-[#1A1A1A]">$50,000 - $100,000</option>
                      <option value="over-100k" className="bg-[#1A1A1A]">Over $100,000</option>
                    </select>
                  </div>
                  
                  <div>
                    <label htmlFor="message" className="block text-white font-medium mb-2">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      rows={6}
                      className="w-full px-4 py-3 bg-[#4D4D4D]/20 border border-[#4D4D4D]/30 rounded-lg text-white placeholder-[#4D4D4D] focus:outline-none focus:border-[#C4FF4D] transition-colors duration-200 resize-none"
                      placeholder="Tell us about your project..."
                    />
                  </div>
                  
                  <Button
                    type="submit"
                    size="lg"
                    className="w-full"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                  </Button>
                </form>
              </div>
            </motion.div>

            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="space-y-8">
                <div>
                  <h2 className="text-3xl font-bold text-white mb-6">
                    Let&apos;s talk
                  </h2>
                  <p className="text-[#4D4D4D] text-lg leading-relaxed mb-8">
                    We&apos;re here to help you bring your digital vision to life. 
                    Whether you have a specific project in mind or just want to explore possibilities, 
                    we&apos;d love to hear from you.
                  </p>
                </div>

                <div className="space-y-6">
                  {contactInfo.map((info, index) => (
                    <motion.div
                      key={info.title}
                      className="flex items-start space-x-4"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1, duration: 0.6 }}
                    >
                      <div className="text-[#C4FF4D] text-xl mt-1">
                        {info.icon}
                      </div>
                      <div>
                        <h3 className="text-white font-semibold mb-1">
                          {info.title}
                        </h3>
                        <p className="text-[#C4FF4D] font-medium mb-1">
                          {info.details}
                        </p>
                        <p className="text-[#4D4D4D] text-sm">
                          {info.description}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>

                <div className="pt-8 border-t border-[#4D4D4D]/20">
                  <h3 className="text-white font-semibold mb-4">Follow us</h3>
                  <div className="flex space-x-4">
                    {socialLinks.map((social, index) => (
                      <motion.a
                        key={social.name}
                        href={social.href}
                        className="text-[#4D4D4D] hover:text-[#C4FF4D] transition-colors duration-200"
                        whileHover={{ scale: 1.2, y: -2 }}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1, duration: 0.4 }}
                      >
                        <social.icon size={24} />
                      </motion.a>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gradient-to-r from-[#1A1A1A] to-[#2A1A3A]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Frequently Asked Questions"
            subtitle="Common Questions"
            centered
            className="mb-16"
          />
          
          <div className="space-y-6">
            {[
              {
                question: 'How long does a typical project take?',
                answer: 'Project timelines vary depending on complexity and scope. Simple websites take 2-4 weeks, while complex applications can take 3-6 months. We provide detailed timelines during our initial consultation.'
              },
              {
                question: 'What is your development process?',
                answer: 'We follow an agile development process: Discovery & Planning, Design & Prototyping, Development & Testing, and Deployment & Support. We keep you involved throughout the entire process.'
              },
              {
                question: 'Do you provide ongoing support?',
                answer: 'Yes! We offer comprehensive support packages including maintenance, updates, security monitoring, and feature enhancements. We believe in long-term partnerships with our clients.'
              },
              {
                question: 'What technologies do you work with?',
                answer: 'We specialize in modern web technologies including React, Next.js, TypeScript, Node.js, and cloud platforms like AWS and Azure. We also develop mobile apps using React Native.'
              }
            ].map((faq, index) => (
              <motion.div
                key={index}
                className="glass-effect rounded-xl p-6"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
              >
                <h3 className="text-white font-semibold mb-3">
                  {faq.question}
                </h3>
                <p className="text-[#4D4D4D] leading-relaxed">
                  {faq.answer}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
