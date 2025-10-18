'use client';

import { motion } from 'motion/react';
import { FaRocket, FaUsers, FaLightbulb, FaShieldAlt, FaHeart, FaCode } from 'react-icons/fa';
import SectionHeading from '@/components/SectionHeading';
import Button from '@/components/Button';

const values = [
  {
    icon: <FaRocket />,
    title: 'Innovation',
    description: 'We stay at the forefront of technology, constantly exploring new tools and methodologies to deliver cutting-edge solutions.'
  },
  {
    icon: <FaUsers />,
    title: 'Collaboration',
    description: 'We believe in the power of teamwork and work closely with our clients to understand their vision and goals.'
  },
  {
    icon: <FaLightbulb />,
    title: 'Creativity',
    description: 'We approach every project with fresh ideas and creative solutions that set our clients apart from the competition.'
  },
  {
    icon: <FaShieldAlt />,
    title: 'Quality',
    description: 'We maintain the highest standards in everything we do, from code quality to user experience and project delivery.'
  },
  {
    icon: <FaHeart />,
    title: 'Passion',
    description: 'We love what we do and are passionate about creating digital experiences that make a real difference.'
  },
  {
    icon: <FaCode />,
    title: 'Excellence',
    description: 'We strive for technical excellence in every project, ensuring scalable, maintainable, and performant solutions.'
  }
];

const team = [
  {
    name: 'Alex Johnson',
    role: 'Founder & Lead Developer',
    bio: 'Full-stack developer with 8+ years of experience in modern web technologies. Passionate about creating scalable solutions.',
    image: '/demo_img.jpg',
    skills: ['React', 'Node.js', 'TypeScript', 'AWS']
  },
  {
    name: 'Sarah Chen',
    role: 'UI/UX Designer',
    bio: 'Creative designer with a focus on user-centered design. Specializes in creating intuitive and beautiful interfaces.',
    image: '/demo_img.jpg',
    skills: ['Figma', 'Adobe Creative Suite', 'User Research', 'Prototyping']
  },
  {
    name: 'Mike Rodriguez',
    role: 'Mobile Developer',
    bio: 'Mobile development expert with extensive experience in React Native and native iOS/Android development.',
    image: '/demo_img.jpg',
    skills: ['React Native', 'iOS', 'Android', 'Firebase']
  },
  {
    name: 'Emily Davis',
    role: 'DevOps Engineer',
    bio: 'Cloud infrastructure specialist focused on scalable deployments and automation. Expert in AWS and containerization.',
    image: '/demo_img.jpg',
    skills: ['AWS', 'Docker', 'Kubernetes', 'CI/CD']
  }
];

const stats = [
  { number: '50+', label: 'Projects Completed' },
  { number: '25+', label: 'Happy Clients' },
  { number: '5+', label: 'Years Experience' },
  { number: '100%', label: 'Client Satisfaction' }
];

export default function About() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-[#1A1A1A] to-[#2A1A3A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-5xl md:text-6xl font-bold mb-6">
                <span className="gradient-text">About TrinityByte</span>
              </h1>
              <p className="text-xl text-[#4D4D4D] mb-8 leading-relaxed">
                We are a passionate team of developers, designers, and innovators dedicated to creating exceptional digital experiences.
              </p>
              <p className="text-lg text-[#4D4D4D] mb-8 leading-relaxed">
                Founded in 2019, TrinityByte has grown from a small startup to a trusted partner for businesses worldwide. 
                We believe in the power of technology to transform ideas into reality.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button href="/contact">
                  Work With Us
                </Button>
                <Button variant="outline" href="/projects">
                  View Our Work
                </Button>
              </div>
            </motion.div>
            
            <motion.div
              className="relative"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="glass-effect rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-white mb-6">Our Mission</h3>
                <p className="text-[#4D4D4D] mb-6 leading-relaxed">
                  To empower businesses with cutting-edge digital solutions that drive growth, 
                  enhance user experiences, and create lasting value.
                </p>
                <h3 className="text-2xl font-bold text-white mb-6">Our Vision</h3>
                <p className="text-[#4D4D4D] leading-relaxed">
                  To be the leading digital agency that transforms innovative ideas into 
                  world-class applications that make a difference.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-[#1A1A1A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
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

      {/* Values Section */}
      <section className="py-20 bg-gradient-to-r from-[#1A1A1A] to-[#2A1A3A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Our Values"
            subtitle="What Drives Us"
            centered
            className="mb-16"
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                className="glass-effect rounded-xl p-6 text-center hover:scale-105 transition-all duration-300"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
              >
                <div className="text-[#C4FF4D] text-4xl mb-4">
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-3">
                  {value.title}
                </h3>
                <p className="text-[#4D4D4D] leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-[#1A1A1A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Meet Our Team"
            subtitle="The People Behind TrinityByte"
            centered
            className="mb-16"
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                className="glass-effect rounded-xl p-6 text-center hover:scale-105 transition-all duration-300"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
              >
                <div className="w-24 h-24 bg-gradient-to-r from-[#C4FF4D] to-[#BA8CFF] rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-[#1A1A1A] font-bold text-xl">
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">
                  {member.name}
                </h3>
                <p className="text-[#C4FF4D] font-medium mb-3">
                  {member.role}
                </p>
                <p className="text-[#4D4D4D] text-sm mb-4 leading-relaxed">
                  {member.bio}
                </p>
                <div className="flex flex-wrap gap-2 justify-center">
                  {member.skills.map((skill, skillIndex) => (
                    <span
                      key={skillIndex}
                      className="px-2 py-1 bg-[#C4FF4D]/20 text-[#C4FF4D] text-xs rounded-full"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-gradient-to-r from-[#1A1A1A] to-[#2A1A3A]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-8">
              <span className="gradient-text">Our Story</span>
            </h2>
            <div className="space-y-6 text-lg text-[#4D4D4D] leading-relaxed">
              <p>
                TrinityByte was born from a simple belief: technology should empower businesses, not complicate them. 
                What started as a small team of passionate developers has grown into a full-service digital agency.
              </p>
              <p>
                Over the years, we&apos;ve had the privilege of working with startups, enterprises, and everything in between. 
                Each project has taught us something new and helped us refine our approach to digital solutions.
              </p>
              <p>
                Today, we&apos;re proud to be a trusted partner for businesses worldwide, helping them navigate the digital 
                landscape and achieve their goals through innovative technology solutions.
              </p>
            </div>
          </motion.div>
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
              Ready to Work Together?
            </h2>
            <p className="text-xl text-[#1A1A1A]/80 mb-8">
              Let&apos;s discuss how we can help bring your vision to life with our expertise and passion for technology.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="secondary" size="lg" href="/contact">
                Get In Touch
              </Button>
              <Button variant="outline" size="lg" href="/services">
                Explore Our Services
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
