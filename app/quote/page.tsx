'use client';

import * as React from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/Button';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, ChevronRight, ChevronLeft, Calendar } from 'lucide-react';
import { services } from '@/lib/data/services';

const quoteSchema = z.object({
  // Step 1
  selectedServices: z.array(z.string()).min(1, 'Please select at least one service'),
  // Step 2
  propertyType: z.enum(['Residential', 'Commercial', 'HOA']),
  propertySize: z.enum(['Under 1/4 acre', '1/4 - 1/2 acre', '1/2 - 1 acre', 'Over 1 acre']),
  zipCode: z.string().regex(/^\d{5}(?:[-\s]\d{4})?$/, 'Valid US zip code required'),
  vision: z.string().optional(),
  // Step 3
  firstName: z.string().min(2, 'First name is required'),
  lastName: z.string().min(2, 'Last name is required'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(10, 'Valid phone number is required'),
  preferredContact: z.enum(['Email', 'Phone', 'Either']),
  bestTime: z.enum(['Morning', 'Afternoon', 'Evening'])
});

type QuoteFormValues = z.infer<typeof quoteSchema>;

export default function QuotePage() {
  const [step, setStep] = React.useState(1);
  const [isSuccess, setIsSuccess] = React.useState(false);

  const { register, handleSubmit, control, trigger, formState: { errors, isSubmitting } } = useForm<QuoteFormValues>({
    resolver: zodResolver(quoteSchema),
    defaultValues: {
      selectedServices: [],
      propertyType: 'Residential',
      propertySize: '1/4 - 1/2 acre',
      preferredContact: 'Either',
      bestTime: 'Morning'
    }
  });

  const selectedServices = useWatch({ control, name: 'selectedServices' });

  const nextStep = async () => {
    let isValid = false;
    if (step === 1) {
      isValid = await trigger(['selectedServices']);
    } else if (step === 2) {
      isValid = await trigger(['propertyType', 'propertySize', 'zipCode', 'vision']);
    } else if (step === 3) {
      isValid = await trigger(['firstName', 'lastName', 'email', 'phone', 'preferredContact', 'bestTime']);
    }
    
    if (isValid) {
      setStep(prev => prev + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const prevStep = () => {
    setStep(prev => prev - 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const onSubmit = async (data: QuoteFormValues) => {
    // Simulate server delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsSuccess(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center px-6 py-32">
        <div className="bg-white max-w-2xl w-full rounded-3xl shadow-xl p-12 text-center border border-stone">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', damping: 15 }}
            className="w-24 h-24 bg-moss/10 rounded-full flex items-center justify-center mx-auto mb-8"
          >
            <CheckCircle2 className="w-12 h-12 text-moss" />
          </motion.div>
          <h1 className="font-serif text-4xl font-bold text-forest mb-4">Request Received!</h1>
          <p className="text-xl text-forest/80 mb-8">
            Thank you for reaching out. We'll be in touch within 1 business day to discuss your project.
          </p>
          <div className="bg-stone/20 rounded-xl p-6 mb-10 flex flex-col sm:flex-row items-center justify-center gap-4 text-forest font-medium">
             <Calendar className="w-6 h-6 text-gold" />
             Expect a response by tomorrow at 5PM.
          </div>
          <Button size="lg" asChild>
            <a href="/">Return to Home</a>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[100dvh] bg-stone/20 pt-32 pb-24 px-6">
      <div className="max-w-3xl mx-auto">
        
        {/* Progress Bar */}
        <div className="mb-12 relative">
           <div className="flex justify-between relative z-10">
              {[1, 2, 3, 4].map(num => (
                <div key={num} className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-colors duration-300 ${
                  step >= num ? 'bg-gold text-forest' : 'bg-white border-2 border-stone text-stone'
                }`}>
                  {num}
                </div>
              ))}
           </div>
           <div className="absolute top-1/2 left-0 right-0 h-1 bg-white -translate-y-1/2 z-0">
             <div 
               className="h-full bg-gold transition-all duration-500 ease-in-out"
               style={{ width: `${((step - 1) / 3) * 100}%` }}
             />
           </div>
        </div>

        <div className="bg-white rounded-3xl shadow-lg border border-stone p-8 md:p-12">
          <form onSubmit={handleSubmit(onSubmit)}>
            <AnimatePresence mode="wait">
              {/* STEP 1 */}
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <h2 className="font-serif text-3xl font-bold text-forest mb-2">Let's Build Your Perfect Outdoor Space</h2>
                  <p className="text-forest/70 mb-8">Select the services you're interested in.</p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                    {services.map(service => (
                      <label 
                        key={service.id}
                        className={`cursor-pointer border-2 rounded-xl p-4 flex items-center gap-4 transition-all ${
                          selectedServices.includes(service.name) 
                            ? 'border-gold bg-gold/5' 
                            : 'border-stone/50 hover:border-moss'
                        }`}
                      >
                        <input
                          type="checkbox"
                          value={service.name}
                          {...register('selectedServices')}
                          className="w-5 h-5 text-gold border-stone rounded focus:ring-gold"
                        />
                        <span className="font-medium text-forest">{service.name}</span>
                      </label>
                    ))}
                  </div>
                  {errors.selectedServices && <p className="text-red-500 text-sm mb-4">{errors.selectedServices.message}</p>}
                </motion.div>
              )}

              {/* STEP 2 */}
              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <h2 className="font-serif text-3xl font-bold text-forest mb-2">Property Details</h2>
                  <p className="text-forest/70 mb-8">Tell us a bit about your property.</p>

                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-forest mb-2">Property Type</label>
                      <div className="grid grid-cols-3 gap-3">
                        {['Residential', 'Commercial', 'HOA'].map(type => (
                          <label key={type} className="cursor-pointer">
                            <input type="radio" value={type} {...register('propertyType')} className="peer sr-only" />
                            <div className="text-center p-3 rounded-lg border-2 border-stone/50 peer-checked:border-gold peer-checked:bg-gold/5 transition-all text-sm font-medium text-forest">
                              {type}
                            </div>
                          </label>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-forest mb-2">Property Size</label>
                      <select {...register('propertySize')} className="w-full bg-cream border border-stone rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold">
                        <option value="Under 1/4 acre">Under 1/4 acre</option>
                        <option value="1/4 - 1/2 acre">1/4 - 1/2 acre</option>
                        <option value="1/2 - 1 acre">1/2 - 1 acre</option>
                        <option value="Over 1 acre">Over 1 acre</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-forest mb-2">Zip Code</label>
                      <input {...register('zipCode')} className="w-full bg-cream border border-stone rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold" placeholder="e.g. 11530" />
                      {errors.zipCode && <p className="text-red-500 text-sm mt-1">{errors.zipCode.message}</p>}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-forest mb-2">Describe your vision (Optional)</label>
                      <textarea {...register('vision')} rows={4} className="w-full bg-cream border border-stone rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold resize-none" placeholder="Tell us what you're looking to achieve..." />
                    </div>
                  </div>
                </motion.div>
              )}

              {/* STEP 3 */}
              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <h2 className="font-serif text-3xl font-bold text-forest mb-2">Contact Information</h2>
                  <p className="text-forest/70 mb-8">How can we reach you?</p>

                  <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-forest mb-2">First Name</label>
                        <input {...register('firstName')} className="w-full bg-cream border border-stone rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold" />
                        {errors.firstName && <p className="text-red-500 text-sm mt-1">{errors.firstName.message}</p>}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-forest mb-2">Last Name</label>
                        <input {...register('lastName')} className="w-full bg-cream border border-stone rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold" />
                        {errors.lastName && <p className="text-red-500 text-sm mt-1">{errors.lastName.message}</p>}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-forest mb-2">Email</label>
                        <input type="email" {...register('email')} className="w-full bg-cream border border-stone rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold" />
                        {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-forest mb-2">Phone</label>
                        <input type="tel" {...register('phone')} className="w-full bg-cream border border-stone rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold" />
                        {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-forest mb-2">Preferred Contact Method</label>
                        <select {...register('preferredContact')} className="w-full bg-cream border border-stone rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold">
                          <option value="Either">Either</option>
                          <option value="Email">Email</option>
                          <option value="Phone">Phone</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-forest mb-2">Best Time to Reach</label>
                        <select {...register('bestTime')} className="w-full bg-cream border border-stone rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gold">
                          <option value="Morning">Morning</option>
                          <option value="Afternoon">Afternoon</option>
                          <option value="Evening">Evening</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* STEP 4 */}
              {step === 4 && (
                <motion.div
                  key="step4"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <h2 className="font-serif text-3xl font-bold text-forest mb-2">Review & Submit</h2>
                  <p className="text-forest/70 mb-8">Please review your details before submitting.</p>

                  <div className="bg-cream rounded-xl p-6 space-y-6 text-forest">
                    <div>
                      <div className="text-xs font-mono uppercase tracking-wider text-forest/50 mb-1">Services Needed</div>
                      <div className="font-medium">{selectedServices.join(', ')}</div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                       <div>
                         <div className="text-xs font-mono uppercase tracking-wider text-forest/50 mb-1">Property Type</div>
                         <div className="font-medium">{useWatch({ control, name: 'propertyType' })}</div>
                       </div>
                       <div>
                         <div className="text-xs font-mono uppercase tracking-wider text-forest/50 mb-1">Size</div>
                         <div className="font-medium">{useWatch({ control, name: 'propertySize' })}</div>
                       </div>
                    </div>
                    <div>
                      <div className="text-xs font-mono uppercase tracking-wider text-forest/50 mb-1">Contact Details</div>
                      <div className="font-medium">
                        {useWatch({ control, name: 'firstName' })} {useWatch({ control, name: 'lastName' })}<br/>
                        {useWatch({ control, name: 'email' })}<br/>
                        {useWatch({ control, name: 'phone' })}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Navigation Buttons */}
            <div className="flex items-center justify-between mt-12 pt-8 border-t border-stone">
              {step > 1 ? (
                <Button type="button" variant="ghost" onClick={prevStep}>
                  <ChevronLeft className="w-4 h-4 mr-2" /> Back
                </Button>
              ) : <div></div>}
              
              {step < 4 ? (
                <Button type="button" onClick={nextStep}>
                  Next Step <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              ) : (
                <Button type="submit" size="lg" disabled={isSubmitting}>
                  {isSubmitting ? 'Submitting...' : 'Send My Quote Request'}
                </Button>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
