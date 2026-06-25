/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Phone, 
  Check, 
  MapPin, 
  Clock, 
  Star, 
  ArrowRight, 
  Menu as MenuIcon, 
  X, 
  MessageSquare, 
  ShoppingBag, 
  Plus, 
  Minus, 
  Send, 
  ShieldCheck, 
  Utensils, 
  Info, 
  ExternalLink,
  ChevronRight,
  Sparkles,
  Award,
  Users,
  Moon,
  Trash2,
  Truck,
  RefreshCw,
  Play
} from 'lucide-react';
import { MenuItem, CartItem, PriceOptions, TrackingOrder, TrackingStatus } from './types';
import { MENU_ITEMS, MENU_CATEGORIES, GALLERY_IMAGES } from './data';
import bistroLogo from './assets/images/dera_bistro_logo_1782386109142.jpg';

export default function App() {
  // Mobile navigation drawer state
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // Interactive Cart / Basket State
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  
  // Order checkout modal state
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [checkoutName, setCheckoutName] = useState('');
  const [checkoutPhone, setCheckoutPhone] = useState('');
  const [deliveryType, setDeliveryType] = useState<'Delivery' | 'Pickup'>('Delivery');
  const [checkoutAddress, setCheckoutAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'Cash on Delivery' | 'EasyPaisa' | 'JazzCash' | 'Bank Transfer'>('Cash on Delivery');
  const [orderNotes, setOrderNotes] = useState('');
  
  // Order status success simulation
  const [isOrderSubmitted, setIsOrderSubmitted] = useState(false);
  const [lastOrderDetails, setLastOrderDetails] = useState<string>('');

  // Order Tracking States
  const [trackingOrder, setTrackingOrder] = useState<TrackingOrder | null>(null);
  const [trackingStatus, setTrackingStatus] = useState<TrackingStatus>('placed');
  const [trackingTimeRemaining, setTrackingTimeRemaining] = useState<number>(35);
  const [isTrackingOpen, setIsTrackingOpen] = useState(false);
  const [isAutoProgress, setIsAutoProgress] = useState(true);

  // Auto progress simulator for Tracking
  useEffect(() => {
    if (!trackingOrder || !isAutoProgress || trackingStatus === 'delivered') return;

    const interval = setInterval(() => {
      setTrackingStatus((prev) => {
        if (prev === 'placed') {
          setTrackingTimeRemaining(30);
          showToast('Order Status: Confirmed by Bistro!');
          return 'confirmed';
        }
        if (prev === 'confirmed') {
          setTrackingTimeRemaining(18);
          showToast('Order Status: Chef is Preparing your food!');
          return 'preparing';
        }
        if (prev === 'preparing') {
          setTrackingTimeRemaining(7);
          showToast(trackingOrder.deliveryType === 'Delivery' ? 'Order Status: Out for Delivery!' : 'Order Status: Ready for Pickup!');
          return 'delivery';
        }
        if (prev === 'delivery') {
          setTrackingTimeRemaining(0);
          showToast('Order Status: Delivered! Enjoy your meal!');
          return 'delivered';
        }
        return prev;
      });
    }, 20000); // Progresses every 20 seconds for a snappy demo

    return () => clearInterval(interval);
  }, [trackingOrder, isAutoProgress, trackingStatus]);

  const simulateDemoOrder = () => {
    const mockItems: CartItem[] = [
      {
        item: MENU_ITEMS.find(i => i.id === 'pizza-crown') || MENU_ITEMS[0],
        selectedOption: 'Medium',
        selectedPrice: 1390,
        quantity: 1
      },
      {
        item: MENU_ITEMS.find(i => i.id === 'burger-bistro') || MENU_ITEMS[1],
        selectedOption: 'Single Patty',
        selectedPrice: 899,
        quantity: 2
      },
      {
        item: MENU_ITEMS.find(i => i.id === 'drink-mint') || MENU_ITEMS[4],
        selectedOption: 'Regular',
        selectedPrice: 280,
        quantity: 2
      }
    ];
    
    const demoOrder: TrackingOrder = {
      id: `DB-${Math.floor(1000 + Math.random() * 9000)}`,
      name: 'Suleman Khan',
      phone: '0329 9353321',
      deliveryType: 'Delivery',
      address: 'North Circular Rd near Gomal University, Dera Ismail Khan',
      items: mockItems,
      total: 3468,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      notes: 'Make it extra hot and crispy. Send extra sauce please.',
      paymentMethod: 'Cash on Delivery'
    };

    setTrackingOrder(demoOrder);
    setTrackingStatus('placed');
    setTrackingTimeRemaining(35);
    setIsTrackingOpen(true);
    setIsAutoProgress(true);
    showToast('Demo order tracking started!');
  };

  // Selected option states for customizable items (Single/Double, Pizza sizes)
  const [pizzaSizes, setPizzaSizes] = useState<{ [itemId: string]: 'small' | 'medium' | 'large' | 'xl' }>({});
  const [burgerTypes, setBurgerTypes] = useState<{ [itemId: string]: 'single' | 'double' }>({});

  // Active category selection in the Interactive Menu section
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [menuSearchQuery, setMenuSearchQuery] = useState('');

  // Floating Help widget state
  const [isHelpOpen, setIsHelpOpen] = useState(false);
  const [helpMessageSent, setHelpMessageSent] = useState(false);
  const [helpInput, setHelpInput] = useState('');

  // Auto close alerts/toasts
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  // Safe helper to extract prices based on item customization selection
  const getItemPriceAndLabel = (item: MenuItem): { price: number; optionLabel?: string } => {
    if (typeof item.price === 'number') {
      return { price: item.price };
    }

    const priceOpts = item.price as PriceOptions;

    if (item.category === 'pizza') {
      const selectedSize = pizzaSizes[item.id] || 'medium';
      const p = priceOpts[selectedSize] || priceOpts.medium || 0;
      return { price: p, optionLabel: selectedSize.toUpperCase() };
    }

    if (item.category === 'beef-burgers' || item.category === 'chicken-burgers') {
      const selectedType = burgerTypes[item.id] || 'single';
      const p = priceOpts[selectedType] || priceOpts.single || 0;
      return { price: p, optionLabel: selectedType === 'single' ? 'Single Patty' : 'Double Patty' };
    }

    // Default fallbacks
    const fallbackPrice = priceOpts.medium || priceOpts.single || priceOpts.standard || 0;
    return { price: fallbackPrice };
  };

  // Add item to active order basket
  const addToCart = (item: MenuItem) => {
    const { price, optionLabel } = getItemPriceAndLabel(item);
    
    setCart((prevCart) => {
      // Find matching item in cart with same option label
      const existingIdx = prevCart.findIndex(
        (ci) => ci.item.id === item.id && ci.selectedOption === optionLabel
      );

      if (existingIdx > -1) {
        const updated = [...prevCart];
        updated[existingIdx].quantity += 1;
        showToast(`Added another ${item.name} (${optionLabel || 'Standard'}) to your basket!`);
        return updated;
      } else {
        showToast(`${item.name} (${optionLabel || 'Standard'}) added to your basket.`);
        return [
          ...prevCart,
          {
            item,
            selectedOption: optionLabel,
            selectedPrice: price,
            quantity: 1,
          },
        ];
      }
    });
  };

  // Modify cart quantity
  const updateQuantity = (idx: number, delta: number) => {
    setCart((prevCart) => {
      const updated = [...prevCart];
      const newQty = updated[idx].quantity + delta;
      if (newQty <= 0) {
        updated.splice(idx, 1);
      } else {
        updated[idx].quantity = newQty;
      }
      return updated;
    });
  };

  // Get total basket price
  const getCartTotal = () => {
    return cart.reduce((total, ci) => total + ci.selectedPrice * ci.quantity, 0);
  };

  // Set default pizza size & burger types on load
  useEffect(() => {
    const initialSizes: { [key: string]: 'small' | 'medium' | 'large' | 'xl' } = {};
    const initialBurgerTypes: { [key: string]: 'single' | 'double' } = {};
    
    MENU_ITEMS.forEach((item) => {
      if (item.category === 'pizza') {
        initialSizes[item.id] = 'medium'; // Default Medium
      } else if (typeof item.price === 'object' && ('single' in item.price)) {
        initialBurgerTypes[item.id] = 'single'; // Default Single
      }
    });

    setPizzaSizes(initialSizes);
    setBurgerTypes(initialBurgerTypes);
  }, []);

  // Format cart output for WhatsApp API
  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!checkoutName || !checkoutPhone || (deliveryType === 'Delivery' && !checkoutAddress)) {
      showToast('Please fill out all required fields.');
      return;
    }

    const itemsSummary = cart
      .map(
        (ci) =>
          `• ${ci.item.name} ${ci.selectedOption ? `(${ci.selectedOption})` : ''} x ${
            ci.quantity
          } @ Rs ${ci.selectedPrice} = Rs ${ci.selectedPrice * ci.quantity}`
      )
      .join('\n');

    const total = getCartTotal();
    
    const message = `*NEW ORDER - DERA BISTRO DEMO*\n\n` +
      `*Name:* ${checkoutName}\n` +
      `*Phone:* ${checkoutPhone}\n` +
      `*Type:* ${deliveryType}\n` +
      `${deliveryType === 'Delivery' ? `*Address:* ${checkoutAddress}\n` : ''}` +
      `*Payment:* ${paymentMethod}\n` +
      `${orderNotes ? `*Notes:* ${orderNotes}\n` : ''}\n` +
      `*ORDER ITEMS:*\n${itemsSummary}\n\n` +
      `*TOTAL AMOUNT:* Rs ${total}\n\n` +
      `Please confirm receipt and estimated preparation time. Thanks!`;

    setLastOrderDetails(message);
    
    // Create new tracking order
    const newOrder: TrackingOrder = {
      id: `DB-${Math.floor(1000 + Math.random() * 9000)}`,
      name: checkoutName,
      phone: checkoutPhone,
      deliveryType: deliveryType,
      address: deliveryType === 'Delivery' ? checkoutAddress : 'Self-Pickup at Dera Bistro',
      items: [...cart],
      total: total,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      notes: orderNotes,
      paymentMethod: paymentMethod
    };
    setTrackingOrder(newOrder);
    setTrackingStatus('placed');
    setTrackingTimeRemaining(35);
    setIsAutoProgress(true);
    
    // Clear cart since order is placed
    setCart([]);
    setIsOrderSubmitted(true);
  };

  // Final Action: Send actual structured message to Dera Bistro WhatsApp
  const sendToWhatsApp = () => {
    const encodedMessage = encodeURIComponent(lastOrderDetails);
    window.open(`https://wa.me/923299353321?text=${encodedMessage}`, '_blank');
  };

  // Filter items based on Category selection & Search string
  const filteredMenuItems = MENU_ITEMS.filter((item) => {
    const matchesCategory =
      selectedCategory === 'all' || item.category === selectedCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(menuSearchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(menuSearchQuery.toLowerCase()) ||
      item.categoryLabel.toLowerCase().includes(menuSearchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-brand-black text-slate-100 font-sans selection:bg-brand-gold selection:text-brand-black overflow-x-hidden">
      
      {/* Premium Ambient Background Glows */}
      <div className="fixed top-0 left-1/4 w-[40vw] h-[40vw] rounded-full bg-brand-gold/5 blur-[120px] pointer-events-none -translate-y-1/2 z-0" />
      <div className="fixed bottom-1/4 right-0 w-[30vw] h-[30vw] rounded-full bg-orange-500/5 blur-[150px] pointer-events-none translate-x-1/3 z-0" />

      {/* TOAST NOTIFICATION CONTAINER */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-6 left-6 z-[999] glass-card px-5 py-3.5 rounded-xl flex items-center gap-3 border-l-4 border-l-brand-gold shadow-2xl"
          >
            <Sparkles className="w-5 h-5 text-brand-gold animate-pulse" />
            <span className="text-sm font-medium tracking-wide text-brand-cream">{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ------------------ 1) STICKY NAVBAR ------------------ */}
      <header className="sticky top-0 z-50 w-full glass-nav transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo Wordmark */}
            <a href="#home" className="flex items-center gap-3 group">
              <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-brand-gold shadow-lg shadow-brand-gold/15 bg-black shrink-0">
                <img 
                  src={bistroLogo} 
                  alt="Dera Bistro Logo" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <span className="font-display font-bold text-2xl tracking-tight text-white group-hover:text-brand-gold transition-colors block">
                  DERA<span className="text-brand-gold">.</span>BISTRO
                </span>
                <span className="text-[10px] tracking-widest text-slate-400 font-mono uppercase block">
                  Dera Ismail Khan
                </span>
              </div>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              {['Home', 'Menu', 'Best Sellers', 'Gallery', 'Contact'].map((section) => (
                <a
                  key={section}
                  href={`#${section.toLowerCase().replace(/\s+/g, '-')}`}
                  className="text-sm font-medium text-slate-300 hover:text-brand-gold transition-colors tracking-wide relative py-1 group"
                >
                  {section}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-brand-gold transition-all duration-300 group-hover:w-full" />
                </a>
              ))}
            </nav>

            {/* CTA Actions */}
            <div className="hidden md:flex items-center gap-4">
              <a
                href="tel:+923299353321"
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 border border-white/10 hover:border-white/20 text-white font-medium text-xs tracking-wide transition-all"
              >
                <Phone className="w-3.5 h-3.5 text-brand-gold" />
                Call 0329 9353321
              </a>
              <a
                href="https://wa.me/923299353321"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-medium text-xs tracking-wide transition-all shadow-lg shadow-emerald-900/20"
              >
                <Send className="w-3.5 h-3.5" />
                WhatsApp Order
              </a>

              {/* Tracking Icon */}
              <button
                onClick={() => setIsTrackingOpen(true)}
                className={`relative p-2.5 rounded-lg bg-brand-surface border border-white/5 hover:border-brand-gold/30 text-white transition-all group cursor-pointer ${
                  trackingOrder ? 'border-brand-gold/40 shadow-md shadow-brand-gold/5' : ''
                }`}
                title="Track Active Order Status"
              >
                <Truck className={`w-5 h-5 text-slate-300 group-hover:scale-110 transition-transform ${trackingOrder ? 'text-brand-gold' : ''}`} />
                {trackingOrder && trackingStatus !== 'delivered' && (
                  <span className="absolute top-1 right-1 flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-gold opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-gold"></span>
                  </span>
                )}
              </button>

              {/* Basket Icon */}
              <button
                onClick={() => setIsCartOpen(true)}
                className="relative p-2.5 rounded-lg bg-brand-surface border border-white/5 hover:border-brand-gold/30 text-white transition-all group cursor-pointer"
                aria-label="Open basket"
              >
                <ShoppingBag className="w-5 h-5 text-brand-gold-soft group-hover:scale-110 transition-transform" />
                {cart.length > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-brand-gold text-brand-black text-[10px] font-bold shadow-md shadow-brand-gold/20 animate-bounce">
                    {cart.reduce((tot, c) => tot + c.quantity, 0)}
                  </span>
                )}
              </button>
            </div>

            {/* Mobile Actions Button */}
            <div className="flex md:hidden items-center gap-3">
              {/* Mobile Tracking Toggle */}
              <button
                onClick={() => setIsTrackingOpen(true)}
                className={`relative p-2 rounded-lg bg-brand-surface border border-white/5 transition-all cursor-pointer ${
                  trackingOrder ? 'border-brand-gold/40 text-brand-gold' : 'text-slate-400'
                }`}
                title="Track Active Order"
              >
                <Truck className="w-5 h-5" />
                {trackingOrder && trackingStatus !== 'delivered' && (
                  <span className="absolute top-1 right-1 flex h-1.5 w-1.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-gold opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-brand-gold"></span>
                  </span>
                )}
              </button>

              {/* Mini Cart Toggle */}
              <button
                onClick={() => setIsCartOpen(true)}
                className="relative p-2 rounded-lg bg-brand-surface border border-white/5 text-brand-gold-soft cursor-pointer"
              >
                <ShoppingBag className="w-5 h-5" />
                {cart.length > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-brand-gold text-brand-black text-[9px] font-bold">
                    {cart.reduce((tot, c) => tot + c.quantity, 0)}
                  </span>
                )}
              </button>

              <button
                onClick={() => setMobileMenuOpen(true)}
                className="p-2 rounded-lg bg-white/5 border border-white/10 text-slate-200"
                aria-label="Open menu"
              >
                <MenuIcon className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Navigation Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-brand-black/95 flex flex-col justify-between p-6 md:hidden"
          >
            <div>
              <div className="flex items-center justify-between pb-8 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full overflow-hidden border border-brand-gold bg-black shrink-0">
                    <img 
                      src={bistroLogo} 
                      alt="Dera Bistro Logo" 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <span className="font-display font-bold text-xl text-white">
                    DERA<span className="text-brand-gold">.</span>BISTRO
                  </span>
                </div>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 rounded-full bg-white/5 text-slate-400"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex flex-col gap-6 pt-8">
                {['Home', 'Menu', 'Best Sellers', 'Gallery', 'Contact'].map((sec) => (
                  <a
                    key={sec}
                    href={`#${sec.toLowerCase().replace(/\s+/g, '-')}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-lg font-medium text-slate-200 hover:text-brand-gold transition-colors flex items-center justify-between"
                  >
                    {sec}
                    <ChevronRight className="w-4 h-4 text-brand-gold" />
                  </a>
                ))}
                
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setIsTrackingOpen(true);
                  }}
                  className="text-lg font-medium text-brand-gold hover:text-white transition-colors flex items-center justify-between w-full text-left pt-2 border-t border-white/5 cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    <Truck className="w-5 h-5" />
                    Order Status Tracker
                  </span>
                  <ChevronRight className="w-4 h-4 text-brand-gold" />
                </button>
              </div>
            </div>

            <div className="space-y-4 pt-8 border-t border-white/5">
              <div className="text-xs text-center text-slate-400">
                Open Daily: 11:00 AM - 2:00 AM
              </div>
              <div className="grid grid-cols-2 gap-3">
                <a
                  href="tel:+923299353321"
                  className="flex items-center justify-center gap-2 py-3 rounded-lg bg-white/5 text-white font-medium text-sm"
                >
                  <Phone className="w-4 h-4 text-brand-gold" />
                  Call Now
                </a>
                <a
                  href="https://wa.me/923299353321"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 py-3 rounded-lg bg-emerald-600 text-white font-medium text-sm"
                >
                  <Send className="w-4 h-4" />
                  WhatsApp
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>


      {/* ------------------ 2) HERO DASHBOARD BENTO GRID ------------------ */}
      <section id="home" className="relative pt-6 pb-12 overflow-hidden z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Main Bento Grid Dashboard */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 auto-rows-auto">
            
            {/* CELL 1: Prominent Hero Banner (Spans col-span-12 lg:col-span-7) */}
            <div className="col-span-12 lg:col-span-7 bg-brand-surface rounded-3xl overflow-hidden relative group shadow-2xl border border-white/5 min-h-[380px] lg:min-h-[460px] flex flex-col justify-end p-6 sm:p-8">
              <img 
                src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1200&auto=format&fit=crop" 
                className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:scale-105 transition-transform duration-700" 
                alt="Hero Burger"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/35 to-transparent"></div>
              
              <div className="relative z-10 space-y-4 text-left">
                <div className="flex flex-wrap gap-2">
                  <span className="bg-brand-gold text-black px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
                    <Moon className="w-3 h-3" /> Open Till 2 AM
                  </span>
                  <span className="bg-white/10 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-medium text-white">
                    Dera Ismail Khan
                  </span>
                  <span className="bg-white/10 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-medium text-white flex items-center gap-1">
                    <Star className="w-3 h-3 text-brand-gold fill-brand-gold" /> Rated 4.1
                  </span>
                </div>
                
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight font-display tracking-tight uppercase">
                  Burgers, Pizza & <span className="text-brand-gold">Family Dining</span>
                </h2>
                <p className="text-slate-300 text-sm sm:text-base max-w-lg leading-relaxed">
                  Experience premium local dining at Dera Bistro. From flame-grilled beef burgers to loaded pizzas, sizzling crispy wings, and traditional family desi specialties.
                </p>
                
                <div className="flex flex-wrap gap-3 pt-2">
                  <a 
                    href="#menu" 
                    className="bg-white text-black px-5 py-3 rounded-xl font-bold text-xs sm:text-sm hover:bg-brand-gold hover:text-black transition-colors block text-center shadow-lg"
                  >
                    View Full Menu
                  </a>
                  <button 
                    onClick={() => {
                      setIsHelpOpen(true);
                      setHelpInput("Inquire about Burger Deals");
                      setHelpMessageSent(true);
                    }}
                    className="bg-white/10 backdrop-blur-md px-5 py-3 rounded-xl font-bold text-xs sm:text-sm border border-white/10 text-white hover:bg-white/20 transition-all text-center"
                  >
                    Order Inquiry
                  </button>
                </div>
              </div>
            </div>

            {/* CELL 2: Best Sellers Teaser (Spans col-span-12 lg:col-span-5) */}
            <div className="col-span-12 lg:col-span-5 bg-brand-surface rounded-3xl p-6 border border-white/5 flex flex-col justify-between shadow-2xl">
              <div>
                <div className="flex justify-between items-end mb-4">
                  <h3 className="text-base font-bold text-brand-gold uppercase tracking-wider font-display">Best Sellers</h3>
                  <span className="text-[10px] text-slate-400 font-mono">Trending Now</span>
                </div>
                
                <div className="space-y-3 max-h-[280px] overflow-y-auto pr-1">
                  {MENU_ITEMS.filter(item => item.isBestSeller).slice(0, 3).map((item) => {
                    const { price } = getItemPriceAndLabel(item);
                    return (
                      <div 
                        key={item.id} 
                        className="flex items-center gap-3 p-2.5 bg-white/5 rounded-2xl border border-white/5 hover:border-brand-gold/20 transition-all text-left"
                      >
                        <img 
                          src={item.image} 
                          className="w-14 h-14 rounded-xl object-cover shrink-0 bg-black" 
                          alt={item.name}
                          referrerPolicy="no-referrer"
                        />
                        <div className="flex-grow min-w-0">
                          <h4 className="font-bold text-xs sm:text-sm text-white truncate">{item.name}</h4>
                          <p className="text-[10px] text-slate-400 truncate leading-tight mt-0.5">{item.description}</p>
                          <div className="text-brand-gold font-mono font-bold text-xs mt-1">Rs {price}</div>
                        </div>
                        <button 
                          onClick={() => addToCart(item)}
                          className="p-2 bg-brand-gold rounded-lg hover:bg-yellow-500 transition-colors cursor-pointer shrink-0"
                          title="Quick Add to Cart"
                        >
                          <Plus className="w-3.5 h-3.5 text-brand-black stroke-[3]" />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-white/5 flex items-center justify-between">
                <span className="text-[10px] text-slate-400">Halal & Fresh Ingredients</span>
                <a href="#best-sellers" className="text-brand-gold text-xs font-bold hover:underline flex items-center gap-1 font-mono uppercase tracking-wider">
                  View All Picks &rarr;
                </a>
              </div>
            </div>

            {/* CELL 3: Fast Delivery Accent (Spans col-span-12 sm:col-span-6 lg:col-span-3) */}
            <div className="col-span-12 sm:col-span-6 lg:col-span-3 bg-brand-gold rounded-3xl p-5 flex flex-col justify-between text-black shadow-2xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 opacity-10 pointer-events-none transform translate-x-1/4 -translate-y-1/4 group-hover:scale-110 transition-transform duration-500">
                <ShoppingBag className="w-40 h-40" />
              </div>
              <div className="font-black text-2xl leading-none italic uppercase font-display tracking-tight">
                Fast<br />Delivery
              </div>
              <p className="text-[11px] font-bold opacity-80 uppercase leading-tight mt-4">
                Late night cravings sorted till 2 AM across Dera Ismail Khan city limit.
              </p>
              <div className="flex justify-between items-end mt-6">
                <span className="text-[9px] font-black uppercase tracking-widest bg-black text-brand-gold px-2 py-0.5 rounded">Rs 100 Flat</span>
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="2" className="group-hover:translate-x-1 transition-transform">
                  <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                </svg>
              </div>
            </div>

            {/* CELL 4: Connect & Order / Quick Info (Spans col-span-12 lg:col-span-6) */}
            <div className="col-span-12 lg:col-span-6 bg-brand-surface rounded-3xl p-6 border border-white/5 flex flex-col justify-between shadow-2xl">
              <div>
                <h3 className="text-sm font-bold uppercase tracking-[0.2em] mb-4 text-brand-gold font-display text-left">Connect & Order</h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left text-xs">
                  <div className="bg-black/40 rounded-2xl p-4 border border-white/5 flex flex-col justify-between space-y-1">
                    <div className="text-slate-400 mb-1 flex items-center gap-1.5 uppercase tracking-wider font-mono text-[9px] font-bold">
                      <MapPin className="w-3.5 h-3.5 text-brand-gold" /> Location
                    </div>
                    <div className="font-semibold text-white leading-snug">North Circular Rd, Dera Ismail Khan, KP</div>
                  </div>
                  
                  <div className="bg-black/40 rounded-2xl p-4 border border-white/5 flex flex-col justify-between space-y-1">
                    <div className="text-slate-400 mb-1 flex items-center gap-1.5 uppercase tracking-wider font-mono text-[9px] font-bold">
                      <Clock className="w-3.5 h-3.5 text-brand-gold" /> Hours
                    </div>
                    <div className="font-semibold text-white leading-snug">Daily: 11:00 AM – 2:00 AM</div>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between p-4 bg-brand-gold/10 border border-brand-gold/20 rounded-2xl text-left">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-brand-gold rounded-full flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5 text-black" />
                    </div>
                    <div>
                      <div className="text-[9px] uppercase text-brand-gold font-bold tracking-wider font-mono">Customer Hotline</div>
                      <div className="text-base font-bold tracking-wider text-white">0329 9353321</div>
                    </div>
                  </div>
                  <a href="tel:+923299353321" className="px-4 py-2 bg-brand-gold text-black font-bold rounded-xl text-xs hover:bg-yellow-500 transition-colors uppercase tracking-wider">
                    DIAL
                  </a>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-white/5 flex items-center justify-between opacity-50 text-[10px] text-slate-400">
                <span>Rated 4.1 by local foodies</span>
                <div className="flex gap-1">
                  <div className="w-3 h-3 bg-brand-gold rounded-full"></div>
                  <div className="w-3 h-3 bg-brand-gold/50 rounded-full"></div>
                  <div className="w-3 h-3 bg-white/20 rounded-full"></div>
                </div>
              </div>
            </div>

            {/* CELL 5: Menu Selection categories teaser (Spans col-span-12 sm:col-span-6 lg:col-span-3) */}
            <div className="col-span-12 sm:col-span-6 lg:col-span-3 bg-brand-surface rounded-3xl p-6 border border-white/5 flex flex-col justify-between shadow-2xl relative overflow-hidden group text-left">
              <div className="space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 font-mono">Menu Selection</h3>
                
                <div className="flex flex-wrap gap-1.5">
                  <span className="px-2.5 py-1 bg-white/5 rounded-lg text-[9px] border border-white/5 text-slate-300">Burgers</span>
                  <span className="px-2.5 py-1 bg-white/5 rounded-lg text-[9px] border border-white/5 text-slate-300">Pizza</span>
                  <span className="px-2.5 py-1 bg-white/5 rounded-lg text-[9px] border border-white/5 text-slate-300">Wings</span>
                  <span className="px-2.5 py-1 bg-white/5 rounded-lg text-[9px] border border-white/5 text-slate-300">Desi</span>
                  <span className="px-2.5 py-1 bg-white/5 rounded-lg text-[9px] border border-white/5 text-slate-300">Drinks</span>
                </div>
              </div>
              
              <div className="space-y-3 pt-6">
                <a 
                  href="#menu" 
                  onClick={() => setSelectedCategory('all')}
                  className="text-brand-gold text-xs font-bold flex items-center gap-1 uppercase tracking-wider font-mono hover:text-white transition-colors"
                >
                  Explore Categories &rarr;
                </a>
                
                <div className="h-24 bg-black/60 rounded-2xl overflow-hidden border border-brand-gold/20 relative flex items-center justify-center p-2 group-hover:border-brand-gold/50 transition-all">
                  <img 
                    src={bistroLogo} 
                    className="w-full h-full object-contain hover:scale-105 transition-transform duration-500" 
                    alt="Dera Bistro Logo"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>


      {/* ------------------ 3) ABOUT / BRAND STORY STRIP ------------------ */}
      <section className="py-12 bg-brand-surface border-y border-white/5 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Story text */}
            <div className="lg:col-span-5 text-left space-y-3">
              <span className="text-brand-gold font-mono text-xs uppercase tracking-widest font-semibold block">
                The Dera Bistro Story
              </span>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-white">
                Dera’s Premier Spot for Late-Night Cravings
              </h2>
              <p className="text-slate-400 text-sm leading-relaxed">
                From burgers and pizzas to wraps, wings, shakes and traditional tea, Dera Bistro brings together comfort food, family dining, and late-night cravings under one roof on North Circular Road.
              </p>
            </div>

            {/* Stat Cards Row */}
            <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { title: 'Open Daily', desc: '11 AM – 2 AM', highlight: 'Till Late' },
                { title: 'Comfort Food', desc: 'Fast Food + Desi', highlight: 'Full Variety' },
                { title: 'Secure Ordering', desc: 'Easy Call/WhatsApp', highlight: 'Express Prep' },
                { title: 'Family Approved', desc: 'Cozy Dine-In Space', highlight: 'Rated 4.1' }
              ].map((stat, i) => (
                <div key={i} className="bg-brand-black/40 border border-white/5 rounded-3xl p-4 text-center hover:border-brand-gold/30 transition-all group">
                  <span className="text-[10px] font-bold text-brand-gold font-mono uppercase tracking-widest block mb-1">
                    {stat.highlight}
                  </span>
                  <h4 className="text-white font-display font-bold text-base">{stat.title}</h4>
                  <p className="text-xs text-slate-400 mt-0.5">{stat.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>


      {/* ------------------ 4) FEATURED CATEGORIES ------------------ */}
      <section className="py-16 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-12">
          
          {/* Header */}
          <div className="space-y-3 max-w-2xl mx-auto text-center">
            <span className="text-brand-gold font-mono text-xs uppercase tracking-widest font-semibold block">
              What We Serve
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white uppercase tracking-tight">
              Explore Our Culinary Categories
            </h2>
            <p className="text-sm text-slate-400">
              Browse through our broad, carefully prepared selections of premium fast food, authentic traditional specialties, and refreshing drinks.
            </p>
          </div>

          {/* Categories Grid - styled as bento pieces with rounded-3xl */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: 'Beef Burgers',
                desc: 'Flame-grilled prime beef patties with gourmet sauces & cheddar.',
                img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=500&q=80',
                catId: 'beef-burgers'
              },
              {
                title: 'Chicken Burgers',
                desc: 'Legendary crispy zinger and tender grilled chicken fillets.',
                img: 'https://images.unsplash.com/photo-1625813506062-0aeb1d7a094b?auto=format&fit=crop&w=500&q=80',
                catId: 'chicken-burgers'
              },
              {
                title: 'Royal & Traditional Pizza',
                desc: 'Loaded stone-baked pizzas with crown crusts & malai boti toppings.',
                img: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=500&q=80',
                catId: 'pizza'
              },
              {
                title: 'Crispy Wings & Sides',
                desc: 'Tender wings coated in hot chili or smoky BBQ with seasoned fries.',
                img: 'https://images.unsplash.com/photo-1608039829572-78524f79c4c7?auto=format&fit=crop&w=500&q=80',
                catId: 'sides'
              },
              {
                title: 'Wraps & Club Sandwiches',
                desc: 'Toasted club paninis and wraps filled with chicken or beef fajita.',
                img: 'https://images.unsplash.com/photo-1626700051175-6518c4793f4f?auto=format&fit=crop&w=500&q=80',
                catId: 'wraps-sandwiches'
              },
              {
                title: 'Mocktails, Shakes & Juices',
                desc: 'Pina coladas, fresh seasonal fruit juices, and premium thick milkshakes.',
                img: 'https://images.unsplash.com/photo-1536935338788-846bb9981813?auto=format&fit=crop&w=500&q=80',
                catId: 'drinks-shakes'
              },
              {
                title: 'Desi Favourites & BBQ',
                desc: 'Curated traditional karahis, handis, and seekh bbq highlights.',
                img: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=500&q=80',
                catId: 'desi-bbq'
              },
              {
                title: 'Hot Drinks & Chai',
                desc: 'Tandoori clay-pot tea, pink Kashmiri chai, and premium green teas.',
                img: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=500&q=80',
                catId: 'drinks-shakes'
              }
            ].map((cat, i) => (
              <a
                key={i}
                href="#menu"
                onClick={() => setSelectedCategory(cat.catId)}
                className="group relative rounded-3xl overflow-hidden h-72 border border-white/5 block hover:border-brand-gold/30 transition-all shadow-xl bg-brand-surface"
              >
                {/* Background image */}
                <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/40 to-transparent z-10" />
                <img
                  src={cat.img}
                  alt={cat.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />

                {/* Content Overlay */}
                <div className="absolute bottom-0 inset-x-0 p-6 z-20 text-left space-y-1.5">
                  <h3 className="font-display font-extrabold text-lg text-white group-hover:text-brand-gold transition-colors flex items-center justify-between">
                    {cat.title}
                    <ChevronRight className="w-4 h-4 text-brand-gold translate-x-[-4px] group-hover:translate-x-0 transition-transform" />
                  </h3>
                  <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                    {cat.desc}
                  </p>
                </div>
              </a>
            ))}
          </div>

        </div>
      </section>


      {/* ------------------ 5) BEST SELLERS SECTION ------------------ */}
      <section id="best-sellers" className="py-20 bg-brand-surface relative z-10 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="text-left space-y-2">
              <span className="text-brand-gold font-mono text-xs uppercase tracking-widest font-semibold block">
                Popular with Customers
              </span>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white uppercase tracking-tight">
                Chef’s Hot Picks & Best Sellers
              </h2>
              <p className="text-sm text-slate-400 max-w-xl">
                The absolute local favorites in Dera Ismail Khan. Tried, tested, and rated highly for flavor, value, and perfect presentation.
              </p>
            </div>
            <a
              href="#menu"
              className="px-5 py-3 rounded-2xl bg-white/5 border border-white/10 hover:border-brand-gold/50 text-slate-200 hover:text-brand-gold transition-all text-sm font-semibold flex items-center gap-2 justify-center shrink-0 shadow-lg"
            >
              View Full Menu Book <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          {/* Grid of Best Sellers - styled with rounded-3xl bento boxes */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {MENU_ITEMS.filter((item) => item.isBestSeller).map((item) => {
              const { price, optionLabel } = getItemPriceAndLabel(item);
              const isPizza = item.category === 'pizza';
              const isBurger = item.category === 'beef-burgers' || item.category === 'chicken-burgers';

              return (
                <div
                  key={item.id}
                  className="bg-brand-black/50 border border-white/5 rounded-3xl overflow-hidden flex flex-col justify-between hover:border-brand-gold/30 transition-all duration-300 shadow-2xl group relative"
                >
                  {/* Image with Tag overlay */}
                  <div className="relative h-56 overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-transparent z-10" />
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 left-4 z-20 flex gap-1.5">
                      <span className="px-3 py-1 rounded-xl bg-brand-gold text-brand-black text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
                        <Sparkles className="w-3 h-3" /> Best Seller
                      </span>
                      <span className="px-3 py-1 rounded-xl bg-black/60 text-slate-300 text-[10px] font-semibold tracking-wide border border-white/5">
                        {item.categoryLabel}
                      </span>
                    </div>
                  </div>

                  {/* Body details */}
                  <div className="p-6 flex-grow space-y-4 text-left">
                    <div className="flex justify-between items-start gap-2">
                      <h3 className="font-display font-extrabold text-xl text-white group-hover:text-brand-gold-soft transition-colors uppercase tracking-wide">
                        {item.name}
                      </h3>
                      {typeof item.price === 'number' && (
                        <span className="px-3 py-1 rounded-full bg-brand-gold/10 text-brand-gold font-mono font-bold text-sm shrink-0">
                          Rs {item.price}
                        </span>
                      )}
                    </div>

                    <p className="text-xs text-slate-400 leading-relaxed">
                      {item.description}
                    </p>

                    {/* Interactive Selector Option inside Card for custom items */}
                    {isPizza && typeof item.price === 'object' && (
                      <div className="space-y-1.5 pt-2">
                        <label className="text-[10px] uppercase font-mono tracking-widest text-slate-400 block font-bold">
                          Select Size
                        </label>
                        <div className="grid grid-cols-4 gap-1.5">
                          {(['small', 'medium', 'large', 'xl'] as const).map((size) => {
                            const pOpts = item.price as PriceOptions;
                            if (!pOpts[size]) return null;
                            return (
                              <button
                                key={size}
                                onClick={() => setPizzaSizes(prev => ({ ...prev, [item.id]: size }))}
                                className={`py-1 px-1 rounded-lg text-[9px] font-bold transition-all border ${
                                  (pizzaSizes[item.id] || 'medium') === size
                                    ? 'bg-brand-gold border-brand-gold text-brand-black'
                                    : 'bg-brand-surface border-white/5 text-slate-400 hover:text-white'
                                }`}
                              >
                                {size.toUpperCase()} (Rs {pOpts[size]})
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {isBurger && typeof item.price === 'object' && (
                      <div className="space-y-1.5 pt-2">
                        <label className="text-[10px] uppercase font-mono tracking-widest text-slate-400 block font-bold">
                          Select Option
                        </label>
                        <div className="grid grid-cols-2 gap-1.5">
                          {(['single', 'double'] as const).map((type) => {
                            const pOpts = item.price as PriceOptions;
                            if (!pOpts[type]) return null;
                            return (
                              <button
                                key={type}
                                onClick={() => setBurgerTypes(prev => ({ ...prev, [item.id]: type }))}
                                className={`py-1 px-2 rounded-lg text-[9px] font-bold transition-all border ${
                                  (burgerTypes[item.id] || 'single') === type
                                    ? 'bg-brand-gold border-brand-gold text-brand-black'
                                    : 'bg-brand-surface border-white/5 text-slate-400 hover:text-white'
                                }`}
                              >
                                {type === 'single' ? 'Single Patty' : 'Double Patty'} (Rs {pOpts[type]})
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Add action */}
                  <div className="p-6 pt-4 pb-6 border-t border-white/5 text-left flex items-center justify-between gap-4 bg-black/20 rounded-b-3xl">
                    <div className="text-[10px] text-slate-400 font-mono">
                      Current Selection:{' '}
                      <span className="text-brand-gold font-bold">
                        {optionLabel || 'Standard'} (Rs {price})
                      </span>
                    </div>
                    <button
                      onClick={() => addToCart(item)}
                      className="px-4 py-2 rounded-xl bg-brand-gold hover:bg-yellow-500 text-brand-black text-xs font-bold transition-colors flex items-center gap-1.5 shrink-0 shadow-md shadow-brand-gold/10 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5 stroke-[3]" /> Add to Order
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>


      {/* ------------------ 6) FULL MENU PREVIEW SECTION ------------------ */}
      <section id="menu" className="py-20 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          {/* Header */}
          <div className="space-y-4 text-center max-w-2xl mx-auto">
            <span className="text-brand-gold font-mono text-xs uppercase tracking-widest font-semibold block animate-pulse">
              Interactive Menu Board
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-white">
              Discover Dera Bistro Menu
            </h2>
            <p className="text-sm text-slate-400 leading-relaxed">
              Find your favorites quickly using our category tabs or immediate text search. Add items to your simulated basket to calculate prices and generate a WhatsApp-ready order request.
            </p>
          </div>

          {/* Interactive Search & Filter bar */}
          <div className="space-y-6">
            {/* Search Input bar */}
            <div className="max-w-md mx-auto">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search burgers, pizzas, shakes, deals..."
                  value={menuSearchQuery}
                  onChange={(e) => setMenuSearchQuery(e.target.value)}
                  className="w-full bg-brand-surface border border-white/10 hover:border-white/20 focus:border-brand-gold/50 focus:ring-1 focus:ring-brand-gold/50 text-white rounded-xl py-3.5 pl-11 pr-4 text-sm font-medium transition-all shadow-xl"
                />
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </span>
                {menuSearchQuery && (
                  <button
                    onClick={() => setMenuSearchQuery('')}
                    className="absolute right-4 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-white rounded-full bg-white/5"
                  >
                    <X className="w-3 h-3" />
                  </button>
                )}
              </div>
            </div>

            {/* Scrolling Category Tabs */}
            <div className="flex overflow-x-auto pb-3 -mx-4 px-4 scrollbar-thin justify-start lg:justify-center gap-2">
              {MENU_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-5 py-2.5 rounded-full text-xs font-bold tracking-wide transition-all uppercase whitespace-nowrap shrink-0 border ${
                    selectedCategory === cat.id
                      ? 'bg-gradient-to-r from-brand-gold to-yellow-500 text-brand-black border-brand-gold shadow-lg shadow-brand-gold/10'
                      : 'bg-brand-surface border-white/5 text-slate-400 hover:text-white hover:border-white/10'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* Interactive Menu Items Display Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
            {filteredMenuItems.length > 0 ? (
              filteredMenuItems.map((item) => {
                const { price, optionLabel } = getItemPriceAndLabel(item);
                const isPizza = item.category === 'pizza';
                const isBurger = item.category === 'beef-burgers' || item.category === 'chicken-burgers';

                return (
                  <div
                    key={item.id}
                    className="bg-brand-surface/40 border border-white/5 hover:border-brand-gold/20 p-5 rounded-2xl flex flex-col sm:flex-row gap-5 transition-all duration-300 group"
                  >
                    {/* Compact Image */}
                    <div className="w-full sm:w-32 h-32 rounded-xl overflow-hidden bg-black shrink-0 relative">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                      {item.isBestSeller && (
                        <span className="absolute top-2 left-2 px-1.5 py-0.5 rounded bg-brand-gold text-brand-black text-[8px] font-bold uppercase tracking-wider">
                          Hot Choice
                        </span>
                      )}
                    </div>

                    {/* Details content column */}
                    <div className="flex-grow flex flex-col justify-between text-left space-y-3">
                      <div>
                        {/* Header details */}
                        <div className="flex justify-between items-start gap-2">
                          <h3 className="font-display font-extrabold text-base text-white group-hover:text-brand-gold-soft transition-colors">
                            {item.name}
                          </h3>
                          {typeof item.price === 'number' && (
                            <span className="text-brand-gold font-mono font-bold text-sm bg-brand-gold/10 px-2.5 py-0.5 rounded-full shrink-0">
                              Rs {item.price}
                            </span>
                          )}
                        </div>

                        {/* Description */}
                        <p className="text-xs text-slate-400 mt-1 leading-relaxed line-clamp-2">
                          {item.description}
                        </p>

                        {/* Pizza / Burger Customizer Selectors */}
                        {isPizza && typeof item.price === 'object' && (
                          <div className="flex flex-wrap gap-1 mt-3">
                            {(['small', 'medium', 'large', 'xl'] as const).map((size) => {
                              const pOpts = item.price as PriceOptions;
                              if (!pOpts[size]) return null;
                              return (
                                <button
                                  key={size}
                                  onClick={() => setPizzaSizes(prev => ({ ...prev, [item.id]: size }))}
                                  className={`px-2 py-0.5 rounded text-[9px] font-bold border transition-all ${
                                    (pizzaSizes[item.id] || 'medium') === size
                                      ? 'bg-brand-gold border-brand-gold text-brand-black'
                                      : 'bg-brand-black/40 border-white/5 text-slate-400 hover:text-slate-200'
                                  }`}
                                >
                                  {size.toUpperCase()} (Rs {pOpts[size]})
                                </button>
                              );
                            })}
                          </div>
                        )}

                        {isBurger && typeof item.price === 'object' && (
                          <div className="flex gap-1.5 mt-3">
                            {(['single', 'double'] as const).map((type) => {
                              const pOpts = item.price as PriceOptions;
                              if (!pOpts[type]) return null;
                              return (
                                <button
                                  key={type}
                                  onClick={() => setBurgerTypes(prev => ({ ...prev, [item.id]: type }))}
                                  className={`px-2 py-0.5 rounded text-[9px] font-bold border transition-all ${
                                    (burgerTypes[item.id] || 'single') === type
                                      ? 'bg-brand-gold border-brand-gold text-brand-black'
                                      : 'bg-brand-black/40 border-white/5 text-slate-400 hover:text-slate-200'
                                  }`}
                                >
                                  {type === 'single' ? 'Single Patty' : 'Double Patty'} (Rs {pOpts[type]})
                                </button>
                              );
                            })}
                          </div>
                        )}
                      </div>

                      {/* Add Action & status indicator */}
                      <div className="flex items-center justify-between border-t border-white/5 pt-2.5">
                        <span className="text-[10px] text-slate-400 font-mono italic">
                          Selected: {optionLabel || 'Standard'} (Rs {price})
                        </span>
                        <button
                          onClick={() => addToCart(item)}
                          className="text-xs font-bold text-brand-gold hover:text-white transition-colors flex items-center gap-1 group/btn"
                        >
                          <Plus className="w-3.5 h-3.5 p-0.5 rounded bg-brand-gold/10 text-brand-gold group-hover/btn:bg-brand-gold group-hover/btn:text-brand-black transition-colors" /> Add to Order
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="col-span-2 text-center py-12 bg-brand-surface/20 rounded-2xl border border-dashed border-white/10 space-y-3">
                <p className="text-slate-400 text-sm">No dishes matched "{menuSearchQuery}".</p>
                <button
                  onClick={() => {
                    setMenuSearchQuery('');
                    setSelectedCategory('all');
                  }}
                  className="text-xs text-brand-gold underline underline-offset-4"
                >
                  Clear search filters
                </button>
              </div>
            )}
          </div>

          {/* ----------------- R) DESI FAVORITES SPECIAL SUBSECTION ----------------- */}
          <div className="pt-8 max-w-4xl mx-auto">
            <div className="rounded-2xl bg-gradient-to-br from-brand-surface to-brand-black border border-brand-gold/10 p-6 sm:p-8 relative overflow-hidden text-left shadow-2xl">
              {/* background design highlight */}
              <div className="absolute top-0 right-0 w-48 h-48 rounded-full bg-brand-gold/5 blur-3xl pointer-events-none" />

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 relative z-10">
                <div className="space-y-3 max-w-xl">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded bg-amber-600/20 text-amber-500 border border-amber-500/30 text-[9px] font-bold uppercase tracking-wider">
                      Authentic Cuisines
                    </span>
                    <span className="text-slate-500 font-mono text-[10px]">North Circular Road Special</span>
                  </div>
                  <h3 className="font-display font-extrabold text-2xl text-white">
                    Desi Favourites & BBQ Selection
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    We prepare majestic hand-crafted Karahi dishes, clay-pot Handis, traditional chargrilled tikka skewers, traditional rice platters, fresh tandoori fish, and soup recipes in-house with premium ingredients.
                  </p>
                  
                  {/* Highlighting labels */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    {['Karahi Specialties', 'Handi Selections', 'BBQ Seekh & Tikka', 'Premium Basmati Rice', 'Healthy Soups', 'Fresh Sizzling Fish'].map((lbl, i) => (
                      <span key={i} className="px-3 py-1 rounded-full bg-brand-black border border-white/5 text-slate-300 text-xs font-semibold flex items-center gap-1.5">
                        <Check className="w-3 h-3 text-brand-gold" /> {lbl}
                      </span>
                    ))}
                  </div>

                  {/* Curated tasteful note */}
                  <div className="flex items-start gap-2.5 p-3 rounded-lg bg-white/5 border border-white/10 mt-4 text-xs text-slate-400 leading-relaxed">
                    <Info className="w-4 h-4 text-brand-gold-soft shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold text-white block mb-0.5">Please Note:</span>
                      Additional karahi, handi, tikka, rice, fish and soup options are available in-house and by phone inquiry.
                    </div>
                  </div>
                </div>

                {/* Pricing Card Block */}
                <div className="bg-brand-black/90 p-6 rounded-xl border border-brand-gold/20 text-center space-y-4 shrink-0 sm:w-72 shadow-2xl flex flex-col justify-between">
                  <div className="space-y-1">
                    <span className="text-brand-gold font-mono text-[9px] font-bold uppercase tracking-widest block">
                      Daily Menu Availability
                    </span>
                    <h4 className="text-white font-display font-bold text-lg">Fresh Desi Fare</h4>
                    <p className="text-xs text-slate-400">Prices are subject to seasonal ingredients & fresh market cuts.</p>
                  </div>
                  <div className="py-2.5 border-y border-white/10">
                    <span className="text-sm font-bold text-brand-cream block">
                      “Ask on call / WhatsApp for today’s desi menu availability.”
                    </span>
                  </div>
                  <div className="space-y-2">
                    <a
                      href="tel:+923299353321"
                      className="w-full py-2.5 rounded-lg bg-brand-gold hover:bg-yellow-500 text-brand-black text-xs font-bold transition-all block"
                    >
                      Inquire on Call
                    </a>
                    <a
                      href="https://wa.me/923299353321?text=Hi%2C%20I'm%20inquiring%20about%20today's%20fresh%20Desi%20%26%20BBQ%20menu%20availability%20at%20Dera%20Bistro."
                      target="_blank"
                      rel="noreferrer"
                      className="w-full py-2.5 rounded-lg bg-white/5 border border-white/10 text-white text-xs font-bold hover:bg-white/10 transition-all block"
                    >
                      Ask on WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>


      {/* ------------------ 7) WHY CHOOSE DERA BISTRO ------------------ */}
      <section className="py-20 bg-brand-surface relative z-10 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          
          {/* Header */}
          <div className="space-y-3 max-w-2xl mx-auto text-center">
            <span className="text-brand-gold font-mono text-xs uppercase tracking-widest font-semibold block">
              Dera Bistro Highlights
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white">
              Why Diners Love Dera Bistro
            </h2>
            <p className="text-sm text-slate-400">
              We strive to combine mouthwatering fast-food preparations with traditional warmth, ensuring the local community gets premium standards every night.
            </p>
          </div>

          {/* Cards list */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: 'Late-Night Dining',
                desc: 'Open daily till 2:00 AM for dinner, tasty midnight snacks, and urgent late cravings.',
                icon: <Moon className="w-6 h-6 text-brand-gold" />,
                badge: 'DAILY TILL 2 AM'
              },
              {
                title: 'Wide Menu Variety',
                desc: 'Enjoy double burgers, cheese pizzas, loaded wings, rich fresh mocktails, and desi delicacies.',
                icon: <Utensils className="w-6 h-6 text-brand-gold" />,
                badge: 'DIVERSE FLAVORS'
              },
              {
                title: 'Family Friendly Space',
                desc: 'A gorgeous, comfortable physical dine-in layout perfect for family dinners and friends outings.',
                icon: <Users className="w-6 h-6 text-brand-gold" />,
                badge: 'CASUAL DINE-IN'
              },
              {
                title: 'Quick Ordering Options',
                desc: 'Direct, responsive helpline on call and WhatsApp. Simple express preparation for pickup or delivery.',
                icon: <Phone className="w-6 h-6 text-brand-gold" />,
                badge: 'INSTANT CTAs'
              }
            ].map((feat, i) => (
              <div
                key={i}
                className="bg-brand-black/50 border border-white/5 rounded-2xl p-6 hover:border-brand-gold/30 transition-all group space-y-4 text-left shadow-xl"
              >
                <div className="p-3 rounded-xl bg-brand-surface border border-white/5 w-fit group-hover:bg-brand-gold/10 group-hover:border-brand-gold/30 transition-all">
                  {feat.icon}
                </div>
                <div className="space-y-1.5">
                  <span className="text-[9px] font-bold text-brand-gold font-mono tracking-widest uppercase block">
                    {feat.badge}
                  </span>
                  <h3 className="font-display font-extrabold text-lg text-white">
                    {feat.title}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {feat.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>


      {/* ------------------ 8) GALLERY / DINING EXPERIENCE ------------------ */}
      <section id="gallery" className="py-20 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          {/* Header */}
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <span className="text-brand-gold font-mono text-xs uppercase tracking-widest font-semibold block">
              Dine-In Atmosphere & Food closeups
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white">
              The Bistro Experience
            </h2>
            <p className="text-sm text-slate-400">
              Get a glimpse of our beautiful casual dining space, premium table arrangements, and freshly served hot items.
            </p>
          </div>

          {/* Grid list */}
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {GALLERY_IMAGES.map((img, i) => (
              <div
                key={i}
                className="group relative rounded-2xl overflow-hidden h-48 sm:h-64 border border-white/5 shadow-2xl bg-brand-surface"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/20 to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <img
                  src={img.url}
                  alt={img.caption}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute bottom-0 inset-x-0 p-4 z-20 text-left translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  <p className="text-xs font-bold text-brand-gold font-mono uppercase tracking-widest">
                    Live Photo concept
                  </p>
                  <h4 className="text-white font-display font-bold text-sm sm:text-base mt-0.5">
                    {img.caption}
                  </h4>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>


      {/* ------------------ 9) CONTACT / ORDER CTA ------------------ */}
      <section id="contact" className="py-16 relative z-10 bg-brand-surface border-t border-white/5">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="rounded-3xl bg-gradient-to-br from-brand-black to-brand-surface border border-brand-gold/25 p-8 sm:p-12 relative overflow-hidden text-left shadow-2xl space-y-8">
            <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-brand-gold/5 blur-3xl pointer-events-none" />
            
            {/* Top Row content */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10">
              
              <div className="lg:col-span-7 space-y-4">
                <span className="px-3 py-1 rounded bg-brand-gold/10 text-brand-gold border border-brand-gold/20 text-xs font-mono font-bold uppercase tracking-wider block w-fit">
                  Instant Support & Directions
                </span>
                <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white">
                  Get in Touch with Dera Bistro
                </h2>
                <p className="text-slate-300 text-sm leading-relaxed">
                  Have questions about today’s burger deals, customized pizza party orders, or family dining table reservations? Contact Dera Bistro directly on call or WhatsApp. Our representatives are ready to guide you.
                </p>
                <div className="p-4 rounded-xl bg-white/5 border border-white/10 text-xs text-slate-400 space-y-2 max-w-md">
                  <p className="font-bold text-slate-200">Our Address Location:</p>
                  <p className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
                    <span>RWJ6+9V5, North Circular Road, Dera Ismail Khan, Pakistan</span>
                  </p>
                </div>
              </div>

              {/* Quick Info Grid column */}
              <div className="lg:col-span-5 bg-brand-black/80 p-6 rounded-2xl border border-white/5 space-y-4">
                <h4 className="text-xs font-bold font-mono text-brand-gold uppercase tracking-wider">
                  Verified Contact Points
                </h4>
                
                <div className="space-y-3 text-slate-300 text-sm">
                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-brand-gold" />
                    <div>
                      <p className="text-[10px] text-slate-400 uppercase">Primary Helpline</p>
                      <a href="tel:+923299353321" className="font-bold hover:text-brand-gold transition-colors block text-white">
                        0329 9353321
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Send className="w-4 h-4 text-brand-gold" />
                    <div>
                      <p className="text-[10px] text-slate-400 uppercase">WhatsApp Inquiry</p>
                      <a href="https://wa.me/923299353321" target="_blank" rel="noreferrer" className="font-bold text-emerald-400 hover:text-emerald-300 transition-colors block">
                        +92 329 9353321
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Clock className="w-4 h-4 text-brand-gold" />
                    <div>
                      <p className="text-[10px] text-slate-400 uppercase">Opening Hours</p>
                      <p className="font-bold text-white">11:00 AM – 2:00 AM (Daily)</p>
                    </div>
                  </div>
                </div>
              </div>

            </div>

            {/* CTAs Row */}
            <div className="pt-6 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-4 relative z-10">
              <a
                href="tel:+923299353321"
                className="py-4 rounded-xl bg-brand-gold hover:bg-yellow-500 text-brand-black font-bold text-sm tracking-wide transition-all text-center flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4" /> Call Bistro Direct
              </a>
              <a
                href="https://wa.me/923299353321?text=Hi%2C%20I%20want%20to%20place%20an%20order%20or%20inquire%20about%20the%20menu%20at%20Dera%20Bistro."
                target="_blank"
                rel="noreferrer"
                className="py-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm tracking-wide transition-all text-center flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" /> Message on WhatsApp
              </a>
              <a
                href="https://maps.google.com/?q=Dera+Bistro+North+Circular+Road+Dera+Ismail+Khan"
                target="_blank"
                rel="noreferrer"
                className="py-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-bold text-sm tracking-wide transition-all text-center flex items-center justify-center gap-2"
              >
                <MapPin className="w-4 h-4 text-brand-gold" /> Get Google Directions
              </a>
            </div>

            <div className="text-center pt-2 relative z-10">
              <p className="text-[11px] text-slate-400 italic">
                *For dine-in, takeaway, family dinners, burger deals and pizza orders, contact Dera Bistro directly on call or WhatsApp.
              </p>
            </div>

          </div>

        </div>
      </section>


      {/* ------------------ 10) BASKET DRAWER / BASKET BAR ------------------ */}
      <AnimatePresence>
        {isCartOpen && (
          <div className="fixed inset-0 z-50 overflow-hidden">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="absolute inset-0 bg-brand-black/80 backdrop-blur-sm"
            />

            {/* Sidebar content container */}
            <div className="absolute inset-y-0 right-0 max-w-full flex">
              <motion.div
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                className="w-screen max-w-md bg-brand-surface border-l border-white/10 flex flex-col justify-between"
              >
                {/* Header */}
                <div className="p-6 border-b border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <ShoppingBag className="w-5 h-5 text-brand-gold" />
                    <h3 className="font-display font-extrabold text-lg text-white">Your Order Basket</h3>
                    <span className="px-2 py-0.5 rounded-full bg-brand-gold/10 text-brand-gold text-xs font-bold">
                      {cart.reduce((tot, ci) => tot + ci.quantity, 0)} items
                    </span>
                  </div>
                  <button
                    onClick={() => setIsCartOpen(false)}
                    className="p-1 rounded-full bg-white/5 text-slate-400 hover:text-white"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Items List */}
                <div className="flex-grow overflow-y-auto p-6 space-y-4">
                  {cart.length > 0 ? (
                    cart.map((ci, idx) => (
                      <div
                        key={`${ci.item.id}-${ci.selectedOption || 'standard'}`}
                        className="p-4 rounded-xl bg-brand-black/50 border border-white/5 flex gap-4 items-start"
                      >
                        <img
                          src={ci.item.image}
                          alt={ci.item.name}
                          className="w-16 h-16 rounded-lg object-cover shrink-0 bg-black"
                          referrerPolicy="no-referrer"
                        />
                        <div className="flex-grow text-left">
                          <h4 className="text-sm font-bold text-white line-clamp-1">{ci.item.name}</h4>
                          <span className="text-[10px] text-brand-gold font-mono block mt-0.5 font-semibold">
                            {ci.selectedOption || 'Standard Size'}
                          </span>
                          
                          <div className="flex items-center justify-between mt-3">
                            <span className="text-xs font-mono text-slate-300 font-bold">
                              Rs {ci.selectedPrice * ci.quantity}
                            </span>
                            
                            {/* Quantity buttons */}
                            <div className="flex items-center gap-2 bg-brand-surface rounded-lg p-1 border border-white/5">
                              <button
                                onClick={() => updateQuantity(idx, -1)}
                                className="p-1 text-slate-400 hover:text-white hover:bg-white/5 rounded"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="text-xs font-bold text-white px-1.5">{ci.quantity}</span>
                              <button
                                onClick={() => updateQuantity(idx, 1)}
                                className="p-1 text-slate-400 hover:text-white hover:bg-white/5 rounded"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-20 space-y-4">
                      <div className="mx-auto w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-slate-500">
                        <ShoppingBag className="w-6 h-6" />
                      </div>
                      <p className="text-sm text-slate-400">Your basket is currently empty.</p>
                      <button
                        onClick={() => {
                          setIsCartOpen(false);
                          const el = document.getElementById('menu');
                          el?.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className="px-4 py-2 rounded-lg bg-brand-gold text-brand-black text-xs font-bold"
                      >
                        Browse Menu Specialties
                      </button>
                    </div>
                  )}
                </div>

                {/* Footer calculation */}
                <div className="p-6 border-t border-white/10 bg-brand-black/40 space-y-4">
                  <div className="space-y-1.5 text-sm">
                    <div className="flex justify-between text-slate-400">
                      <span>Order Subtotal</span>
                      <span className="font-mono">Rs {getCartTotal()}</span>
                    </div>
                    <div className="flex justify-between text-slate-400">
                      <span>Estimated delivery</span>
                      <span className="text-emerald-400 text-xs uppercase font-mono font-bold">Free / Ask on WhatsApp</span>
                    </div>
                    <div className="flex justify-between text-white font-bold text-base pt-2 border-t border-white/5">
                      <span>Grand Total</span>
                      <span className="font-mono text-brand-gold">Rs {getCartTotal()}</span>
                    </div>
                  </div>

                  <button
                    disabled={cart.length === 0}
                    onClick={() => {
                      setIsCartOpen(false);
                      setIsCheckoutOpen(true);
                    }}
                    className={`w-full py-3.5 rounded-xl text-center font-bold text-sm tracking-wide transition-all uppercase flex items-center justify-center gap-2 ${
                      cart.length > 0
                        ? 'bg-gradient-to-r from-brand-gold to-yellow-500 hover:from-yellow-500 hover:to-brand-gold text-brand-black shadow-lg shadow-brand-gold/15 cursor-pointer'
                        : 'bg-white/5 text-slate-500 cursor-not-allowed'
                    }`}
                  >
                    <span>Proceed to Simulated Checkout</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <p className="text-[10px] text-center text-slate-400 leading-normal">
                    *This simulated checkout will format your basket details cleanly and prepare an order confirmation link that opens instantly on WhatsApp.
                  </p>
                </div>

              </motion.div>
            </div>
          </div>
        )}
      </AnimatePresence>


      {/* ------------------ 11) SIMULATED CHECKOUT MODAL ------------------ */}
      <AnimatePresence>
        {isCheckoutOpen && (
          <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                setIsCheckoutOpen(false);
                setIsOrderSubmitted(false);
              }}
              className="fixed inset-0 bg-brand-black/90 backdrop-blur-md"
            />

            {/* Modal Body card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-2xl bg-brand-surface border border-white/10 rounded-2xl overflow-hidden shadow-2xl z-10"
            >
              
              {/* Header */}
              <div className="p-6 border-b border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-brand-gold" />
                  <h3 className="font-display font-extrabold text-lg text-white">
                    {isOrderSubmitted ? 'Simulated Order Success!' : 'Configure Demo Order'}
                  </h3>
                </div>
                <button
                  onClick={() => {
                    setIsCheckoutOpen(false);
                    setIsOrderSubmitted(false);
                  }}
                  className="p-1 rounded-full bg-white/5 text-slate-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Body */}
              <div className="p-6 max-h-[75vh] overflow-y-auto">
                {isOrderSubmitted ? (
                  // SUCCESS SCREEN
                  <div className="text-center space-y-6 py-6 text-left">
                    <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mx-auto text-2xl animate-bounce">
                      ✓
                    </div>
                    
                    <div className="space-y-2">
                      <h4 className="text-xl font-display font-bold text-white">Your Order Draft is Ready!</h4>
                      <p className="text-sm text-slate-300 max-w-md mx-auto">
                        Amazing! Your demo order request has been processed successfully. We've compiled your items, pricing, and details into a beautiful WhatsApp template.
                      </p>
                    </div>

                    {/* Raw Message Preview block */}
                    <div className="p-4 rounded-xl bg-brand-black/90 border border-white/5 text-left text-xs font-mono text-slate-300 max-w-lg mx-auto whitespace-pre-line space-y-1">
                      {lastOrderDetails}
                    </div>

                    {/* Actions */}
                    <div className="flex flex-col sm:flex-row gap-3 justify-center max-w-lg mx-auto pt-4 flex-wrap">
                      <button
                        onClick={sendToWhatsApp}
                        className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold tracking-wide transition-all flex items-center justify-center gap-2 shadow-lg shadow-emerald-900/30 cursor-pointer"
                      >
                        <Send className="w-4 h-4" /> Send Request on WhatsApp
                      </button>
                      <button
                        onClick={() => {
                          setIsCheckoutOpen(false);
                          setIsOrderSubmitted(false);
                          setIsTrackingOpen(true);
                        }}
                        className="px-6 py-3 rounded-xl bg-brand-gold hover:bg-yellow-500 text-brand-black text-sm font-bold tracking-wide transition-all flex items-center justify-center gap-2 shadow-lg shadow-brand-gold/20 cursor-pointer"
                      >
                        <Truck className="w-4 h-4" /> Track Order Status Live ➔
                      </button>
                      <button
                        onClick={() => {
                          navigator.clipboard.writeText(lastOrderDetails);
                          showToast('Order details copied to clipboard!');
                        }}
                        className="px-6 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-white text-sm font-semibold transition-all cursor-pointer"
                      >
                        Copy Order Text
                      </button>
                    </div>

                    <p className="text-[11px] text-slate-500">
                      *This simulates how a real customer can automatically generate and transmit their order directly to Dera Bistro.
                    </p>
                  </div>
                ) : (
                  // INPUT FORM
                  <form onSubmit={handleCheckoutSubmit} className="space-y-6 text-left">
                    
                    {/* Order summary review */}
                    <div className="p-4 rounded-xl bg-brand-black/40 border border-white/5 space-y-2">
                      <span className="text-[10px] text-brand-gold font-mono font-bold uppercase tracking-wider block">
                        Review Items
                      </span>
                      <div className="space-y-1.5 text-xs text-slate-300">
                        {cart.map((ci) => (
                          <div key={`${ci.item.id}-${ci.selectedOption || 'std'}`} className="flex justify-between">
                            <span>
                              {ci.item.name} {ci.selectedOption ? `(${ci.selectedOption})` : ''} x{ci.quantity}
                            </span>
                            <span className="font-mono">Rs {ci.selectedPrice * ci.quantity}</span>
                          </div>
                        ))}
                        <div className="border-t border-white/5 pt-2 flex justify-between font-bold text-white text-sm">
                          <span>Total Amount</span>
                          <span className="text-brand-gold">Rs {getCartTotal()}</span>
                        </div>
                      </div>
                    </div>

                    {/* Input field grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-300 block">Customer Name *</label>
                        <input
                          type="text"
                          required
                          value={checkoutName}
                          onChange={(e) => setCheckoutName(e.target.value)}
                          placeholder="Enter your name"
                          className="w-full bg-brand-black/80 border border-white/5 focus:border-brand-gold/50 text-slate-200 text-sm rounded-xl px-4 py-3"
                        />
                      </div>
                      
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-300 block">Phone / WhatsApp Number *</label>
                        <input
                          type="tel"
                          required
                          value={checkoutPhone}
                          onChange={(e) => setCheckoutPhone(e.target.value)}
                          placeholder="e.g. 0300 1234567"
                          className="w-full bg-brand-black/80 border border-white/5 focus:border-brand-gold/50 text-slate-200 text-sm rounded-xl px-4 py-3"
                        />
                      </div>
                    </div>

                    {/* Delivery / Pickup options */}
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-300 block">Delivery Option *</label>
                      <div className="grid grid-cols-2 gap-3">
                        {(['Delivery', 'Pickup'] as const).map((type) => (
                          <button
                            key={type}
                            type="button"
                            onClick={() => setDeliveryType(type)}
                            className={`py-3 rounded-xl font-bold text-xs border transition-all ${
                              deliveryType === type
                                ? 'bg-brand-gold/10 border-brand-gold text-brand-gold'
                                : 'bg-brand-black/60 border-white/5 text-slate-400 hover:text-white'
                            }`}
                          >
                            {type === 'Delivery' ? 'Home Delivery (Dera D.I. Khan)' : 'Self-Pickup at Bistro'}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Address - Conditionally Required */}
                    {deliveryType === 'Delivery' && (
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-300 block">Delivery Address *</label>
                        <textarea
                          required
                          rows={2}
                          value={checkoutAddress}
                          onChange={(e) => setCheckoutAddress(e.target.value)}
                          placeholder="Enter street address, sector, or prominent landmark in Dera Ismail Khan"
                          className="w-full bg-brand-black/80 border border-white/5 focus:border-brand-gold/50 text-slate-200 text-sm rounded-xl p-4"
                        />
                      </div>
                    )}

                    {/* Payment methods */}
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-300 block">Payment Method *</label>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {(['Cash on Delivery', 'EasyPaisa', 'JazzCash', 'Bank Transfer'] as const).map((method) => (
                          <button
                            key={method}
                            type="button"
                            onClick={() => setPaymentMethod(method)}
                            className={`py-2 px-1 rounded-xl font-bold text-[10px] border transition-all text-center ${
                              paymentMethod === method
                                ? 'bg-brand-gold border-brand-gold text-brand-black'
                                : 'bg-brand-black/60 border-white/5 text-slate-400 hover:text-white'
                            }`}
                          >
                            {method}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Order notes */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-300 block">Special Order Notes (Optional)</label>
                      <textarea
                        rows={2}
                        value={orderNotes}
                        onChange={(e) => setOrderNotes(e.target.value)}
                        placeholder="e.g. Extra spicy, double cheese, no onions, keep sauce separate..."
                        className="w-full bg-brand-black/80 border border-white/5 focus:border-brand-gold/50 text-slate-200 text-sm rounded-xl p-4"
                      />
                    </div>

                    <div className="pt-4 border-t border-white/5 flex flex-col sm:flex-row gap-3 justify-end">
                      <button
                        type="button"
                        onClick={() => {
                          setIsCheckoutOpen(false);
                          setIsCartOpen(true);
                        }}
                        className="px-5 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-white text-xs font-semibold"
                      >
                        Modify Basket
                      </button>
                      <button
                        type="submit"
                        className="px-6 py-3 rounded-xl bg-brand-gold hover:bg-yellow-500 text-brand-black text-xs font-bold tracking-wide"
                      >
                        Generate WhatsApp Order Summary
                      </button>
                    </div>

                  </form>
                )}
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>


      {/* ------------------ 11.5) REAL-TIME ORDER TRACKING MODAL ------------------ */}
      <AnimatePresence>
        {isTrackingOpen && (
          <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsTrackingOpen(false)}
              className="fixed inset-0 bg-brand-black/90 backdrop-blur-md"
            />

            {/* Modal Body card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-4xl bg-brand-surface border border-white/10 rounded-3xl overflow-hidden shadow-2xl z-10"
            >
              {/* Header */}
              <div className="p-6 border-b border-white/10 flex items-center justify-between bg-black/40">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-brand-gold/10 text-brand-gold border border-brand-gold/20">
                    <Truck className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-display font-extrabold text-xl text-white tracking-tight flex items-center gap-2">
                      Live Order Tracker
                      {trackingOrder && (
                        <span className="text-xs font-mono px-2.5 py-0.5 rounded bg-brand-gold/10 text-brand-gold border border-brand-gold/20 font-normal">
                          {trackingOrder.id}
                        </span>
                      )}
                    </h3>
                    <p className="text-xs text-slate-400">Track your meals fresh from the woodsmoke ovens to your doorstep</p>
                  </div>
                </div>
                <button
                  onClick={() => setIsTrackingOpen(false)}
                  className="p-2 rounded-full bg-white/5 text-slate-400 hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Body */}
              <div className="p-6 lg:p-8 max-h-[80vh] overflow-y-auto space-y-8">
                
                {!trackingOrder ? (
                  // NO ACTIVE ORDER SCREEN
                  <div className="text-center py-12 space-y-6 max-w-md mx-auto">
                    <div className="w-20 h-20 rounded-2xl bg-white/5 border border-white/10 text-slate-500 flex items-center justify-center mx-auto text-3xl">
                      🔍
                    </div>
                    
                    <div className="space-y-2">
                      <h4 className="text-lg font-display font-bold text-white">No Active Orders Tracked</h4>
                      <p className="text-sm text-slate-400">
                        You don&apos;t have any live orders placed in this session. Go ahead and customize items, place an order, or try our interactive simulator instantly!
                      </p>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
                      <button
                        onClick={simulateDemoOrder}
                        className="px-5 py-3 rounded-xl bg-gradient-to-r from-brand-gold to-yellow-500 hover:from-yellow-500 hover:to-brand-gold text-brand-black text-xs font-bold tracking-wide transition-all shadow-lg shadow-brand-gold/20 cursor-pointer animate-pulse"
                      >
                        Simulate Demo Order ➔
                      </button>
                      <button
                        onClick={() => {
                          setIsTrackingOpen(false);
                          const el = document.getElementById('menu');
                          el?.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className="px-5 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-white text-xs font-semibold transition-all cursor-pointer"
                      >
                        Browse Specialties
                      </button>
                    </div>
                  </div>
                ) : (
                  // ACTIVE ORDER TRACKING
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    
                    {/* Left Column: Progress, Status and Animation controls */}
                    <div className="lg:col-span-7 space-y-6 text-left">
                      
                      {/* Estimated Time Indicator */}
                      <div className="glass-card p-6 rounded-2xl border border-white/5 relative overflow-hidden bg-gradient-to-br from-brand-surface to-brand-black/40">
                        <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-brand-gold/5 blur-2xl pointer-events-none" />
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center gap-2">
                            <Clock className="w-4 h-4 text-brand-gold" />
                            <span className="text-xs font-mono text-slate-400 uppercase tracking-wider font-semibold">Estimated Arrival</span>
                          </div>
                          {isAutoProgress && trackingStatus !== 'delivered' && (
                            <span className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 text-[10px] font-mono border border-emerald-500/20">
                              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                              Live Tracking
                            </span>
                          )}
                        </div>
                        
                        <div className="flex items-baseline gap-2">
                          <span className="text-4xl lg:text-5xl font-display font-extrabold text-white tracking-tight">
                            {trackingStatus === 'delivered' ? 'Arrived!' : `${trackingTimeRemaining}`}
                          </span>
                          {trackingStatus !== 'delivered' && (
                            <span className="text-base font-medium text-slate-400">minutes</span>
                          )}
                        </div>

                        {/* Progress Bar */}
                        <div className="mt-5 space-y-2">
                          <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden border border-white/5">
                            <div 
                              className="h-full bg-gradient-to-r from-brand-gold to-yellow-500 transition-all duration-1000 ease-out rounded-full shadow-lg shadow-brand-gold/20"
                              style={{ 
                                width: 
                                  trackingStatus === 'placed' ? '15%' :
                                  trackingStatus === 'confirmed' ? '40%' :
                                  trackingStatus === 'preparing' ? '65%' :
                                  trackingStatus === 'delivery' ? '88%' : '100%'
                              }}
                            />
                          </div>
                          <div className="flex justify-between text-[10px] font-mono text-slate-500">
                            <span>Placed</span>
                            <span>Kitchen</span>
                            <span>{trackingOrder.deliveryType === 'Delivery' ? 'On Road' : 'Ready'}</span>
                            <span>Enjoy!</span>
                          </div>
                        </div>
                      </div>

                      {/* Current Status Card */}
                      <div className="p-6 bg-brand-black/60 rounded-2xl border border-white/5 space-y-3">
                        <h4 className="text-sm font-mono text-brand-gold uppercase tracking-wider font-bold">Current Status</h4>
                        <div className="flex gap-4 items-start">
                          <div className="p-3.5 rounded-xl bg-brand-gold/10 text-brand-gold border border-brand-gold/20 shrink-0 text-xl font-bold animate-pulse">
                            {trackingStatus === 'placed' && '📥'}
                            {trackingStatus === 'confirmed' && '✅'}
                            {trackingStatus === 'preparing' && '🍳'}
                            {trackingStatus === 'delivery' && (trackingOrder.deliveryType === 'Delivery' ? '🛵' : '🛍️')}
                            {trackingStatus === 'delivered' && '🎉'}
                          </div>
                          <div className="space-y-1">
                            <h5 className="font-display font-bold text-lg text-white">
                              {trackingStatus === 'placed' && 'Order Received & Drafted'}
                              {trackingStatus === 'confirmed' && 'Accepted & Confirmed'}
                              {trackingStatus === 'preparing' && 'Sizzling in the Kitchen'}
                              {trackingStatus === 'delivery' && (trackingOrder.deliveryType === 'Delivery' ? 'Out for Delivery!' : 'Hot & Ready for Pickup!')}
                              {trackingStatus === 'delivered' && 'Delivered & Completed'}
                            </h5>
                            <p className="text-sm text-slate-300 leading-relaxed">
                              {trackingStatus === 'placed' && 'We have recorded your food details cleanly. Send the compiled draft on WhatsApp so our staff can schedule the chef!'}
                              {trackingStatus === 'confirmed' && 'Dera Bistro staff has officially confirmed your request. Food preparation will begin immediately!'}
                              {trackingStatus === 'preparing' && 'Chefs are grilling patties and sliding pizzas in our 450°C woodsmoke ovens. Freshness takes time!'}
                              {trackingStatus === 'delivery' && (trackingOrder.deliveryType === 'Delivery' ? 'Our prompt rider, Kamran, is sailing through Dera Ismail Khan streets to deliver your hot feast!' : 'Your meal is securely boxed and waiting at our counter. Head over to collect your piping hot package!')}
                              {trackingStatus === 'delivered' && 'Order has been successfully fulfilled. We hope you absolutely love the rich, smokey flavours!'}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Interactive Simulation Dashboard (Playground Controls) */}
                      <div className="p-5 bg-brand-black/40 border border-brand-gold/15 rounded-2xl space-y-4">
                        <div className="flex items-center justify-between flex-wrap gap-2">
                          <div className="flex items-center gap-2">
                            <span className="flex h-2 w-2 rounded-full bg-brand-gold animate-ping"></span>
                            <h5 className="text-xs uppercase font-mono tracking-widest text-brand-gold font-bold">Interactive Simulator controls</h5>
                          </div>
                          <button
                            onClick={() => setIsAutoProgress(!isAutoProgress)}
                            className={`px-3 py-1 rounded-full text-[10px] font-mono border transition-all flex items-center gap-1 cursor-pointer ${
                              isAutoProgress 
                                ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' 
                                : 'bg-white/5 border-white/10 text-slate-400'
                            }`}
                          >
                            <RefreshCw className={`w-2.5 h-2.5 ${isAutoProgress ? 'animate-spin' : ''}`} />
                            {isAutoProgress ? 'Auto-Progressing (20s)' : 'Manual Selection Only'}
                          </button>
                        </div>
                        
                        <p className="text-[11px] text-slate-400">
                          Try clicking different phases below to manually override the current status and check corresponding UI animations and rider details:
                        </p>

                        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 pt-1">
                          {(['placed', 'confirmed', 'preparing', 'delivery', 'delivered'] as const).map((status) => {
                            const isCurrent = trackingStatus === status;
                            return (
                              <button
                                key={status}
                                onClick={() => {
                                  setTrackingStatus(status);
                                  setIsAutoProgress(false); // Pause auto progress when manually selecting
                                  if (status === 'placed') setTrackingTimeRemaining(35);
                                  if (status === 'confirmed') setTrackingTimeRemaining(30);
                                  if (status === 'preparing') setTrackingTimeRemaining(18);
                                  if (status === 'delivery') setTrackingTimeRemaining(7);
                                  if (status === 'delivered') setTrackingTimeRemaining(0);
                                  showToast(`Manual Simulation: ${status.toUpperCase()}`);
                                }}
                                className={`py-2 rounded-lg text-xs font-mono transition-all border font-bold capitalize cursor-pointer ${
                                  isCurrent
                                    ? 'bg-brand-gold text-brand-black border-brand-gold shadow-lg shadow-brand-gold/10'
                                    : 'bg-brand-black/60 border-white/5 text-slate-400 hover:text-white hover:border-white/10'
                                }`}
                              >
                                {status === 'delivery' && trackingOrder.deliveryType === 'Pickup' ? 'Pickup Ready' : status}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                    </div>

                    {/* Right Column: Order breakdown, customer details and contacts */}
                    <div className="lg:col-span-5 space-y-6 text-left">
                      
                      {/* Customer Details Box */}
                      <div className="p-5 bg-brand-black/40 rounded-2xl border border-white/5 space-y-3">
                        <h4 className="text-xs uppercase font-mono tracking-wider text-slate-400 font-bold block">Delivery Details</h4>
                        
                        <div className="space-y-2 text-xs">
                          <div className="flex justify-between">
                            <span className="text-slate-400">Customer Name:</span>
                            <span className="text-white font-semibold">{trackingOrder.name}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-400">Contact Number:</span>
                            <span className="text-white font-mono">{trackingOrder.phone}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-400">Fulfillment Type:</span>
                            <span className={`font-mono font-bold uppercase tracking-wider text-[10px] px-2 py-0.5 rounded border ${
                              trackingOrder.deliveryType === 'Delivery' 
                                ? 'bg-indigo-500/10 text-indigo-300 border-indigo-500/20' 
                                : 'bg-amber-500/10 text-amber-300 border-amber-500/20'
                            }`}>
                              {trackingOrder.deliveryType === 'Delivery' ? '🚴 Delivery' : '🛍️ Self-Pickup'}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-400">Payment Option:</span>
                            <span className="text-white">{trackingOrder.paymentMethod}</span>
                          </div>
                          
                          {trackingOrder.deliveryType === 'Delivery' && (
                            <div className="pt-2 border-t border-white/5 space-y-1">
                              <span className="text-slate-400 block">Deliver To Address:</span>
                              <div className="p-2.5 rounded bg-black/40 border border-white/5 text-[11px] text-slate-300 flex items-start gap-2 leading-relaxed">
                                <MapPin className="w-3.5 h-3.5 text-brand-gold shrink-0 mt-0.5" />
                                <span>{trackingOrder.address}</span>
                              </div>
                            </div>
                          )}
                          
                          {trackingOrder.notes && (
                            <div className="pt-2 border-t border-white/5 space-y-1">
                              <span className="text-slate-400 block">Chef Instructions:</span>
                              <p className="italic text-slate-400 text-[11px] bg-white/5 p-2 rounded border border-white/5">
                                &quot;{trackingOrder.notes}&quot;
                              </p>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Rider Profile (Only visible if Delivery and Out for delivery / delivered) */}
                      {trackingOrder.deliveryType === 'Delivery' && (trackingStatus === 'delivery' || trackingStatus === 'delivered') && (
                        <motion.div 
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="p-5 bg-gradient-to-br from-brand-gold/10 to-transparent rounded-2xl border border-brand-gold/20 space-y-4"
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-12 h-12 rounded-full overflow-hidden bg-brand-black border border-brand-gold/30 shrink-0 flex items-center justify-center font-display font-extrabold text-brand-gold text-sm">
                              KK
                            </div>
                            <div className="flex-1">
                              <span className="text-[9px] uppercase font-mono tracking-widest text-brand-gold font-bold block">Assigned Rider</span>
                              <h5 className="font-display font-bold text-sm text-white">Kamran Khan</h5>
                              <p className="text-[10px] text-slate-400">Honda CD-70 Red (DIK-482)</p>
                            </div>
                            <div className="flex gap-2">
                              <a
                                href="tel:+923299353321"
                                className="p-2 rounded-full bg-brand-gold text-brand-black hover:bg-yellow-500 transition-colors"
                                title="Call Rider"
                              >
                                <Phone className="w-3.5 h-3.5" />
                              </a>
                              <a
                                href="https://wa.me/923299353321"
                                target="_blank"
                                rel="noreferrer"
                                className="p-2 rounded-full bg-emerald-600 text-white hover:bg-emerald-500 transition-colors shrink-0"
                                title="WhatsApp Rider"
                              >
                                <Send className="w-3.5 h-3.5" />
                              </a>
                            </div>
                          </div>
                        </motion.div>
                      )}

                      {/* Order Items Basket summary */}
                      <div className="p-5 bg-brand-black/40 rounded-2xl border border-white/5 space-y-4">
                        <div className="flex justify-between items-center border-b border-white/5 pb-2">
                          <h4 className="text-xs uppercase font-mono tracking-wider text-slate-400 font-bold">Items Summary</h4>
                          <span className="text-[10px] text-slate-500 font-mono">Placed at {trackingOrder.timestamp}</span>
                        </div>

                        <div className="space-y-2.5 max-h-40 overflow-y-auto pr-1">
                          {trackingOrder.items.map((ci, index) => (
                            <div key={index} className="flex justify-between items-center text-xs text-slate-300 py-1 border-b border-white/5 last:border-0">
                              <div>
                                <span className="font-bold text-white">{ci.quantity}x</span> {ci.item.name} {ci.selectedOption ? `(${ci.selectedOption})` : ''}
                              </div>
                              <span className="font-mono text-brand-gold">Rs {ci.selectedPrice * ci.quantity}</span>
                            </div>
                          ))}
                        </div>

                        <div className="pt-3 border-t border-white/5 flex justify-between text-xs">
                          <span className="text-slate-400 font-bold">Order Total:</span>
                          <span className="font-mono text-brand-gold font-extrabold text-sm">Rs {trackingOrder.total}</span>
                        </div>
                      </div>

                      {/* External actions */}
                      <div className="flex gap-3">
                        <button
                          onClick={sendToWhatsApp}
                          className="flex-1 px-4 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold tracking-wide transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-emerald-900/10"
                        >
                          <Send className="w-3.5 h-3.5" /> Open WhatsApp Draft
                        </button>
                        <button
                          onClick={() => {
                            navigator.clipboard.writeText(lastOrderDetails || `Order ID: ${trackingOrder.id}\nStatus: ${trackingStatus}\nTotal: Rs ${trackingOrder.total}`);
                            showToast('Order info copied!');
                          }}
                          className="px-4 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-white text-xs font-semibold transition-all cursor-pointer"
                        >
                          Copy details
                        </button>
                      </div>

                    </div>

                  </div>
                )}

              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>


      {/* ------------------ 12) FLOATING HELP & CHAT WIDGET ------------------ */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3">
        {/* Floating Chat Bubble */}
        <AnimatePresence>
          {isHelpOpen && (
            <motion.div
              initial={{ opacity: 0, y: 15, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              className="w-80 bg-brand-surface border border-white/10 rounded-2xl overflow-hidden shadow-2xl"
            >
              {/* Card Header */}
              <div className="p-4 bg-gradient-to-r from-brand-gold to-yellow-600 text-brand-black flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full overflow-hidden border border-black/20 bg-black shrink-0">
                    <img 
                      src={bistroLogo} 
                      alt="Dera Bistro Logo" 
                      className="w-full h-full object-cover animate-pulse"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div>
                    <h4 className="font-display font-extrabold text-sm text-brand-black leading-tight">Dera Bistro Helper</h4>
                    <span className="text-[9px] font-mono font-bold text-slate-900 block">Instant Inquiries</span>
                  </div>
                </div>
                <button
                  onClick={() => setIsHelpOpen(false)}
                  className="p-1 rounded-full bg-black/10 hover:bg-black/25 text-brand-black"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Chat Body */}
              <div className="p-4 space-y-4 max-h-[300px] overflow-y-auto text-left text-xs text-slate-300">
                <div className="space-y-2">
                  <p className="p-3.5 rounded-xl bg-white/5 border border-white/10 leading-relaxed text-slate-200">
                    Assalam-o-Alaikum! Welcome to the premium **Dera Bistro** MVP showcase website. How can we help you today?
                  </p>
                  <p className="text-[10px] text-slate-400 pl-1 font-mono">Sent 11:00 AM</p>
                </div>

                {helpMessageSent ? (
                  <div className="space-y-2 text-right">
                    <p className="p-3 rounded-xl bg-brand-gold/10 text-brand-gold-soft border border-brand-gold/20 inline-block">
                      {helpInput || "I'd like to check burger deals."}
                    </p>
                    <div className="space-y-3 pt-3 text-left">
                      <p className="p-3.5 rounded-xl bg-white/5 border border-white/10 text-slate-300 leading-normal">
                        Thanks for reaching out! We've generated a fast-link. Click the button below to text Dera Bistro immediately on WhatsApp.
                      </p>
                      <a
                        href={`https://wa.me/923299353321?text=${encodeURIComponent(helpInput || "Hi Dera Bistro, I need help choosing a meal deal.")}`}
                        target="_blank"
                        rel="noreferrer"
                        className="w-full py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-center block"
                      >
                        Message on WhatsApp
                      </a>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <p className="text-[10px] uppercase font-mono tracking-widest text-slate-400 block font-bold">
                      Owner Recommendations
                    </p>
                    <div className="grid grid-cols-1 gap-1.5">
                      {[
                        'Inquire about Burger Deals',
                        'Ask for Pizza Party Sizes',
                        'Dine-in booking for families',
                        'Desi menu availability today'
                      ].map((item, idx) => (
                        <button
                          key={idx}
                          onClick={() => {
                            setHelpInput(item);
                            setHelpMessageSent(true);
                          }}
                          className="w-full p-2.5 rounded-lg bg-white/5 hover:bg-brand-gold/10 border border-white/5 text-left text-xs hover:border-brand-gold/30 text-slate-300 hover:text-white transition-all flex items-center justify-between group"
                        >
                          <span>{item}</span>
                          <ChevronRight className="w-3.5 h-3.5 text-brand-gold group-hover:translate-x-0.5 transition-transform" />
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Chat Input */}
              {!helpMessageSent && (
                <div className="p-3 border-t border-white/10 flex gap-2">
                  <input
                    type="text"
                    value={helpInput}
                    onChange={(e) => setHelpInput(e.target.value)}
                    placeholder="Ask Dera Bistro..."
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        setHelpMessageSent(true);
                      }
                    }}
                    className="flex-grow bg-brand-black text-slate-200 border border-white/5 focus:border-brand-gold/50 rounded-lg p-2 text-xs"
                  />
                  <button
                    onClick={() => setHelpMessageSent(true)}
                    className="p-2 rounded-lg bg-brand-gold hover:bg-yellow-500 text-brand-black"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Float Main Button */}
        <button
          onClick={() => setIsHelpOpen(!isHelpOpen)}
          className="p-4 rounded-full bg-gradient-to-r from-brand-gold to-yellow-500 hover:from-yellow-500 hover:to-brand-gold text-brand-black shadow-2xl shadow-brand-gold/30 flex items-center gap-2 group transition-all"
        >
          <MessageSquare className="w-5 h-5 animate-pulse" />
          <span className="text-xs font-bold max-w-0 overflow-hidden group-hover:max-w-[120px] transition-all duration-300 uppercase tracking-wider whitespace-nowrap block">
            Need Help Choosing?
          </span>
        </button>
      </div>


      {/* ------------------ 13) FOOTER SECTION ------------------ */}
      <footer className="bg-brand-black border-t border-white/10 pt-16 pb-8 relative z-10 text-left">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
            
            {/* Wordmark Column */}
            <div className="lg:col-span-4 space-y-4">
              <a href="#home" className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full overflow-hidden border border-brand-gold bg-black shrink-0">
                  <img 
                    src={bistroLogo} 
                    alt="Dera Bistro Logo" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                    id="footer-logo"
                  />
                </div>
                <span className="font-display font-bold text-2xl tracking-tight text-white">
                  DERA<span className="text-brand-gold">.</span>BISTRO
                </span>
              </a>
              <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
                Dera Bistro is a premier, family-friendly casual food destination in Dera Ismail Khan, Pakistan. We specialize in flame-grilled burgers, woodsmoke pizzas, tasty wraps, and refreshing mocktails daily till 2 AM.
              </p>
              <div className="flex gap-3">
                <span className="text-[10px] uppercase font-mono tracking-wider bg-white/5 border border-white/10 text-slate-300 px-3 py-1 rounded">
                  ★ rated 4.1 by locals
                </span>
              </div>
            </div>

            {/* Quick Links Column */}
            <div className="lg:col-span-2 space-y-3">
              <h4 className="text-xs uppercase font-mono tracking-widest text-brand-gold block font-bold">
                Quick Navigation
              </h4>
              <ul className="space-y-2 text-xs text-slate-400">
                {['Home', 'Menu', 'Best Sellers', 'Gallery', 'Contact'].map((item) => (
                  <li key={item}>
                    <a href={`#${item.toLowerCase().replace(/\s+/g, '-')}`} className="hover:text-brand-gold transition-colors block">
                      {item}
                    </a>
                  </li>
                ))}
                <li>
                  <button 
                    onClick={() => setIsTrackingOpen(true)} 
                    className="hover:text-brand-gold transition-colors block text-left cursor-pointer text-xs p-0 bg-transparent border-none text-slate-400"
                  >
                    Order Status Tracker
                  </button>
                </li>
              </ul>
            </div>

            {/* Working Hours Column */}
            <div className="lg:col-span-3 space-y-3">
              <h4 className="text-xs uppercase font-mono tracking-widest text-brand-gold block font-bold">
                Business Timings
              </h4>
              <p className="text-xs text-slate-300">
                Serving the culinary needs of Dera Ismail Khan daily:
              </p>
              <ul className="space-y-1 text-xs text-slate-400">
                <li className="flex justify-between">
                  <span>Monday - Sunday:</span>
                  <span className="text-white font-semibold">11:00 AM - 2:00 AM</span>
                </li>
                <li className="flex justify-between pt-1 border-t border-white/5">
                  <span>Dine-In Availability:</span>
                  <span className="text-white">Full Hours</span>
                </li>
                <li className="flex justify-between">
                  <span>Call & WhatsApp Delivery:</span>
                  <span className="text-emerald-400">Till 2:00 AM</span>
                </li>
              </ul>
            </div>

            {/* Helpline / Contact Column */}
            <div className="lg:col-span-3 space-y-4">
              <h4 className="text-xs uppercase font-mono tracking-widest text-brand-gold block font-bold">
                Bistro Hotline
              </h4>
              <p className="text-xs text-slate-400">
                RWJ6+9V5, North Circular Road, Dera Ismail Khan, Pakistan
              </p>
              <div className="space-y-2">
                <a
                  href="tel:+923299353321"
                  className="w-full py-2.5 rounded-lg bg-brand-surface hover:bg-white/5 border border-white/10 text-white font-bold text-xs flex items-center justify-center gap-1.5"
                >
                  <Phone className="w-3.5 h-3.5 text-brand-gold" /> Call 0329 9353321
                </a>
                <a
                  href="https://wa.me/923299353321"
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-1.5"
                >
                  <Send className="w-3.5 h-3.5" /> Order via WhatsApp
                </a>
              </div>
            </div>

          </div>

          <div className="mt-12 pt-8 border-t border-white/10 text-center flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-400">
            <p>
              © {new Date().getFullYear()} Dera Bistro | Dera Ismail Khan, Pakistan. All Rights Reserved.
            </p>
            <p className="text-[10px] text-slate-500">
              Premium Concept MVP Demo designed for client-facing presentation.
            </p>
          </div>
        </div>
      </footer>

    </div>
  );
}
