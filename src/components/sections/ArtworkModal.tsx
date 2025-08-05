import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, Ruler, Camera, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface Artwork {
  id: number;
  src: string;
  alt: string;
  title: string;
  subtitle: string;
  year: string;
  medium: string;
  dimensions: string;
  description: string;
  location?: string;
  technique?: string;
  edition?: string;
  price?: string;
}

interface ArtworkModalProps {
  artwork: Artwork | null;
  isOpen: boolean;
  onClose: () => void;
}

export function ArtworkModal({ artwork, isOpen, onClose }: ArtworkModalProps) {
  if (!artwork) return null;

  const artworkDetails = [
    {
      icon: Calendar,
      label: 'Year',
      value: artwork.year,
    },
    {
      icon: Camera,
      label: 'Medium',
      value: artwork.medium,
    },
    {
      icon: Ruler,
      label: 'Dimensions',
      value: artwork.dimensions,
    },
    {
      icon: MapPin,
      label: 'Location',
      value: artwork.location || 'Private Collection',
    },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="fixed inset-2 sm:inset-4 md:inset-8 lg:inset-16 bg-white z-50 overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="absolute top-4 right-4 sm:top-6 sm:right-6 z-10 bg-white/90 hover:bg-white shadow-lg"
            >
              <X className="w-5 h-5" />
            </Button>

            <div className="h-full overflow-y-auto">
              <div className="grid grid-cols-1 lg:grid-cols-2 h-full min-h-[500px] sm:min-h-[600px]">
                
                {/* Image Section */}
                <div className="relative bg-gray-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 xl:p-12">
                  <div className="w-full h-full max-w-2xl max-h-[60vh] sm:max-h-[70vh] lg:max-h-[80vh] relative">
                    <img
                      src={artwork.src}
                      alt={artwork.alt}
                      className="w-full h-full object-contain shadow-2xl"
                      loading="lazy"
                    />
                  </div>
                </div>

                {/* Details Section */}
                <div className="p-4 sm:p-6 lg:p-8 xl:p-12 flex flex-col justify-center">
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="space-y-6 sm:space-y-8"
                  >
                    {/* Header */}
                    <div>
                      <div className="text-xs font-light tracking-[0.2em] text-gray-500 uppercase mb-3">
                        {artwork.subtitle}
                      </div>
                      <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-extralight tracking-[-0.01em] text-gray-900 mb-4">
                        {artwork.title}
                      </h2>
                      <div className="w-16 h-px bg-gray-300 mb-6"></div>
                    </div>

                    {/* Description */}
                    <div className="space-y-4">
                      <p className="text-base sm:text-lg font-light text-gray-600 leading-relaxed">
                        {artwork.description}
                      </p>
                      
                      {artwork.technique && (
                        <p className="text-sm sm:text-base font-light text-gray-500 italic">
                          Technique: {artwork.technique}
                        </p>
                      )}
                    </div>

                    {/* Technical Details */}
                    <div className="space-y-6">
                      <div className="text-sm font-light tracking-[0.1em] text-gray-500 uppercase">
                        Artwork Details
                      </div>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                        {artworkDetails.map((detail, index) => (
                          <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                            className="flex items-start gap-3"
                          >
                            <div className="p-2 bg-gray-100 rounded-full mt-1 flex-shrink-0">
                              <detail.icon className="w-4 h-4 text-gray-600" />
                            </div>
                            <div>
                              <div className="text-sm font-medium text-gray-900 mb-1">
                                {detail.label}
                              </div>
                              <div className="text-sm font-light text-gray-600">
                                {detail.value}
                              </div>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>

                    {/* Edition & Pricing */}
                    {(artwork.edition || artwork.price) && (
                      <div className="pt-6 border-t border-gray-200">
                        <div className="space-y-3">
                          {artwork.edition && (
                            <div className="flex justify-between items-center">
                              <span className="text-sm font-light text-gray-500">Edition</span>
                              <span className="text-sm font-medium text-gray-900">{artwork.edition}</span>
                            </div>
                          )}
                          {artwork.price && (
                            <div className="flex justify-between items-center">
                              <span className="text-sm font-light text-gray-500">Price</span>
                              <span className="text-sm font-medium text-gray-900">{artwork.price}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Action Buttons */}
                    <div className="pt-6 sm:pt-8 space-y-3 sm:space-y-4">
                      <Button
                        className="w-full h-10 sm:h-12 bg-gray-900 hover:bg-gray-800 text-white font-light tracking-wide transition-colors duration-300 text-sm sm:text-base"
                        onClick={() => {
                          // Handle inquiry
                          window.location.href = '#contact';
                          onClose();
                        }}
                      >
                        Inquire About This Piece
                      </Button>
                      
                      <Button
                        variant="outline"
                        className="w-full h-10 sm:h-12 border-gray-300 hover:border-gray-900 hover:bg-gray-50 font-light tracking-wide transition-all duration-300 text-sm sm:text-base"
                        onClick={() => {
                          // Handle sharing
                          if (navigator.share) {
                            navigator.share({
                              title: artwork.title,
                              text: artwork.description,
                              url: window.location.href,
                            });
                          }
                        }}
                      >
                        Share This Artwork
                      </Button>
                    </div>
                  </motion.div>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}