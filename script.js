/**
 * Premium Shop - Main JavaScript File
 * Modern ES6+ E-commerce Application with PWA Support
 * Features: Performance monitoring, theme management, accessibility, and modern APIs
 */

// ========================================
// Enhanced Configuration
// ========================================

const AppConfig = {
  // API Endpoints (would connect to real backend in production)
  API: {
    PRODUCTS: '/api/products',
    CATEGORIES: '/api/categories',
    CART: '/api/cart',
    WISHLIST: '/api/wishlist',
    ANALYTICS: '/api/analytics',
    SEARCH: '/api/search'
  },
  
  // Performance Configuration
  PERFORMANCE: {
    LAZY_LOAD_THRESHOLD: '50px',
    IMAGE_QUALITY: 'auto',
    ANIMATION_REDUCED: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    THEME_PREFERENCE: window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  },
  
  // Accessibility Configuration
  ACCESSIBILITY: {
    FOCUS_VISIBLE: true,
    SKIP_LINKS: true,
    HIGH_CONTRAST: window.matchMedia('(prefers-contrast: high)').matches
  },
  
  // PWA Configuration
  PWA: {
    UPDATE_AVAILABLE: false,
    SW_PATH: '/sw.js',
    CACHE_STRATEGY: 'cache-first',
    UPDATE_POLLING: 60000 // 1 minute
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
    USER_PREFERENCES: 'premium_shop_preferences',
    RECENT_SEARCHES: 'premium_shop_searches',
    VIEWED_PRODUCTS: 'premium_shop_viewed'
  }
};

// ========================================
// Performance Monitor
// ========================================

class PerformanceMonitor {
  constructor() {
    this.metrics = {
      navigation: {},
      resources: {},
      custom: {}
    };
    this.init();
  }
  
  init() {
    // Monitor page load performance
    if ('performance' in window) {
      this.measureNavigation();
      this.monitorResources();
    }
    
    // Monitor Core Web Vitals
    this.measureCoreWebVitals();
    
    // Report performance metrics
    this.reportMetrics();
  }
  
  measureNavigation() {
    window.addEventListener('load', () => {
      const nav = performance.getEntriesByType('navigation')[0];
      if (nav) {
        this.metrics.navigation = {
          domContentLoaded: nav.domContentLoadedEventEnd - nav.domContentLoadedEventStart,
          loadComplete: nav.loadEventEnd - nav.loadEventStart,
          totalTime: nav.loadEventEnd - nav.fetchStart
        };
      }
    });
  }
  
  monitorResources() {
    const observer = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        if (entry.initiatorType === 'img') {
          this.metrics.resources.images = this.metrics.resources.images || [];
          this.metrics.resources.images.push({
            name: entry.name,
            duration: entry.duration,
            size: entry.transferSize
          });
        }
      }
    });
    
    observer.observe({ entryTypes: ['resource'] });
  }
  
  measureCoreWebVitals() {
    // Largest Contentful Paint
    new PerformanceObserver((list) => {
      const entries = list.getEntries();
      const lastEntry = entries[entries.length - 1];
      this.metrics.custom.lcp = lastEntry.startTime;
    }).observe({ entryTypes: ['largest-contentful-paint'] });
    
    // First Input Delay
    new PerformanceObserver((list) => {
      const firstInput = list.getEntries()[0];
      if (firstInput) {
        this.metrics.custom.fid = firstInput.processingStart - firstInput.startTime;
      }
    }).observe({ entryTypes: ['first-input'] });
    
    // Cumulative Layout Shift
    let clsValue = 0;
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        if (!entry.hadRecentInput) {
          clsValue += entry.value;
        }
      }
      this.metrics.custom.cls = clsValue;
    }).observe({ entryTypes: ['layout-shift'] });
  }
  
  reportMetrics() {
    setTimeout(() => {
      console.group('🔍 Performance Metrics');
      console.log('Navigation:', this.metrics.navigation);
      console.log('Resources:', this.metrics.resources);
      console.log('Core Web Vitals:', this.metrics.custom);
      console.groupEnd();
      
      // Send to analytics if available
      if (navigator.sendBeacon) {
        navigator.sendBeacon('/api/analytics', JSON.stringify({
          metrics: this.metrics,
          userAgent: navigator.userAgent,
          timestamp: Date.now()
        }));
      }
    }, 3000);
  }
}

// ========================================
// Theme Manager
// ========================================

class ThemeManager {
  constructor() {
    this.currentTheme = this.getStoredTheme();
    this.systemTheme = this.getSystemTheme();
    this.init();
  }
  
  init() {
    this.applyTheme(this.currentTheme);
    this.setupThemeListeners();
    this.createThemeToggle();
  }
  
  getStoredTheme() {
    return StorageManager.get(AppConfig.STORAGE.THEME, 'auto');
  }
  
