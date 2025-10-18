'use client';

import { motion } from 'motion/react';
import Image from 'next/image';
import Link from 'next/link';

interface ProjectCardProps {
  title: string;
  description: string;
  image: string;
  technologies: string[];
  link: string;
  featured?: boolean;
  className?: string;
}

export default function ProjectCard({
  title,
  description,
  image,
  technologies,
  link,
  featured = false,
  className = ''
}: ProjectCardProps) {
  return (
    <motion.div
      className={`group relative overflow-hidden rounded-xl ${featured ? 'md:col-span-2' : ''} ${className}`}
      whileHover={{ y: -8 }}
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <div className="relative aspect-video overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>
      
      <div className="absolute inset-0 p-6 flex flex-col justify-end opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <h3 className="text-xl font-bold text-white mb-2">
          {title}
        </h3>
        <p className="text-[#4D4D4D] text-sm mb-4 line-clamp-2">
          {description}
        </p>
        <div className="flex flex-wrap gap-2 mb-4">
          {technologies.map((tech, index) => (
            <span
              key={index}
              className="px-2 py-1 bg-[#C4FF4D]/20 text-[#C4FF4D] text-xs rounded-full"
            >
              {tech}
            </span>
          ))}
        </div>
        <Link
          href={link}
          className="inline-flex items-center text-[#C4FF4D] hover:text-white transition-colors duration-200"
        >
          View Project
          <svg className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
          </svg>
        </Link>
      </div>
      
      {/* Overlay content for non-hover state */}
      <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-[#1A1A1A] to-transparent group-hover:opacity-0 transition-opacity duration-300">
        <h3 className="text-xl font-bold text-white mb-2">
          {title}
        </h3>
        <div className="flex flex-wrap gap-2">
          {technologies.slice(0, 3).map((tech, index) => (
            <span
              key={index}
              className="px-2 py-1 bg-[#C4FF4D]/20 text-[#C4FF4D] text-xs rounded-full"
            >
              {tech}
            </span>
          ))}
          {technologies.length > 3 && (
            <span className="px-2 py-1 bg-[#4D4D4D]/50 text-[#4D4D4D] text-xs rounded-full">
              +{technologies.length - 3}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
}
