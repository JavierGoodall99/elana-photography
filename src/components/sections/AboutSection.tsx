import React from 'react';
import { motion } from 'framer-motion';
import { Award, Globe, Camera } from 'lucide-react';
import { Button } from '@/components/ui/button';

const achievements = [
  {
    icon: Award,
    title: 'International Recognition',
    description: 'World Photography Awards 2023'
  },
  {
    icon: Globe,
    title: 'Global Exhibitions',
    description: '15+ galleries worldwide'
  },
  {
    icon: Camera,
    title: 'Professional Experience',
    description: '12+ years in fine art photography'
  }
];

export function AboutSection() {
  return (
    <section className='py-16 sm:py-24 lg:py-32 bg-white'>
      <div className='container mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='max-w-7xl mx-auto'>
          
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            viewport={{ once: true }}
            className='text-center mb-12 sm:mb-16 lg:mb-20'
          >
            <div className='text-xs font-light tracking-[0.3em] text-gray-500 uppercase mb-6'>
              Artist Biography
            </div>
            <h2 className='text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-extralight tracking-[-0.02em] leading-[0.9] text-gray-900 mb-6 sm:mb-8'>
              About
              <br />
              <span className='italic font-light'>Elena</span>
            </h2>
            <div className='w-16 h-px bg-gray-300 mx-auto mb-8'></div>
            <p className='text-base sm:text-lg font-light text-gray-600 max-w-2xl mx-auto leading-relaxed px-4'>
              A contemporary photographer whose work explores the delicate relationship between 
              light, space, and human emotion through the lens of fine art photography.
            </p>
          </motion.div>

          <div className='grid grid-cols-1 lg:grid-cols-5 gap-8 sm:gap-12 lg:gap-16 items-center'>
            
            {/* Artist Portrait */}
            <div className='lg:col-span-2 px-4 lg:px-0'>
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                viewport={{ once: true }}
                className='relative'
              >
                <div className='aspect-[3/4] overflow-hidden bg-white p-4 sm:p-6 lg:p-8 shadow-2xl'>
                  <img
                    src='https://images.unsplash.com/photo-1494790108755-2616b612b786?w=800&auto=format&fit=crop&q=80'
                    alt='Elena Rodriguez - Contemporary Photographer'
                    className='w-full h-full object-cover'
                    loading='lazy'
                  />
                </div>
                
                {/* Museum-style label */}
                <div className='absolute -bottom-2 -right-2 sm:-bottom-4 sm:-right-4 bg-white p-2 sm:p-4 shadow-lg border border-gray-100'>
                  <div className='text-xs font-light text-gray-500 tracking-wider uppercase mb-1'>
                    Studio Portrait
                  </div>
                  <div className='text-xs sm:text-sm font-medium text-gray-900 tracking-wide'>
                    San Francisco, 2024
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Biography and Details */}
            <div className='lg:col-span-3 space-y-8 sm:space-y-12 px-4 lg:px-0'>
              
              {/* Biography Text */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: true }}
                className='space-y-6 sm:space-y-8'
              >
                <div className='space-y-6'>
                  <p className='text-base sm:text-lg font-light text-gray-700 leading-relaxed'>
                    Born in Barcelona and now based in San Francisco, Elena Rodriguez has spent over a decade 
                    developing a distinctive photographic voice that bridges documentary realism and fine art 
                    expression. Her work is characterized by an intimate understanding of natural light and an 
                    ability to find profound beauty in both grand landscapes and quiet urban moments.
                  </p>
                  
                  <p className='text-base sm:text-lg font-light text-gray-700 leading-relaxed'>
                    Elena's journey began during her architecture studies, where she developed an appreciation 
                    for the interplay between built environments and natural elements. This foundation continues 
                    to influence her precise compositional approach and sensitivity to spatial relationships.
                  </p>
                </div>
              </motion.div>

              {/* Achievements */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                viewport={{ once: true }}
              >
                <div className='space-y-6 sm:space-y-8'>
                  <div>
                    <h3 className='text-xl sm:text-2xl font-extralight tracking-wide text-gray-900 mb-4 sm:mb-6'>
                      Recognition
                    </h3>
                    <div className='w-12 h-px bg-gray-300 mb-6 sm:mb-8'></div>
                  </div>

                  <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8'>
                    {achievements.map((achievement, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                        viewport={{ once: true }}
                        className='text-center space-y-4'
                      >
                        <div className='p-3 sm:p-4 bg-gray-50 rounded-full w-12 h-12 sm:w-16 sm:h-16 mx-auto flex items-center justify-center'>
                          <achievement.icon className='w-5 h-5 sm:w-6 sm:h-6 text-gray-600' />
                        </div>
                        <div>
                          <div className='text-sm sm:text-base font-medium text-gray-900 mb-2'>
                            {achievement.title}
                          </div>
                          <div className='text-sm font-light text-gray-600'>
                            {achievement.description}
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* Action Button */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                viewport={{ once: true }}
                className='pt-6'
              >
                <Button
                  variant="outline"
                  className='w-full sm:w-auto border-gray-300 hover:border-gray-900 hover:bg-gray-900 hover:text-white transition-all duration-300'
                >
                  <span className='font-light tracking-wide'>Download Portfolio</span>
                </Button>
              </motion.div>
            </div>
          </div>

          {/* Inspirational Quote */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
            viewport={{ once: true }}
            className='mt-16 sm:mt-20 lg:mt-24 text-center px-4'
          >
            <div className='max-w-4xl mx-auto'>
              <div className='text-4xl sm:text-5xl lg:text-6xl font-extralight text-gray-300 mb-4 sm:mb-6'>"</div>
              <blockquote className='text-lg sm:text-xl lg:text-2xl xl:text-3xl font-extralight tracking-[-0.01em] text-gray-800 leading-relaxed mb-6 sm:mb-8 italic'>
                Photography is not about capturing what we see, but about revealing what we feel. 
                Each frame is an invitation to pause and discover beauty in the spaces between moments.
              </blockquote>
              <div className='text-sm font-light text-gray-500 tracking-[0.2em] uppercase'>
                Elena Rodriguez
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}