  getSystemTheme() {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  
  getEffectiveTheme() {
    if (this.currentTheme === 'auto') {
      return this.systemTheme;
    }
    return this.currentTheme;
  }
  
  applyTheme(theme) {
    const effectiveTheme = theme === 'auto' ? this.getSystemTheme() : theme;
    document.documentElement.setAttribute('data-theme', effectiveTheme);
    
    // Update meta theme-color
    const metaThemeColor = document.querySelector('meta[name="theme-color"]');
    if (metaThemeColor) {
      metaThemeColor.content = effectiveTheme === 'dark' ? '#1a1a1a' : '#123428';
    }
    
    this.currentTheme = theme;
    StorageManager.set(AppConfig.STORAGE.THEME, theme);
    this.updateThemeToggle(effectiveTheme);
  }
  
  setupThemeListeners() {
    // Listen for system theme changes
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
      this.systemTheme = e.matches ? 'dark' : 'light';
      if (this.currentTheme === 'auto') {
        this.applyTheme('auto');
      }
    });
    
    // Listen for theme changes
    window.addEventListener('themeChange', (e) => {
      this.applyTheme(e.detail.theme);
    });
  }
  
  createThemeToggle() {
    const themeToggle = document.createElement('button');
    themeToggle.className = 'theme-toggle';
    themeToggle.setAttribute('aria-label', 'Toggle theme');
    themeToggle.innerHTML = `
      <ion-icon name="moon"></ion-icon>
      <ion-icon name="sunny" class="hidden"></ion-icon>
    `;
    themeToggle.addEventListener('click', () => this.toggleTheme());
    
    // Add to header actions
    const headerActions = document.querySelector('.header-actions');
    if (headerActions) {
      headerActions.appendChild(themeToggle);
    }
  }
  
  updateThemeToggle(theme) {
    const themeToggle = document.querySelector('.theme-toggle');
    if (themeToggle) {
      const moonIcon = themeToggle.querySelector('ion-icon[name="moon"]');
      const sunIcon = themeToggle.querySelector('ion-icon[name="sunny"]');
      
      if (theme === 'dark') {
        moonIcon?.classList.add('hidden');
        sunIcon?.classList.remove('hidden');
      } else {
        moonIcon?.classList.remove('hidden');
        sunIcon?.classList.add('hidden');
      }
    }
  }
  
  toggleTheme() {
    const themes = ['light', 'dark', 'auto'];
    const currentIndex = themes.indexOf(this.currentTheme);
    const nextIndex = (currentIndex + 1) % themes.length;
    const newTheme = themes[nextIndex];
    
    Utils.showToast(`Theme changed to ${newTheme}`, 'info');
    window.dispatchEvent(new CustomEvent('themeChange', { detail: { theme: newTheme } }));
  }
}

// ========================================
// PWA Manager
// ========================================

class PWAManager {
  constructor() {
    this.swRegistration = null;
    this.updateAvailable = false;
    this.init();
  }
  
  async init() {
    if ('serviceWorker' in navigator) {
      await this.registerServiceWorker();
      this.setupUpdateHandling();
    }
    
    if (this.isStandalone()) {
      console.log('App is running in standalone mode');
      this.hideInstallBanner();
    } else {
      this.setupInstallPrompt();
    }
  }
  
  async registerServiceWorker() {
    try {
      this.swRegistration = await navigator.serviceWorker.register(AppConfig.PWA.SW_PATH);
      console.log('Service Worker registered successfully');
      
      this.swRegistration.addEventListener('updatefound', () => {
        const newWorker = this.swRegistration.installing;
        newWorker.addEventListener('statechange', () => {
          if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
            this.updateAvailable = true;
            this.showUpdateNotification();
          }
        });
      });
    } catch (error) {
      console.error('Service Worker registration failed:', error);
    }
  }
  
  setupUpdateHandling() {
    navigator.serviceWorker.addEventListener('message', (event) => {
      if (event.data && event.data.type === 'UPDATE_AVAILABLE') {
        this.updateAvailable = true;
        this.showUpdateNotification();
      }
    });
  }
  
  showUpdateNotification() {
    const toast = this.createUpdateToast();
    document.body.appendChild(toast);
    
    setTimeout(() => toast.classList.add('show'), 100);
    
    // Auto-hide after 10 seconds
    setTimeout(() => this.hideUpdateToast(), 10000);
  }
  
  createUpdateToast() {
    const toast = document.createElement('div');
    toast.className = 'update-toast';
    toast.innerHTML = `
      <div class="update-content">
        <ion-icon name="cloud-download"></ion-icon>
        <span>New version available!</span>
        <div class="update-actions">
          <button class="btn btn-sm btn-primary" id="updateBtn">Update</button>
          <button class="btn btn-sm btn-outline" id="dismissBtn">Later</button>
        </div>
      </div>
    `;
    
    toast.querySelector('#updateBtn').addEventListener('click', () => {
      this.updateApp();
    });
    
    toast.querySelector('#dismissBtn').addEventListener('click', () => {
      this.hideUpdateToast();
    });
    
    return toast;
  }
  
  hideUpdateToast() {
    const toast = document.querySelector('.update-toast');
    if (toast) {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 300);
    }
  }
  
  updateApp() {
    if (this.swRegistration && this.swRegistration.waiting) {
      this.swRegistration.waiting.postMessage({ type: 'SKIP_WAITING' });
      window.location.reload();
    }
  }
  
  isStandalone() {
    return window.matchMedia('(display-mode: standalone)').matches || 
           window.navigator.standalone === true;
  }
  
  hideInstallBanner() {
    // Hide any install prompts
    const banner = document.querySelector('.install-banner');
    if (banner) banner.style.display = 'none';
  }
  
  setupInstallPrompt() {
    let deferredPrompt;
    
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredPrompt = e;
      this.showInstallPrompt();
    });
    
    window.addEventListener('appinstalled', () => {
      console.log('App was installed');
      Utils.showToast('App installed successfully!', 'success');
    });
  }
  
  showInstallPrompt() {
    // Create a custom install prompt if needed
    // This is a simplified version - you could create a more elaborate UI
    if (deferredPrompt) {
      deferredPrompt.prompt();
      deferredPrompt.userChoice.then((choiceResult) => {
        if (choiceResult.outcome === 'accepted') {
          console.log('User accepted the install prompt');
        }
        deferredPrompt = null;
      });
    }
  }
}

