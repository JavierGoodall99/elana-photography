'use client';

import { useScroll, useTransform, motion, MotionValue } from 'framer-motion';
import React, { useRef, forwardRef } from 'react';

interface SectionProps {
  scrollYProgress: MotionValue<number>;
}

const Section1: React.FC<SectionProps> = ({ scrollYProgress }) => {
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.8]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, -2]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <motion.section
      style={{ scale, rotate }}
      className='sticky top-0 h-screen bg-gradient-to-b from-gray-50 via-white to-gray-100 flex flex-col items-center justify-center text-black overflow-hidden'
    >
      {/* Subtle grid pattern */}
      <div className='absolute inset-0 bg-[linear-gradient(to_right,#00000008_1px,transparent_1px),linear-gradient(to_bottom,#00000008_1px,transparent_1px)] bg-[size:60px_60px]'></div>
      
      {/* Floating elements for depth */}
      <motion.div 
        className='absolute top-20 left-20 w-2 h-2 bg-gray-300 rounded-full'
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div 
        className='absolute bottom-32 right-32 w-1 h-1 bg-gray-400 rounded-full'
        animate={{ y: [0, 15, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      />

      <motion.div 
        style={{ opacity }}
        className='text-center px-8 max-w-6xl'
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className='mb-8'
        >
          <div className='text-sm font-light tracking-[0.3em] text-gray-500 uppercase mb-4'>
            Contemporary Photography
          </div>
          <h1 className='text-7xl md:text-8xl lg:text-9xl font-extralight tracking-[-0.02em] leading-[0.9] text-gray-900 mb-6'>
            Elena
            <br />
            <span className='font-light italic'>Rodriguez</span>
          </h1>
          <div className='w-24 h-px bg-gray-300 mx-auto mb-8'></div>
          <p className='text-xl md:text-2xl font-light text-gray-600 tracking-wide leading-relaxed max-w-2xl mx-auto'>
            Capturing the intersection of light, shadow, and human emotion through contemporary lens
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className='flex flex-col items-center gap-4'
        >
          <div className='text-xs font-light tracking-[0.2em] text-gray-400 uppercase'>
            Scroll to explore
          </div>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className='w-px h-12 bg-gradient-to-b from-gray-400 to-transparent'
          />
        </motion.div>
      </motion.div>
    </motion.section>
  );
};

const Section2: React.FC<SectionProps> = ({ scrollYProgress }) => {
  const scale = useTransform(scrollYProgress, [0, 1], [0.8, 1]);
  const rotate = useTransform(scrollYProgress, [0, 1], [2, 0]);

  return (
    <motion.section
      style={{ scale, rotate }}
      className='relative h-screen bg-gradient-to-b from-gray-900 via-black to-gray-900 text-white overflow-hidden'
    >
      {/* Subtle texture overlay */}
      <div className='absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:80px_80px]'></div>
      
      <div className='container mx-auto relative z-10 h-full flex flex-col justify-center px-8'>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          viewport={{ once: true }}
          className='mb-16'
        >
          <div className='text-xs font-light tracking-[0.3em] text-gray-400 uppercase mb-6'>
            Featured Collection
          </div>
          <h2 className='text-5xl md:text-6xl lg:text-7xl font-extralight tracking-[-0.02em] leading-[0.9] mb-8'>
            Moments in
            <br />
            <span className='italic font-light'>Time</span>
          </h2>
          <div className='w-16 h-px bg-white/30 mb-8'></div>
        </motion.div>

        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8'>
          {[
            {
              src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&auto=format&fit=crop&q=80',
              title: 'Alpine Solitude',
              year: '2024'
            },
            {
              src: 'https://images.unsplash.com/photo-1511593358241-7eea1f3c84e5?w=800&auto=format&fit=crop&q=80',
              title: 'Urban Geometry',
              year: '2024'
            },
            {
              src: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&auto=format&fit=crop&q=80',
              title: 'City Pulse',
              year: '2023'
            },
            {
              src: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=800&auto=format&fit=crop&q=80',
              title: 'Ocean Dreams',
              year: '2023'
            }
          ].map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              className='group cursor-pointer'
            >
              <div className='relative aspect-[3/4] overflow-hidden bg-gray-800 mb-4'>
                <img
                  src={image.src}
                  alt={image.title}
                  className='w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out'
                  loading='lazy'
                />
                <div className='absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-500' />
              </div>
              <div className='space-y-1'>
                <h3 className='text-sm font-light tracking-wide text-white group-hover:text-gray-300 transition-colors'>
                  {image.title}
                </h3>
                <p className='text-xs font-light text-gray-500 tracking-wider'>
                  {image.year}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

const Component = forwardRef<HTMLElement>((props, ref) => {
  const container = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start start', 'end end'],
  });

  return (
    <main ref={container} className='relative h-[200vh]'>
      <Section1 scrollYProgress={scrollYProgress} />
      <Section2 scrollYProgress={scrollYProgress} />
    </main>
  );
});

Component.displayName = 'HeroScrollAnimation';

export default Component;