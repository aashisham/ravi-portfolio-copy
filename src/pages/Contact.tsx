import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Mail, Phone, MapPin, Clock, Loader2 } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Turnstile } from '../components/ui/Turnstile';
import { Seo } from '../components/Seo';
import { submitContactForm, type ContactFormData } from '../services/formService';

type FormData = ContactFormData;

const TURNSTILE_SITE_KEY = import.meta.env.VITE_TURNSTILE_SITE_KEY || '';

export default function Contact() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm<FormData>();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [token, setToken] = useState('');

  const onSubmit = async (data: FormData) => {
    if (TURNSTILE_SITE_KEY && !token) {
      setSubmitError('Please complete the verification challenge.');
      return;
    }
    setIsSubmitting(true);
    setSubmitError(null);

    const result = await submitContactForm({ ...data, token });

    setIsSubmitting(false);

    if (result.success) {
      setIsSubmitted(true);
      reset();
      setToken('');
    } else {
      setSubmitError(result.message);
    }
  };

  return (
    <div className="bg-cream min-h-screen">
      <Seo title="Contact & Appointments" path="/contact" description="Book a consultation with Dr. Ravi Raj Timasina in Pokhara, Nepal, or send an enquiry." />
      {/* Header — watercolor wash */}
      <section className="relative overflow-hidden py-16" style={{ background: 'linear-gradient(135deg, #FCF5FC 0%, #F8EEF8 40%, #FCF5FC 70%, #F8EEF8 100%)' }}>
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-bl from-brand/30 via-brand-light/50 to-transparent rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-brand-light/40 via-brand/20 to-transparent rounded-full blur-3xl"></div>
          <div className="absolute top-1/3 right-1/4 w-[300px] h-[300px] bg-brand/15 rounded-full blur-3xl"></div>
        </div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="text-4xl font-serif font-bold text-text-heading mb-4">Contact & Appointments</h1>
          <p className="text-lg text-text-body max-w-2xl mx-auto font-sans">
            Reach out to schedule a consultation or ask any questions.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          
          {/* Contact Info & Map */}
          <div className="space-y-6">
            <Card className="p-8">
                <h2 className="text-xl font-serif font-bold text-text-heading mb-6">Clinic Information</h2>
                <div className="space-y-5">
                    <div className="flex items-start">
                        <MapPin className="w-5 h-5 text-accent mr-4 mt-1 flex-shrink-0" />
                        <div>
                            <p className="font-sans font-semibold text-text-heading text-sm">Location</p>
                            <a href="https://maps.app.goo.gl/VpnYPHY2JMAqmLFr7" target="_blank" className="text-sm text-text-body font-sans"> Shantipath 10, Street no. 10-8.1 , Amarsingh, Kaski </a>
                        </div>
                    </div>
                    <div className="flex items-start">
                        <Phone className="w-5 h-5 text-accent mr-4 mt-1 flex-shrink-0" />
                        <div>
                            <p className="font-sans font-semibold text-text-heading text-sm">Phone</p>
                            <a  href="tel:+9779856085995" className="text-sm text-text-body font-sans">+977 9856085995</a>
                            <p className="text-xs text-text-light font-sans">Sun - Fri, 8:00 AM - 6:00 PM </p>
                        </div>
                    </div>
                    <div className="flex items-start">
                        <Mail className="w-5 h-5 text-accent mr-4 mt-1 flex-shrink-0" />
                        <div>
                            <p className="font-sans font-semibold text-text-heading text-sm">Email</p>
                            <a href="mailto:contact@drraviraj.com" className="text-sm text-text-body font-sans">contact@drraviraj.com</a>
                        </div>
                    </div>
                     <div className="flex items-start">
                        <Clock className="w-5 h-5 text-accent mr-4 mt-1 flex-shrink-0" />
                        <div>
                            <p className="font-sans font-semibold text-text-heading text-sm">Opening Hours</p>
                            <p className="text-sm text-text-body font-sans">Sunday - Friday: 8:00 AM - 9:00 AM , 1:00 PM - 2:00 PM , 4:00 PM - 5:30 PM</p>
                            <p className="text-sm text-text-body font-sans">Saturday: Closed</p>
                        </div>
                    </div>
                </div>
            </Card>
            
            {/* Map */}
            <div className="rounded-xl overflow-hidden h-64 shadow-card bg-gray-100 relative group">
                 <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3621.3430959114517!2d83.99674447548954!3d28.2059491033243!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399595ad32ca45f5%3A0x321bd3c0d4d907a1!2sIndex%20Speciality%20Clinic!5e1!3m2!1sen!2snp!4v1778233912166!5m2!1sen!2snp" 
                    width="100%" 
                    height="100%" 
                    style={{border:0}} 
                    allowFullScreen={false} 
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Map of Clinic"
                    className="grayscale group-hover:grayscale-0 transition-all duration-500"
                ></iframe>
            </div>
          </div>

          {/* Contact Form */}
          <Card className="p-8 h-fit">
            <h2 className="text-xl font-serif font-bold text-text-heading mb-2">Send a Message</h2>
            <p className="text-sm text-text-body font-sans mb-6">Fill out the form below and we will get back to you shortly.</p>
            
            {isSubmitted ? (
                <div className="bg-svc-green/50 text-accent p-6 rounded-lg text-center">
                    <h3 className="font-serif font-bold text-xl mb-2">Thank you!</h3>
                    <p className="font-sans text-sm">Your message has been sent successfully. We will contact you soon.</p>
                    <Button variant="outline" onClick={() => setIsSubmitted(false)} className="mt-4 text-sm">Send another</Button>
                </div>
            ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                {/* Honeypot — hidden from humans, bots auto-fill it */}
                <div aria-hidden="true" style={{ position: 'absolute', left: '-9999px', top: '-9999px', opacity: 0, height: 0, overflow: 'hidden' }}>
                    <label htmlFor="_hp">Leave this empty</label>
                    <input {...register("_hp")} type="text" id="_hp" tabIndex={-1} autoComplete="off" />
                </div>
                <div>
                    <label htmlFor="name" className="block text-xs font-sans font-medium text-text-body mb-1">Full Name</label>
                    <input
                    {...register("name", { required: "Name is required" })}
                    type="text"
                    className="w-full rounded-lg border-gray-200 shadow-sm focus:border-accent focus:ring-accent px-4 py-2.5 border text-sm font-sans"
                    placeholder="Your Name"
                    />
                    {errors.name && <span className="text-red-500 text-xs font-sans">{errors.name.message}</span>}
                </div>

                <div>
                    <label htmlFor="email" className="block text-xs font-sans font-medium text-text-body mb-1">Email Address</label>
                    <input
                    {...register("email", { 
                        required: "Email is required",
                        pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: "Invalid email address"
                        }
                    })}
                    type="email"
                    className="w-full rounded-lg border-gray-200 shadow-sm focus:border-accent focus:ring-accent px-4 py-2.5 border text-sm font-sans"
                    placeholder="you@example.com"
                    />
                    {errors.email && <span className="text-red-500 text-xs font-sans">{errors.email.message}</span>}
                </div>

                <div>
                    <label htmlFor="phone" className="block text-xs font-sans font-medium text-text-body mb-1">Phone Number</label>
                    <input
                    {...register("phone", { required: "Phone number is required" })}
                    type="tel"
                    className="w-full rounded-lg border-gray-200 shadow-sm focus:border-accent focus:ring-accent px-4 py-2.5 border text-sm font-sans"
                    placeholder="+977"
                    />
                    {errors.phone && <span className="text-red-500 text-xs font-sans">{errors.phone.message}</span>}
                </div>

                <div>
                    <label htmlFor="subject" className="block text-xs font-sans font-medium text-text-body mb-1">Subject</label>
                    <select
                    {...register("subject")}
                    className="w-full rounded-lg border-gray-200 shadow-sm focus:border-accent focus:ring-accent px-4 py-2.5 border text-sm font-sans"
                    >
                    <option value="General Inquiry">General Inquiry</option>
                    <option value="Appointment Request">Appointment Request</option>
                    <option value="Corporate Workshop">Corporate Workshop</option>
                    <option value="Other">Other</option>
                    </select>
                </div>

                <div>
                    <label htmlFor="message" className="block text-xs font-sans font-medium text-text-body mb-1">Message</label>
                    <textarea
                    {...register("message", { required: "Message is required" })}
                    rows={4}
                    className="w-full rounded-lg border-gray-200 shadow-sm focus:border-accent focus:ring-accent px-4 py-2.5 border text-sm font-sans"
                    placeholder="How can we help you?"
                    ></textarea>
                     {errors.message && <span className="text-red-500 text-xs font-sans">{errors.message.message}</span>}
                </div>

                <Turnstile siteKey={TURNSTILE_SITE_KEY} onToken={setToken} />

                {submitError && (
                    <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm font-sans">
                      {submitError}
                    </div>
                )}

                <Button type="submit" fullWidth disabled={isSubmitting}>
                  {isSubmitting ? (
                    <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Sending...</>
                  ) : (
                    'Send Message'
                  )}
                </Button>
                </form>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}
