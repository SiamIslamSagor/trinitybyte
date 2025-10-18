'use client';

import AnimatedText from './AnimatedText';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  className?: string;
  centered?: boolean;
}

export default function SectionHeading({
  title,
  subtitle,
  className = '',
  centered = false
}: SectionHeadingProps) {
  return (
    <div className={`${centered ? 'text-center' : ''} ${className}`}>
      {subtitle && (
        <AnimatedText
          className="text-[#C4FF4D] text-sm font-medium uppercase tracking-wider mb-2"
          delay={0.1}
        >
          {subtitle}
        </AnimatedText>
      )}
      <AnimatedText
        className="text-4xl md:text-5xl lg:text-6xl font-bold gradient-text"
        delay={0.2}
      >
        {title}
      </AnimatedText>
    </div>
  );
}
