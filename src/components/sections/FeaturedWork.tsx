import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ArtworkModal } from './ArtworkModal';

const exhibitions = [
  {
    id: 1,
    src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1400&auto=format&fit=crop&q=80',
    alt: 'Majestic mountain landscape at golden hour',
    title: 'Eternal Peaks',
    subtitle: 'Alpine Series',
    year: '2024',
    medium: 'Digital Photography',
    dimensions: '120 × 80 cm',
    description: 'A meditation on solitude and grandeur, captured during a month-long expedition through the Swiss Alps. This piece explores the relationship between human scale and natural monumentality, inviting viewers to contemplate their place within the vast wilderness.',
    location: 'Swiss Alps, Switzerland',
    technique: 'Long exposure digital capture with graduated neutral density filters',
    edition: 'Limited Edition of 25',
    price: 'Upon Request',
  },
  {
    id: 2,
    src: 'https://images.unsplash.com/photo-1511593358241-7eea1f3c84e5?w=1400&auto=format&fit=crop&q=80',
    alt: 'Modern architectural forms with dramatic lighting',
    title: 'Geometric Reverie',
    subtitle: 'Urban Abstractions',
    year: '2024',
    medium: 'Digital Photography',
    dimensions: '100 × 150 cm',
    description: 'Contemporary architecture becomes sculpture in this exploration of light, shadow, and form. The interplay between designed space and natural illumination creates unexpected poetry, transforming functional structures into artistic statements.',
    location: 'San Francisco, CA',
    technique: 'Available light photography with minimal post-processing',
    edition: 'Limited Edition of 15',
    price: 'Upon Request',
  },
  {
    id: 3,
    src: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=1400&auto=format&fit=crop&q=80',
    alt: 'Urban cityscape during blue hour twilight',
    title: 'Metropolitan Pulse',
    subtitle: 'City Nocturnes',
    year: '2023',
    medium: 'Digital Photography',
    dimensions: '150 × 100 cm',
    description: 'The rhythm of urban life captured in the liminal space between day and night. Each light tells a story of human activity within the vast metropolitan organism, creating a symphony of illumination against the darkening sky.',
    location: 'New York City, NY',
    technique: 'Blue hour photography with tripod stabilization',
    edition: 'Limited Edition of 20',
    price: 'Upon Request',
  },
  {
    id: 4,
    src: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=1400&auto=format&fit=crop&q=80',
    alt: 'Dramatic coastal seascape with storm clouds',
    title: 'Oceanic Meditation',
    subtitle: 'Seascape Studies',
    year: '2023',
    medium: 'Digital Photography',
    dimensions: '180 × 120 cm',
    description: 'Where the infinite ocean meets the ever-changing sky, nature reveals its most profound conversations. This work captures the eternal dialogue between water and air, documenting the raw power and sublime beauty of coastal storms.',
    location: 'Big Sur, California',
    technique: 'Storm photography with weather-sealed equipment',
    edition: 'Limited Edition of 12',
    price: 'Upon Request',
  },
];

