/**
 * Premium Shop - Main JavaScript File
 * Modern ES6+ E-commerce Application
 */

// ========================================
// Data & Configuration
// ========================================

const AppConfig = {
  // API Endpoints (would connect to real backend in production)
  API: {
    PRODUCTS: '/api/products',
    CATEGORIES: '/api/categories',
    CART: '/api/cart',
    WISHLIST: '/api/wishlist'
  },
  
  // Pagination
  PAGINATION: {
    PRODUCTS_PER_PAGE: 12,
    LOAD_MORE_INCREMENT: 6
  },
  
  // Animation durations
  ANIMATION: {
    DURATION: 300,
    FAST: 150,
    SLOW: 500
  },
  
  // Local Storage Keys
  STORAGE: {
    CART: 'premium_shop_cart',
    WISHLIST: 'premium_shop_wishlist',
    THEME: 'premium_shop_theme',
    USER_PREFERENCES: 'premium_shop_preferences'
  }
};

// Product Categories
const Categories = [
  { id: 'electronics', name: 'Electronics', icon: 'phone-portrait', image: 'https://images.pexels.com/photos/356056/pexels-photo-356056.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940' },
  { id: 'fashion', name: 'Fashion', icon: 'shirt', image: 'https://images.pexels.com/photos/2983464/pexels-photo-2983464.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500' },
  { id: 'home', name: 'Home & Living', icon: 'home', image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500' },
  { id: 'books', name: 'Books', icon: 'book', image: 'https://images.pexels.com/photos/374748/pexels-photo-374748.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940' },
  { id: 'sports', name: 'Sports', icon: 'football', image: 'https://images.pexels.com/photos/841328/pexels-photo-841328.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500' },
  { id: 'beauty', name: 'Beauty & Health', icon: 'happy', image: 'https://images.pexels.com/photos/2799600/pexels-photo-2799600.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500' }
];

// Sample Products Data
const Products = [
  {
    id: 1,
    name: 'Premium Wireless Headphones',
    category: 'electronics',
    price: 299.99,
    originalPrice: 399.99,
    rating: 4.8,
    reviewCount: 2847,
    image: 'https://images.pexels.com/photos/3587478/pexels-photo-3587478.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260',
    images: [
      'https://images.pexels.com/photos/3587478/pexels-photo-3587478.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260',
      'https://images.pexels.com/photos/3743100/pexels-photo-3743100.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500',
      'https://images.pexels.com/photos/3587479/pexels-photo-3587479.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260'
    ],
    description: 'High-quality wireless headphones with noise cancellation and premium sound quality.',
    features: ['Noise Cancellation', '30h Battery Life', 'Quick Charge', 'Premium Materials'],
    inStock: true,
    stockCount: 45,
    isFeatured: true,
    brand: 'AudioTech',
    tags: ['wireless', 'headphones', 'premium', 'noise-cancelling']
  },
  {
    id: 2,
    name: 'Smart Fitness Watch',
    category: 'electronics',
    price: 199.99,
    originalPrice: 249.99,
    rating: 4.6,
    reviewCount: 1923,
    image: 'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
    images: [
      'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940'
    ],
    description: 'Advanced fitness tracking with heart rate monitoring and GPS.',
    features: ['Heart Rate Monitor', 'GPS Tracking', 'Water Resistant', '7-day Battery'],
    inStock: true,
    stockCount: 78,
    isFeatured: true,
    brand: 'FitTech',
    tags: ['fitness', 'watch', 'health', 'gps']
  },
  {
    id: 3,
    name: 'Designer Casual Shirt',
    category: 'fashion',
    price: 79.99,
    originalPrice: 99.99,
    rating: 4.4,
    reviewCount: 856,
    image: 'https://images.pexels.com/photos/2983464/pexels-photo-2983464.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500',
    images: [
      'https://images.pexels.com/photos/2983464/pexels-photo-2983464.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500'
    ],
    description: 'Premium cotton casual shirt with modern fit and stylish design.',
    features: ['100% Cotton', 'Modern Fit', 'Machine Washable', 'Wrinkle Resistant'],
    inStock: true,
    stockCount: 156,
    isFeatured: false,
    brand: 'StyleCo',
    tags: ['shirt', 'casual', 'cotton', 'men']
  },
  {
    id: 4,
    name: 'Ergonomic Office Chair',
    category: 'home',
    price: 249.99,
    originalPrice: 349.99,
    rating: 4.7,
    reviewCount: 1204,
    image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500',
    images: [
      'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500'
    ],
    description: 'Premium ergonomic office chair with lumbar support and adjustable height.',
    features: ['Lumbar Support', 'Adjustable Height', 'Breathable Mesh', '360° Swivel'],
    inStock: true,
    stockCount: 34,
    isFeatured: true,
    brand: 'ComfortSeats',
    tags: ['chair', 'office', 'ergonomic', 'furniture']
  },
  {
    id: 5,
    name: 'Programming Fundamentals Book',
    category: 'books',
    price: 39.99,
    originalPrice: 49.99,
    rating: 4.9,
    reviewCount: 2156,
    image: 'https://images.pexels.com/photos/374748/pexels-photo-374748.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
    images: [
      'https://images.pexels.com/photos/374748/pexels-photo-374748.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940'
    ],
    description: 'Comprehensive guide to programming fundamentals for beginners and professionals.',
    features: ['500+ Pages', 'Practical Examples', 'Latest Edition', 'Expert Author'],
    inStock: true,
    stockCount: 89,
    isFeatured: false,
    brand: 'TechBooks',
    tags: ['programming', 'education', 'beginner', 'advanced']
  },
  {
    id: 6,
    name: 'Professional Yoga Mat',
    category: 'sports',
    price: 59.99,
    originalPrice: 79.99,
    rating: 4.5,
    reviewCount: 743,
    image: 'https://images.pexels.com/photos/841328/pexels-photo-841328.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500',
    images: [
      'https://images.pexels.com/photos/841328/pexels-photo-841328.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500'
    ],
    description: 'High-quality yoga mat with excellent grip and cushioning for all yoga styles.',
    features: ['Non-slip Surface', 'Eco-friendly', '6mm Thickness', 'Lightweight'],
    inStock: true,
    stockCount: 67,
    isFeatured: false,
    brand: 'ZenFit',
    tags: ['yoga', 'fitness', 'exercise', 'wellness']
  },
  {
    id: 7,
    name: 'Luxury Skincare Set',
    category: 'beauty',
    price: 149.99,
    originalPrice: 199.99,
    rating: 4.8,
    reviewCount: 532,
    image: 'https://images.pexels.com/photos/2799600/pexels-photo-2799600.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500',
    images: [
      'https://images.pexels.com/photos/2799600/pexels-photo-2799600.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500'
    ],
    description: 'Complete luxury skincare set with cleanser, toner, serum, and moisturizer.',
    features: ['Anti-aging Formula', 'Natural Ingredients', 'Suitable for All Skin Types', 'Cruelty-Free'],
    inStock: true,
    stockCount: 123,
    isFeatured: true,
    brand: 'GlowBeauty',
    tags: ['skincare', 'luxury', 'anti-aging', 'natural']
  },
  {
    id: 8,
    name: 'Smartphone Pro Max',
    category: 'electronics',
    price: 999.99,
    originalPrice: 1199.99,
    rating: 4.9,
    reviewCount: 5674,
    image: 'https://images.pexels.com/photos(ëq1)/photos-356056/pexels-photo-356056.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
    images: [
      'https://images.pexels.com/photos/356056/pexels-photo-356056.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940'
    ],
    description: 'Latest flagship smartphone with advanced camera system and lightning-fast performance.',
    features: ['Pro Camera System', 'All-day Battery', 'Face ID', '5G Connectivity'],
    inStock: true,
    stockCount: 23,
    isFeatured: true,
    brand: 'TechGiant',
    tags: ['smartphone', 'camera', '5g', 'flagship']
  },
  {
    id: 9,
    name: 'Designer Handbag',
    category: 'fashion',
    price: 189.99,
    originalPrice: 249.99,
    rating: 4.6,
    reviewCount: 892,
    image: 'https://images.pexels.com/photos/190643/pexels-photo-190643.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
    images: [
      'https://images.pexels.com/photos/190643/pexels-photo-190643.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940'
    ],
    description: 'Elegant designer handbag crafted from premium leather with sophisticated design.',
    features: ['Genuine Leather', 'Multiple Compartments', 'Adjustable Strap', 'Water Resistant'],
    inStock: true,
    stockCount: 45,
    isFeatured: false,
    brand: 'LuxeDesign',
    tags: ['handbag', 'leather', 'designer', 'elegant']
  },
  {
    id: 10,
    name: 'Coffee Table Book Set',
    category: 'home',
    price: 89.99,
    originalPrice: 129.99,
    rating: 4.7,
    reviewCount: 334,
    image: 'https://images.pexels.com/photos/374748/pexels-photo-374748.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
    images: [
      'https://images.pexels.com/photos/374748/pexels-photo-374748.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940'
    ],
    description: 'Beautiful coffee table book set featuring art, design, and photography collections.',
    features: ['High-Quality Printing', 'Hardcover Edition', '200+ Pages Each', 'Gift Box Included'],
    inStock: true,
    stockCount: 78,
    isFeatured: false,
    brand: 'ArtHouse',
    tags: ['books', 'art', 'photography', 'decor']
  },
  {
    id: 11,
    name: 'Running Shoes Elite',
    category: 'sports',
    price: 159.99,
    originalPrice: 199.99,
    rating: 4.8,
    reviewCount: 1456,
    image: 'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
    images: [
      'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940'
    ],
    description: 'Professional running shoes with advanced cushioning and lightweight design.',
    features: ['Responsive Cushioning', 'Breathable Upper', 'Durable Outsole', 'Lightweight Design'],
    inStock: true,
    stockCount: 92,
    isFeatured: true,
    brand: 'RunTech',
    tags: ['running', 'shoes', 'athletic', 'performance']
  },
  {
    id: 12,
    name: 'Organic Face Serum',
    category: 'beauty',
    price: 89.99,
    originalPrice: 119.99,
    rating: 4.6,
    reviewCount: 678,
    image: 'https://images.pexels.com/photos(ëq2)/photos-2799600/pexels-photo-2799600.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500',
    images: [
      'https://images.pexels.com/photos/2799600/pexels-photo-2799600.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500'
    ],
    description: 'Organic vitamin C face serum for brightening and anti-aging benefits.',
    features: ['100% Organic', 'Vitamin C Rich', 'Anti-aging', 'Dermatologist Tested'],
    inStock: true,
    stockCount: 145,
    isFeatured: false,
    brand: 'NaturalGlow',
    tags: ['serum', 'organic', 'vitamin c', 'anti-aging']
  }
];

// ========================================
// Utility Functions
// ========================================

class Utils {
  static formatPrice(price) {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(price);
  }

  static generateStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    let stars = '';
    
    for (let i = 0; i < fullStars; i++) {
      stars += '<ion-icon name="star" class="rating-star filled"></ion-icon>';
    }
    
    if (hasHalfStar) {
      stars += '<ion-icon name="star-half" class="rating-star filled"></ion-icon>';
    }
    
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars += '<ion-icon name="star-outline" class="rating-star"></ion-icon>';
    }
    
    return stars;
  }

  static debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  }

  static throttle(func, limit) {
    let inThrottle;
    return function() {
      const args = arguments;
      const context = this;
      if (!inThrottle) {
        func.apply(context, args);
        inThrottle = true;
        setTimeout(() => inThrottle = false, limit);
      }
    };
  }

  static animateNumber(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
      current += increment;
      element.textContent = Math.floor(current).toLocaleString();
      
      if (current >= target) {
        element.textContent = target.toLocaleString();
        clearInterval(timer);
      }
    }, 16);
  }

  static showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    const toastIcon = toast.querySelector('.toast-icon');
    const toastMessage = toast.querySelector('.toast-message');
    
    // Set icon based on type
    const icons = {
      success: 'checkmark-circle',
      error: 'alert-circle',
      warning: 'warning',
      info: 'information-circle'
    };
    
    toastIcon.setAttribute('name', icons[type] || 'information-circle');
    toastMessage.textContent = message;
    
    // Show toast
    toast.classList.add('show', type);
    
    // Hide after 3 seconds
    setTimeout(() => {
      toast.classList.remove('show', type);
    }, 3000);
  }

  static scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
      const headerHeight = document.querySelector('.header').offsetHeight;
      const offsetTop = section.offsetTop - headerHeight - 20;
      
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  }

  static copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
      Utils.showToast('Copied to clipboard!', 'success');
    }).catch(() => {
      Utils.showToast('Failed to copy to clipboard', 'error');
    });
  }
}

