import React from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Send, MapPin, Clock, Phone } from 'lucide-react';

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  subject: z.string().min(5, 'Subject must be at least 5 characters'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

type ContactFormData = z.infer<typeof contactSchema>;

export function ContactForm() {
  const { toast } = useToast();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      toast({
        title: "Inquiry received",
        description: "Thank you for your interest. I will respond within 24 hours.",
      });
      
      reset();
    } catch (error) {
      toast({
        title: "Error sending message",
        description: "Please try again or contact me directly.",
        variant: "destructive",
      });
    }
  };

  const contactInfo = [
    {
      icon: MapPin,
      label: 'Studio Location',
      value: 'San Francisco, CA',
      detail: 'Available worldwide'
    },
    {
      icon: Clock,
      label: 'Response Time',
      value: '24 hours',
      detail: 'Monday - Friday'
    },
    {
      icon: Phone,
      label: 'Consultation',
      value: 'By appointment',
      detail: 'Virtual or in-person'
    }
  ];

  return (
    <section id="contact" className='py-16 sm:py-24 lg:py-32 bg-white'>
      <div className='container mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='max-w-6xl mx-auto'>
          
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            viewport={{ once: true }}
            className='text-center mb-12 sm:mb-16 lg:mb-20'
          >
            <div className='text-xs font-light tracking-[0.3em] text-gray-500 uppercase mb-6'>
              Commission Inquiries
            </div>
            <h2 className='text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-extralight tracking-[-0.02em] leading-[0.9] text-gray-900 mb-6 sm:mb-8'>
              Let's Create
              <br />
              <span className='italic font-light'>Together</span>
            </h2>
            <div className='w-16 h-px bg-gray-300 mx-auto mb-8'></div>
            <p className='text-base sm:text-lg font-light text-gray-600 max-w-2xl mx-auto leading-relaxed px-4'>
              Whether you're seeking a portrait session, architectural documentation, or custom artwork, 
              I invite you to share your vision and explore how we might collaborate.
            </p>
          </motion.div>

          <div className='grid grid-cols-1 lg:grid-cols-5 gap-8 sm:gap-12 lg:gap-16'>
            
            {/* Contact Information */}
            <div className='lg:col-span-2 px-4 lg:px-0'>
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                viewport={{ once: true }}
                className='space-y-8 sm:space-y-12'
              >
                <div>
                  <h3 className='text-xl sm:text-2xl font-extralight tracking-wide text-gray-900 mb-4 sm:mb-6'>
                    Studio Information
                  </h3>
                  <div className='w-12 h-px bg-gray-300 mb-6 sm:mb-8'></div>
                </div>

                {contactInfo.map((info, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className='flex items-start gap-4'
                  >
                    <div className='p-2 sm:p-3 bg-gray-50 rounded-full flex-shrink-0'>
                      <info.icon className='w-4 h-4 sm:w-5 sm:h-5 text-gray-600' />
                    </div>
                    <div>
                      <div className='text-sm font-light text-gray-500 tracking-wide uppercase mb-1'>
                        {info.label}
                      </div>
                      <div className='text-sm sm:text-base font-medium text-gray-900 mb-1'>
                        {info.value}
                      </div>
                      <div className='text-sm font-light text-gray-600'>
                        {info.detail}
                      </div>
                    </div>
                  </motion.div>
                ))}

                <div className='pt-8'>
                  <div className='text-sm font-light text-gray-500 tracking-wide uppercase mb-4'>
                    Direct Contact
                  </div>
                  <div className='space-y-2'>
                    <a 
                      href='mailto:hello@elenarodriguez.photo'
                      className='block text-sm sm:text-base font-light text-gray-900 hover:text-gray-600 transition-colors break-all'
                    >
                      hello@elenarodriguez.photo
                    </a>
                    <a 
                      href='tel:+1-555-0123'
                      className='block text-sm sm:text-base font-light text-gray-900 hover:text-gray-600 transition-colors'
                    >
                      +1 (555) 012-3456
                    </a>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Contact Form */}
            <div className='lg:col-span-3 px-4 lg:px-0'>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                viewport={{ once: true }}
                className='bg-gray-50 p-6 sm:p-8 lg:p-12 border border-gray-100'
              >
                <form onSubmit={handleSubmit(onSubmit)} className='space-y-6 sm:space-y-8'>
                  <div className='grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6'>
                    <div className='space-y-3'>
                      <Label htmlFor='name' className='text-sm font-light text-gray-700 tracking-wide uppercase'>
                        Full Name
                      </Label>
                      <Input
                        id='name'
                        {...register('name')}
                        placeholder='Your name'
                        className='h-10 sm:h-12 border-gray-200 focus:border-gray-400 focus:ring-0 bg-white font-light'
                      />
                      {errors.name && (
                        <p className='text-red-500 text-sm font-light'>{errors.name.message}</p>
                      )}
                    </div>

                    <div className='space-y-3'>
                      <Label htmlFor='email' className='text-sm font-light text-gray-700 tracking-wide uppercase'>
                        Email Address
                      </Label>
                      <Input
                        id='email'
                        type='email'
                        {...register('email')}
                        placeholder='your.email@example.com'
                        className='h-10 sm:h-12 border-gray-200 focus:border-gray-400 focus:ring-0 bg-white font-light'
                      />
                      {errors.email && (
                        <p className='text-red-500 text-sm font-light'>{errors.email.message}</p>
                      )}
                    </div>
                  </div>

                  <div className='space-y-3'>
                    <Label htmlFor='subject' className='text-sm font-light text-gray-700 tracking-wide uppercase'>
                      Project Type
                    </Label>
                    <Input
                      id='subject'
                      {...register('subject')}
                      placeholder='Portrait session, architectural documentation, fine art commission...'
                      className='h-10 sm:h-12 border-gray-200 focus:border-gray-400 focus:ring-0 bg-white font-light'
                    />
                    {errors.subject && (
                      <p className='text-red-500 text-sm font-light'>{errors.subject.message}</p>
                    )}
                  </div>

                  <div className='space-y-3'>
                    <Label htmlFor='message' className='text-sm font-light text-gray-700 tracking-wide uppercase'>
                      Project Details
                    </Label>
                    <Textarea
                      id='message'
                      {...register('message')}
                      placeholder='Please describe your vision, timeline, location preferences, and any specific requirements...'
                      rows={5}
                      className='border-gray-200 focus:border-gray-400 focus:ring-0 bg-white font-light resize-none'
                    />
                    {errors.message && (
                      <p className='text-red-500 text-sm font-light'>{errors.message.message}</p>
                    )}
                  </div>

                  <Button
                    type='submit'
                    disabled={isSubmitting}
                    className='w-full h-12 sm:h-14 bg-gray-900 hover:bg-gray-800 text-white font-light tracking-wide transition-colors duration-300'
                  >
                    {isSubmitting ? (
                      <div className='flex items-center gap-3'>
                        <div className='w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin' />
                        <span className='hidden sm:inline'>Sending Inquiry...</span>
                        <span className='sm:hidden'>Sending...</span>
                      </div>
                    ) : (
                      <div className='flex items-center gap-3'>
                        <Send className='w-4 h-4' />
                        Send Inquiry
                      </div>
                    )}
                  </Button>
                </form>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}