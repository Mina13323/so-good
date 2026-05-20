document.addEventListener('DOMContentLoaded', () => {
  // ==========================================================================
  // 1. DYNAMIC PRELOADER LOGIC
  // ==========================================================================
  const preloader = document.getElementById('preloader');
  const progressBar = document.getElementById('preloader-progress-bar');
  const statusText = document.getElementById('preloader-status-text');

  const loadingPhrases = [
    "Baking goodness...",
    "Frying crispy shrimp...",
    "Sizzling gourmet sausages...",
    "Searing double cheeseburgers...",
    "Plating with extra love...",
    "Putting on the finishing touches..."
  ];

  let progress = 0;
  let phraseIndex = 0;

  // Change phrases periodically
  const phraseInterval = setInterval(() => {
    phraseIndex = (phraseIndex + 1) % loadingPhrases.length;
    statusText.textContent = loadingPhrases[phraseIndex];
  }, 400);

  // Simulate progress loading
  const progressInterval = setInterval(() => {
    progress += 2;
    if (progressBar) progressBar.style.width = `${progress}%`;

    if (progress >= 100) {
      clearInterval(progressInterval);
      clearInterval(phraseInterval);
      
      // Hide preloader
      if (preloader) {
        preloader.classList.add('fade-out');
        setTimeout(() => {
          preloader.style.display = 'none';
        }, 600);
      }
    }
  }, 30);


  // ==========================================================================
  // 2. PRODUCT DATABASE
  // ==========================================================================
  const productsDB = {
    'double-cheeseburger': {
      title: "Double Cheeseburger",
      category: "Burgers",
      price: 8.99,
      image: "assets/web 12.png",
      description: "Two premium juicy beef patties stacked with melted cheddar cheese, tangy pickles, onions, and our signature burger sauce in a toasted brioche bun. Restaurant-quality burgers ready in minutes.",
      cooking: {
        'air-fryer': "Cook the beef patties at 370°F (185°C) for 10-12 minutes, flipping once. Add cheese in the last minute to melt.",
        'oven': "Preheat oven to 400°F (200°C). Place patties on a baking sheet and bake for 14-16 minutes until cooked through.",
        'pan-grill': "Sear patties in a hot cast-iron skillet for 3-4 minutes per side. Press down lightly to get a perfect crispy crust."
      },
      nutrition: { calories: 540, fat: "28g", sodium: "980mg", carbs: "38g", protein: "32g" }
    },
    'cheeseburger-sliders': {
      title: "Cheeseburger Sliders",
      category: "Burgers",
      price: 11.49,
      image: "assets/web 11.png",
      description: "Perfect bite-sized premium cheeseburger sliders, packed with savory beef flavor and creamy melted cheese. Ideal for family gatherings, game days, or quick snacks.",
      cooking: {
        'air-fryer': "Air fry at 360°F (180°C) for 8 minutes. Place cheese slices on top in the final minute.",
        'oven': "Bake on a foil-lined sheet at 375°F (190°C) for 10-12 minutes. Toast slider buns for 2 minutes.",
        'pan-grill': "Cook in a frying pan on medium-high heat for 2-3 minutes per side. Serve immediately."
      },
      nutrition: { calories: 290, fat: "14g", sodium: "520mg", carbs: "24g", protein: "16g" }
    },
    'crispy-shrimp': {
      title: "Crispy Shrimp",
      category: "Seafood",
      price: 14.99,
      image: "assets/web 6.png",
      description: "Extra large, wild-caught shrimp breaded in a traditional crispy batter that fries up to an incredible golden crunch. Serve as an appetizer or build crispy shrimp tacos.",
      cooking: {
        'air-fryer': "Arrange in a single layer. Air fry at 400°F (200°C) for 8-10 minutes, shaking the basket halfway through.",
        'oven': "Preheat oven to 425°F (220°C). Bake on a wire rack for 12-15 minutes until breading is crispy and golden.",
        'pan-grill': "Deep fry in hot preheated cooking oil (375°F / 190°C) for 3-4 minutes until golden brown."
      },
      nutrition: { calories: 220, fat: "9g", sodium: "640mg", carbs: "18g", protein: "16g" }
    },
    'fish-fillet': {
      title: "Fish Fillet",
      category: "Seafood",
      price: 12.49,
      image: "assets/web 9.png",
      description: "Premium breaded white fish fillets. Crispy and flaky, made with sustainable catch, seasoned lightly with lemon juice, sea salt, and aromatic spices.",
      cooking: {
        'air-fryer': "Cook at 390°F (200°C) for 12-14 minutes, flipping the fish fillets halfway through for even crispiness.",
        'oven': "Bake at 400°F (200°C) on a baking sheet for 18-20 minutes until cooked through and crunchy.",
        'pan-grill': "Fry in a skillet with a thin layer of hot oil over medium heat for 4-5 minutes per side."
      },
      nutrition: { calories: 240, fat: "10g", sodium: "480mg", carbs: "21g", protein: "15g" }
    },
    'chicken-broast': {
      title: "Chicken Broast",
      category: "Broast & Strips",
      price: 13.99,
      image: "assets/web 8.png",
      description: "Traditional golden-fried bone-in chicken pieces, seasoned with our signature 11-spice recipe. Super juicy inside and remarkably crunchy on the outside.",
      cooking: {
        'air-fryer': "Cook at 370°F (185°C) for 20-25 minutes, flipping the chicken pieces over every 8 minutes.",
        'oven': "Bake at 400°F (200°C) on a parchment-lined pan for 30-35 minutes until internal temp reaches 165°F.",
        'pan-grill': "Deep fry in hot cooking oil at 350°F (175°C) for 12-15 minutes, maintaining constant oil temperature."
      },
      nutrition: { calories: 380, fat: "22g", sodium: "890mg", carbs: "12g", protein: "32g" }
    },
    'chicken-strips': {
      title: "Chicken Strips",
      category: "Broast & Strips",
      price: 10.99,
      image: "assets/web 13.png",
      description: "Premium tenderized chicken breast strips hand-breaded in our seasoned flour mixture. The ultimate easy-to-cook snack that kids and adults love.",
      cooking: {
        'air-fryer': "Cook in a single layer at 380°F (190°C) for 10-12 minutes. Shake the basket halfway.",
        'oven': "Bake at 400°F (200°C) for 15-18 minutes, turning the strips over once.",
        'pan-grill': "Pan fry in 1 inch of hot vegetable oil for 4-5 minutes, turning occasionally until crispy."
      },
      nutrition: { calories: 260, fat: "12g", sodium: "580mg", carbs: "15g", protein: "22g" }
    },
    'oriental-sausage': {
      title: "Oriental Sausage",
      category: "Sausages & Shawerma",
      price: 9.49,
      image: "assets/web 10.png",
      description: "Spicy and aromatic beef sausages prepared with authentic Middle Eastern herbs and spices. Juicy, delicious, and perfect for skillet recipes.",
      cooking: {
        'air-fryer': "Cook at 360°F (180°C) for 10-12 minutes, turning them once halfway through cooking.",
        'oven': "Bake at 375°F (190°C) for 15 minutes. Broil for the last 2 minutes for a charred crust.",
        'pan-grill': "Pan-sauté in a skillet with a splash of water. Cook covered for 6 minutes, then uncover to brown."
      },
      nutrition: { calories: 310, fat: "24g", sodium: "720mg", carbs: "2g", protein: "19g" }
    },
    'chicken-shawerma': {
      title: "Chicken Shawerma",
      category: "Sausages & Shawerma",
      price: 11.99,
      image: "assets/web 7.png",
      description: "Succulent shredded chicken strips marinated in garlic, cardamon, vinegar, and exotic spices. Recreate the ultimate street-food experience at home.",
      cooking: {
        'air-fryer': "Air fry at 380°F (190°C) for 10 minutes, shaking the basket twice to separate pieces.",
        'oven': "Spread thin on a baking tray. Roast at 400°F (200°C) for 12-15 minutes until edges are crispy.",
        'pan-grill': "Sauté in a hot greased frying pan on high heat for 6-8 minutes, stirring continuously."
      },
      nutrition: { calories: 280, fat: "16g", sodium: "650mg", carbs: "4g", protein: "26g" }
    }
  };


  // ==========================================================================
  // 3. SHOPPING CART STATE MANAGEMENT
  // ==========================================================================
  let cart = [];

  // Load cart from LocalStorage if it exists
  const storedCart = localStorage.getItem('sogood_cart');
  if (storedCart) {
    try {
      cart = JSON.parse(storedCart);
    } catch(e) {
      cart = [];
    }
  }

  const cartBackdrop = document.getElementById('cart-backdrop');
  const cartDrawer = document.getElementById('cart-drawer');
  const cartTriggerBadge = document.getElementById('cart-trigger-badge');
  const cartCloseBtn = document.getElementById('cart-close-btn');
  const cartItemsList = document.getElementById('cart-items-list');
  const cartSubtotal = document.getElementById('cart-subtotal');
  const cartTotal = document.getElementById('cart-total');
  const cartCountBubble = document.getElementById('cart-count-bubble');
  const cartCheckoutBtn = document.getElementById('cart-checkout-btn');

  // Toggle Cart Drawer
  function openCart() {
    cartDrawer.classList.add('active');
    cartBackdrop.classList.add('active');
  }

  function closeCart() {
    cartDrawer.classList.remove('active');
    cartBackdrop.classList.remove('active');
  }

  if (cartTriggerBadge) cartTriggerBadge.addEventListener('click', openCart);
  if (cartCloseBtn) cartCloseBtn.addEventListener('click', closeCart);
  if (cartBackdrop) cartBackdrop.addEventListener('click', closeCart);

  // Update Cart State & Elements
  function updateCart() {
    localStorage.setItem('sogood_cart', JSON.stringify(cart));
    renderCart();
  }

  function renderCart() {
    // 1. Calculate count bubble
    const totalItemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (cartCountBubble) {
      cartCountBubble.textContent = totalItemsCount;
    }

    // Bump cart trigger icon for visual feedback
    if (totalItemsCount > 0 && cartTriggerBadge) {
      cartTriggerBadge.classList.add('bump');
      setTimeout(() => cartTriggerBadge.classList.remove('bump'), 400);
    }

    // 2. Clear current list
    cartItemsList.innerHTML = '';

    if (cart.length === 0) {
      cartItemsList.innerHTML = '<div class="cart-empty-message">Your cart is empty!</div>';
      if (cartSubtotal) cartSubtotal.textContent = "$0.00";
      if (cartTotal) cartTotal.textContent = "$0.00";
      return;
    }

    // 3. Render items
    let subtotal = 0;

    cart.forEach(cartItem => {
      const product = productsDB[cartItem.id];
      if (!product) return;

      const itemTotal = product.price * cartItem.quantity;
      subtotal += itemTotal;

      const card = document.createElement('div');
      card.className = 'cart-item-card';
      card.innerHTML = `
        <img src="${product.image}" alt="${product.title}" class="cart-item-img">
        <div class="cart-item-details">
          <h4 class="cart-item-title">${product.title}</h4>
          <span class="cart-item-price">$${product.price.toFixed(2)}</span>
        </div>
        <div class="cart-item-actions">
          <div class="cart-item-stepper">
            <button class="cart-item-stepper-btn minus" data-id="${cartItem.id}">-</button>
            <span class="cart-item-stepper-val">${cartItem.quantity}</span>
            <button class="cart-item-stepper-btn plus" data-id="${cartItem.id}">+</button>
          </div>
          <button class="cart-item-remove-btn remove" data-id="${cartItem.id}" aria-label="Remove item">
            <svg viewBox="0 0 24 24"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/></svg>
          </button>
        </div>
      `;
      cartItemsList.appendChild(card);
    });

    // 4. Calculate Subtotal & Totals
    const delivery = 4.99;
    const total = subtotal + delivery;

    if (cartSubtotal) cartSubtotal.textContent = `$${subtotal.toFixed(2)}`;
    if (cartTotal) cartTotal.textContent = `$${total.toFixed(2)}`;

    // 5. Stepper listeners in cart
    const minusBtns = cartItemsList.querySelectorAll('.cart-item-stepper-btn.minus');
    const plusBtns = cartItemsList.querySelectorAll('.cart-item-stepper-btn.plus');
    const removeBtns = cartItemsList.querySelectorAll('.cart-item-remove-btn.remove');

    minusBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        const item = cart.find(x => x.id === id);
        if (item) {
          item.quantity--;
          if (item.quantity <= 0) {
            cart = cart.filter(x => x.id !== id);
          }
          updateCart();
        }
      });
    });

    plusBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        const item = cart.find(x => x.id === id);
        if (item) {
          item.quantity++;
          updateCart();
        }
      });
    });

    removeBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        cart = cart.filter(x => x.id !== id);
        updateCart();
      });
    });
  }

  // Add Item Helper
  function addToCart(productId, qty) {
    const existing = cart.find(x => x.id === productId);
    if (existing) {
      existing.quantity += qty;
    } else {
      cart.push({ id: productId, quantity: qty });
    }
    updateCart();
  }

  // Checkout Action
  if (cartCheckoutBtn) {
    cartCheckoutBtn.addEventListener('click', () => {
      if (cart.length === 0) return;

      alert("🎉 Thank you for your order! Your delicious meal is being prepared and will be delivered shortly.");
      cart = [];
      updateCart();
      closeCart();
    });
  }


  // ==========================================================================
  // 4. PRODUCT DETAILS MODAL OVERLAY LOGIC
  // ==========================================================================
  const modalBackdrop = document.getElementById('product-modal-backdrop');
  const modalContainer = document.getElementById('product-modal-container');
  const modalClose = document.getElementById('product-modal-close');

  const mImg = document.getElementById('modal-product-img');
  const mCategory = document.getElementById('modal-product-category');
  const mTitle = document.getElementById('modal-product-title');
  const mPrice = document.getElementById('modal-product-price');
  const mDesc = document.getElementById('modal-product-desc');

  const cookingBtns = document.querySelectorAll('.cooking-tab-btn');
  const cookingContents = document.querySelectorAll('.cooking-tab-content');

  const nutritionToggle = document.getElementById('nutrition-toggle');
  const nutritionPanel = document.getElementById('nutrition-panel');
  const nCalories = document.getElementById('nutr-calories');
  const nFat = document.getElementById('nutr-fat');
  const nSodium = document.getElementById('nutr-sodium');
  const nCarbs = document.getElementById('nutr-carbs');
  const nProtein = document.getElementById('nutr-protein');

  const stepperMinus = document.getElementById('stepper-minus');
  const stepperPlus = document.getElementById('stepper-plus');
  const stepperCount = document.getElementById('stepper-count');
  const modalAddToCartBtn = document.getElementById('modal-add-to-cart-btn');

  let currentModalProductId = '';
  let currentStepperQuantity = 1;

  function openProductModal(productId) {
    const product = productsDB[productId];
    if (!product) return;

    currentModalProductId = productId;
    currentStepperQuantity = 1;
    if (stepperCount) stepperCount.textContent = currentStepperQuantity;

    // Set textual details
    if (mImg) mImg.src = product.image;
    if (mImg) mImg.alt = product.title;
    if (mCategory) mCategory.textContent = product.category;
    if (mTitle) mTitle.textContent = product.title;
    if (mPrice) mPrice.textContent = `$${product.price.toFixed(2)}`;
    if (mDesc) mDesc.textContent = product.description;

    // Fill cooking tabs
    const tabAir = document.getElementById('tab-air-fryer');
    const tabOven = document.getElementById('tab-oven');
    const tabGrill = document.getElementById('tab-pan-grill');

    if (tabAir) tabAir.textContent = product.cooking['air-fryer'];
    if (tabOven) tabOven.textContent = product.cooking['oven'];
    if (tabGrill) tabGrill.textContent = product.cooking['pan-grill'];

    // Fill nutrition properties
    if (nCalories) nCalories.textContent = product.nutrition.calories;
    if (nFat) nFat.textContent = product.nutrition.fat;
    if (nSodium) nSodium.textContent = product.nutrition.sodium;
    if (nCarbs) nCarbs.textContent = product.nutrition.carbs;
    if (nProtein) nProtein.textContent = product.nutrition.protein;

    // Reset tabs state
    cookingBtns.forEach(btn => btn.classList.remove('active'));
    cookingContents.forEach(content => content.classList.remove('active'));
    
    if (cookingBtns.length > 0) cookingBtns[0].classList.add('active');
    if (cookingContents.length > 0) cookingContents[0].classList.add('active');

    // Reset nutrition trigger
    if (nutritionPanel) nutritionPanel.classList.remove('active');

    // Open animations
    if (modalBackdrop) modalBackdrop.classList.add('active');
  }

  function closeProductModal() {
    if (modalBackdrop) modalBackdrop.classList.remove('active');
  }

  // Open modal trigger bounds (Gallery & Stamp cards)
  const productCards = document.querySelectorAll('.gallery-card, .stamp-card');
  productCards.forEach(card => {
    card.addEventListener('click', () => {
      const id = card.getAttribute('data-id');
      if (id) openProductModal(id);
    });
  });

  if (modalClose) modalClose.addEventListener('click', closeProductModal);
  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', (e) => {
      if (e.target === modalBackdrop) closeProductModal();
    });
  }

  // Modal Stepper Listeners
  if (stepperMinus) {
    stepperMinus.addEventListener('click', () => {
      if (currentStepperQuantity > 1) {
        currentStepperQuantity--;
        stepperCount.textContent = currentStepperQuantity;
      }
    });
  }

  if (stepperPlus) {
    stepperPlus.addEventListener('click', () => {
      currentStepperQuantity++;
      stepperCount.textContent = currentStepperQuantity;
    });
  }

  // Modal Cart Add Button
  if (modalAddToCartBtn) {
    modalAddToCartBtn.addEventListener('click', () => {
      if (currentModalProductId) {
        addToCart(currentModalProductId, currentStepperQuantity);
        closeProductModal();
        // Wait for modal slide down, then slide in cart drawer
        setTimeout(openCart, 300);
      }
    });
  }

  // Cooking Tabs click triggers
  cookingBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const tabId = btn.getAttribute('data-tab');
      
      cookingBtns.forEach(b => b.classList.remove('active'));
      cookingContents.forEach(c => c.classList.remove('active'));

      btn.classList.add('active');
      const target = document.getElementById(`tab-${tabId}`);
      if (target) target.classList.add('active');
    });
  });

  // Nutrition Toggle
  if (nutritionToggle && nutritionPanel) {
    nutritionToggle.addEventListener('click', () => {
      nutritionPanel.classList.toggle('active');
    });
  }

  // Escape key close modal
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeProductModal();
      closeCart();
    }
  });


  // ==========================================================================
  // 5. INTERACTIVE FILTERING SYSTEM
  // ==========================================================================
  const tabButtons = document.querySelectorAll('.tab-btn');
  const galleryCards = document.querySelectorAll('.gallery-card');

  tabButtons.forEach(button => {
    button.addEventListener('click', () => {
      // 1. Toggle active buttons
      tabButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');

      // 2. Run filtering logic
      const filter = button.getAttribute('data-filter');

      galleryCards.forEach(card => {
        const category = card.getAttribute('data-category');
        
        if (filter === 'all' || category === filter) {
          card.classList.remove('item-filtered');
        } else {
          card.classList.add('item-filtered');
        }
      });
    });
  });


  // ==========================================================================
  // 6. STICKY HEADER & SCROLL TO TOP BUTTON
  // ==========================================================================
  const header = document.querySelector('.header');
  const scrollTopBtn = document.getElementById('scroll-top-btn');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section, footer');

  window.addEventListener('scroll', () => {
    const scrollPos = window.scrollY;

    // Header sticky styling
    if (scrollPos > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Scroll-to-top button visibility
    if (scrollPos > 500) {
      scrollTopBtn.classList.add('visible');
    } else {
      scrollTopBtn.classList.remove('visible');
    }

    // Active Section Menu Highlight
    let currentSectionId = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.offsetHeight;
      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        currentSectionId = section.getAttribute('id');
      }
    });

    if (currentSectionId) {
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSectionId}`) {
          link.classList.add('active');
        }
      });
    } else {
      // Fallback
      navLinks.forEach(link => link.classList.remove('active'));
      if (navLinks.length > 0) navLinks[0].classList.add('active');
    }
  });

  // Scroll to top execution
  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });


  // ==========================================================================
  // 7. MOBILE NAVIGATION DRAWER
  // ==========================================================================
  const menuToggle = document.getElementById('mobile-menu-toggle');
  const mainNav = document.getElementById('main-nav');
  
  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', () => {
      mainNav.classList.toggle('active');
      
      // Animate hamburger toggle lines
      const spans = menuToggle.querySelectorAll('span');
      if (mainNav.classList.contains('active')) {
        spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(5px, -6px)';
      } else {
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
      }
    });

    // Close menu when clicking nav links
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('active');
        const spans = menuToggle.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
      });
    });
  }


  // ==========================================================================
  // 8. INTERACTIVE 3D PARALLAX TILT EFFECT ON SIGNATURE STAMP CARDS
  // ==========================================================================
  const stampCards = document.querySelectorAll('.stamp-card');
  
  stampCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const cardRect = card.getBoundingClientRect();
      const cardWidth = cardRect.width;
      const cardHeight = cardRect.height;
      
      const mouseX = e.clientX - cardRect.left - cardWidth / 2;
      const mouseY = e.clientY - cardRect.top - cardHeight / 2;
      
      const rotateX = -(mouseY / cardHeight) * 12; // max tilt 12deg
      const rotateY = (mouseX / cardWidth) * 12;
      
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px) scale(1.03)`;
      card.style.transition = 'transform 0.05s ease-out';
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      card.style.transition = 'transform 0.5s cubic-bezier(0.25, 0.8, 0.25, 1)';
    });
  });


  // ==========================================================================
  // 9. INTERSECTION OBSERVER FOR PREMIUM SCROLL ANIMATIONS
  // ==========================================================================
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
  };

  const animObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  const animatedElements = document.querySelectorAll(
    '.about-content, .about-visual, .welcome-photo-side, .welcome-text-side, .gallery-card, .stamp-card, .location-cta-inner, .recipe-card'
  );

  animatedElements.forEach((el, index) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.8s cubic-bezier(0.25, 0.8, 0.25, 1), transform 0.8s cubic-bezier(0.25, 0.8, 0.25, 1)';
    
    if (el.classList.contains('gallery-card') || el.classList.contains('stamp-card') || el.classList.contains('recipe-card')) {
      const delay = (index % 4) * 0.12;
      el.style.transitionDelay = `${delay}s`;
    }

    animObserver.observe(el);
  });

  const styleSheet = document.createElement('style');
  styleSheet.textContent = `
    .in-view {
      opacity: 1 !important;
      transform: translateY(0) !important;
    }
  `;
  document.head.appendChild(styleSheet);


  // ==========================================================================
  // INITIALIZE APP STATE
  // ==========================================================================
  renderCart();
});