// ========================================
// Local Storage Manager
// ========================================

class StorageManager {
  static get(key, defaultValue = null) {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (error) {
      console.error('Error reading from localStorage:', error);
      return defaultValue;
    }
  }

  static set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      console.error('Error writing to localStorage:', error);
      return false;
    }
  }

  static remove(key) {
    try {
      localStorage.removeItem(key);
      return true;
    } catch (error) {
      console.error('Error removing from localStorage:', error);
      return false;
    }
  }

  static clear() {
    try {
      localStorage.clear();
      return true;
    } catch (error) {
      console.error('Error clearing localStorage:', error);
      return false;
    }
  }
}

// ========================================
// Cart Management
// ========================================

class CartManager {
  constructor() {
    this.items = StorageManager.get(AppConfig.STORAGE.CART, []);
    this.listeners = [];
    this.updateUI();
  }

  addItem(product, quantity = 1) {
    const existingItem = this.items.find(item => item.id === product.id);
    
    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      this.items.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity: quantity
      });
    }
    
    this.save();
    this.notifyListeners();
    Utils.showToast(`${product.name} added to cart!`, 'success');
  }

  removeItem(productId) {
    this.items = this.items.filter(item => item.id !== productId);
    this.save();
    this.notifyListeners();
  }

  updateQuantity(productId, quantity) {
    const item = this.items.find(item => item.id === productId);
    if (item) {
      if (quantity <= 0) {
        this.removeItem(productId);
      } else {
        item.quantity = quantity;
        this.save();
        this.notifyListeners();
      }
    }
  }

  getTotal() {
    return this.items.reduce((total, item) => total + (item.price * item.quantity), 0);
  }

  getItemCount() {
    return this.items.reduce((count, item) => count + item.quantity, 0);
  }

  clear() {
    this.items = [];
    this.save();
    this.notifyListeners();
  }

  save() {
    StorageManager.set(AppConfig.STORAGE.CART, this.items);
  }

  subscribe(listener) {
    this.listeners.push(listener);
  }

  notifyListeners() {
    this.listeners.forEach(listener => listener(this.items));
  }

  updateUI() {
    const cartBadge = document.getElementById('cartBadge');
    const cartTotal = document.getElementById('cartTotal');
    
    if (cartBadge) {
      cartBadge.textContent = this.getItemCount();
    }
    
    if (cartTotal) {
      cartTotal.textContent = this.getTotal().toFixed(2);
    }
  }
}