// ========================================
// Accessibility Manager
// ========================================

class AccessibilityManager {
  constructor() {
    this.focusVisible = AppConfig.ACCESSIBILITY.FOCUS_VISIBLE;
    this.setupAccessibility();
  }
  
  setupAccessibility() {
    this.setupKeyboardNavigation();
    this.setupFocusManagement();
    this.setupReducedMotion();
    this.setupHighContrast();
    this.announcePageChanges();
  }
  
  setupKeyboardNavigation() {
    // Add keyboard navigation support
    document.addEventListener('keydown', (e) => {
      // Alt + number keys for navigation
      if (e.altKey) {
        switch (e.key) {
          case '1':
            e.preventDefault();
            this.focusElement('.nav-link[data-page="home"]');
            break;
          case '2':
            e.preventDefault();
            this.focusElement('.nav-link[data-page="products"]');
            break;
          case '3':
            e.preventDefault();
            this.focusElement('.nav-link[data-page="categories"]');
            break;
          case '4':
            e.preventDefault();
            this.focusElement('.search-input');
            break;
          case '5':
            e.preventDefault();
            this.focusElement('.cart-btn');
            break;
        }
      }
      
      // Escape key handling
      if (e.key === 'Escape') {
        this.closeModals();
      }
    });
  }
  
  setupFocusManagement() {
    // Improve focus visibility
    if (this.focusVisible) {
      document.body.classList.add('focus-visible-enhanced');
    }
    
    // Skip link functionality
    const skipLink = document.querySelector('.skip-link');
    if (skipLink) {
      skipLink.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.querySelector(skipLink.getAttribute('href'));
        if (target) {
          target.focus();
          target.scrollIntoView({ behavior: 'smooth' });
        }
      });
    }
  }
  
  setupReducedMotion() {
    if (AppConfig.PERFORMANCE.ANIMATION_REDUCED) {
      document.body.classList.add('reduced-motion');
    }
  }
  
  setupHighContrast() {
    if (AppConfig.ACCESSIBILITY.HIGH_CONTRAST) {
      document.body.classList.add('high-contrast');
    }
  }
  
  announcePageChanges() {
    // Create live region for dynamic content announcements
    const liveRegion = document.createElement('div');
    liveRegion.setAttribute('aria-live', 'polite');
    liveRegion.setAttribute('aria-atomic', 'true');
    liveRegion.className = 'sr-only';
    liveRegion.id = 'live-region';
    document.body.appendChild(liveRegion);
  }
  
  announce(message, priority = 'polite') {
    const liveRegion = document.getElementById('live-region');
    if (liveRegion) {
      liveRegion.setAttribute('aria-live', priority);
      liveRegion.textContent = message;
      
      // Clear after announcement
      setTimeout(() => {
        liveRegion.textContent = '';
      }, 1000);
    }
  }
  
  focusElement(selector) {
    const element = document.querySelector(selector);
    if (element) {
      element.focus();
      element.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }
  
  closeModals() {
    // Close any open modals
    const modals = document.querySelectorAll('.modal.show, .cart-sidebar.open, .wishlist-modal.show');
    modals.forEach(modal => {
      modal.classList.remove('show', 'open');
    });
  }
}

// ========================================
// Advanced Image Manager with Intersection Observer
// ========================================

class ImageManager {
  constructor() {
    this.observer = null;
    this.init();
  }
  
