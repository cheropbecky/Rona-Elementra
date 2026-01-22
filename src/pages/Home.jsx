import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Scissors, Palette, Ruler, Sparkles, Star, Clock } from 'lucide-react';

const Home = () => {
  const featuredCollections = [
    {
      name: 'Celestial Collection',
      image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=1200',
      description: 'Evening gowns with celestial embroidery',
      items: 12
    },
    {
      name: 'Modern Tailoring',
      image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1200',
      description: 'Contemporary suits and blazers',
      items: 8
    },
    {
      name: 'Artisanal Pieces',
      image: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=1200',
      description: 'Handcrafted unique designs',
      items: 6
    }
  ];

  const services = [
    {
      icon: <Scissors className="w-8 h-8" />,
      title: 'Bespoke Tailoring',
      description: 'Custom-made garments crafted to your exact measurements and style preferences.',
      bgImage: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800'
    },
    {
      icon: <Palette className="w-8 h-8" />,
      title: 'Design Consultation',
      description: 'Personal styling sessions to create your perfect look.',
      bgImage: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=800'
    },
    {
      icon: <Ruler className="w-8 h-8" />,
      title: 'Alterations',
      description: 'Expert alterations to ensure perfect fit for any garment.',
      bgImage: 'https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?auto=format&fit=crop&w=800'
    }
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Fashion Editor',
      text: 'Rona Elementra transformed my wedding dress into a masterpiece. The attention to detail is unparalleled.',
      rating: 5
    },
    {
      name: 'Michael Chen',
      role: 'Corporate Executive',
      text: 'Their bespoke suits are the perfect blend of classic tailoring and modern style.',
      rating: 5
    },
    {
      name: 'Emma Rodriguez',
      role: 'Celebrity Stylist',
      text: 'The quality and craftsmanship exceed all expectations. My go-to for special occasion wear.',
      rating: 5
    }
  ];

  return (
    <div className="overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden py-20 px-4 sm:px-6">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=2000)'
          }}
          data-aos="fade"
          data-aos-duration="1500"
        >
          <div className="absolute inset-0 bg-black/50"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto flex flex-col items-center text-center w-full">
          <div className="max-w-4xl w-full">
            <div 
              className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6 sm:mb-8"
              data-aos="fade-down"
            >
              <span className="text-white/80 text-xs sm:text-sm tracking-widest uppercase">Haute Couture</span>
            </div>

            <h1 
              className="text-4xl sm:text-6xl md:text-8xl font-serif font-bold text-white mb-6 leading-tight"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              Crafting{' '}
              <span className="text-transparent bg-clip-text bg-linear-to-r from-[#FF6B8B] to-[#8B5FBF]">
                Elegance
              </span>
            </h1>

            <p 
              className="text-lg sm:text-xl font-bold text-white/90 mb-8 sm:mb-10 max-w-2xl mx-auto leading-relaxed px-4"
              data-aos="fade-up"
              data-aos-delay="400"
            >
              Where artistry meets precision in every stitch. Experience luxury fashion
              tailored exclusively for you.
            </p>

            <div 
              className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center px-4"
              data-aos="fade-up"
              data-aos-delay="600"
            >
              <Link
                to="/products"
                className="group bg-linear-to-r from-[#8B5FBF] to-[#FF6B8B] text-white px-8 sm:px-10 py-3 sm:py-4 rounded-full font-semibold text-base sm:text-lg hover:shadow-2xl hover:shadow-[#8B5FBF]/30 transition-all duration-300 flex items-center justify-center gap-3"
              >
                Explore Collection
                <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
              </Link>
              <button className="bg-white/10 backdrop-blur-md text-white px-8 sm:px-10 py-3 sm:py-4 rounded-full font-semibold text-base sm:text-lg hover:bg-white/20 transition-all duration-300 border border-white/20">
                Book Consultation
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Collections */}
      <section className="py-4 sm:py-24 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-4 sm:mb-16" data-aos="fade-up">
            <h2 className="text-transparent font-serif bg-clip-text bg-linear-to-r from-[#FF6B8B] to-[#8B5FBF] text-4xl sm:text-6xl md:text-8xl font-bold mb-4">
              Featured Collections
            </h2>
            <p className="text-base sm:text-lg font-bold text-[#5D5A7D] max-w-2xl mx-auto">
              Discover our latest creations, each piece tells a story of craftsmanship and elegance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-16">
            {featuredCollections.map((collection, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-2xl cursor-pointer"
                data-aos="fade-up"
                data-aos-delay={index * 150}
              >
                <div
                  className="h-80 sm:h-100 bg-cover bg-center bg-no-repeat transition-transform duration-700 group-hover:scale-110"
                  style={{ backgroundImage: `url(${collection.image})` }}
                >
                  <div className="absolute inset-0 bg-linear-to-r from-black/80 via-black/40 to-transparent"></div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">{collection.name}</h3>
                  <p className="text-sm sm:text-base text-white/80 mb-3">{collection.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-white/60 text-xs sm:text-sm">{collection.items} pieces</span>
                    <Link
                      to="/products"
                      className="text-white hover:text-[#FF6B8B] transition-colors flex items-center gap-2 text-sm"
                    >
                      View All <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py- sm:py-24 bg-[#F8F5FF] px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 sm:mb-16" data-aos="fade-up">
            <h2 className="text-transparent font-serif bg-clip-text bg-linear-to-r from-[#FF6B8B] to-[#8B5FBF] text-4xl sm:text-6xl md:text-8xl font-bold mb-4">
              Our Services
            </h2>
            <p className="text-base font-bold  sm:text-lg text-[#5D5A7D] max-w-2xl mx-auto">
              From concept to creation, we offer comprehensive fashion services.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-2xl h-80 sm:h-100"
                data-aos="zoom-in"
                data-aos-delay={index * 150}
              >
                <div
                  className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-700 group-hover:scale-110"
                  style={{ backgroundImage: `url(${service.bgImage})` }}
                >
                  <div className="absolute inset-0 bg-linear-to-r from-black/90 via-black/50 to-transparent"></div>
                </div>
                <div className="relative z-10 h-full flex flex-col justify-end p-6 sm:p-8">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 bg-linear-to-r from-[#8B5FBF] to-[#FF6B8B] rounded-2xl flex items-center justify-center mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-300">
                    <div className="text-white scale-75 sm:scale-100">
                      {service.icon}
                    </div>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-2 sm:mb-3">{service.title}</h3>
                  <p className="text-sm sm:text-base text-white/80 mb-4 sm:mb-6">{service.description}</p>
                  <button className="self-start text-white hover:text-[#FF6B8B] transition-colors flex items-center gap-2 text-sm">
                    Learn More <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 sm:py-24 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 sm:mb-16" data-aos="fade-up">
            <h2 className="text-transparent font-serif bg-clip-text bg-linear-to-r from-[#FF6B8B] to-[#8B5FBF] text-4xl sm:text-6xl md:text-6xl font-bold mb-4">
              Client Stories
            </h2>
            <p className="text-base  font-bold sm:text-lg text-[#5D5A7D] max-w-2xl mx-auto">
              Hear from those who've experienced the Rona Elementra difference.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {testimonials.map((testimonial, index) => (
              <div 
                key={index} 
                className="bg-white rounded-2xl p-6 sm:p-8 shadow-lg border border-[#F0EBFF] hover:shadow-xl transition-shadow duration-300"
                data-aos="fade-up"
                data-aos-delay={index * 150}
              >
                <div className="flex items-center mb-4 sm:mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 sm:w-5 sm:h-5 fill-[#FFD700] text-[#FFD700]" />
                  ))}
                </div>
                <p className="text-sm sm:text-base text-[#5D5A7D] mb-6 sm:mb-8 italic leading-relaxed">"{testimonial.text}"</p>
                <div className="flex items-center">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-linear-to-r from-[#8B5FBF] to-[#FF6B8B] rounded-full flex items-center justify-center text-white font-bold mr-4 text-sm sm:text-base">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-[#2D3047] text-sm sm:text-base">{testimonial.name}</h4>
                    <p className="text-xs sm:text-sm text-[#8B5FBF]">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;