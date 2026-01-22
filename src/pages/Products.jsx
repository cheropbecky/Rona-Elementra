import React, { useState } from 'react';
import { Filter, Star, Heart, ShoppingBag, Eye, ChevronRight } from 'lucide-react';

const Products = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedProduct, setSelectedProduct] = useState(null);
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
      price: 1280,
      originalPrice: 1600,
      description: 'Hand-beaded silk gown with celestial embroidery, featuring a draped back and flowing train.',
      image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800',
      colors: ['#8B5FBF', '#FF6B8B', '#2D3047'],
      sizes: ['XS', 'S', 'M', 'L'],
      featured: true,
      rating: 4.9,
      reviews: 24,
      available: true
    },
    {
      id: 2,
      name: 'Modern Tailored Suit',
      category: 'suits',
      price: 950,
      originalPrice: 1200,
      description: 'Italian wool suit with modern cut, featuring subtle pinstripes and custom lining.',
      image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=800',
      colors: ['#2D3047', '#5D5A7D', '#8B5FBF'],
      sizes: ['S', 'M', 'L', 'XL'],
      featured: true,
      rating: 4.8,
      reviews: 18,
      available: true
    },
    {
      id: 3,
      name: 'Silk Bridal Gown',
      category: 'bridal',
      price: 3500,
      originalPrice: 4200,
      description: 'Custom-made silk bridal gown with French lace and pearl embellishments.',
      image: 'https://images.unsplash.com/photo-1531983412531-1f49a365ffed?auto=format&fit=crop&w=800',
      colors: ['#FFFFFF', '#F8F5FF'],
      sizes: ['Custom'],
      featured: true,
      rating: 5.0,
      reviews: 32,
      available: true
    },
    {
      id: 4,
      name: 'Art Deco Cocktail Dress',
      category: 'evening',
      price: 890,
      originalPrice: 1100,
      description: 'Velvet cocktail dress with art deco beading and geometric cutouts.',
      image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800',
      colors: ['#2D3047', '#8B5FBF', '#00C9B7'],
      sizes: ['XS', 'S', 'M'],
      featured: false,
      rating: 4.7,
      reviews: 15,
      available: true
    },
    {
      id: 5,
      name: 'Wool Overcoat',
      category: 'suits',
      price: 720,
      originalPrice: 900,
      description: 'Cashmere-blend wool overcoat with leather buttons and tailored fit.',
      image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800',
      colors: ['#2D3047', '#5D5A7D'],
      sizes: ['M', 'L', 'XL'],
      featured: false,
      rating: 4.6,
      reviews: 21,
      available: true
    },
    {
      id: 6,
      name: 'Couture Feather Dress',
      category: 'couture',
      price: 2500,
      originalPrice: 3000,
      description: 'Hand-applied feather detailing on silk chiffon, one-of-a-kind piece.',
      image: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=800',
      colors: ['#FF6B8B', '#8B5FBF'],
      sizes: ['Custom'],
      featured: true,
      rating: 4.9,
      reviews: 8,
      available: false
    },
    {
      id: 7,
      name: 'Designer Leather Bag',
      category: 'accessories',
      price: 650,
      originalPrice: 850,
      description: 'Handcrafted leather bag with gold hardware and custom monogram.',
      image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800',
      colors: ['#2D3047', '#8B5FBF', '#FF6B8B'],
      sizes: ['One Size'],
      featured: false,
      rating: 4.8,
      reviews: 27,
      available: true
    },
    {
      id: 8,
      name: 'Evening Wrap',
      category: 'accessories',
      price: 380,
      originalPrice: 480,
      description: 'Cashmere wrap with silk embroidery, perfect for evening occasions.',
      image: 'https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=800',
      colors: ['#8B5FBF', '#2D3047', '#FFFFFF'],
      sizes: ['One Size'],
      featured: false,
      rating: 4.7,
      reviews: 14,
      available: true
    }
  ];

  const filteredProducts = activeCategory === 'all'
    ? products
    : products.filter(product => product.category === activeCategory);

  return (
    <div className="py-12 px-6">
      {/* Hero Banner */}
      <div
        className="relative h-[400px] rounded-3xl overflow-hidden mb-16 animate-fadeIn"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1558769132-cb1a40ed0ada?auto=format&fit=crop&w=2000)',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent"></div>
        <div className="relative z-10 h-full flex items-center px-12">
          <div>
            <h1 className="text-5xl md:text-6xl font-serif font-bold text-white mb-6 animate-slideIn">
              The Collection
            </h1>
            <p className="text-xl text-white/90 max-w-xl animate-slideIn">
              Explore our curated selection of designer pieces, each crafted with precision and passion.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto">
        {/* Categories & Filters */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6 animate-slideIn">
          <div className="flex flex-wrap gap-4">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-6 py-3 rounded-full transition-all duration-300 ${activeCategory === category.id
                    ? 'bg-gradient-to-r from-[#8B5FBF] to-[#FF6B8B] text-white shadow-lg'
                    : 'bg-white text-[#5D5A7D] hover:bg-[#F8F5FF] border border-[#F0EBFF]'
                  }`}
              >
                <span className="font-medium">{category.name}</span>
                <span className={`ml-2 text-sm ${activeCategory === category.id ? 'text-white/90' : 'text-[#8B5FBF]'
                  }`}>
                  ({category.count})
                </span>
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-[#5D5A7D]">
              <Filter className="w-4 h-4" />
              <span className="font-medium">Sort by:</span>
            </div>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-white border border-[#F0EBFF] rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#8B5FBF] text-[#5D5A7D]"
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
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="group bg-white rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-500 border border-[#F0EBFF] animate-slideIn"
            >
              {/* Product Image */}
              <div className="relative h-[320px] overflow-hidden">
                <div
                  className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-700 group-hover:scale-110"
                  style={{ backgroundImage: `url(${product.image})` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                </div>

                {/* Badges */}
                <div className="absolute top-4 left-4">
                  {product.featured && (
                    <span className="bg-gradient-to-r from-[#FF6B8B] to-[#8B5FBF] text-white px-3 py-1 rounded-full text-xs font-semibold">
                      Featured
                    </span>
                  )}
                </div>

                <div className="absolute top-4 right-4 flex flex-col gap-2">
                  <button className="w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-colors">
                    <Heart className="w-5 h-5 text-[#5D5A7D]" />
                  </button>
                  <button className="w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-colors">
                    <Eye className="w-5 h-5 text-[#5D5A7D]" />
                  </button>
                </div>

                {/* Add to Cart */}
                <button className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-[#8B5FBF] to-[#FF6B8B] text-white px-8 py-3 rounded-full font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center gap-2 hover:shadow-lg">
                  <ShoppingBag className="w-5 h-5" />
                  Add to Cart
                </button>
              </div>

              {/* Product Info */}
              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="font-bold text-lg text-[#2D3047] group-hover:text-[#8B5FBF] transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-sm text-[#8B5FBF] capitalize">{product.category}</p>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-xl text-[#2D3047]">${product.price}</div>
                    {product.originalPrice && (
                      <div className="text-sm text-[#5D5A7D] line-through">${product.originalPrice}</div>
                    )}
                  </div>
                </div>

                <p className="text-[#5D5A7D] text-sm mb-4 line-clamp-2">{product.description}</p>

                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'fill-[#FFD700] text-[#FFD700]' : 'text-[#E8E6F0]'}`}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-[#5D5A7D] ml-2">({product.reviews})</span>
                  </div>

                  <div className="flex gap-1">
                    {product.colors.map((color, i) => (
                      <div
                        key={i}
                        className="w-4 h-4 rounded-full border border-white/50"
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                </div>

                {/* Sizes */}
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-sm text-[#5D5A7D]">Sizes:</span>
                  <div className="flex gap-1">
                    {product.sizes.map((size) => (
                      <span
                        key={size}
                        className="px-2 py-1 text-xs border border-[#F0EBFF] rounded hover:border-[#8B5FBF] hover:text-[#8B5FBF] transition-colors cursor-pointer"
                      >
                        {size}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Availability */}
                <div className={`text-sm font-medium ${product.available ? 'text-[#00C9B7]' : 'text-[#FF6B8B]'}`}>
                  {product.available ? 'In Stock' : 'Made to Order'}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-16">
          <button className="group bg-white border border-[#F0EBFF] text-[#8B5FBF] px-10 py-4 rounded-full font-semibold hover:bg-[#F8F5FF] transition-all duration-300 flex items-center gap-3 mx-auto">
            Load More Products
            <ChevronRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Products;