  init() {
    this.setupIntersectionObserver();
    this.lazyLoadImages();
  }
  
  setupIntersectionObserver() {
    const options = {
      root: null,
      rootMargin: AppConfig.PERFORMANCE.LAZY_LOAD_THRESHOLD,
      threshold: 0.1
    };
    
    this.observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          this.loadImage(entry.target);
          this.observer.unobserve(entry.target);
        }
      });
    }, options);
  }
  
  lazyLoadImages() {
    const images = document.querySelectorAll('img[data-src]');
    images.forEach(img => {
      this.observer.observe(img);
    });
  }
  
  loadImage(img) {
    const src = img.getAttribute('data-src');
    if (src) {
      img.setAttribute('src', src);
      img.removeAttribute('data-src');
      img.classList.add('loaded');
    }
    
    // Handle srcset for responsive images
    const srcset = img.getAttribute('data-srcset');
    if (srcset) {
      img.setAttribute('srcset', srcset);
      img.removeAttribute('data-srcset');
    }
  }
  
  preloadImages(urls) {
    urls.forEach(url => {
      const img = new Image();
      img.src = url;
    });
  }
}

// ========================================
// Enhanced Search with Debouncing and Suggestions
// ========================================

class SearchManager {
  constructor() {
    this.searchInput = document.getElementById('searchInput');
    this.searchSuggestions = document.getElementById('searchSuggestions');
    this.recentSearches = StorageManager.get(AppConfig.STORAGE.RECENT_SEARCHES, []);
    this.debouncedSearch = Utils.debounce(this.performSearch.bind(this), 300);
    this.init();
  }
  
  init() {
    this.setupEventListeners();
    this.showRecentSearches();
  }
  
  setupEventListeners() {
    this.searchInput?.addEventListener('input', (e) => {
      const query = e.target.value.trim();
      if (query.length > 0) {
        this.debouncedSearch(query);
      } else {
        this.hideSuggestions();
        this.showRecentSearches();
      }
    });
    
    this.searchInput?.addEventListener('focus', () => {
      if (this.searchInput.value.trim().length === 0) {
        this.showRecentSearches();
      }
    });
    
    // Handle search form submission
    const searchForm = this.searchInput?.closest('form');
    if (searchForm) {
      searchForm.addEventListener('submit', (e) => {
        e.preventDefault();
        this.handleSearchSubmission(this.searchInput.value.trim());
      });
    }
  }
  
  async performSearch(query) {
    try {
      // Mock search - in production, this would call an API
      const suggestions = this.generateSuggestions(query);
      this.displaySuggestions(suggestions);
    } catch (error) {
      console.error('Search error:', error);
    }
  }
  
  generateSuggestions(query) {
    const lowerQuery = query.toLowerCase();
    const allSuggestions = [
      ...Products.map(p => p.name),
      ...Products.map(p => p.brand),
      ...Products.map(p => p.category),
      ...Products.flatMap(p => p.tags)
    ];
    
    const filtered = allSuggestions
      .filter(item => item.toLowerCase().includes(lowerQuery))
      .slice(0, 8);
    
    return [...new Set(filtered)]; // Remove duplicates
  }
  
  displaySuggestions(suggestions) {
    if (suggestions.length === 0) {
      this.hideSuggestions();
      return;
    }
    
    const suggestionsHTML = suggestions.map(suggestion => `
      <div class="search-suggestion" data-suggestion="${suggestion}">
        <ion-icon name="search"></ion-icon>
        <span>${this.highlightMatch(suggestion)}</span>
      </div>
    `).join('');
    
    this.searchSuggestions.innerHTML = suggestionsHTML;
    this.searchSuggestions.classList.add('show');
    
    // Add click handlers
    this.searchSuggestions.querySelectorAll('.search-suggestion').forEach(suggestion => {
      suggestion.addEventListener('click', (e) => {
        const suggestionText = e.currentTarget.dataset.suggestion;
        this.searchInput.value = suggestionText;
        this.handleSearchSubmission(suggestionText);
      });
    });
  }
  
  highlightMatch(text) {
    const query = this.searchInput.value.trim();
    if (!query) return text;
    
    const regex = new RegExp(`(${query})`, 'gi');
    return text.replace(regex, '<strong>$1</strong>');
  }
  
  showRecentSearches() {
    if (this.recentSearches.length === 0) return;
    
    const recentHTML = this.recentSearches.slice(-5).reverse().map(search => `
      <div class="search-suggestion recent-search" data-suggestion="${search}">
        <ion-icon name="time"></ion-icon>
        <span>${search}</span>
        <button class="remove-search" data-remove="${search}">
          <ion-icon name="close"></ion-icon>
        </button>
      </div>
    `).join('');
    
    const recentContainer = document.createElement('div');
    recentContainer.className = 'recent-searches';
    recentContainer.innerHTML = `
      <div class="recent-searches-header">
        <span>Recent Searches</span>
        <button class="clear-recent" id="clearRecent">Clear All</button>
      </div>
      ${recentHTML}
    `;
    
    this.searchSuggestions.innerHTML = '';
    this.searchSuggestions.appendChild(recentContainer);
    this.searchSuggestions.classList.add('show');
    
    // Event handlers for recent searches
    this.setupRecentSearchHandlers();
  }
  