// ========================================
// Wishlist Management
// ========================================

class WishlistManager {
  constructor() {
    this.items = StorageManager.get(AppConfig.STORAGE.WISHLIST, []);
    this.listeners = [];
    this.updateUI();
  }

  addItem(product) {
    if (!this.items.find(item => item.id === product.id)) {
      this.items.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        rating: product.rating
      });
      
      this.save();
      this.notifyListeners();
      Utils.showToast(`${product.name} added to wishlist!`, 'success');
    } else {
      Utils.showToast('Item already in wishlist!', 'warning');
    }
  }

  removeItem(productId) {
    this.items = this.items.filter(item => item.id !== productId);
    this.save();
    this.notifyListeners();
  }

  isInWishlist(productId) {
    return this.items.some(item => item.id === productId);
  }

  toggle(product) {
    if (this.isInWishlist(product.id)) {
      this.removeItem(product.id);
      return false;
    } else {
      this.addItem(product);
      return true;
    }
  }

  clear() {
    this.items = [];
    this.save();
    this.notifyListeners();
  }

  save() {
    StorageManager.set(AppConfig.STORAGE.WISHLIST, this.items);
  }

  subscribe(listener) {
    this.listeners.push(listener);
  }

  notifyListeners() {
    this.listeners.forEach(listener => listener(this.items));
  }

  updateUI() {
    const wishlistBadge = document.getElementById('wishlistBadge');
    
    if (wishlistBadge) {
      wishlistBadge.textContent = this.items.length;
    }
  }
}

