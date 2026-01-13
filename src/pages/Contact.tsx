import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';

type FormData = {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
};

export default function Contact() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm<FormData>();
  const [isSubmitted, setIsSubmitted] = useState(false);

  const onSubmit = (data: FormData) => {
    console.log(data);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitted(true);
      reset();
    }, 1000);
  };

  return (
    <div className="bg-surface min-h-screen">
       <section className="bg-cta text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold font-sans mb-4 text-white">Contact & Appointments</h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto font-serif">
            Reach out to schedule a consultation or ask any questions.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Contact Info & Map */}
          <div className="space-y-8">
            <Card className="p-8 bg-white">
                <h2 className="text-2xl font-bold text-gray-900 mb-6 font-sans">Clinic Information</h2>
                <div className="space-y-6">
                    <div className="flex items-start">
                        <MapPin className="w-6 h-6 text-secondary mr-4 mt-1" />
                        <div>
                            <p className="font-semibold text-gray-900">Location</p>
                            <p className="text-gray-600">Pokhara, Kaski, Nepal</p>
                            <p className="text-gray-500 text-sm"></p>
                        </div>
                    </div>
                    <div className="flex items-start">
                        <Phone className="w-6 h-6 text-secondary mr-4 mt-1" />
                        <div>
                            <p className="font-semibold text-gray-900">Phone</p>
                            <p className="text-gray-600">+977 9800000000</p>
                            <p className="text-gray-500 text-sm">Sun - Fri, 9am - 5pm</p>
                        </div>
                    </div>
                    <div className="flex items-start">
                        <Mail className="w-6 h-6 text-secondary mr-4 mt-1" />
                        <div>
                            <p className="font-semibold text-gray-900">Email</p>
                            <p className="text-gray-600">info@drraviraj.com</p>
                        </div>
                    </div>
                     <div className="flex items-start">
                        <Clock className="w-6 h-6 text-secondary mr-4 mt-1" />
                        <div>
                            <p className="font-semibold text-gray-900">Opening Hours</p>
                            <p className="text-gray-600">Sunday - Friday: 10:00 AM - 5:00 PM</p>
                            <p className="text-gray-600">Saturday: Closed</p>
                        </div>
                    </div>
                </div>
            </Card>
            
            {/* Map Placeholder */}
            <div className="rounded-xl overflow-hidden h-64 shadow-md border border-gray-200 bg-gray-100 flex items-center justify-center relative group">
                {/* Embed simplistic iframe or image */}
                 <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d112702.3276856037!2d83.91421033281206!3d28.20967073232!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3995937bbf0376ff%3A0xf6cf823b9702c644!2sPokhara!5e0!3m2!1sen!2snp!4v1709400000000!5m2!1sen!2snp" 
                    width="100%" 
                    height="100%" 
                    style={{border:0}} 
                    allowFullScreen={false} 
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Map of Pokhara"
                    className="grayscale group-hover:grayscale-0 transition-all duration-500"
                ></iframe>
            </div>
          </div>

          {/* Contact Form */}
          <Card className="p-8 bg-white h-fit">
            <h2 className="text-2xl font-bold text-gray-900 mb-2 font-sans">Send a Message</h2>
            <p className="text-gray-600 mb-6">Fill out the form below and we will get back to you shortly.</p>
            
            {isSubmitted ? (
                <div className="bg-secondary/20 text-primary-dark p-6 rounded-lg text-center animate-in fade-in zoom-in">
                    <h3 className="font-bold text-xl mb-2">Thank you!</h3>
                    <p>Your message has been sent successfully. We will contact you soon.</p>
                    <Button variant="outline" onClick={() => setIsSubmitted(false)} className="mt-4 border-primary text-primary">Send another</Button>
                </div>
            ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                    <input
                    {...register("name", { required: "Name is required" })}
                    type="text"
                    className="w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary px-4 py-2 border"
                    placeholder="Your Name"
                    />
                    {errors.name && <span className="text-red-500 text-sm">{errors.name.message}</span>}
                </div>

                <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                    <input
                    {...register("email", { 
                        required: "Email is required",
                        pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: "Invalid email address"
                        }
                    })}
                    type="email"
                    className="w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary px-4 py-2 border"
                    placeholder="you@example.com"
                    />
                    {errors.email && <span className="text-red-500 text-sm">{errors.email.message}</span>}
                </div>

                <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                    <input
                    {...register("phone", { required: "Phone number is required" })}
                    type="tel"
                    className="w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary px-4 py-2 border"
                    placeholder="+977"
                    />
                    {errors.phone && <span className="text-red-500 text-sm">{errors.phone.message}</span>}
                </div>

                <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
                    <select
                    {...register("subject")}
                    className="w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary px-4 py-2 border"
                    >
                    <option value="General Inquiry">General Inquiry</option>
                    <option value="Appointment Request">Appointment Request</option>
                    <option value="Corporate Workshop">Corporate Workshop</option>
                    <option value="Other">Other</option>
                    </select>
                </div>

                <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                    <textarea
                    {...register("message", { required: "Message is required" })}
                    rows={4}
                    className="w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary px-4 py-2 border"
                    placeholder="How can we help you?"
                    ></textarea>
                     {errors.message && <span className="text-red-500 text-sm">{errors.message.message}</span>}
                </div>

                <Button type="submit" fullWidth>Send Message</Button>
                </form>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}