  setupRecentSearchHandlers() {
    // Recent search clicks
    this.searchSuggestions.querySelectorAll('.recent-search[data-suggestion]').forEach(item => {
      item.addEventListener('click', (e) => {
        const search = e.currentTarget.dataset.suggestion;
        this.searchInput.value = search;
        this.handleSearchSubmission(search);
      });
    });
    
    // Remove individual searches
    this.searchSuggestions.querySelectorAll('.remove-search').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const search = e.currentTarget.dataset.remove;
        this.removeRecentSearch(search);
      });
    });
    
    // Clear all recent searches
    const clearBtn = this.searchSuggestions.querySelector('#clearRecent');
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        this.clearRecentSearches();
      });
    }
  }
  
  handleSearchSubmission(query) {
    if (!query) return;
    
    // Add to recent searches
    this.addToRecentSearches(query);
    
    // Hide suggestions
    this.hideSuggestions();
    
    // Announce search to accessibility manager
    accessibilityManager?.announce(`Searching for ${query}`, 'assertive');
    
    // Perform the actual search
    this.executeSearch(query);
  }
  
  executeSearch(query) {
    // Filter products based on search query
    const filteredProducts = Products.filter(product => 
      product.name.toLowerCase().includes(query.toLowerCase()) ||
      product.brand.toLowerCase().includes(query.toLowerCase()) ||
      product.category.toLowerCase().includes(query.toLowerCase()) ||
      product.tags.some(tag => tag.toLowerCase().includes(query.toLowerCase()))
    );
    
    // Update products display
    productManager.displayProducts(filteredProducts);
    
    // Scroll to products section
    Utils.scrollToSection('products');
    
    // Update search count announcement
    const count = filteredProducts.length;
    accessibilityManager?.announce(`Found ${count} product${count !== 1 ? 's' : ''} for ${query}`, 'polite');
  }
  
  addToRecentSearches(query) {
    this.recentSearches = this.recentSearches.filter(s => s !== query);
    this.recentSearches.push(query);
    
    // Keep only last 10 searches
    if (this.recentSearches.length > 10) {
      this.recentSearches = this.recentSearches.slice(-10);
    }
    
    StorageManager.set(AppConfig.STORAGE.RECENT_SEARCHES, this.recentSearches);
  }
  
  removeRecentSearch(query) {
    this.recentSearches = this.recentSearches.filter(s => s !== query);
    StorageManager.set(AppConfig.STORAGE.RECENT_SEARCHES, this.recentSearches);
    this.showRecentSearches();
  }
  
  clearRecentSearches() {
    this.recentSearches = [];
    StorageManager.set(AppConfig.STORAGE.RECENT_SEARCHES, this.recentSearches);
    this.hideSuggestions();
  }
  
  hideSuggestions() {
    this.searchSuggestions.classList.remove('show');
  }
}

// ========================================
// Advanced Product Manager
// ========================================

class ProductManager {
  constructor() {
    this.allProducts = [...Products];
    this.displayedProducts = [];
    this.currentFilters = {
      category: '',
      sort: 'name',
      maxPrice: 1000,
      search: ''
    };
    this.pagination = {
      currentPage: 1,
      itemsPerPage: AppConfig.PAGINATION.PRODUCTS_PER_PAGE,
      totalItems: 0
    };
    this.init();
  }
  
  init() {
    this.displayProducts(this.allProducts);
    this.setupEventListeners();
    this.trackViewedProducts();
  }
  
  setupEventListeners() {
    // Filter listeners
    const categoryFilter = document.getElementById('categoryFilter');
    const sortFilter = document.getElementById('sortFilter');
    const priceFilter = document.getElementById('priceFilter');
    const priceValue = document.getElementById('priceValue');
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    
    categoryFilter?.addEventListener('change', (e) => {
      this.currentFilters.category = e.target.value;
      this.applyFilters();
    });
    
    sortFilter?.addEventListener('change', (e) => {
      this.currentFilters.sort = e.target.value;
      this.applyFilters();
    });
    
    priceFilter?.addEventListener('input', (e) => {
      const value = parseInt(e.target.value);
      this.currentFilters.maxPrice = value;
      priceValue.textContent = `${value}`;
      this.applyFilters();
    });
    
    loadMoreBtn?.addEventListener('click', () => {
      this.loadMoreProducts();
    });
  }
  
  displayProducts(products) {
    this.displayedProducts = products;
    this.pagination.totalItems = products.length;
    this.renderProducts();
    this.updateLoadMoreButton();
  }
  