export function FeaturedWork() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [selectedArtwork, setSelectedArtwork] = useState<typeof exhibitions[0] | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const nextExhibition = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % exhibitions.length);
      setIsTransitioning(false);
    }, 150);
  };

  const prevExhibition = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev - 1 + exhibitions.length) % exhibitions.length);
      setIsTransitioning(false);
    }, 150);
  };

  const handleViewDetails = (artwork: typeof exhibitions[0]) => {
    setSelectedArtwork(artwork);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedArtwork(null), 300);
  };

  const currentExhibition = exhibitions[currentIndex];

  return (
    <>
      <section className='py-32 bg-gray-50'>
        <div className='container mx-auto px-4 sm:px-6 lg:px-8'>
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            viewport={{ once: true }}
            className='text-center mb-12 sm:mb-16 lg:mb-20'
          >
            <div className='text-xs font-light tracking-[0.3em] text-gray-500 uppercase mb-6'>
              Current Exhibition
            </div>
            <h2 className='text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-extralight tracking-[-0.02em] leading-[0.9] text-gray-900 mb-6 sm:mb-8'>
              Featured
              <br />
              <span className='italic font-light'>Works</span>
            </h2>
            <div className='w-16 h-px bg-gray-300 mx-auto mb-8'></div>
            <p className='text-base sm:text-lg font-light text-gray-600 max-w-2xl mx-auto leading-relaxed px-4'>
              A curated selection from recent exhibitions, each piece representing a unique exploration 
              of light, composition, and narrative through the photographic medium.
            </p>
          </motion.div>

          {/* Main Exhibition Display */}
          <div className='max-w-7xl mx-auto'>
            <div className='grid grid-cols-1 lg:grid-cols-5 gap-8 sm:gap-12 lg:gap-16 items-center'>
              
              {/* Image Display */}
              <div className='lg:col-span-3'>
                <motion.div
                  key={currentIndex}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className='relative group cursor-pointer'
                  onClick={() => handleViewDetails(currentExhibition)}
                >
                  <div className='aspect-[4/3] overflow-hidden bg-white p-4 sm:p-6 lg:p-8 shadow-2xl group-hover:shadow-3xl transition-shadow duration-500'>
                    <div className='w-full h-full relative overflow-hidden'>
                      <img
                        src={currentExhibition.src}
                        alt={currentExhibition.alt}
                        className='w-full h-full object-cover group-hover:scale-105 transition-transform duration-700'
                        loading='lazy'
                      />
                      
                      {/* Hover Overlay */}
                      <div className='absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-500 flex items-center justify-center'>
                        <div className='opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-white/90 backdrop-blur-sm px-6 py-3 rounded-full'>
                          <div className='flex items-center gap-2 text-gray-900'>
                            <Eye className='w-4 h-4' />
                            <span className='text-sm font-light tracking-wide'>View Details</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Museum-style label */}
                  <div className='absolute -bottom-2 -right-2 sm:-bottom-4 sm:-right-4 bg-white p-2 sm:p-4 shadow-lg border border-gray-100'>
                    <div className='text-xs font-light text-gray-500 tracking-wider uppercase mb-1'>
                      {currentExhibition.year}
                    </div>
                    <div className='text-xs sm:text-sm font-medium text-gray-900 tracking-wide'>
                      {currentExhibition.medium}
                    </div>
                    <div className='text-xs font-light text-gray-500 mt-1'>
                      {currentExhibition.dimensions}
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Exhibition Details */}
              <div className='lg:col-span-2 space-y-6 sm:space-y-8 px-4 lg:px-0'>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentIndex}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                  >
                    <div className='space-y-6'>
                      <div>
                        <div className='text-xs font-light tracking-[0.2em] text-gray-500 uppercase mb-3'>
                          {currentExhibition.subtitle}
                        </div>
                        <h3 className='text-2xl sm:text-3xl lg:text-4xl font-extralight tracking-[-0.01em] text-gray-900 mb-4'>
                          {currentExhibition.title}
                        </h3>
                        <div className='w-12 h-px bg-gray-300 mb-6'></div>
                      </div>
                      
                      <p className='text-sm sm:text-base font-light text-gray-600 leading-relaxed'>
                        {currentExhibition.description.split('.')[0]}.
                      </p>

                      <div className='pt-4'>
                        <Button
                          variant="outline"
                          onClick={() => handleViewDetails(currentExhibition)}
                          className='w-full sm:w-auto group border-gray-300 hover:border-gray-900 hover:bg-gray-900 transition-all duration-300'
                        >
                          <Eye className='w-4 h-4 mr-2 group-hover:text-white' />
                          <span className='font-light tracking-wide group-hover:text-white'>View Details</span>
                        </Button>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Navigation */}
            <div className='flex flex-col sm:flex-row items-center justify-between mt-12 sm:mt-16 gap-6 sm:gap-0 px-4 lg:px-0'>
              <Button
                variant='ghost'
                size='lg'
                onClick={prevExhibition}
                disabled={isTransitioning}
                className='w-full sm:w-auto group flex items-center gap-3 hover:bg-transparent text-gray-600 hover:text-gray-900 transition-colors'
              >
                <ChevronLeft className='w-5 h-5 group-hover:-translate-x-1 transition-transform' />
                <span className='font-light tracking-wide'>Previous</span>
              </Button>

              {/* Exhibition Counter */}
              <div className='flex items-center gap-4 order-first sm:order-none'>
                <div className='text-sm font-light text-gray-500 tracking-wider'>
                  {String(currentIndex + 1).padStart(2, '0')} / {String(exhibitions.length).padStart(2, '0')}
                </div>
                <div className='flex gap-1 sm:gap-2'>
                  {exhibitions.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentIndex(index)}
                      className={`w-6 sm:w-8 h-px transition-all duration-300 ${
                        index === currentIndex 
                          ? 'bg-gray-900' 
                          : 'bg-gray-300 hover:bg-gray-500'
                      }`}
                      aria-label={`Go to exhibition ${index + 1}`}
                    />
                  ))}
                </div>
              </div>

              <Button
                variant='ghost'
                size='lg'
                onClick={nextExhibition}
                disabled={isTransitioning}
                className='w-full sm:w-auto group flex items-center gap-3 hover:bg-transparent text-gray-600 hover:text-gray-900 transition-colors'
              >
                <span className='font-light tracking-wide'>Next</span>
                <ChevronRight className='w-5 h-5 group-hover:translate-x-1 transition-transform' />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Artwork Modal */}
      <ArtworkModal
        artwork={selectedArtwork}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </>
  );
}