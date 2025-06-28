import React from 'react';
import { motion } from 'framer-motion';
import { Instagram, Mail, ExternalLink, MapPin } from 'lucide-react';

export function Footer() {
  const socialLinks = [
    {
      name: 'Instagram',
      href: 'https://instagram.com/elena.rodriguez.photo',
      icon: Instagram,
      description: '@elena.rodriguez.photo',
    },
    {
      name: 'Behance',
      href: 'https://behance.net/elena-rodriguez',
      icon: ExternalLink,
      description: 'Complete Portfolio',
    },
    {
      name: 'Email',
      href: 'mailto:hello@elenarodriguez.photo',
      icon: Mail,
      description: 'hello@elenarodriguez.photo',
    },
  ];

  const footerLinks = [
    { name: 'Exhibitions', href: '#' },
    { name: 'Collections', href: '#' },
    { name: 'Commissions', href: '#' },
    { name: 'About', href: '#' },
    { name: 'Press', href: '#' },
    { name: 'Contact', href: '#' },
  ];

  return (
    <footer className='bg-gray-900 text-white'>
      <div className='container mx-auto px-8'>
        
        {/* Main Footer Content */}
        <div className='py-20'>
          <div className='grid grid-cols-1 lg:grid-cols-3 gap-16'>
            
            {/* Brand Section */}
            <div className='lg:col-span-1'>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                <h3 className='text-3xl md:text-4xl font-extralight tracking-[-0.01em] text-white mb-6'>
                  Elena Rodriguez
                </h3>
                <div className='w-12 h-px bg-white/30 mb-6'></div>
                <p className='text-base font-light text-gray-300 leading-relaxed mb-8 max-w-sm'>
                  Contemporary photographer exploring the intersection of light, space, and human experience 
                  through fine art and commissioned work.
                </p>
                
                <div className='flex items-center gap-3 text-sm font-light text-gray-400'>
                  <MapPin className='w-4 h-4' />
                  <span>San Francisco, California</span>
                </div>
              </motion.div>
            </div>

            {/* Navigation Links */}
            <div className='lg:col-span-1'>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
                viewport={{ once: true }}
              >
                <div className='text-xs font-light tracking-[0.2em] text-gray-500 uppercase mb-8'>
                  Navigation
                </div>
                <nav className='space-y-4'>
                  {footerLinks.map((link, index) => (
                    <motion.a
                      key={link.name}
                      href={link.href}
                      className='block text-base font-light text-gray-300 hover:text-white transition-colors duration-300'
                      whileHover={{ x: 4 }}
                      transition={{ duration: 0.2 }}
                    >
                      {link.name}
                    </motion.a>
                  ))}
                </nav>
              </motion.div>
            </div>

            {/* Social Links */}
            <div className='lg:col-span-1'>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: true }}
              >
                <div className='text-xs font-light tracking-[0.2em] text-gray-500 uppercase mb-8'>
                  Connect
                </div>
                <div className='space-y-6'>
                  {socialLinks.map((link, index) => (
                    <motion.a
                      key={link.name}
                      href={link.href}
                      target='_blank'
                      rel='noopener noreferrer'
                      className='group flex items-center gap-4 text-gray-300 hover:text-white transition-colors duration-300'
                      whileHover={{ x: 4 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className='p-2 bg-gray-800 rounded-full group-hover:bg-gray-700 transition-colors duration-300'>
                        <link.icon className='w-4 h-4' />
                      </div>
                      <div>
                        <div className='text-sm font-light'>{link.name}</div>
                        <div className='text-xs font-light text-gray-500 group-hover:text-gray-400'>
                          {link.description}
                        </div>
                      </div>
                    </motion.a>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className='py-8 border-t border-gray-800'
        >
          <div className='flex flex-col md:flex-row items-center justify-between gap-6'>
            <div className='text-sm font-light text-gray-500'>
              © 2025 Elena Rodriguez Photography. All rights reserved.
            </div>
            
            <div className='flex items-center gap-8 text-sm font-light text-gray-500'>
              <a href='#' className='hover:text-gray-300 transition-colors'>
                Privacy Policy
              </a>
              <a href='#' className='hover:text-gray-300 transition-colors'>
                Terms of Service
              </a>
              <a href='#' className='hover:text-gray-300 transition-colors'>
                Licensing
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}