  renderProducts() {
    const productsGrid = document.getElementById('productsGrid');
    if (!productsGrid) return;
    
    const startIndex = 0;
    const endIndex = this.pagination.currentPage * this.pagination.itemsPerPage;
    const productsToShow = this.displayedProducts.slice(startIndex, endIndex);
    
    const productsHTML = productsToShow.map(product => this.createProductCard(product)).join('');
    
    productsGrid.innerHTML = productsHTML;
    
    // Initialize lazy loading for new images
    imageManager.lazyLoadImages();
    
    // Update pagination info
    this.updatePaginationInfo();
  }
  
  createProductCard(product) {
    const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
    const isInWishlist = wishlistManager?.isInWishlist(product.id);
    
    return `
      <div class="product-card" data-product-id="${product.id}">
        <div class="product-image">
          <img src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjMwMCIgdmlld0JveD0iMCAwIDMwMCAzMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIiBmaWxsPSIjZjVmNWY1Ii8+CjxwYXRoIGQ9Ik0xMjUgMTI1SDE3NVYxNzVIMTI1VjEyNVoiIGZpbGw9IiNlNmU2ZTciLz4KPC9zdmc+" 
               data-src="${product.image}" 
               alt="${product.name}"
               loading="lazy">
          
          ${product.isFeatured ? '<div class="product-badge featured">Featured</div>' : ''}
          ${discount > 0 ? `<div class="product-badge discount">-${discount}%</div>` : ''}
          ${!product.inStock ? '<div class="product-badge out-of-stock">Out of Stock</div>' : ''}
          
          <div class="product-actions">
            <button class="action-btn quick-view" data-product-id="${product.id}" aria-label="Quick view">
              <ion-icon name="eye"></ion-icon>
            </button>
            <button class="action-btn wishlist-toggle ${isInWishlist ? 'active' : ''}" 
                    data-product-id="${product.id}" 
                    aria-label="Add to wishlist">
              <ion-icon name="${isInWishlist ? 'heart' : 'heart-empty'}"></ion-icon>
            </button>
          </div>
        </div>
        
        <div class="product-info">
          <div class="product-category">${product.brand}</div>
          <h3 class="product-name">${product.name}</h3>
          
          <div class="product-rating">
            ${Utils.generateStars(product.rating)}
            <span class="rating-count">(${product.reviewCount})</span>
          </div>
          
          <div class="product-price">
            <span class="current-price">${Utils.formatPrice(product.price)}</span>
            ${product.originalPrice > product.price ? 
              `<span class="original-price">${Utils.formatPrice(product.originalPrice)}</span>` : ''}
          </div>
          
          ${product.features.length > 0 ? `
            <div class="product-features">
              ${product.features.slice(0, 2).map(feature => 
                `<span class="feature-tag">${feature}</span>`
              ).join('')}
            </div>
          ` : ''}
          
          <div class="product-stock-info">
            ${product.stockCount <= 5 && product.inStock ? 
              `<span class="low-stock">Only ${product.stockCount} left!</span>` : 
              product.inStock ? '<span class="in-stock">In Stock</span>' : 
              '<span class="out-of-stock-text">Out of Stock</span>'
            }
          </div>
          
          <button class="btn btn-primary add-to-cart" 
                  data-product-id="${product.id}"
                  ${!product.inStock ? 'disabled' : ''}>
            <ion-icon name="cart"></ion-icon>
            ${product.inStock ? 'Add to Cart' : 'Out of Stock'}
          </button>
        </div>
      </div>
    `;
  }
  
