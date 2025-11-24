import React, { useState } from 'react';
import { Phone, MapPin, Mail, Instagram, Facebook, Send } from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form Submitted:', formData);
    alert(`Thank you, ${formData.name}! Your message has been sent. We will contact you at ${formData.phone} shortly.`);
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <footer id="contact" className="bg-gray-900 text-white pt-20 pb-10">
      <div className="container mx-auto px-4">
        
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-white mb-4">Get in Touch</h2>
          <div className="w-24 h-1 bg-brand-500 mx-auto rounded-full"></div>
          <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
            Ready to plan your perfect event? Send us a message or visit us to discuss your requirements.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 mb-16">
          
          {/* Contact Form */}
          <div className="bg-gray-800 p-8 rounded-2xl shadow-xl border border-gray-700">
            <h3 className="text-2xl font-serif font-bold mb-6">Send us a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-400 mb-2">Full Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-colors"
                  placeholder="John Doe"
                  required
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-400 mb-2">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-colors"
                    placeholder="john@example.com"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-400 mb-2">Phone Number</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-colors"
                    placeholder="+91 98765 43210"
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-400 mb-2">Your Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-colors resize-none"
                  placeholder="Tell us about your event date and estimated guests..."
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-brand-600 hover:bg-brand-700 text-white font-bold py-4 rounded-xl shadow-lg transform active:scale-95 transition-all flex items-center justify-center gap-2"
              >
                <span>Send Message</span>
                <Send size={18} />
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="space-y-12">
            <div className="space-y-6">
              <h3 className="text-3xl font-serif font-bold text-brand-400">Suvastu</h3>
              <p className="text-gray-400 leading-relaxed text-lg">
                Making your special moments eternal with our premium facilities and dedicated service.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="w-12 h-12 rounded-full bg-gray-800 flex items-center justify-center hover:bg-brand-600 transition-colors">
                  <Instagram size={24} />
                </a>
                <a href="#" className="w-12 h-12 rounded-full bg-gray-800 flex items-center justify-center hover:bg-brand-600 transition-colors">
                  <Facebook size={24} />
                </a>
              </div>
            </div>

            <div className="grid gap-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-gray-800 flex items-center justify-center text-brand-500 shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <span className="block text-gray-400 text-sm font-medium uppercase tracking-wider mb-1">Booking Inquiry</span>
                  <span className="text-xl font-medium text-white">+91 98765 43210</span>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-gray-800 flex items-center justify-center text-brand-500 shrink-0">
                  <Mail size={24} />
                </div>
                <div>
                  <span className="block text-gray-400 text-sm font-medium uppercase tracking-wider mb-1">Email Us</span>
                  <span className="text-xl font-medium text-white">bookings@suvastu.com</span>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-gray-800 flex items-center justify-center text-brand-500 shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <span className="block text-gray-400 text-sm font-medium uppercase tracking-wider mb-1">Visit Us</span>
                  <p className="text-lg text-white leading-snug">
                    Suvastu Marriage Hall,<br/>
                    Plot No. 45, Green Avenue,<br/>
                    Near City Center,<br/>
                    Mumbai, Maharashtra - 400001
                  </p>
                  <button className="mt-4 text-sm text-brand-400 font-bold uppercase tracking-wider hover:text-white transition-colors">
                    Get Directions →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center text-gray-600 text-sm border-t border-gray-800 pt-8">
          <p>&copy; {new Date().getFullYear()} Suvastu Marriage Hall. All rights reserved.</p>
        </div>

      </div>
    </footer>
  );
};

export default Contact;