// ========================================
// Product Management
// ========================================

class ProductManager {
  constructor() {
    this.products = Products;
    this.filteredProducts = [...this.products];
    this.displayedProducts = [];
    this.currentPage = 0;
    this.currentFilters = {
      category: '',
      sort: 'name',
      maxPrice: 1000,
      search: ''
    };
  }

  getCategories() {
    return Categories;
  }

  getProductById(id) {
    return this.products.find(product => product.id === parseInt(id));
  }

  getFeaturedProducts() {
    return this.products.filter(product => product.isFeatured);
  }

  getProductsByCategory(category) {
    return this.products.filter(product => product.category === category);
  }

  searchProducts(query) {
    const searchTerm = query.toLowerCase();
    return this.products.filter(product => 
      product.name.toLowerCase().includes(searchTerm) ||
      product.description.toLowerCase().includes(searchTerm) ||
      product.tags.some(tag => tag.toLowerCase().includes(searchTerm)) ||
      product.brand.toLowerCase().includes(searchTerm)
    );
  }

  applyFilters() {
    this.filteredProducts = [...this.products];

    // Category filter
    if (this.currentFilters.category) {
      this.filteredProducts = this.filteredProducts.filter(product => 
        product.category === this.currentFilters.category
      );
    }

    // Price filter
    this.filteredProducts = this.filteredProducts.filter(product => 
      product.price <= this.currentFilters.maxPrice
    );

    // Search filter
    if (this.currentFilters.search) {
      this.filteredProducts = this.searchProducts(this.currentFilters.search);
    }

    // Sort
    this.sortProducts(this.currentFilters.sort);

    // Reset pagination
    this.currentPage = 0;
    this.displayedProducts = [];
  }

  sortProducts(sortBy) {
    switch (sortBy) {
      case 'price-low':
        this.filteredProducts.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        this.filteredProducts.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        this.filteredProducts.sort((a, b) => b.rating - a.rating);
        break;
      case 'name':
      default:
        this.filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
        break;
    }
  }

  getNextProducts(count = AppConfig.PAGINATION.LOAD_MORE_INCREMENT) {
    const start = this.currentPage * count;
    const end = start + count;
    const nextProducts = this.filteredProducts.slice(start, end);
    
    this.displayedProducts.push(...nextProducts);
    this.currentPage++;
    
    return nextProducts;
  }

  hasMoreProducts() {
    return this.displayedProducts.length < this.filteredProducts.length;
  }

  setFilter(filterType, value) {
    this.currentFilters[filterType] = value;
    this.applyFilters();
  }

  resetFilters() {
    this.currentFilters = {
      category: '',
      sort: 'name',
      maxPrice: 1000,
      search: ''
    };
    this.applyFilters();
  }
}

// ========================================
// Search Management
// ========================================

class SearchManager {
  constructor() {
    this.searchInput = document.getElementById('searchInput');
    this.suggestionsContainer = document.getElementById('searchSuggestions');
    this.setupEventListeners();
  }

  setupEventListeners() {
    if (this.searchInput) {
      this.searchInput.addEventListener('input', Utils.debounce(this.handleSearch.bind(this), 300));
      this.searchInput.addEventListener('keydown', this.handleKeyDown.bind(this));
      document.addEventListener('click', this.hideSuggestions.bind(this));
    }
  }

  handleSearch(event) {
    const query = event.target.value.trim();
    
    if (query.length < 2) {
      this.hideSuggestions();
      return;
    }

    const results = productManager.searchProducts(query);
    this.showSuggestions(results.slice(0, 5));
  }

  handleKeyDown(event) {
    if (event.key === 'Enter') {
      const query = event.target.value.trim();
      if (query) {
        this.performSearch(query);
        this.hideSuggestions();
      }
    } else if (event.key === 'Escape') {
      this.hideSuggestions();
    }
  }