  applyFilters() {
    let filtered = [...this.allProducts];
    
    // Category filter
    if (this.currentFilters.category) {
      filtered = filtered.filter(product => product.category === this.currentFilters.category);
    }
    
    // Price filter
    filtered = filtered.filter(product => product.price <= this.currentFilters.maxPrice);
    
    // Search filter
    if (this.currentFilters.search) {
      const query = this.currentFilters.search.toLowerCase();
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(query) ||
        product.brand.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query) ||
        product.tags.some(tag => tag.toLowerCase().includes(query))
      );
    }
    
    // Sort
    filtered.sort((a, b) => {
      switch (this.currentFilters.sort) {
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        case 'rating':
          return b.rating - a.rating;
        case 'name':
        default:
          return a.name.localeCompare(b.name);
      }
    });
    
    this.displayProducts(filtered);
    
    // Announce filter results
    accessibilityManager?.announce(
      `Showing ${filtered.length} product${filtered.length !== 1 ? 's' : ''}`, 
      'polite'
    );
  }
  
  loadMoreProducts() {
    this.pagination.currentPage++;
    this.renderProducts();
    this.updateLoadMoreButton();
  }
  
  updateLoadMoreButton() {
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    if (!loadMoreBtn) return;
    
    const maxItems = this.pagination.currentPage * this.pagination.itemsPerPage;
    if (maxItems >= this.pagination.totalItems) {
      loadMoreBtn.style.display = 'none';
    } else {
      loadMoreBtn.style.display = 'block';
      const remaining = this.pagination.totalItems - maxItems;
      loadMoreBtn.innerHTML = `
        Load More Products
        <ion-icon name="add"></ion-icon>
        <span class="remaining-count">(${remaining} more)</span>
      `;
    }
  }
  
  updatePaginationInfo() {
    const infoElement = document.querySelector('.pagination-info');
    if (infoElement) {
      const showing = Math.min(
        this.pagination.currentPage * this.pagination.itemsPerPage,
        this.pagination.totalItems
      );
      infoElement.textContent = `Showing ${showing} of ${this.pagination.totalItems} products`;
    }
  }
  
  trackViewedProducts() {
    const productCards = document.querySelectorAll('.product-card');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const productId = parseInt(entry.target.dataset.productId);
          this.recordProductView(productId);
        }
      });
    }, { threshold: 0.5 });
    
    productCards.forEach(card => observer.observe(card));
  }
  
  recordProductView(productId) {
    const viewedProducts = StorageManager.get(AppConfig.STORAGE.VIEWED_PRODUCTS, []);
    
    // Remove if already exists (move to end)
    const filtered = viewedProducts.filter(id => id !== productId);
    filtered.push(productId);
    
    // Keep only last 20 viewed products
    const limited = filtered.slice(-20);
    
    StorageManager.set(AppConfig.STORAGE.VIEWED_PRODUCTS, limited);
  }
  
  getRecommendations(productId) {
    const currentProduct = this.allProducts.find(p => p.id === productId);
    if (!currentProduct) return [];
    
    // Simple recommendation based on category and tags
    return this.allProducts
      .filter(product => 
        product.id !== productId && 
        (product.category === currentProduct.category || 
         product.tags.some(tag => currentProduct.tags.includes(tag)))
      )
      .sort((a, b) => b.rating - a.rating)
      .slice(0, 4);
  }
}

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

// ========================================
// Application Initialization
// ========================================

let performanceMonitor;
let themeManager;
let pwaManager;
let accessibilityManager;
let imageManager;
let searchManager;
let productManager;
let cartManager;
let wishlistManager;

function initApp() {
  // Hide loading screen after a brief delay
  setTimeout(() => {
    const loadingScreen = document.getElementById('loadingScreen');
    if (loadingScreen) {
      loadingScreen.classList.add('hidden');
    }
  }, 1500);
  
  // Initialize managers in order
  performanceMonitor = new PerformanceMonitor();
  themeManager = new ThemeManager();
  accessibilityManager = new AccessibilityManager();
  imageManager = new ImageManager();
  searchManager = new SearchManager();
  productManager = new ProductManager();
  cartManager = new CartManager();
  wishlistManager = new WishlistManager();
  pwaManager = new PWAManager();
  
  // Setup global event listeners
  setupGlobalEventListeners();
  
  // Initialize hero slider
  initializeHeroSlider();
  
  // Initialize categories
  initializeCategories();
  
  // Initialize filters
  initializeFilters();
  
  // Initialize cart and wishlist from storage
  cartManager.loadFromStorage();
  wishlistManager.loadFromStorage();
  
  // Update UI
  cartManager.updateUI();
  wishlistManager.updateUI();
  
  console.log('🚀 Premium Shop Application Initialized');
}

// Global event listeners
function setupGlobalEventListeners() {
  // Handle window resize with debouncing
  window.addEventListener('resize', Utils.debounce(() => {
    // Recalculate layouts if needed
    if (window.innerWidth > 768) {
      const mobileMenu = document.getElementById('mobileMenu');
      if (mobileMenu) mobileMenu.classList.remove('open');
    }
  }, 250));
  
  // Handle scroll events for header
  let lastScrollTop = 0;
  const header = document.querySelector('.header');
  
  window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > lastScrollTop && scrollTop > 100) {
      // Scrolling down
      header?.classList.add('header-hidden');
    } else {
      // Scrolling up
      header?.classList.remove('header-hidden');
    }
    
    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
  });
  
  // Handle online/offline events
  window.addEventListener('online', () => {
    Utils.showToast('Connection restored', 'success');
  });
  
  window.addEventListener('offline', () => {
    Utils.showToast('You are offline. Some features may not work.', 'warning');
  });
}

