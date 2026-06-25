'use client';

import * as React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/Button';
import { MapPin, Phone, Mail, Clock, Instagram, Facebook, Twitter, PinIcon, CheckCircle2 } from 'lucide-react';

const contactSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(10, 'Valid phone number is required'),
  subject: z.string().min(1, 'Please select a subject'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export default function ContactPage() {
  const [isSuccess, setIsSuccess] = React.useState(false);

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema)
  });

  const onSubmit = async (data: ContactFormValues) => {
    // Simulate server action
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSuccess(true);
  };

  return (
    <>
      <section className="pt-32 pb-16 md:pt-48 md:pb-24 bg-forest text-cream text-center px-6">
        <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mb-6">Let's Start a Conversation</h1>
        <p className="text-xl max-w-2xl mx-auto text-stone">
          Whether you have a quick question or are ready to begin a major project, we're here to help.
        </p>
      </section>

      <section className="py-20 md:py-32 bg-cream text-forest">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          
          {/* Left: Form */}
          <div className="bg-white p-8 md:p-12 rounded-2xl shadow-sm border border-stone">
            <h2 className="font-serif text-3xl font-bold mb-8">Send Us a Message</h2>
            
            {isSuccess ? (
              <div className="bg-moss/10 border border-moss/20 rounded-xl p-8 text-center h-[400px] flex flex-col items-center justify-center">
                <CheckCircle2 className="w-16 h-16 text-moss mb-4" />
                <h3 className="font-serif text-2xl font-bold mb-2">Message Sent!</h3>
                <p className="text-forest/80">Thank you for reaching out. We will get back to you within 4 business hours.</p>
                <Button className="mt-8" onClick={() => setIsSuccess(false)}>Send Another Message</Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium">Full Name</label>
                  <input
                    id="name"
                    {...register('name')}
                    className="w-full bg-cream border border-stone rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent transition-all"
                  />
                  {errors.name && <p className="text-red-500 text-sm">{errors.name.message}</p>}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-medium">Email Address</label>
                    <input
                      id="email"
                      type="email"
                      {...register('email')}
                      className="w-full bg-cream border border-stone rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold transition-all"
                    />
                    {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="phone" className="text-sm font-medium">Phone Number</label>
                    <input
                      id="phone"
                      type="tel"
                      {...register('phone')}
                      className="w-full bg-cream border border-stone rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold transition-all"
                    />
                    {errors.phone && <p className="text-red-500 text-sm">{errors.phone.message}</p>}
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="subject" className="text-sm font-medium">Subject</label>
                  <select
                    id="subject"
                    {...register('subject')}
                    className="w-full bg-cream border border-stone rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold transition-all"
                  >
                    <option value="">Select a topic...</option>
                    <option value="quote">Request a Quote</option>
                    <option value="maintenance">Maintenance Inquiry</option>
                    <option value="career">Careers</option>
                    <option value="other">Other</option>
                  </select>
                  {errors.subject && <p className="text-red-500 text-sm">{errors.subject.message}</p>}
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-medium">Message</label>
                  <textarea
                    id="message"
                    rows={5}
                    {...register('message')}
                    className="w-full bg-cream border border-stone rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold transition-all resize-none"
                  />
                  {errors.message && <p className="text-red-500 text-sm">{errors.message.message}</p>}
                </div>

                <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </Button>
              </form>
            )}
          </div>

          {/* Right: Info Panel */}
          <div className="flex flex-col justify-center">
            <h2 className="font-serif text-3xl font-bold mb-8">Get in Touch</h2>
            
            <div className="space-y-8 mb-12">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-forest/5 text-moss rounded-full flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">Call Us</h3>
                  <a href="tel:5550123456" className="text-forest/80 hover:text-gold transition-colors block mb-1">(555) 012-3456</a>
                  <p className="text-sm text-moss font-medium">We respond within 4 business hours.</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-forest/5 text-moss rounded-full flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">Email Us</h3>
                  <a href="mailto:hello@terraandbloom.com" className="text-forest/80 hover:text-gold transition-colors">hello@terraandbloom.com</a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-forest/5 text-moss rounded-full flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">Office</h3>
                  <address className="text-forest/80 not-italic">
                    123 Botanical Way<br />
                    Suite 200<br />
                    Garden City, NY 11530
                  </address>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-forest/5 text-moss rounded-full flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">Hours</h3>
                  <div className="text-forest/80">
                    Monday – Friday: 8:00 AM – 5:00 PM<br />
                    Saturday – Sunday: Closed
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-8 border-t border-stone">
              <h3 className="font-bold mb-4">Follow Our Work</h3>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-forest text-cream flex items-center justify-center hover:bg-gold hover:text-forest transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-forest text-cream flex items-center justify-center hover:bg-gold hover:text-forest transition-colors">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-forest text-cream flex items-center justify-center hover:bg-gold hover:text-forest transition-colors">
                  <PinIcon className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-forest text-cream flex items-center justify-center hover:bg-gold hover:text-forest transition-colors">
                  <Twitter className="w-5 h-5" />
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Map Below */}
      <section className="h-[400px] w-full relative">
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193595.15830869428!2d-74.119763973046!3d40.69766374874431!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY!5e0!3m2!1sen!2sus!4v1684860471923!5m2!1sen!2sus" 
          width="100%" 
          height="100%" 
          style={{ border: 0 }} 
          allowFullScreen={false} 
          loading="lazy" 
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </section>
    </>
  );
}