  showSuggestions(suggestions) {
    if (!this.suggestionsContainer) return;

    const html = suggestions.map(product => `
      <div class="search-suggestion" data-product-id="${product.id}">
        <div class="suggestion-content">
          <img src="${product.image}" alt="${product.name}" class="suggestion-image">
          <div class="suggestion-details">
            <div class="suggestion-name">${product.name}</div>
            <div class="suggestion-price">${Utils.formatPrice(product.price)}</div>
          </div>
        </div>
      </div>
    `).join('');

    this.suggestionsContainer.innerHTML = html;
    this.suggestionsContainer.classList.add('show');

    // Add click listeners
    this.suggestionsContainer.querySelectorAll('.search-suggestion').forEach(suggestion => {
      suggestion.addEventListener('click', () => {
        const productId = suggestion.dataset.productId;
        const product = productManager.getProductById(productId);
        if (product) {
          this.showProductQuickView(product);
        }
      });
    });
  }

  hideSuggestions() {
    if (this.suggestionsContainer) {
      this.suggestionsContainer.classList.remove('show');
    }
  }

  performSearch(query) {
    productManager.setFilter('search', query);
    renderProducts();
    Utils.scrollToSection('products');
  }

  showProductQuickView(product) {
    const modal = document.getElementById('productModal');
    const modalBody = document.getElementById('productModalBody');
    
    modalBody.innerHTML = `
      <div class="product-quick-view">
        <div class="product-images">
          <div class="main-image">
            <img src="${product.image}" alt="${product.name}">
          </div>
        </div>
        <div class="product-details">
          <div class="product-category">${Categories.find(cat => cat.id === product.category)?.name || 'Product'}</div>
          <h2 class="product-title">${product.name}</h2>
          <div class="product-rating">
            <div class="rating-stars">${Utils.generateStars(product.rating)}</div>
            <span class="rating-count">(${product.reviewCount} reviews)</span>
          </div>
          <div class="product-price">
            <span class="current-price">${Utils.formatPrice(product.price)}</span>
            ${product.originalPrice ? `<span class="original-price">${Utils.formatPrice(product.originalPrice)}</span>` : ''}
          </div>
          <p class="product-description">${product.description}</p>
          <div class="product-features">
            <h4>Features:</h4>
            <ul>
              ${product.features.map(feature => `<li>${feature}</li>`).join('')}
            </ul>
          </div>
          <div class="product-actions">
            <button class="btn btn-primary" onclick="cartManager.addItem(${JSON.stringify(product).replace(/"/g, '"')})">
              Add to Cart
            </button>
            <button class="btn btn-outline" onclick="toggleWishlist(${product.id})">
              ${wishlistManager.isInWishlist(product.id) ? 'Remove from Wishlist' : 'Add to Wishlist'}
            </button>
          </div>
        </div>
      </div>
    `;
    
    modal.classList.add('show');
    this.hideSuggestions();
  }
}

// ========================================
// UI Rendering
// ========================================

function renderCategories() {
  const container = document.getElementById('categoriesGrid');
  if (!container) return;

  const categories = productManager.getCategories();
  
  container.innerHTML = categories.map(category => `
    <div class="category-card" data-category="${category.id}">
      <img src="${category.image}" alt="${category.name}" class="category-image" loading="lazy">
      <div class="category-content">
        <h3 class="category-title">${category.name}</h3>
        <p class="category-description">Explore our ${category.name.toLowerCase()} collection</p>
      </div>
    </div>
  `).join('');

  // Add click listeners
  container.querySelectorAll('.category-card').forEach(card => {
    card.addEventListener('click', () => {
      const categoryId = card.dataset.category;
      productManager.setFilter('category', categoryId);
      updateCategoryFilterSelect(categoryId);
      renderProducts();
      Utils.scrollToSection('products');
    });
  });
}

function renderProducts(append = false) {
  const container = document.getElementById('productsGrid');
  if (!container) return;

  if (!append) {
    container.innerHTML = '';
  }

  const products = productManager.getNextProducts();
  
  if (products.length === 0 && !append) {
    container.innerHTML = '<div class="no-products">No products found matching your criteria.</div>';
    return;
  }

  const productsHTML = products.map(product => `
    <div class="product-card" data-product-id="${product.id}">
      <img src="${product.image}" alt="${product.name}" class="product-image" loading="lazy">
      <button class="product-quick-view" aria-label="Quick view" onclick="searchManager.showProductQuickView(${JSON.stringify(product).replace(/"/g, '"')})">
        <ion-icon name="eye"></ion-icon>
      </button>
      <div class="product-content">
        <div class="product-category">${Categories.find(cat => cat.id === product.category)?.name || 'Product'}</div>
        <h3 class="product-title">${product.name}</h3>
        <div class="product-rating">
          <div class="rating-stars">${Utils.generateStars(product.rating)}</div>
          <span class="rating-count">(${product.reviewCount})</span>
        </div>
        <div class="product-price">
          <span class="current-price">${Utils.formatPrice(product.price)}</span>
          ${product.originalPrice ? `<span class="original-price">${Utils.formatPrice(product.originalPrice)}</span>` : ''}
        </div>
        <div class="product-actions">
          <button class="btn btn-add-cart" onclick="cartManager.addItem(${JSON.stringify(product).replace(/"/g, '"')})">
            Add to Cart
          </button>
          <button class="btn btn-wishlist ${wishlistManager.isInWishlist(product.id) ? 'active' : ''}" onclick="toggleWishlist(${product.id})">
            <ion-icon name="${wishlistManager.isInWishlist(product.id) ? 'heart' : 'heart-outline'}"></ion-icon>
          </button>
        </div>
      </div>
    </div>
  `).join('');

  container.insertAdjacentHTML('beforeend', productsHTML);

  // Update load more button visibility
  const loadMoreBtn = document.getElementById('loadMoreBtn');
  if (loadMoreBtn) {
    loadMoreBtn.style.display = productManager.hasMoreProducts() ? 'inline-flex' : 'none';
  }
}

