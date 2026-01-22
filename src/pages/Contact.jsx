import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Instagram, Facebook, Twitter, Send } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
    setFormData({
      name: '',
      email: '',
      phone: '',
      service: '',
      message: ''
    });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const services = [
    'Bespoke Tailoring',
    'Design Consultation',
    'Alterations & Fittings',
    'Special Occasion Wear',
    'Bridal Services',
    'Corporate Collections'
  ];

  const contactInfo = [
    {
      icon: <Phone className="w-6 h-6" />,
      title: 'Phone',
      details: '+1 (555) 123-4567',
      description: 'Mon-Fri, 9am-6pm EST'
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: 'Email',
      details: 'atelier@ronaelementra.com',
      description: 'Response within 24 hours'
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: 'Atelier',
      details: '123 Fashion Avenue',
      description: 'New York, NY 10001'
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: 'Hours',
      details: 'By Appointment Only',
      description: 'Monday - Saturday'
    }
  ];

  return (
    <div className="overflow-x-hidden">
      {/* Hero Section */}
      <div
        className="relative h-[60vh] md:h-120 rounded-b-3xl overflow-hidden"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=2000)',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
        data-aos="fade-up"
      >
        <div className="absolute inset-0 bg-linear-to-r from-pink-500 via-[#FF6B8B]/50 to-transparent"></div>
        <div className="relative z-10 h-full flex items-center px-4 sm:px-6">
          <div className="max-w-7xl mx-auto w-full">
            <h1 
              className="text-transparent font-serif bg-clip-text bg-linear-to-r from-white to-purple-500 text-5xl sm:text-7xl md:text-8xl font-bold mb-4"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              Connect With Us
            </h1>
            <p 
              className="text-lg sm:text-xl font-bold font-serif text-white/90 max-w-2xl leading-relaxed"
              data-aos="fade-up"
              data-aos-delay="400"
            >
              Begin your journey to bespoke elegance. Schedule a consultation or visit our atelier.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 md:py-24">
        <div className="grid lg:grid-cols-2 gap-12 md:gap-16">
          {/* Contact Form */}
          <div data-aos="fade-right">
            <div className="mb-10">
              <h2 className="text-3xl font-serif font-bold text-[#2D3047] mb-4">
                Start Your Design Journey
              </h2>
              <p className="text-[#5D5A7D]">
                Fill out the form below and our design team will reach out to schedule your consultation.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div data-aos="fade-up" data-aos-delay="100">
                  <label className="block text-sm font-medium text-[#2D3047] mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-[#F0EBFF] bg-white focus:outline-none focus:ring-2 focus:ring-[#8B5FBF] focus:border-transparent transition-all"
                    placeholder="Enter your name"
                  />
                </div>
                <div data-aos="fade-up" data-aos-delay="200">
                  <label className="block text-sm font-medium text-[#2D3047] mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-[#F0EBFF] bg-white focus:outline-none focus:ring-2 focus:ring-[#8B5FBF] focus:border-transparent transition-all"
                    placeholder="your@email.com"
                  />
                </div>
              </div>

              <div data-aos="fade-up" data-aos-delay="300">
                <label className="block text-sm font-medium text-[#2D3047] mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-[#F0EBFF] bg-white focus:outline-none focus:ring-2 focus:ring-[#8B5FBF] focus:border-transparent transition-all"
                  placeholder="(555) 123-4567"
                />
              </div>

              <div data-aos="fade-up" data-aos-delay="400">
                <label className="block text-sm font-medium text-[#2D3047] mb-2">
                  Service Interested In *
                </label>
                <select
                  name="service"
                  required
                  value={formData.service}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-[#F0EBFF] bg-white focus:outline-none focus:ring-2 focus:ring-[#8B5FBF] focus:border-transparent transition-all"
                >
                  <option value="">Select a service</option>
                  {services.map((service, index) => (
                    <option key={index} value={service}>{service}</option>
                  ))}
                </select>
              </div>

              <div data-aos="fade-up" data-aos-delay="500">
                <label className="block text-sm font-medium text-[#2D3047] mb-2">
                  Tell Us About Your Vision *
                </label>
                <textarea
                  name="message"
                  required
                  rows="4"
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-[#F0EBFF] bg-white focus:outline-none focus:ring-2 focus:ring-[#8B5FBF] focus:border-transparent transition-all resize-none"
                  placeholder="Describe your design needs, occasion, timeline, or any specific requirements..."
                ></textarea>
              </div>

              <button
                type="submit"
                data-aos="zoom-in"
                data-aos-delay="600"
                className="group w-full bg-linear-to-r from-[#8B5FBF] to-[#FF6B8B] text-white px-8 py-4 rounded-xl font-semibold text-lg hover:shadow-2xl hover:shadow-[#8B5FBF]/30 transition-all duration-300 flex items-center justify-center gap-3"
              >
                {isSubmitted ? 'Message Sent!' : 'Schedule Consultation'}
                {!isSubmitted && <Send className="w-5 h-5 group-hover:translate-x-2 transition-transform" />}
              </button>

              {isSubmitted && (
                <div className="p-4 bg-linear-to-r from-[#00C9B7]/10 to-[#00C9B7]/5 rounded-xl border border-[#00C9B7]/20">
                  <p className="text-[#00C9B7] text-center font-medium">
                    Thank you! Our team will contact you within 24 hours.
                  </p>
                </div>
              )}
            </form>
          </div>

          {/* Contact Info & Map */}
          <div data-aos="fade-left">
            {/* Contact Information Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6 mb-12">
              {contactInfo.map((info, index) => (
                <div
                  key={index}
                  data-aos="zoom-in"
                  data-aos-delay={index * 150}
                  className="bg-white rounded-2xl p-6 border border-[#F0EBFF] hover:shadow-xl transition-shadow duration-300"
                >
                  <div className="w-12 h-12 md:w-14 md:h-14 bg-linear-to-br from-[#8B5FBF] to-[#FF6B8B] rounded-xl flex items-center justify-center text-white mb-4">
                    {info.icon}
                  </div>
                  <h3 className="font-bold text-lg text-[#2D3047] mb-2">{info.title}</h3>
                  <p className="text-[#8B5FBF] font-medium mb-1 wrap-break-words">{info.details}</p>
                  <p className="text-sm text-[#5D5A7D]">{info.description}</p>
                </div>
              ))}
            </div>

            {/* Social Media */}
            <div 
              className="bg-linear-to-br from-[#F8F5FF] to-white rounded-2xl p-6 md:p-8 border border-[#F0EBFF] mb-12"
              data-aos="fade-up"
            >
              <h3 className="text-2xl font-serif font-bold text-[#2D3047] mb-6">
                Follow Our Journey
              </h3>
              <p className="text-[#5D5A7D] mb-8">
                Get a behind-the-scenes look at our design process, new collections, and client stories.
              </p>
              <div className="flex flex-wrap gap-4">
                <a
                  href="#"
                  className="w-12 h-12 bg-[#8B5FBF] text-white rounded-full flex items-center justify-center hover:bg-[#7A4FAD] transition-colors"
                >
                  <Instagram className="w-6 h-6" />
                </a>
                <a
                  href="#"
                  className="w-12 h-12 bg-[#2D3047] text-white rounded-full flex items-center justify-center hover:bg-[#1C1F2F] transition-colors"
                >
                  <Facebook className="w-6 h-6" />
                </a>
                <a
                  href="#"
                  className="w-12 h-12 bg-[#00C9B7] text-white rounded-full flex items-center justify-center hover:bg-[#00B0A0] transition-colors"
                >
                  <Twitter className="w-6 h-6" />
                </a>
              </div>
            </div>

            {/* Atelier Image */}
            <div
              className="relative h-48 md:h-64 rounded-2xl overflow-hidden group"
              style={{
                backgroundImage: 'url(https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1200)',
                backgroundSize: 'cover',
                backgroundPosition: 'center'
              }}
              data-aos="zoom-in"
            >
              <div className="absolute inset-0 bg-linear-to-t from-black/70 via-transparent to-transparent"></div>
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="text-xl font-bold text-white mb-2">Visit Our Atelier</h3>
                <p className="text-white/80 text-sm">Experience luxury fashion in our New York studio</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;