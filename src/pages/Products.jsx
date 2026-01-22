import React, { useState } from 'react';
import { Filter, Star, Heart, ShoppingBag, Eye, ChevronRight } from 'lucide-react';
import item1 from '../assets/1.jpg';
import item2 from '../assets/2.jpg';
import item3 from '../assets/3.jpg';
import item4 from '../assets/4.jpg';
import item5 from '../assets/5.jpg';
import item6 from '../assets/6.jpg';
import item7 from '../assets/7.jpg';
import item8 from '../assets/8.jpg';
import item9 from '../assets/9.jpg';
import item10 from '../assets/10.jpg';
import item11 from '../assets/11.jpg';
import item12 from '../assets/12.jpg';
import item13 from '../assets/13.jpg';
import item14 from '../assets/14.jpg';
import item15 from '../assets/15.jpg';
import item16 from '../assets/16.jpg';
import item17 from '../assets/17.jpg';
import item18 from '../assets/18.jpg';
import item19 from '../assets/19.jpg';
import item20 from '../assets/20.jpg';
import item21 from '../assets/21.jpg';

const Products = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [sortBy, setSortBy] = useState('featured');

  const categories = [
    { id: 'all', name: 'All Collections', count: 42 },
    { id: 'evening', name: 'Evening Wear', count: 12 },
    { id: 'suits', name: 'Suits & Blazers', count: 8 },
    { id: 'bridal', name: 'Bridal', count: 6 },
    { id: 'couture', name: 'Haute Couture', count: 4 },
    { id: 'accessories', name: 'Accessories', count: 12 }
  ];

  const products = [
    {
      id: 1,
      name: 'Celestial Evening Gown',
      category: 'evening',
      description: 'Hand-beaded silk gown with celestial embroidery, featuring a draped back and flowing train.',
      image: item1,
      colors: ['#8B5FBF', '#FF6B8B', '#2D3047'],
      sizes: ['XS', 'S', 'M', 'L'],
      featured: true,
      rating: 4.9,
      reviews: 24,
      available: true,
    },
    {
      id: 2,
      name: 'Modern Tailored Suit',
      category: 'suits',
      description: 'Italian wool suit with modern cut, featuring subtle pinstripes and custom lining.',
      image: item2,
      colors: ['#2D3047', '#5D5A7D', '#8B5FBF'],
      sizes: ['S', 'M', 'L', 'XL'],
      featured: true,
      rating: 4.8,
      reviews: 18,
      available: true,
    },
    {
        id: 3,
        name: 'Silk Bridal Gown',
        category: 'bridal',
        description: 'Custom-made silk bridal gown with French lace and pearl embellishments.',
        image: item3,
        colors: ['#FFFFFF', '#F8F5FF'],
        sizes: ['Custom'],
        featured: true,
        rating: 5.0,
        reviews: 32,
        available: true,
      },
      {
        id: 4,
        name: 'Art Deco Cocktail Dress',
        category: 'evening',
        description: 'Velvet cocktail dress with art deco beading and geometric cutouts.',
        image: item4,
        colors: ['#2D3047', '#8B5FBF', '#00C9B7'],
        sizes: ['XS', 'S', 'M'],
        featured: false,
        rating: 4.7,
        reviews: 15,
        available: true,
      },
      {
        id: 5,
        name: 'Wool Overcoat',
        category: 'suits',
        description: 'Cashmere-blend wool overcoat with leather buttons and tailored fit.',
        image: item5,
        colors: ['#2D3047', '#5D5A7D'],
        sizes: ['M', 'L', 'XL'],
        featured: false,
        rating: 4.6,
        reviews: 21,
        available: true,
      },
      {
        id: 6,
        name: 'Couture Feather Dress',
        category: 'couture',
        description: 'Hand-applied feather detailing on silk chiffon, one-of-a-kind piece.',
        image:item6,
        colors: ['#FF6B8B', '#8B5FBF'],
        sizes: ['Custom'],
        featured: true,
        rating: 4.9,
        reviews: 8,
        available: false,
        price: "Contact for Price"
      },
      {
        id: 7,
        name: 'Designer Leather Bag',
        category: 'accessories',
        description: 'Handcrafted leather bag with gold hardware and custom monogram.',
        image: item7,
        colors: ['#2D3047', '#8B5FBF', '#FF6B8B'],
        sizes: ['One Size'],
        featured: false,
        rating: 4.8,
        reviews: 27,
        available: true,
      },
      {
        id: 8,
        name: 'Evening Wrap',
        category: 'accessories',
        description: 'Cashmere wrap with silk embroidery, perfect for evening occasions.',
        image: item8,
        colors: ['#8B5FBF', '#2D3047', '#FFFFFF'],
        sizes: ['One Size'],
        featured: false,
        rating: 4.7,
        reviews: 14,
        available: true,
      }
  ];

  const filteredProducts = activeCategory === 'all'
    ? products
    : products.filter(product => product.category === activeCategory);

  return (
    <div className="py-8 md:py-12 px-4 md:px-6 overflow-x-hidden">
      {/* Hero Banner */}
      <div
        className="relative h-80 md:h-150 rounded-2xl md:rounded-3xl overflow-hidden mb-8 md:mb-16"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1540221652346-e5dd6b50f3e7?w=900&auto=format&fit=crop&q=60)',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
        data-aos="fade-up"
      >
        <div className="absolute inset-0 bg-linear-to-r from-black/80 via-black/40 to-transparent"></div>
        <div className="relative z-10 h-full flex items-center px-6 md:px-12">
          <div data-aos="fade-right" data-aos-delay="300">
            <h1 className="text-transparent font-serif bg-clip-text bg-linear-to-r from-[#FF6B8B] to-[#8B5FBF] text-5xl md:text-8xl font-bold mb-4">
              The Collection
            </h1>
            <p className="text-lg md:text-2xl font-bold text-white max-w-xl">
              Explore our curated selection of designer pieces, each crafted with precision and passion.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto">
        {/* Categories & Filters */}
        <div 
          className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-8 md:mb-12 gap-6"
          data-aos="fade-up"
        >
          <div className="flex flex-wrap gap-2 md:gap-4 w-full lg:w-auto">
            {categories.map((category, index) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                data-aos="zoom-in"
                data-aos-delay={index * 50}
                className={`px-4 py-2 md:px-6 md:py-3 rounded-full transition-all duration-300 text-sm md:text-base whitespace-nowrap ${activeCategory === category.id
                    ? 'bg-linear-to-r from-[#8B5FBF] to-[#FF6B8B] text-white shadow-lg'
                    : 'bg-white text-[#5D5A7D] hover:bg-[#F8F5FF] border border-[#F0EBFF]'
                  }`}
              >
                <span className="font-medium">{category.name}</span>
                <span className={`ml-2 text-xs md:text-sm ${activeCategory === category.id ? 'text-white/90' : 'text-[#8B5FBF]'
                  }`}>
                  ({category.count})
                </span>
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4 w-full sm:w-auto" data-aos="fade-left">
            <div className="flex items-center gap-2 text-[#5D5A7D] whitespace-nowrap">
              <Filter className="w-4 h-4" />
              <span className="font-medium text-sm md:text-base">Sort by:</span>
            </div>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full sm:w-auto bg-white border border-[#F0EBFF] rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#8B5FBF] text-[#5D5A7D] text-sm md:text-base"
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="newest">Newest First</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {filteredProducts.map((product, index) => (
            <div
              key={product.id}
              className="group bg-white rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-500 border border-[#F0EBFF]"
              data-aos="fade-up"
              data-aos-delay={(index % 3) * 150}
            >
              {/* Product Image */}
              <div className="relative h-64 md:h-80 overflow-hidden">
                <div
                  className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-700 group-hover:scale-110"
                  style={{ backgroundImage: `url(${product.image})` }}
                >
                  <div className="absolute inset-0 bg-linear-to-t from-black/20 to-transparent"></div>
                </div>

                {/* Badges */}
                <div className="absolute top-4 left-4">
                  {product.featured && (
                    <span className="bg-linear-to-r from-[#FF6B8B] to-[#8B5FBF] text-white px-3 py-1 rounded-full text-[10px] md:text-xs font-semibold">
                      Featured
                    </span>
                  )}
                </div>
              </div>

              {/* Product Info */}
              <div className="p-4 md:p-6">
                <div className="flex justify-between items-start mb-3">
                  <div className="flex-1">
                    <h3 className="font-bold text-base md:text-lg text-[#2D3047] group-hover:text-[#8B5FBF] transition-colors leading-tight">
                      {product.name}
                    </h3>
                    <p className="text-xs md:text-sm text-[#8B5FBF] capitalize mt-1">{product.category}</p>
                  </div>
                  <div className="text-right ml-4">
                    <div className="font-bold text-lg md:text-xl text-[#2D3047]">{product.price}</div>
                  </div>
                </div>

                <p className="text-[#5D5A7D] text-xs md:text-sm mb-4 line-clamp-2">{product.description}</p>

                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-3 h-3 md:w-4 md:h-4 ${i < Math.floor(product.rating) ? 'fill-[#FFD700] text-[#FFD700]' : 'text-[#E8E6F0]'}`}
                        />
                      ))}
                    </div>
                    <span className="text-xs text-[#5D5A7D] ml-1">({product.reviews})</span>
                  </div>

                  <div className="flex gap-1">
                    {product.colors.map((color, i) => (
                      <div
                        key={i}
                        className="w-3 h-3 md:w-4 md:h-4 rounded-full border border-white/50"
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                </div>

                {/* Sizes */}
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-xs md:text-sm text-[#5D5A7D]">Sizes:</span>
                  <div className="flex flex-wrap gap-1">
                    {product.sizes.map((size) => (
                      <span
                        key={size}
                        className="px-2 py-0.5 text-[10px] md:text-xs border border-[#F0EBFF] rounded hover:border-[#8B5FBF] hover:text-[#8B5FBF] transition-colors cursor-pointer"
                      >
                        {size}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Availability */}
                <div className={`text-xs md:text-sm font-medium ${product.available ? 'text-[#00C9B7]' : 'text-[#FF6B8B]'}`}>
                  {product.available ? 'In Stock' : 'Made to Order'}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-12 md:mt-16" data-aos="zoom-in">
          <button className="group bg-white border border-[#F0EBFF] text-[#8B5FBF] px-8 py-3 md:px-10 md:py-4 rounded-full font-semibold text-sm md:text-base hover:bg-[#F8F5FF] transition-all duration-300 flex items-center gap-3 mx-auto">
            Load More Products
            <ChevronRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Products;