function renderCartItems() {
  const container = document.getElementById('cartItems');
  if (!container) return;

  if (cartManager.items.length === 0) {
    container.innerHTML = '<div class="empty-cart">Your cart is empty</div>';
    return;
  }

  container.innerHTML = cartManager.items.map(item => `
    <div class="cart-item" data-product-id="${item.id}">
      <img src="${item.image}" alt="${item.name}" class="cart-item-image">
      <div class="cart-item-details">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">${Utils.formatPrice(item.price)}</div>
        <div class="cart-item-quantity">
          <button class="quantity-btn" onclick="cartManager.updateQuantity(${item.id}, ${item.quantity - 1})">-</button>
          <span class="quantity">${item.quantity}</span>
          <button class="quantity-btn" onclick="cartManager.updateQuantity(${item.id}, ${item.quantity + 1})">+</button>
        </div>
      </div>
      <button class="cart-item-remove" onclick="cartManager.removeItem(${item.id})" aria-label="Remove item">
        <ion-icon name="trash"></ion-icon>
      </button>
    </div>
  `).join('');
}

function renderWishlistItems() {
  const container = document.getElementById('wishlistItems');
  if (!container) return;

  if (wishlistManager.items.length === 0) {
    container.innerHTML = '<div class="empty-wishlist">Your wishlist is empty</div>';
    return;
  }

  container.innerHTML = wishlistManager.items.map(item => `
    <div class="wishlist-item" data-product-id="${item.id}">
      <img src="${item.image}" alt="${item.name}" class="wishlist-item-image">
      <div class="wishlist-item-details">
        <div class="wishlist-item-name">${item.name}</div>
        <div class="wishlist-item-price">${Utils.formatPrice(item.price)}</div>
        <div class="wishlist-item-rating">
          <div class="rating-stars">${Utils.generateStars(item.rating)}</div>
        </div>
      </div>
      <div class="wishlist-item-actions">
        <button class="btn btn-primary" onclick="cartManager.addItem(${JSON.stringify(item).replace(/"/g, '"')})">
          Add to Cart
        </button>
        <button class="btn btn-outline" onclick="toggleWishlist(${item.id})">
          Remove
        </button>
      </div>
    </div>
  `).join('');
}

function updateCategoryFilterSelect(selectedCategory = '') {
  const select = document.getElementById('categoryFilter');
  if (select) {
    select.value = selectedCategory;
  }
}

function updatePriceFilterValue() {
  const range = document.getElementById('priceFilter');
  const value = document.getElementById('priceValue');
  
  if (range && value) {
    value.textContent = Utils.formatPrice(parseFloat(range.value));
  }
}

// ========================================
// Event Handlers
// ========================================

function toggleWishlist(productId) {
  const product = productManager.getProductById(productId);
  if (product) {
    const isAdded = wishlistManager.toggle(product);
    
    // Update all wishlist buttons for this product
    document.querySelectorAll(`[data-product-id="${productId}"] .btn-wishlist`).forEach(btn => {
      if (isAdded) {
        btn.classList.add('active');
        btn.innerHTML = '<ion-icon name="heart"></ion-icon>';
      } else {
        btn.classList.remove('active');
        btn.innerHTML = '<ion-icon name="heart-outline"></ion-icon>';
      }
    });
  }
}