// Initialize hero slider
function initializeHeroSlider() {
  const slider = document.querySelector('.hero-slider');
  const slides = slider?.querySelectorAll('.hero-slide');
  const dotsContainer = document.getElementById('heroDots');
  const prevBtn = document.getElementById('heroPrev');
  const nextBtn = document.getElementById('heroNext');
  
  if (!slides || slides.length === 0) return;
  
  let currentSlide = 0;
  const totalSlides = slides.length;
  
  // Create dots
  if (dotsContainer) {
    dotsContainer.innerHTML = Array.from({ length: totalSlides }, (_, i) => 
      `<button class="hero-dot ${i === 0 ? 'active' : ''}" data-slide="${i}" aria-label="Go to slide ${i + 1}"></button>`
    ).join('');
  }
  
  // Auto-play slider
  setInterval(() => {
    currentSlide = (currentSlide + 1) % totalSlides;
    updateSlider();
  }, 5000);
  
  // Dot navigation
  dotsContainer?.addEventListener('click', (e) => {
    const dot = e.target.closest('.hero-dot');
    if (dot) {
      currentSlide = parseInt(dot.dataset.slide);
      updateSlider();
    }
  });
  
  // Arrow navigation
  prevBtn?.addEventListener('click', () => {
    currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
    updateSlider();
  });
  
  nextBtn?.addEventListener('click', () => {
    currentSlide = (currentSlide + 1) % totalSlides;
    updateSlider();
  });
  
  // Keyboard navigation
  slider?.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
      currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
      updateSlider();
    } else if (e.key === 'ArrowRight') {
      currentSlide = (currentSlide + 1) % totalSlides;
      updateSlider();
    }
  });
  
  function updateSlider() {
    slides.forEach((slide, index) => {
      slide.classList.toggle('active', index === currentSlide);
    });
    
    // Update dots
    const dots = dotsContainer?.querySelectorAll('.hero-dot');
    dots?.forEach((dot, index) => {
      dot.classList.toggle('active', index === currentSlide);
    });
  }
}

// Initialize categories
function initializeCategories() {
  const categoriesGrid = document.getElementById('categoriesGrid');
  if (!categoriesGrid) return;
  
  const categoriesHTML = Categories.map(category => `
    <div class="category-card" data-category="${category.id}">
      <div class="category-image">
        <img src="${category.image}" alt="${category.name}" loading="lazy">
      </div>
      <div class="category-info">
        <h3 class="category-name">${category.name}</h3>
        <button class="btn btn-outline category-btn" data-category="${category.id}">
          Shop Now
          <ion-icon name="arrow-forward"></ion-icon>
        </button>
      </div>
    </div>
  `).join('');
  
  categoriesGrid.innerHTML = categoriesHTML;
  
  // Category click handlers
  categoriesGrid.addEventListener('click', (e) => {
    const categoryCard = e.target.closest('.category-card');
    const categoryBtn = e.target.closest('.category-btn');
    
    if (categoryCard || categoryBtn) {
      const categoryId = categoryCard?.dataset.category || categoryBtn?.dataset.category;
      if (categoryId) {
        filterByCategory(categoryId);
      }
    }
  });
}

// Filter products by category
function filterByCategory(categoryId) {
  // Update category filter
  const categoryFilter = document.getElementById('categoryFilter');
  if (categoryFilter) {
    categoryFilter.value = categoryId;
  }
  
  // Apply filters
  if (productManager) {
    productManager.currentFilters.category = categoryId;
    productManager.applyFilters();
  }
  
  // Scroll to products section
  Utils.scrollToSection('products');
  
  // Announce to screen readers
  accessibilityManager?.announce(`Showing ${categoryId} products`, 'polite');
}

// Initialize filters
function initializeFilters() {
  const categoryFilter = document.getElementById('categoryFilter');
  const sortFilter = document.getElementById('sortFilter');
  const priceFilter = document.getElementById('priceFilter');
  const priceValue = document.getElementById('priceValue');
  
  // Populate category filter
  if (categoryFilter) {
    const categoriesHTML = Categories.map(category => 
      `<option value="${category.id}">${category.name}</option>`
    ).join('');
    categoryFilter.innerHTML = '<option value="">All Categories</option>' + categoriesHTML;
  }
  
  // Initialize price filter
  if (priceFilter && priceValue) {
    priceFilter.max = Math.max(...Products.map(p => p.price)).toString();
    priceValue.textContent = Utils.formatPrice(parseInt(priceFilter.value));
  }
}

// Performance measurement
function measurePerformance() {
  if ('performance' in window) {
    const perfData = performance.getEntriesByType('navigation')[0];
    console.log('📊 Performance Data:', {
      DOMContentLoaded: Math.round(perfData.domContentLoadedEventEnd - perfData.domContentLoadedEventStart),
      LoadComplete: Math.round(perfData.loadEventEnd - perfData.loadEventStart),
      TotalTime: Math.round(perfData.loadEventEnd - perfData.fetchStart)
    });
  }
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}

// Global scroll function for buttons
window.scrollToSection = Utils.scrollToSection;

// Export for module usage (if needed)
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    AppConfig,
    Utils,
    CartManager,
    WishlistManager,
    ProductManager,
    SearchManager,
    ImageManager,
    ThemeManager,
    PWAManager,
    AccessibilityManager,
    PerformanceMonitor
  };
}