function setupEventListeners() {
  // Cart toggle
  const cartBtn = document.getElementById('cartBtn');
  const cartClose = document.getElementById('cartClose');
  const cartSidebar = document.getElementById('cartSidebar');
  
  if (cartBtn && cartClose && cartSidebar) {
    cartBtn.addEventListener('click', () => {
      cartSidebar.classList.add('show');
    });
    
    cartClose.addEventListener('click', () => {
      cartSidebar.classList.remove('show');
    });
  }

  // Wishlist modal
  const wishlistBtn = document.getElementById('wishlistBtn');
  const wishlistClose = document.getElementById('wishlistClose');
  const wishlistModal = document.getElementById('wishlistModal');
  
  if (wishlistBtn && wishlistClose && wishlistModal) {
    wishlistBtn.addEventListener('click', () => {
      renderWishlistItems();
      wishlistModal.classList.add('show');
    });
    
    wishlistClose.addEventListener('click', () => {
      wishlistModal.classList.remove('show');
    });
  }

  // Product modal
  const productModalClose = document.getElementById('productModalClose');
  const productModal = document.getElementById('productModal');
  
  if (productModalClose && productModal) {
    productModalClose.addEventListener('click', () => {
      productModal.classList.remove('show');
    });
    
    productModal.addEventListener('click', (e) => {
      if (e.target === productModal) {
        productModal.classList.remove('show');
      }
    });
  }

  // Mobile menu
  const mobileMenuToggle = document.getElementById('mobileMenuToggle');
  const mobileMenuClose = document.getElementById('mobileMenuClose');
  const mobileMenu = document.getElementById('mobileMenu');
  
  if (mobileMenuToggle && mobileMenuClose && mobileMenu) {
    mobileMenuToggle.addEventListener('click', () => {
      mobileMenu.classList.add('show');
      mobileMenuToggle.setAttribute('aria-expanded', 'true');
    });
    
    mobileMenuClose.addEventListener('click', () => {
      mobileMenu.classList.remove('show');
      mobileMenuToggle.setAttribute('aria-expanded', 'false');
    });
  }

  // Filters
  const categoryFilter = document.getElementById('categoryFilter');
  const sortFilter = document.getElementById('sortFilter');
  const priceFilter = document.getElementById('priceFilter');
  const loadMoreBtn = document.getElementById('loadMoreBtn');
  
  if (categoryFilter) {
    categoryFilter.addEventListener('change', (e) => {
      productManager.setFilter('category', e.target.value);
      renderProducts();
    });
  }
  
  if (sortFilter) {
    sortFilter.addEventListener('change', (e) => {
      productManager.setFilter('sort', e.target.value);
      renderProducts();
    });
  }
  
  if (priceFilter) {
    priceFilter.addEventListener('input', Utils.debounce((e) => {
      productManager.setFilter('maxPrice', parseFloat(e.target.value));
      updatePriceFilterValue();
      renderProducts();
    }, 300));
  }
  
  if (loadMoreBtn) {
    loadMoreBtn.addEventListener('click', () => {
      renderProducts(true);
    });
  }

  // Newsletter form
  const newsletterForm = document.getElementById('newsletterForm');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = e.target.querySelector('input[type="email"]').value;
      
      if (email) {
        Utils.showToast('Thank you for subscribing to our newsletter!', 'success');
        e.target.reset();
      }
    });
  }

  // Back to top button
  const backToTopBtn = document.getElementById('backToTop');
  if (backToTopBtn) {
    window.addEventListener('scroll', Utils.throttle(() => {
      if (window.pageYOffset > 300) {
        backToTopBtn.classList.add('show');
      } else {
        backToTopBtn.classList.remove('show');
      }
    }, 100));
    
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Header scroll effect
  const header = document.querySelector('.header');
  if (header) {
    window.addEventListener('scroll', Utils.throttle(() => {
      if (window.pageYOffset > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }, 100));
  }

  // Modal close on outside click
  document.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal') || e.target.classList.contains('wishlist-modal')) {
      e.target.classList.remove('show');
    }
  });

  // Escape key to close modals
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal, .wishlist-modal').forEach(modal => {
        modal.classList.remove('show');
      });
      mobileMenu?.classList.remove('show');
      searchManager?.hideSuggestions();
    }
  });
}

// ========================================
// Hero Slider
// ========================================

class HeroSlider {
  constructor() {
    this.slides = document.querySelectorAll('.hero-slide');
    this.currentSlide = 0;
    this.totalSlides = this.slides.length;
    this.interval = null;
    this.autoPlayDuration = 5000;
    
    this.init();
  }

  init() {
    this.createDots();
    this.setupEventListeners();
    this.startAutoPlay();
  }

  createDots() {
    const dotsContainer = document.getElementById('heroDots');
    if (!dotsContainer) return;

    const dotsHTML = Array.from({ length: this.totalSlides }, (_, index) => 
      `<div class="dot ${index === 0 ? 'active' : ''}" data-slide="${index}"></div>`
    ).join('');

    dotsContainer.innerHTML = dotsHTML;
  }

  setupEventListeners() {
    const prevBtn = document.getElementById('heroPrev');
    const nextBtn = document.getElementById('heroNext');
    const dots = document.querySelectorAll('.dot');

    if (prevBtn) prevBtn.addEventListener('click', () => this.prevSlide());
    if (nextBtn) nextBtn.addEventListener('click', () => this.nextSlide());

    dots.forEach((dot, index) => {
      dot.addEventListener('click', () => this.goToSlide(index));
    });

    // Pause on hover
    const heroSlider = document.querySelector('.hero-slider');
    if (heroSlider) {
      heroSlider.addEventListener('mouseenter', () => this.pauseAutoPlay());
      heroSlider.addEventListener('mouseleave', () => this.startAutoPlay());
    }
  }

  showSlide(index) {
    // Hide all slides
    this.slides.forEach(slide => slide.classList.remove('active'));
    
    // Show current slide
    this.slides[index].classList.add('active');

    // Update dots
    document.querySelectorAll('.dot').forEach((dot, dotIndex) => {
      dot.classList.toggle('active', dotIndex === index);
    });

    this.currentSlide = index;
  }

  nextSlide() {
    const nextIndex = (this.currentSlide + 1) % this.totalSlides;
    this.showSlide(nextIndex);
  }

  prevSlide() {
    const prevIndex = (this.currentSlide - 1 + this.totalSlides) % this.totalSlides;
    this.showSlide(prevIndex);
  }

  goToSlide(index) {
    this.showSlide(index);
    this.resetAutoPlay();
  }

  startAutoPlay() {
    this.interval = setInterval(() => {
      this.nextSlide();
    }, this.autoPlayDuration);
  }

  pauseAutoPlay() {
    if (this.interval) {
      clearInterval(this.interval);
      this.interval = null;
    }
  }

  resetAutoPlay() {
    this.pauseAutoPlay();
    this.startAutoPlay();
  }
}

// ========================================
// Animation Effects
// ========================================

class AnimationEffects {
  static fadeInUp(elements) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-fadeInUp');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    elements.forEach(element => {
      observer.observe(element);
    });
  }

  static countUp(elements) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const target = parseInt(entry.target.dataset.target);
          Utils.animateNumber(entry.target, target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    elements.forEach(element => {
      observer.observe(element);
    });
  }

  static parallax(elements) {
    window.addEventListener('scroll', Utils.throttle(() => {
      const scrolled = window.pageYOffset;
      
      elements.forEach(element => {
        const rate = scrolled * -0.5;
        element.style.transform = `translateY(${rate}px)`;
      });
    }, 10));
  }
}

// ========================================
// Application Initialization
// ========================================

// Global instances
let cartManager;
let wishlistManager;
let productManager;
let searchManager;
let heroSlider;

function initApp() {
  // Initialize managers
  cartManager = new CartManager();
  wishlistManager = new WishlistManager();
  productManager = new ProductManager();
  searchManager = new SearchManager();

  // Subscribe to cart changes
  cartManager.subscribe(() => {
    cartManager.updateUI();
    renderCartItems();
  });

  // Subscribe to wishlist changes
  wishlistManager.subscribe(() => {
    wishlistManager.updateUI();
  });

  // Setup category filter options
  const categoryFilter = document.getElementById('categoryFilter');
  if (categoryFilter) {
    const categories = productManager.getCategories();
    const optionsHTML = '<option value="">All Categories</option>' + 
      categories.map(category => 
        `<option value="${category.id}">${category.name}</option>`
      ).join('');
    
    categoryFilter.innerHTML = optionsHTML;
  }

  // Render initial content
  renderCategories();
  renderProducts();

  // Initialize hero slider
  heroSlider = new HeroSlider();

  // Setup event listeners
  setupEventListeners();

  // Setup animations
  const animatedElements = document.querySelectorAll('.category-card, .product-card');
  AnimationEffects.fadeInUp(animatedElements);

  const statNumbers = document.querySelectorAll('.stat-number');
  AnimationEffects.countUp(statNumbers);

  // Update price filter
  updatePriceFilterValue();

  // Hide loading screen
  setTimeout(() => {
    const loadingScreen = document.getElementById('loadingScreen');
    if (loadingScreen) {
      loadingScreen.classList.add('hidden');
    }
  }, 1000);
}

// ========================================
// Performance Optimizations
// ========================================

// Lazy loading images
function setupLazyLoading() {
  if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          if (img.dataset.src) {
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
            imageObserver.unobserve(img);
          }
        }
      });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
      imageObserver.observe(img);
    });
  }
}

// Service Worker registration (for PWA capabilities)
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js')
      .then(registration => {
        console.log('SW registered: ', registration);
      })
      .catch(registrationError => {
        console.log('SW registration failed: ', registrationError);
      });
  });
}

// Performance monitoring
function measurePerformance() {
  window.addEventListener('load', () => {
    setTimeout(() => {
      const perfData = performance.getEntriesByType('navigation')[0];
      console.log('Page Load Time:', perfData.loadEventEnd - perfData.loadEventStart, 'ms');
      console.log('DOM Content Loaded:', perfData.domContentLoadedEventEnd - perfData.domContentLoadedEventStart, 'ms');
    }, 0);
  });
}

// ========================================
// Error Handling
// ========================================

window.addEventListener('error', (e) => {
  console.error('JavaScript Error:', e.error);
  Utils.showToast('An error occurred. Please refresh the page.', 'error');
});

window.addEventListener('unhandledrejection', (e) => {
  console.error('Unhandled Promise Rejection:', e.reason);
  Utils.showToast('An error occurred. Please try again.', 'error');
});

// ========================================
// Global Functions (for HTML onclick handlers)
// ========================================

window.scrollToSection = Utils.scrollToSection;
window.toggleWishlist = toggleWishlist;

// ========================================
// Initialize Application
// ========================================

document.addEventListener('DOMContentLoaded', () => {
  initApp();
  setupLazyLoading();
  measurePerformance();
});

// Export for module usage (if needed)
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    AppConfig,
    Utils,
    CartManager,
    WishlistManager,
    ProductManager,
    SearchManager
  };
}