/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Analytics } from '@vercel/analytics/react';
import { 
  CheckCircle2, 
  Leaf, 
  Sparkles, 
  ShieldCheck,
  Instagram,
  Linkedin,
  Twitter,
  Facebook,
  Menu,
  X,
  AlertCircle,
  HelpCircle,
  Zap,
  ArrowRight,
  TrendingUp,
  ShoppingBag,
  ExternalLink,
  Award,
  Mail,
  Phone,
  MapPin,
  Send,
  ChevronDown,
  Search,
  BookOpen,
  ArrowLeft
} from 'lucide-react';

type Language = 'tr' | 'en';

const TRENDYOL_SHOP_URL = "https://www.trendyol.com/magaza/melit-farm-m-1080013?channelId=1&sst=0&sk=1";

const translations = {
  tr: {
    navHome: "Anasayfa",
    navBenefits: "Neden Melit Farm?",
    navProducts: "Ürünlerimiz",
    navWhatInside: "Paket İçeriği",
    navRegularity: "Düzenli Tüketim",
    navFaq: "SSS",
    navDictionary: "Fonksiyonel Gıda Sözlüğü",
    navShop: "Trendyol'da Keşfet",

    heroBadgeSugarFree: "C Vitamini Kaynağı",
    heroBadgeNoSalt: "Tuz/Şeker İlavesiz",
    heroBadgeNoPreservatives: "Koruyucu İçermez",
    heroTitle: "Kolajen Tüketmenin En Keyifli ve En Doğal Yolu!",
    heroSubtitle: "Melit Farm ile günlük kolajen ihtiyacınızı, en sevdiğiniz kuru yemiş ve meyvelerle zahmetsizce karşılayın.",
    heroBtnDiscover: "Trendyol'da Keşfet",
    heroBtnStory: "Bizi Tanıyın",

    painHeader: "Kolajen rutinini yarıda bıraktıran 3 neden:",
    painItem1: "Toz paketleri taşımak ve her sabah bir şeylerle çalkalamak zahmetli.",
    painItem2: "Gummy formlar ve aromalı shot’lar doğal hissettirmekten uzak.",
    painItem3: "Kemik suyu hazırlayıp her gün içmek günlük koşturmacamız içinde neredeyse imkansız.",
    
    solutionHeader: "Alışkanlıklarınızı değiştirmeyin, kolajeni onlara dahil edin!",
    solutionDesc: "Melit Farm, en sevdiğiniz kuru yemiş ve meyveleri kolajenle kapladı. Hem pratik, hem temiz, hem lezzetli!",

    productsHeading: "Sağlıklı ve fonksiyonel atıştırmalıklarımızla tanış",
    product1Name: "Melit Farm Kolajen Kaplı Kaju (40g)",
    product2Name: "Melit Farm Kolajen Kaplı Fındık (40g)",
    product3Name: "Melit Farm Kolajen Kaplı Badem (40g)",
    product4Name: "Melit Farm Kolajen Kaplı Kuru Dut (30g)",
    productBtnBuy: "Trendyol'da Satın Al",

    insideHeading: "Her bir pakette ne var?",
    insideItem1Title: "5g Kolajen",
    insideItem1Desc: "Düzenli tüketim için ideal doz.",
    insideItem2Title: "+ Protein & C Vitamini",
    insideItem2Desc: "Kolajen emilimini ve etkisini destekleyen güçlü kombinasyon.",
    insideItem3Title: "Katkısız",
    insideItem3Desc: "Şeker, tuz, koruyucu içermeyen temiz içerik.",

    regularityHeading: "Kolajenin faydasını görebilmek için en önemli kural: Düzenli Tüketim",
    regularityOffice: "Ofiste",
    regularityOfficeTag: "Odak & Işıltı",
    regularitySport: "Sporda",
    regularitySportTag: "Aktif Yaşam",
    regularityDaily: "Günlük Yaşamda",
    regularityDailyTag: "Kişisel Bakım",

    footerFinalCTA: "Şimdi Deneyin",
    footerDesc: "Yenilikçi kolajen teknolojisiyle; temiz içerikli, premium ve fonksiyonel atıştırmalıklar geliştiriyoruz.",
    footerShop: "Mağaza",
    footerLinkAll: "Tüm Ürünler",
    footerLinkNuts: "Kolajenli Kuruyemişler",
    footerLinkFruits: "Kuru Meyveler",
    footerLinkBundles: "Paketler",
    footerSupport: "Destek",
    footerLinkShipping: "Teslimat Bilgisi",
    footerLinkReturns: "İadeler & Değişimler",
    footerLinkWholesale: "Toptan Satış",
    footerLinkFaq: "Sıkça Sorulan Sorular",
    footerNewsletter: "Bülten",
    footerNewsletterSub: "Özel teklifler ve sağlık ipuçları için çiftlik topluluğuna katılın.",
    footerPlaceholder: "E-posta adresi",
    footerBtnSubscribe: "Abone Ol",
    footerRights: "© 2026 MELIT FARM. TÜM HAKLARI SAKLIDIR.",
    footerLinkPrivacy: "Gizlilik Politikası",
    footerLinkTerms: "Kullanım Koşulları",
    footerLinkCookies: "Çerezler"
  },
  en: {
    navHome: "Home",
    navBenefits: "Why Melit Farm?",
    navProducts: "Our Products",
    navWhatInside: "Pack Info",
    navRegularity: "Regular Consumption",
    navFaq: "FAQ",
    navDictionary: "Functional Food Dictionary",
    navShop: "Discover on Trendyol",

    heroBadgeSugarFree: "Source of Vitamin C",
    heroBadgeNoSalt: "No Added Salt/Sugar",
    heroBadgeNoPreservatives: "Preservative Free",
    heroTitle: "The Most Delightful and Natural Way to Consume Collagen!",
    heroSubtitle: "Meet your daily collagen needs effortlessly with your favorite dried fruits and nuts through Melit Farm.",
    heroBtnDiscover: "Discover on Trendyol",
    heroBtnStory: "About Us",

    painHeader: "3 reasons that disrupt your collagen routine:",
    painItem1: "Carrying powder packs and shaking them with drinks every morning is troublesome.",
    painItem2: "Gummy forms and flavored shots are far from feeling natural.",
    painItem3: "Preparing and drinking bone broth daily is almost impossible in our daily rush.",
    
    solutionHeader: "Don't change your habits, incorporate collagen into them!",
    solutionDesc: "Melit Farm coated your favorite nuts and fruits with collagen. Practical, clean, and delicious!",

    productsHeading: "Meet Your Healthy and Functional Snacks",
    product1Name: "Melit Farm Collagen Coated Cashews (40g)",
    product2Name: "Melit Farm Collagen Coated Hazelnuts (40g)",
    product3Name: "Melit Farm Collagen Coated Almonds (40g)",
    product4Name: "Melit Farm Collagen Coated Dried Mulberry (30g)",
    productBtnBuy: "Buy on Trendyol",

    insideHeading: "What's in Every Pack?",
    insideItem1Title: "5g Collagen",
    insideItem1Desc: "Ideal dose for regular consumption.",
    insideItem2Title: "+ Protein & Vitamin C",
    insideItem2Desc: "A powerful combination supporting collagen absorption and efficacy.",
    insideItem3Title: "Additive-Free",
    insideItem3Desc: "Clean ingredients with zero sugar, salt, or preservatives.",

    regularityHeading: "The most important rule to see the benefit of collagen: Regular Consumption",
    regularityOffice: "At the Office",
    regularityOfficeTag: "Focus & Glow",
    regularitySport: "During Sports",
    regularitySportTag: "Active Life",
    regularityDaily: "In Daily Life",
    regularityDailyTag: "Selfcare",

    footerFinalCTA: "Try Now",
    footerDesc: "With innovative collagen technology; we develop clean-ingredient, premium, and functional snacks.",
    footerShop: "Shop",
    footerLinkAll: "All Products",
    footerLinkNuts: "Collagen Nuts",
    footerLinkFruits: "Dried Fruits",
    footerLinkBundles: "Bundles",
    footerSupport: "Support",
    footerLinkShipping: "Shipping Info",
    footerLinkReturns: "Returns & Exchanges",
    footerLinkWholesale: "Wholesale",
    footerLinkFaq: "FAQ",
    footerNewsletter: "Newsletter",
    footerNewsletterSub: "Join the farm community for exclusive offers and wellness tips.",
    footerPlaceholder: "Email address",
    footerBtnSubscribe: "Subscribe",
    footerRights: "© 2026 MELIT FARM. ALL RIGHTS RESERVED.",
    footerLinkPrivacy: "Privacy Policy",
    footerLinkTerms: "Terms of Service",
    footerLinkCookies: "Cookies"
  }
};

interface LanguageContextProps {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: keyof typeof translations['tr']) => string;
}

const LanguageContext = createContext<LanguageContextProps | undefined>(undefined);

const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLang] = useState<Language>('tr'); // Default to TR as requested

  React.useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const t = (key: keyof typeof translations['tr']) => {
    return translations[lang][key] || translations['tr'][key] || '';
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

const LanguageSelector = () => {
  const { lang, setLang } = useLanguage();
  return (
    <div className="flex bg-white/25 p-1 rounded-full border border-white/30 text-xs font-semibold select-none shadow-inner">
      <button 
        onClick={() => setLang('tr')} 
        className={`px-3.5 py-1.5 rounded-full transition-all duration-300 ${lang === 'tr' ? 'bg-melit-brown text-white shadow-sm' : 'text-melit-brown hover:bg-white/15'}`}
        aria-label="Türkçe"
      >
        TR
      </button>
      <button 
        onClick={() => setLang('en')} 
        className={`px-3.5 py-1.5 rounded-full transition-all duration-300 ${lang === 'en' ? 'bg-melit-brown text-white shadow-sm' : 'text-melit-brown hover:bg-white/15'}`}
        aria-label="English"
      >
        EN
      </button>
    </div>
  );
};

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { t, lang } = useLanguage();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between glass rounded-full px-6 py-3">
        <button 
          onClick={() => {
            window.location.hash = "";
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="flex items-center cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-melit-pink/50 rounded-lg"
          aria-label="Scroll to top"
        >
          <img 
            src="https://i.ibb.co/6RYh1pv7/melitfarm-logo-full-color.png"
            alt="Melit Farm Logo"
            className="h-12 md:h-14 w-auto object-contain"
            referrerPolicy="no-referrer"
          />
        </button>
        
        <div className="hidden lg:flex items-center space-x-6 text-xs uppercase tracking-widest text-melit-brown font-semibold">
          <a href="#benefits" className="hover:text-melit-pink transition-colors">{t('navBenefits')}</a>
          <a href="#products" className="hover:text-melit-pink transition-colors">{t('navProducts')}</a>
          <a href="#inside" className="hover:text-melit-pink transition-colors">{t('navWhatInside')}</a>
          <a href="#faq" className="hover:text-melit-pink transition-colors">{t('navFaq')}</a>
          <a href="#sozluk" className="hover:text-melit-pink transition-colors">{t('navDictionary')}</a>
        </div>

        <div className="hidden lg:flex items-center space-x-4">
          <LanguageSelector />
          <a 
            href={TRENDYOL_SHOP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-melit-pink text-white px-6 py-2 rounded-full text-xs font-bold hover:opacity-90 transition-opacity flex items-center gap-1.5 shadow-sm"
          >
            <ShoppingBag size={14} />
            {t('navShop').toLocaleUpperCase(lang === 'tr' ? 'tr-TR' : 'en-US')}
          </a>
        </div>

        <button className="lg:hidden text-melit-brown p-1.5" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence mode="wait">
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="lg:hidden absolute top-20 left-6 right-6 glass rounded-3xl p-6 flex flex-col space-y-4 shadow-xl"
          >
            <a href="#benefits" className="text-lg font-semibold text-melit-brown" onClick={() => setIsOpen(false)}>{t('navBenefits')}</a>
            <a href="#products" className="text-lg font-semibold text-melit-brown" onClick={() => setIsOpen(false)}>{t('navProducts')}</a>
            <a href="#inside" className="text-lg font-semibold text-melit-brown" onClick={() => setIsOpen(false)}>{t('navWhatInside')}</a>
            <a href="#faq" className="text-lg font-semibold text-melit-brown" onClick={() => setIsOpen(false)}>{t('navFaq')}</a>
            <a href="#sozluk" className="text-lg font-semibold text-melit-brown" onClick={() => setIsOpen(false)}>{t('navDictionary')}</a>
            <div className="flex items-center justify-between pt-4 border-t border-melit-brown/10">
              <LanguageSelector />
              <a 
                href={TRENDYOL_SHOP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-melit-pink text-white px-6 py-3 rounded-xl font-bold text-sm skeleton flex items-center gap-2"
              >
                <ShoppingBag size={16} />
                {t('navShop').toLocaleUpperCase(lang === 'tr' ? 'tr-TR' : 'en-US')}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  const { t, lang } = useLanguage();

  return (
    <section id="hero" className="min-h-screen pt-32 pb-16 px-6 flex items-center justify-center bg-melit-beige">
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Sol Sütun: Başlık, Alt Başlık, Rozetler, Buton */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-7 flex flex-col items-start text-left"
        >
          {/* Rozet Grubu */}
          <div className="flex flex-wrap gap-2.5 mb-6">
            <span className="px-4.5 py-1.5 rounded-full text-xs font-bold bg-melit-pink text-white tracking-widest shadow-sm shadow-melit-pink/20 hover:scale-[1.03] transition-transform duration-300 cursor-default">
              {t('heroBadgeSugarFree').toLocaleUpperCase(lang === 'tr' ? 'tr-TR' : 'en-US')}
            </span>
            <span className="px-4 py-1.5 rounded-full text-xs font-bold bg-melit-mint/20 text-melit-brown tracking-widest border border-melit-mint/30">
              {t('heroBadgeNoSalt').toLocaleUpperCase(lang === 'tr' ? 'tr-TR' : 'en-US')}
            </span>
            <span className="px-4 py-1.5 rounded-full text-xs font-bold bg-melit-gold/25 text-melit-brown tracking-widest border border-melit-gold/30">
              {t('heroBadgeNoPreservatives').toLocaleUpperCase(lang === 'tr' ? 'tr-TR' : 'en-US')}
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-melit-brown leading-[1.12] mb-6">
            {t('heroTitle')}
          </h1>
          
          <p className="text-lg md:text-xl text-melit-brown/80 mb-8 max-w-2xl leading-relaxed font-light">
            {t('heroSubtitle')}
          </p>
          
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-4 sm:space-y-0 sm:space-x-4 w-full sm:w-auto">
            <a 
              href={TRENDYOL_SHOP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-melit-pink text-white px-10 py-5 rounded-full text-lg font-bold shadow-lg shadow-melit-pink/25 hover:scale-105 transition-transform text-center flex items-center justify-center gap-2"
            >
              <ShoppingBag size={20} />
              {t('heroBtnDiscover')}
            </a>
            <a 
              href="#benefits" 
              className="glass text-melit-brown px-10 py-5 rounded-full text-lg font-bold hover:bg-white/40 transition-colors text-center"
            >
              {t('heroBtnStory')}
            </a>
          </div>
        </motion.div>

        {/* Sağ Sütun: Premium Yaşam Tarzı / Ürün Görseli */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="lg:col-span-5 w-full aspect-[4/5] rounded-[48px] overflow-hidden shadow-xl border border-white/20 relative bg-melit-beige flex items-center justify-center p-0"
        >
          <img 
            src="https://i.hizliresim.com/rrincbq.png" 
            alt="Melit Farm Premium Collagen Snacks" 
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-melit-beige/20 via-transparent to-transparent pointer-events-none" />
        </motion.div>
      </div>
    </section>
  );
};

const PainAndSolution = () => {
  const { t, lang } = useLanguage();

  const pains = [
    {
      key: "painItem1" as const,
    },
    {
      key: "painItem2" as const,
    },
    {
      key: "painItem3" as const,
    }
  ];

  return (
    <section id="benefits" className="py-24 px-6 bg-melit-mint/20 border-y border-melit-mint/15">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-stretch">
          
          {/* Sol Sütun: Problem / Pain Points */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass rounded-[40px] p-8 md:p-12 flex flex-col justify-between border-white/30"
          >
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-melit-brown mb-8 leading-tight">
                {t('painHeader')}
              </h2>

              <div className="space-y-6">
                {pains.map((pain, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <span className="w-6 h-6 rounded-full bg-melit-pink/10 flex items-center justify-center text-melit-pink mt-1 shrink-0 font-bold text-xs">
                      !
                    </span>
                    <p className="text-melit-brown/80 font-normal leading-relaxed text-base">
                      {t(pain.key)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
            

          </motion.div>

          {/* Sağ Sütun: Çözüm / Solution */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-white/40 backdrop-blur-md rounded-[40px] p-8 md:p-12 flex flex-col justify-between border border-white/60 relative overflow-hidden"
          >


            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-melit-brown mb-8 leading-tight">
                {t('solutionHeader')}
              </h2>

              <p className="text-lg md:text-xl text-melit-brown leading-relaxed font-light mb-8">
                {t('solutionDesc')}
              </p>

              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="text-melit-pink shrink-0" size={20} />
                  <span className="text-sm font-semibold text-melit-brown">
                    {lang === 'tr' ? "Kolajeni sevdiren devrimsel lezzet" : "Revolutionary taste that makes you love collagen"}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="text-melit-pink shrink-0" size={20} />
                  <span className="text-sm font-semibold text-melit-brown">
                    {lang === 'tr' ? "İş yerinde, arabada, sporda her an yanında" : "Always with you at work, in the car, or during sports"}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="text-melit-pink shrink-0" size={20} />
                  <span className="text-sm font-semibold text-melit-brown">
                    {lang === 'tr' ? "Katkısız, temiz ve saf formül" : "Additive-free, clean, and pure formula"}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-12">
              <a 
                href="#products"
                className="bg-melit-brown text-white w-full py-4 px-6 rounded-2xl font-bold uppercase text-center hover:opacity-90 transition-opacity block shadow-md tracking-wider"
              >
                {lang === 'tr' ? "ürünleri keşfet" : "explore products"}
              </a>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

const Products = () => {
  const { t, lang } = useLanguage();

  const products = [
    {
      id: 1,
      nameKey: "product1Name" as const,
      price: "₺180.00",
      color: "bg-melit-pink/10",
      textColor: "text-melit-pink",
      accentBorder: "group-hover:border-melit-pink/30",
      weight: "40g",
      image: "https://img1.wsimg.com/isteam/ip/51247fa5-bebb-4fe6-806a-feb8e9e91308/Gemini_Generated_Image_wldylvwldylvwldy.png/:/cr=t:0%25,l:0%25,w:100%25,h:100%25/rs=w:730,h:730,cg:true"
    },
    {
      id: 2,
      nameKey: "product2Name" as const,
      price: "₺210.00",
      color: "bg-melit-mint/15",
      textColor: "text-melit-brown",
      accentBorder: "group-hover:border-melit-mint/40",
      weight: "40g",
      image: "https://img1.wsimg.com/isteam/ip/51247fa5-bebb-4fe6-806a-feb8e9e91308/Gemini_Generated_Image_qs9uzsqs9uzsqs9u.png/:/cr=t:0%25,l:0%25,w:100%25,h:100%25/rs=w:730,h:730,cg:true"
    },
    {
      id: 3,
      nameKey: "product3Name" as const,
      price: "₺195.00",
      color: "bg-melit-gold/15",
      textColor: "text-melit-gold",
      accentBorder: "group-hover:border-melit-gold/40",
      weight: "40g",
      image: "https://img1.wsimg.com/isteam/ip/51247fa5-bebb-4fe6-806a-feb8e9e91308/Gemini_Generated_Image_x9c213x9c213x9c2.png/:/cr=t:0%25,l:0%25,w:100%25,h:100%25/rs=w:730,h:730,cg:true"
    },
    {
      id: 4,
      nameKey: "product4Name" as const,
      price: "₺175.00",
      color: "bg-white/40",
      textColor: "text-melit-pink",
      accentBorder: "group-hover:border-white/60",
      weight: "30g",
      image: "https://img1.wsimg.com/isteam/ip/51247fa5-bebb-4fe6-806a-feb8e9e91308/Gemini_Generated_Image_vp6o35vp6o35vp6o.png/:/rs=w:730,h:730,cg:true,m/cr=w:730,h:730"
    }
  ];

  return (
    <section id="products" className="py-24 px-6 bg-melit-beige">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-xl">
            <span className="text-melit-pink font-bold uppercase tracking-widest text-sm mb-3 block">
              {lang === 'tr' ? "ÜRÜNLERİMİZ" : "OUR PRODUCTS"}
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-melit-brown leading-[1.12]">
              {t('productsHeading')}
            </h2>
          </div>
          <div>
            <a 
              href={TRENDYOL_SHOP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="glass hover:bg-white/40 font-bold px-8 py-4 rounded-full flex items-center gap-2 text-melit-brown transition-colors text-sm"
            >
              {lang === 'tr' ? "Tümünü Trendyol'da Gör" : "See All on Trendyol"}
              <ExternalLink size={16} />
            </a>
          </div>
        </div>

        {/* 4'lü Grid Yapısı */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <motion.div
              key={product.id}
              whileHover={{ y: -10 }}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className={`${product.color} rounded-[36px] p-6 flex flex-col justify-between group cursor-pointer border border-white/20 hover:shadow-lg transition-all duration-300`}
            >
              <div>
                <div className="w-full aspect-square rounded-[24px] overflow-hidden mb-6 shadow-inner relative">
                  <img 
                    src={product.image} 
                    alt={t(product.nameKey)} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <h3 className="text-xl font-bold text-melit-brown mb-2 group-hover:text-melit-pink transition-colors">
                  {t(product.nameKey)}
                </h3>
              </div>
              
              <div className="mt-4 flex items-center justify-between bg-white/40 p-3.5 rounded-2xl border border-white/20">
                <div>
                  <span className="text-xs text-melit-brown/60 block font-medium">
                    {lang === 'tr' ? `${product.weight} Paket` : `${product.weight} Pack`}
                  </span>
                </div>
                <a
                  href={TRENDYOL_SHOP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-melit-brown hover:bg-melit-pink text-white rounded-full transition-all duration-300 flex items-center justify-center shadow-md hover:shadow-lg hover:scale-110"
                  aria-label={lang === 'tr' ? "Sepete Ekle" : "Add to Cart"}
                >
                  <ShoppingBag size={18} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const WhatIsInside = () => {
  const { t, lang } = useLanguage();

  const items = [
    {
      titleKey: "insideItem1Title" as const,
      descKey: "insideItem1Desc" as const,
      icon: <Zap className="text-white" size={24} />,
      gradient: "from-[#DFB765] to-[#B8D8C0]"
    },
    {
      titleKey: "insideItem2Title" as const,
      descKey: "insideItem2Desc" as const,
      icon: <TrendingUp className="text-white" size={24} />,
      gradient: "from-[#E8A5A5] to-[#DFB765]"
    },
    {
      titleKey: "insideItem3Title" as const,
      descKey: "insideItem3Desc" as const,
      icon: <ShieldCheck className="text-white" size={24} />,
      gradient: "from-[#B8D8C0] to-[#E8A5A5]"
    }
  ];

  return (
    <section id="inside" className="py-24 px-6 bg-melit-beige border-t border-melit-brown/5">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-melit-pink font-bold uppercase tracking-widest text-sm mb-3 block">
            {lang === 'tr' ? "PAKET İÇERİĞİ VE BİLEŞENLER" : "INGREDIENTS INFOGRAPHIC"}
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-melit-brown">
            {t('insideHeading')}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {items.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              whileHover={{ scale: 1.02 }}
              className="glass p-8 rounded-[36px] flex flex-col items-center text-center border-white/40"
            >
              <div className={`w-16 h-16 rounded-full bg-gradient-to-tr ${item.gradient} flex items-center justify-center mb-6 shadow`}>
                {item.icon}
              </div>
              <h3 className="text-2xl font-bold text-melit-brown mb-4">
                {t(item.titleKey)}
              </h3>
              <p className="text-melit-brown/70 leading-relaxed font-light text-base">
                {t(item.descKey)}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const WhyRegularityMatters = () => {
  const { t, lang } = useLanguage();

  const gallery = [
    {
      titleKey: "regularityOffice" as const,
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=600&auto=format&fit=crop",
      tagKey: "regularityOfficeTag" as const
    },
    {
      titleKey: "regularitySport" as const,
      image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=600&auto=format&fit=crop",
      tagKey: "regularitySportTag" as const
    },
    {
      titleKey: "regularityDaily" as const,
      image: "https://i.ibb.co/YFNTyk5c/melitfarm-gunluk-yasam.avif",
      tagKey: "regularityDailyTag" as const
    }
  ];

  return (
    <section id="regularity" className="py-24 px-6 bg-melit-beige">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-melit-pink font-bold uppercase tracking-widest text-sm mb-3 block">
            {lang === 'tr' ? "SÜREKLİLİK VE ETKİ" : "CONSISTENCY"}
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-melit-brown max-w-3xl mx-auto leading-tight">
            {t('regularityHeading')}
          </h2>
        </div>

        {/* Asimetrik Galeri Yerleşimi */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {gallery.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="group relative h-[450px] rounded-[36px] overflow-hidden shadow-md cursor-pointer border border-white/20"
            >
              <img 
                src={item.image} 
                alt={t(item.titleKey)} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              {/* Glass overlay text cover */}
              <div className="absolute inset-0 bg-gradient-to-t from-melit-brown/70 via-melit-brown/10 to-transparent flex flex-col justify-end p-8">
                <h3 className="text-2xl font-bold text-white uppercase tracking-wider">
                  {t(item.titleKey)}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Faq = () => {
  const { lang } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqData = [
    {
      tr: {
        question: "Melit Farm ürünlerini farklı kılan nedir?",
        answer: "Bizim amacımız, geleneksel ve sıkıcı takviye alışkanlıklarını tamamen değiştirmek! Vücudunuza iyi gelecek fonksiyonel bileşenleri (kolajen gibi), gün içinde zaten severek tükettiğiniz doğal lezzetlerle bir araya getiriyoruz. Melit Farm ile faydası katlanmış, katkısız, çantanıza atıp her an kolayca tüketebileceğiniz yalın ve tertemiz atıştırmalıklar sunuyoruz. Yani hem kendinize iyi bakıyor hem de lezzetten ödün vermiyorsunuz!"
      },
      en: {
        question: "What makes Melit Farm products different?",
        answer: "Our mission is to completely transform traditional and boring supplement routines! We combine highly functional ingredients that benefit your body (like collagen) with natural, delicious flavors you already enjoy during the day. With Melit Farm, we offer simple and pristinely clean snacks that double the health benefits, are free from additives, and can be tossed directly in your bag for easy consumption anytime. This way, you take great care of yourself without compromising on taste!"
      }
    },
    {
      tr: {
        question: "Ürünleri kimler tüketebilir?",
        answer: "Melit Farm, günün koşturmacasında sağlıklı ve kaliteli bir mola vermek isteyen herkes için ideal! Özellikle şu dinamik gruba çok iyi geliyoruz:\n\n• Günlük kolajen desteğini zahmetsizce almak isteyenler,\n• Temiz içerikli ve sağlıklı atıştırmalık arayanlar,\n• Günlük protein alımını keyifle desteklemek isteyenler,\n• Sporcular, aktif ve enerjik bir yaşam sürenler,\n• Pratik, besleyici ve lezzetli bir ara öğün kurtarıcısı arayanlar."
      },
      en: {
        question: "Who can consume these products?",
        answer: "Melit Farm is ideal for anyone looking to take a healthy, quality break in the midst of daily rush! We especially cater to this dynamic group:\n\n• Anyone wanting to easily receive their daily collagen support,\n• Those searching for clean-ingredient and healthy snacks,\n• People looking to joyfully supplement their daily protein intake,\n• Athletes and individuals living an active, high-energy lifestyle,\n• Anyone in need of a practical, nutritious, and delicious rescue snack."
      }
    },
    {
      tr: {
        question: "Ürünlerinizde kullanılan kolajen tipi nedir?",
        answer: (
          <span>
            Ürünlerimizde, vücut tarafından en hızlı ve en etkili şekilde emilen, yüksek kaliteye sahip <strong>Tip 1 ve Tip 3 hidrolize sığır kolajeni</strong> kullanıyoruz.
          </span>
        )
      },
      en: {
        question: "What type of collagen is used in your products?",
        answer: (
          <span>
            In our products, we use premium quality <strong>Type 1 and Type 3 hydrolyzed bovine collagen</strong>, which is absorbed most quickly and effectively by the human body.
          </span>
        )
      }
    },
    {
      tr: {
        question: "İlave şeker içeriyor mu?",
        answer: "Kesinlikle hayır! Ürünlerimizin hiçbirinde ilave tuz, şeker, yapay tatlandırıcı veya şurup yer almıyor. Melit Farm’ın o çok sevdiğiniz tatlılığı ve gurme lezzeti, tamamen doğanın bize sunduğu kuruyemişlerin ve kuru meyvelerin kendi öz yapısından geliyor."
      },
      en: {
        question: "Does it contain added sugar?",
        answer: "Absolutely not! None of our products contain any added salt, sugar, artificial sweeteners, or syrups. That premium, gourmet sweetness you love from Melit Farm comes entirely from the natural composition of the nuts and dried fruits provided by nature."
      }
    },
    {
      tr: {
        question: "Bir pakette ne kadar kolajen var?",
        answer: (
          <span>
            Melit Farm kolajen kaplı kuruyemiş ve kuru meyve serimizin her bir 40 gramlık paketinde tam <strong>5 gram hidrolize kolajen</strong> bulunuyor. Uzmanlar ve klinik araştırmalar, günlük kolajen peptiti kullanımında 2,5 ila 10 gram arasının harika sonuçlar verdiğini gösteriyor. Bu yüzden tek bir paketimiz, günlük kolajen ihtiyacınızı lezzetli bir ritüelle karşılamanız için en pratik ve ideal dozu sunuyor. Tabii ki yaşam tarzınıza ve ihtiyacınıza göre gün içindeki tüketim miktarınızı ayarlayabilirsiniz.
          </span>
        )
      },
      en: {
        question: "How much collagen is in a single pack?",
        answer: (
          <span>
            Every 40-gram pack of our Melit Farm collagen-coated nut and dried fruit series contains exactly <strong>5 grams of hydrolyzed collagen</strong>. Experts and clinical research show that a daily intake between 2.5 to 10 grams of collagen peptides yields wonderful results. Therefore, a single bag of ours offers the most practical and ideal dose to meet your daily collagen needs as a delicious ritual. You can, of course, adjust your daily intake based on your lifestyle and personal needs.
          </span>
        )
      }
    },
    {
      tr: {
        question: "Kolajenin o bilindik tadı ve kokusu hissediliyor mu?",
        answer: "Kolajen takviyelerindeki en büyük problemi çok iyi biliyoruz: O karakteristik, bazen rahatsız edebilen tat ve koku... Melit Farm olarak buna harika bir çözüm geliştirdik! Özel kaplama teknolojimiz sayesinde kolajenin tadını ve kokusunu tamamen maskeledik. Ürünlerimizi yerken hissedeceğiniz tek şey, taze kuruyemişlerin ve meyvelerin o enfes doğal lezzeti olacak."
      },
      en: {
        question: "Can you taste or smell that familiar collagen flavor?",
        answer: "We know the biggest problem with typical collagen supplements: that characteristic, sometimes unpleasant taste and smell... At Melit Farm, we developed a spectacular solution! Thanks to our proprietary coating technology, we have fully masked the taste and smell of collagen. When enjoying our products, the only thing you will experience is the exquisite, natural flavor of fresh nuts and premium fruits."
      }
    },
    {
      tr: {
        question: "Ürünleri nasıl saklamalıyım?",
        answer: "Melit Farm ürünlerinin ilk günkü tazeliğini, çıtırlığını ve yüksek kalitesini koruyabilmesi için; paketleri doğrudan güneş ışığı almayan, serin ve kuru bir yerde saklamanız yeterli."
      },
      en: {
        question: "How should I store the products?",
        answer: "In order to maintain the first-day freshness, crunch, and high quality of Melit Farm products, simply store the packs in a cool, dry place away from direct sunlight."
      }
    },
    {
      tr: {
        question: "Ürünleriniz diyet dostu mu? Kilo kontrolüne yardımcı olur mu?",
        answer: "Kesinlikle harika birer diyet arkadaşıdır! Ürünlerimizin tuz ve şeker ilavesiz olması, tamamen kuruyemiş ve meyvelerin doğal liflerinden (posa) oluşması sayesinde midede hacim kaplar ve sizi uzun süre tok tutar. Ayrıca içindeki 5 gramlık kolajen desteği de protein alımınızı artırarak metabolizmanızı destekler. Kısacası, sağlıklı atıştırmalık ve ara öğün ihtiyacınızı vicdan azabı çekmeden karşılayabileceğiniz en masum alternatiflerdendir."
      },
      en: {
        question: "Are your products diet-friendly? Do they help with weight management?",
        answer: "Absolutely, they make incredible diet companions! Thanks to being free from added salt and sugar and consisting entirely of the natural dietary fiber of nuts and fruits, they expand in the stomach and keep you full for a long time. Furthermore, the 5-gram collagen support increases your protein intake and supports your metabolism. In short, they are some of the most wholesome alternatives to satisfy your healthy snack and quick meal cravings without any guilt."
      }
    },
    {
      tr: {
        question: "Ürünleriniz gluten içeriyor mu?",
        answer: "Reçetelerimizde doğal olarak gluten içeren hiçbir bileşene yer vermiyoruz. Ancak ürünlerimizin paketlendiği yüksek hijyen standartlarındaki tesisimizde gluten içeren farklı ürünler de işlenebildiği için çok az da olsa çapraz bulaşma riski mevcuttur. Eğer ileri derece gluten hassasiyetiniz veya çölyak hastalığınız varsa, tüketmeden önce paket arkasındaki alerjen bilgilerine göz atmanızı öneririz."
      },
      en: {
        question: "Do your products contain gluten?",
        answer: "We naturally do not include any gluten-containing ingredients in our recipes. However, since different products containing gluten may be processed in our facility with high hygiene standards where our items are packaged, there is a minor risk of cross-contamination. If you have severe gluten sensitivity or celiac disease, we suggest checking the allergen info on the back of the package before consuming."
      }
    },
    {
      tr: {
        question: "Hamilelik veya emzirme döneminde tüketebilir miyim?",
        answer: "Melit Farm ürünleri tamamen temiz ve doğal içeriklidir; ancak hamilelik, emzirme veya özel bir tedavi süreci gibi hassas dönemlerde her bünye farklı reaksiyonlar gösterebilir. Bu yüzden en doğru yönlendirme için tüketmeden önce doktorunuza danışmanızı tavsiye ederiz."
      },
      en: {
        question: "Can I consume them during pregnancy or breastfeeding?",
        answer: "Melit Farm products consist entirely of clean and natural ingredients; however, during sensitive periods such as pregnancy, breastfeeding, or specialized medical treatments, every body can respond differently. Therefore, we highly recommend consulting your physician before consumption for the most accurate guidance."
      }
    },
    {
      tr: {
        question: "Lipozomal C Vitamini nedir ve ne işe yarar?",
        answer: "Lipozomal C vitamini, geleneksel C vitaminlerine kıyasla vücut tarafından çok daha yüksek bir emilimle ve hızla kullanılan özel bir teknolojiyle üretilir. En harika kısmı ise şu: C vitamini, vücudun kendi kolajen üretim mekanizmasını başlatan en önemli anahtardır! Biz de kolajenin etkisini maksimuma çıkarmak ve korumak için bu güçlü teknolojiden faydalanıyoruz."
      },
      en: {
        question: "What is Liposomal Vitamin C and what does it do?",
        answer: "Liposomal Vitamin C is produced using a specialized technology that allows it to be absorbed much more efficiently and used more quickly by the body compared to traditional Vitamin C. The most fantastic part is this: Vitamin C is the most critical key that kickstarts the body's own natural collagen production! We leverage this powerful technology to maximize and protect the efficacy of the collagen."
      }
    },
    {
      tr: {
        question: "Ürünleri günün hangi saatinde tüketmeliyim?",
        answer: "Bunun katı bir kuralı yok, canınız ne zaman isterse! Melit Farm ürünleri ilaç veya geleneksel bir takviye edici gıda olmadığı, tamamen fonksiyonel birer atıştırmalık olduğu için günün her saati tüketilebilir. İster sabah kahvenizin yanında güne enerjik bir başlangıç yaparken, ister öğleden sonra ofis masanızda tatlı krizlerini savuştururken, isterseniz de spordan hemen sonra kaslarınızı beslemek için keyifle tüketebilirsiniz."
      },
      en: {
        question: "At what time of day should I consume the products?",
        answer: "There is no strict rule, whenever your heart desires! Since Melit Farm products are functional snacks rather than medicine or traditional dietary supplements, they can be enjoyed at any self-care hour. Whether starting your day energetically next to your morning coffee, staving off afternoon sweet cravings at your office desk, or nourishing your muscles right after sports, you can consume them with joy."
      }
    },
    {
      tr: {
        question: "Melit Farm ürünlerini nereden satın alabilirim?",
        answer: (
          <span>
            Bize ulaşmak çok kolay! Resmi web sitemiz üzerinden güvenle sipariş verebileceğiniz gibi{" "}
            <a 
              href={TRENDYOL_SHOP_URL} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-[#EDA275] font-bold hover:underline"
            >
              Trendyol’daki resmi Melit Farm mağazamızdan
            </a>{" "}
            de hızlıca sepetinizi oluşturabilirsiniz. Kampanyaları ve avantajlı çoklu paketleri kaçırmamak için bizi Trendyol’da takip etmeyi unutmayın!
          </span>
        )
      },
      en: {
        question: "Where can I buy Melit Farm products?",
        answer: (
          <span>
            Reaching us is extremely simple! You can securely order through our official website, or quickly create your cart directly on our{" "}
            <a 
              href={TRENDYOL_SHOP_URL} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-[#EDA275] font-bold hover:underline"
            >
              official Melit Farm store on Trendyol
            </a>
            . Don't forget to follow us on Trendyol so you won't miss out on special deals and dynamic multi-pack savings!
          </span>
        )
      }
    },
    {
      tr: {
        question: "Kolajen tüketmek neden bu kadar önemli?",
        answer: "Kolajen, aslında vücudumuzu bir arada tutan en güçlü \"tutkaldır.\" Yaşımız ilerledikçe (özellikle 25 yaş sonrasında) vücudumuzun doğal kolajen üretimi azalmaya başlar. Bu da cilt esnekliğinin azalmasına, saç ve tırnakların zayıflamasına, eklemlerin eski esnekliğini kaybetmesine yol açar. Dışarıdan alacağınız kaliteli bir kolajen desteği; cildinizin çok daha parlak, nemli ve sıkı kalmasına, tırnak ve saçlarınızın güçlenmesine ve kendinizi çok daha zinde hissetmenize yardımcı olur."
      },
      en: {
        question: "Why is consuming collagen so important?",
        answer: "Collagen is essentially the strongest \"glue\" that binds our body together. As we age (especially after 25), our body's natural collagen production begins to decline. This leads to reduction in skin elasticity, weakening of hair and nails, and loss of joint flexibility. Premium external collagen support helps keep your skin more radiant, hydrated, and firm, strengthens your hair and nails, and makes you feel much more vital."
      }
    },
    {
      tr: {
        question: "Kuruyemiş ve meyvelerin kolajenle birleşmesi neden özel?",
        answer: "Çünkü doğanın gücü ile bilimi bir araya getiriyoruz! Kuruyemişler (kaju, fındık, badem vb.) vücut hücrelerini koruyan sağlıklı ve kaliteli yağlar açısından oldukça zengindir. Kuru meyveler ise doğal antioksidan depolarıdır. Bu harika besinler kolajenle birleştiğinde, hem emilim kalitesi artar hem de geleneksel takviyelerin yarattığı o \"ilaç içiyormuş\" hissi tamamen ortadan kalkar. Sağlık, hayatınıza en lezzetli haliyle dahil olur!"
      },
      en: {
        question: "Why is combining nuts and fruits with collagen so special?",
        answer: "Because we merge the power of nature with cutting-edge science! Nuts (cashews, hazelnuts, almonds, etc.) are rich in healthy fats that protect body cells. Dried fruits are natural stores of antioxidants. When these exceptional superfoods combine with collagen, both the absorption quality is elevated and the clinical \"taking medicine\" vibe associated with traditional supplements is fully resolved. Wellness becomes part of your life in its most delicious form!"
      }
    }
  ];

  return (
    <section id="faq" className="py-24 px-6 bg-[#FAF8F5] border-t border-melit-brown/5">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-melit-pink font-bold uppercase tracking-widest text-sm mb-3 block">
            {lang === 'tr' ? "SIKÇA SORULAN SORULAR" : "FREQUENTLY ASKED QUESTIONS"}
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-melit-brown">
            {lang === 'tr' ? "Aklınıza Takılanlar" : "Curious About Melit Farm?"}
          </h2>
        </div>

        <div className="space-y-4">
          {faqData.map((item, index) => {
            const current = lang === 'tr' ? item.tr : item.en;
            const isOpen = openIndex === index;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: Math.min(index * 0.05, 0.4) }}
                className="bg-white rounded-[24px] border border-melit-brown/10 p-2 md:p-3 shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full flex items-center justify-between text-left p-4 text-melit-brown text-base md:text-lg font-bold hover:text-melit-pink transition-colors group"
                >
                  <span className="pr-4 leading-snug">{current.question}</span>
                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ type: "spring", stiffness: 200, damping: 15 }}
                    className="w-8 h-8 rounded-full bg-[#FAF8F5] group-hover:bg-[#EDA275]/10 flex items-center justify-center text-[#EDA275] shrink-0"
                  >
                    <ChevronDown size={18} />
                  </motion.div>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="px-4 pb-5 pt-2 text-sm md:text-base text-melit-brown/80 font-light leading-relaxed whitespace-pre-line border-t border-dashed border-melit-brown/5 mt-1">
                        {current.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

const Socials = () => {
  const { lang } = useLanguage();
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
      setIsContactOpen(false);
    }, 2800);
  };

  const socialPlatforms = [
    {
      name: "Instagram",
      handle: "@melitfarm",
      icon: <Instagram size={28} className="text-[#E1306C]" />,
      url: "https://www.instagram.com/melitfarm",
      desc: lang === 'tr' ? "Aktif paylaşımlar ve sağlıklı ipuçları" : "Active updates and wellness lifestyle tips",
      colorClass: "hover:border-[#E1306C]/30 hover:shadow-[#E1306C]/5",
      badgeColor: "bg-[#E1306C]/10 text-[#E1306C]"
    },
    {
      name: "LinkedIn",
      handle: "Melit Farm",
      icon: <Linkedin size={28} className="text-[#0077B5]" />,
      url: "https://tr.linkedin.com/company/melit-farm?trk=public_profile_topcard-current-company",
      desc: lang === 'tr' ? "Kurumsal duyurular ve yenilikçi teknolojiler" : "Corporate announcements & food tech insights",
      colorClass: "hover:border-[#0077B5]/30 hover:shadow-[#0077B5]/5",
      badgeColor: "bg-[#0077B5]/10 text-[#0077B5]"
    }
  ];

  return (
    <section id="socials" className="py-24 px-6 bg-[#FAF8F5] border-t border-melit-brown/5 relative overflow-hidden">
      {/* Decorative subtle background accents */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-melit-pink/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-[#DFB765]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10 text-center">
        <span className="text-melit-pink font-bold uppercase tracking-widest text-sm mb-3 block">
          {lang === 'tr' ? "BİZE ULAŞIN" : "GET IN TOUCH"}
        </span>
        <h2 className="text-3xl md:text-5xl font-bold text-melit-brown mb-4 tracking-tight">
          {lang === 'tr' ? "Atıştırmalıklarımızı nasıl buldunuz?" : "What did you think of our snacks?"}
        </h2>
        <p className="text-melit-brown/70 max-w-2xl mx-auto mb-16 font-light text-base md:text-lg">
          {lang === 'tr' 
            ? "Yorumlarınızı sosyal medyada paylaşarak bizi mutlu edin ya da herhangi bir sorunuz için doğrudan iletişime geçin!" 
            : "Share your experience on social media to make our day, or contact us directly with any questions!"}
        </p>

        {/* Social Links */}
        <div className="flex flex-wrap items-center justify-center gap-12 max-w-2xl mx-auto mb-16">
          {socialPlatforms.map((platform, index) => (
            <motion.a
              key={index}
              href={platform.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group flex items-center gap-3 text-xl md:text-2xl font-bold text-melit-brown hover:text-melit-pink transition-all duration-300 cursor-pointer relative py-2"
            >
              <span className="transition-transform duration-300 group-hover:scale-110">
                {platform.icon}
              </span>
              <span className="relative">
                {platform.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-melit-pink transition-all duration-300 group-hover:w-full" />
              </span>
            </motion.a>
          ))}
        </div>

        {/* Contact CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <button
            onClick={() => setIsContactOpen(true)}
            className="px-10 py-5 bg-melit-brown hover:bg-melit-pink text-white rounded-full font-bold text-base transition-all duration-300 inline-flex items-center gap-2.5 shadow-lg shadow-melit-brown/10 hover:shadow-melit-pink/20 hover:scale-105"
          >
            <Mail size={18} />
            {lang === 'tr' ? "İletişime Geç" : "Contact Us"}
          </button>
        </motion.div>
      </div>

      {/* Contact Form Modal Overlay */}
      <AnimatePresence>
        {isContactOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsContactOpen(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-md"
            />

            {/* Modal Content */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ type: "spring", duration: 0.5, bounce: 0.15 }}
              className="bg-white border border-melit-brown/10 rounded-[36px] max-w-4xl w-full shadow-2xl relative overflow-hidden flex flex-col md:flex-row divide-y md:divide-y-0 md:divide-x divide-melit-brown/10 z-10 my-8"
            >
              {/* Close Button */}
              <button
                onClick={() => setIsContactOpen(false)}
                className="absolute top-6 right-6 p-2 rounded-full bg-melit-brown/5 text-melit-brown hover:bg-melit-brown/15 transition-all duration-300 z-20 hover:rotate-90"
                aria-label={lang === 'tr' ? 'Kapat' : 'Close'}
              >
                <X size={20} />
              </button>

              {/* Left Column: Contact Details (Brand design) */}
              <div className="p-8 md:p-12 md:max-w-[340px] w-full flex flex-col justify-between bg-melit-brown text-melit-beige relative">
                <div className="absolute inset-0 bg-gradient-to-tr from-white/0 to-white/5 pointer-events-none" />
                
                <div>
                  <div className="mb-8 block">
                    <img 
                      src="https://i.ibb.co/6RYh1pv7/melitfarm-logo-full-color.png"
                      alt="Melit Farm Logo"
                      className="h-10 w-auto object-contain bg-[#FAF8F5] p-1.5 px-3 rounded-xl"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  
                  <h3 className="text-2xl md:text-3xl font-extrabold text-white mb-4 tracking-tight">
                    {lang === 'tr' ? "İletişim Bilgileri" : "Contact Details"}
                  </h3>
                  
                  <p className="opacity-75 text-sm font-light leading-relaxed mb-10">
                    {lang === 'tr' 
                      ? "Sorularınız, iş birliği talepleriniz veya sağlıklı atıştırmalık fikirleriniz için bizimle iletişime geçin. Ekibimiz sizinle tanışmaktan mutluluk duyacaktır."
                      : "Get in touch with us for questions, partnership opportunities, or healthy snack ideas. Our team would be delighted to hear from you."}
                  </p>
                </div>

                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="p-2.5 bg-white/10 rounded-xl text-melit-pink flex-shrink-0">
                      <Mail size={16} />
                    </div>
                    <div>
                      <span className="text-[10px] uppercase tracking-wider opacity-55 block font-bold">{lang === 'tr' ? "E-Posta" : "Email"}</span>
                      <a href="mailto:info@melitfarm.com" className="text-sm font-semibold text-white hover:underline">
                        info@melitfarm.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="p-2.5 bg-white/10 rounded-xl text-melit-pink flex-shrink-0">
                      <Phone size={16} />
                    </div>
                    <div>
                      <span className="text-[10px] uppercase tracking-wider opacity-55 block font-bold">{lang === 'tr' ? "Telefon" : "Phone"}</span>
                      <a href="tel:+905331531791" className="text-sm font-semibold text-white hover:underline">
                        +90 533 153 17 91
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="p-2.5 bg-white/10 rounded-xl text-melit-pink flex-shrink-0">
                      <MapPin size={16} />
                    </div>
                    <div>
                      <span className="text-[10px] uppercase tracking-wider opacity-55 block font-bold">{lang === 'tr' ? "Merkez" : "Headquarters"}</span>
                      <span className="text-sm font-semibold text-white block">
                        {lang === 'tr' 
                          ? "TÜBİTAK Teknoloji Geliştirme Bölgesi TÜGİP Kuluçka Merkezi No:1 Barış Mah. Dr. Zeki Acar Cad. Tübitak Sitesi 1/1 Gebze/Kocaeli"
                          : "TÜBİTAK Teknoloji Geliştirme Bölgesi TÜGİP Kuluçka Merkezi No:1 Barış Mah. Dr. Zeki Acar Cad. Tübitak Sitesi 1/1 Gebze/Kocaeli / TURKIYE"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Contact Form */}
              <div className="p-8 md:p-12 flex-grow bg-white flex flex-col justify-center min-h-[480px]">
                <AnimatePresence mode="wait">
                  {!formSubmitted ? (
                    <motion.div
                      key="form-section"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="w-full"
                    >
                      <h3 className="text-2xl font-bold text-melit-brown mb-2 tracking-tight">
                        {lang === 'tr' ? "Bize Mesaj Gönderin" : "Send Us a Message"}
                      </h3>
                      <p className="text-sm text-melit-brown/60 font-light mb-8">
                        {lang === 'tr' 
                          ? "Fikirlerinizi duymayı çok istiyoruz! Formu doldurun, en kısa sürede size dönüş yapalım."
                          : "We'd love to hear your thoughts! Fill out the form, and we will get back to you shortly."}
                      </p>

                      <form action="https://api.web3forms.com/submit" method="POST" className="space-y-4">
  <input type="hidden" name="access_key" value="9ec0dc88-7d1c-4c09-8588-79888929ce03" />
  <input type="checkbox" name="botcheck" style={{ display: 'none' }} />
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="text-[11px] uppercase tracking-wider font-bold text-melit-brown/50 block mb-1.5 ml-1">
                              {lang === 'tr' ? "Adınız Soyadınız" : "Full Name"}
                            </label>
                            <input
                              type="text"
                              name="name"
                              value={formData.name}
                              onChange={handleInputChange}
                              required
                              onInvalid={(e) => {
                                const target = e.target as HTMLInputElement;
                                target.setCustomValidity(lang === 'tr' ? "Lütfen bu alanı doldurun." : "Please fill in this field.");
                              }}
                              onInput={(e) => {
                                (e.target as HTMLInputElement).setCustomValidity("");
                              }}
                              placeholder={lang === 'tr' ? "Örn. Deniz Yılmaz" : "e.g. John Doe"}
                              className="w-full px-4 py-3 bg-[#FAF8F5] border border-melit-brown/10 rounded-2xl outline-none focus:border-melit-pink focus:bg-white transition-all text-sm text-melit-brown placeholder:text-melit-brown/35"
                            />
                          </div>
                          <div>
                            <label className="text-[11px] uppercase tracking-wider font-bold text-melit-brown/50 block mb-1.5 ml-1">
                              {lang === 'tr' ? "E-Posta Adresiniz" : "Email Address"}
                            </label>
                            <input
                              type="email"
                              name="email"
                              value={formData.email}
                              onChange={handleInputChange}
                              required
                              onInvalid={(e) => {
                                const target = e.target as HTMLInputElement;
                                if (target.validity.valueMissing) {
                                  target.setCustomValidity(lang === 'tr' ? "Lütfen bu alanı doldurun." : "Please fill in this field.");
                                } else if (target.validity.typeMismatch) {
                                  target.setCustomValidity(lang === 'tr' ? "Lütfen geçerli bir e-posta adresi girin." : "Please enter a valid email address.");
                                }
                              }}
                              onInput={(e) => {
                                (e.target as HTMLInputElement).setCustomValidity("");
                              }}
                              placeholder="deniz@example.com"
                              className="w-full px-4 py-3 bg-[#FAF8F5] border border-melit-brown/10 rounded-2xl outline-none focus:border-melit-pink focus:bg-white transition-all text-sm text-melit-brown placeholder:text-melit-brown/35"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="text-[11px] uppercase tracking-wider font-bold text-melit-brown/50 block mb-1.5 ml-1">
                            {lang === 'tr' ? "Konu" : "Subject"}
                          </label>
                          <input
                            type="text"
                            name="subject"
                            value={formData.subject}
                            onChange={handleInputChange}
                            required
                            onInvalid={(e) => {
                              const target = e.target as HTMLInputElement;
                              target.setCustomValidity(lang === 'tr' ? "Lütfen bu alanı doldurun." : "Please fill in this field.");
                            }}
                            onInput={(e) => {
                              (e.target as HTMLInputElement).setCustomValidity("");
                            }}
                            placeholder={lang === 'tr' ? "Örn. İş Birliği veya Soru" : "e.g. Collaboration Request"}
                            className="w-full px-4 py-3 bg-[#FAF8F5] border border-melit-brown/10 rounded-2xl outline-none focus:border-melit-pink focus:bg-white transition-all text-sm text-melit-brown placeholder:text-melit-brown/35"
                          />
                        </div>

                        <div>
                          <label className="text-[11px] uppercase tracking-wider font-bold text-melit-brown/50 block mb-1.5 ml-1">
                            {lang === 'tr' ? "Mesajınız" : "Your Message"}
                          </label>
                          <textarea
                            name="message"
                            value={formData.message}
                            onChange={handleInputChange}
                            required
                            onInvalid={(e) => {
                              const target = e.target as HTMLTextAreaElement;
                              target.setCustomValidity(lang === 'tr' ? "Lütfen bu alanı doldurun." : "Please fill in this field.");
                            }}
                            onInput={(e) => {
                              (e.target as HTMLTextAreaElement).setCustomValidity("");
                            }}
                            rows={4}
                            placeholder={lang === 'tr' ? "Mesajınızı buraya yazın..." : "Write your thoughts here..."}
                            className="w-full px-4 py-3 bg-[#FAF8F5] border border-melit-brown/10 rounded-2xl outline-none focus:border-melit-pink focus:bg-white transition-all text-sm text-melit-brown placeholder:text-melit-brown/35 resize-none"
                          />
                        </div>

                        <button
                          type="submit"
                          className="w-full mt-4 py-4 bg-melit-pink hover:bg-melit-brown text-white rounded-2xl font-bold tracking-wider text-xs uppercase duration-300 transition-all flex items-center justify-center gap-2 shadow-lg shadow-melit-pink/15"
                        >
                          <Send size={14} />
                          {lang === 'tr' ? "Mesajı Gönder" : "Send Message"}
                        </button>
                      </form>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="success-section"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="text-center py-8 flex flex-col items-center justify-center h-full w-full"
                    >
                      <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center text-green-500 mb-6 border border-green-100 shadow-inner">
                        <CheckCircle2 size={40} className="animate-bounce" />
                      </div>
                      <h3 className="text-2xl font-bold text-melit-brown mb-3 tracking-tight">
                        {lang === 'tr' ? "Harika Gözüküyor!" : "Looks Wonderful!"}
                      </h3>
                      <p className="text-sm text-melit-brown/70 font-light max-w-sm leading-relaxed mb-2">
                        {lang === 'tr' 
                          ? "Mesajınız başarıyla iletildi. Melit Farm ekibi olarak sizinle en kısa sürede iletişime geçeceğiz."
                          : "Your message was sent successfully. As Melit Farm team, we'll get back to you as soon as possible."}
                      </p>
                      <span className="text-xs text-melit-pink font-semibold mt-4">
                        {lang === 'tr' ? "Kapatılıyor..." : "Closing shortly..."}
                      </span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

const dictionaryData = [
  {
    tr: {
      term: "Fonksiyonel gıda",
      desc: "Sadece karnımızı doyurmanın ve temel besin ihtiyaçlarımızı karşılamanın çok ötesine geçen gıdalardır! Türk Gıda Kodeksi’ne göre fonksiyonel gıdalar; standart besleyici etkilerinin yanı sıra içerdikleri özel bileşenler sayesinde sağlığı koruyucu, vücudu destekleyici ve/veya hastalık risklerini azaltıcı etkilere sahip, bu faydaları da bilimsel ve klinik olarak kanıtlanmış akıllı gıdalardır. Tıpkı Melit Farm’ın geleneksel kuruyemişleri kolajenle buluşturması gibi!"
    },
    en: {
      term: "Functional food",
      desc: "These are foods that go far beyond just satisfying our hunger and meeting basic nutritional needs! According to the Turkish Food Codex, functional foods are smart foods that, alongside their standard nutritional value, have health-protecting, body-supporting, and/or disease-risk-reducing effects due to the special active ingredients they contain, with benefits scientifically and clinically proven. Just like Melit Farm brings together traditional nuts with collagen!"
    },
    category: "general"
  },
  {
    tr: {
      term: "Kolajen",
      desc: "Kolajen, vücudumuzu bir arada tutan en önemli ve en güçlü yapısal proteindir. Tüm protein kütlemizin yaklaşık %30'unu, cildimizin ise tam %75’ini oluşturan uzun, esnek ve lifli bir bağ doku elemanıdır. Ne yazık ki vücudumuzun doğal kolajen üretimi 20'li yaşların ortalarından itibaren her yıl azalmaya başlar. İşte bu yüzden uzmanlar; daha canlı bir cilt, güçlü saçlar ve esnek eklemler için günlük beslenmede kolajen alımının dışarıdan desteklenmesini önemle tavsiye eder."
    },
    en: {
      term: "Collagen",
      desc: "Collagen is the most critical and strongest structural protein that binds our body together. It is a long, flexible, and fibrous connective tissue component that makes up about 30% of our total protein mass and exactly 75% of our skin. Unfortunately, our body's natural collagen production begins to decline every year starting from our mid-20s. This is why experts highly recommend supplementing daily collagen intake for more vibrant skin, strong hair, and flexible joints."
    },
    category: "collagen"
  },
  {
    tr: {
      term: "Hidrolize kolajen (kolajen peptitleri)",
      desc: "Kolajen, doğal yapısında büyük moleküllü bir proteindir. Hidrolize kolajen ise kolajenin özel işlemlerle daha küçük peptitlere ayrıştırılmış formudur. Bu küçük protein parçacıkları \"kolajen peptitleri\" olarak adlandırılır. Düşük molekül ağırlıkları sayesinde kolajen peptitleri suda kolay çözünür ve sindirim sistemi tarafından daha kolay emilip kullanılabilir."
    },
    en: {
      term: "Hydrolyzed collagen (collagen peptides)",
      desc: "Collagen, in its natural structure, is a large macromolecular protein. Hydrolyzed collagen, on the other hand, is the form split into smaller peptides using special enzymic processes. These tiny protein units are called \"collagen peptides\". Thanks to their low molecular weight, collagen peptides dissolve easily in water and are much more easily absorbed and utilized by the digestive system."
    },
    category: "collagen"
  },
  {
    tr: {
      term: "Sığır Kolajeni",
      desc: "Kolajen takviyelerinde kaynağın kalitesi çok önemlidir. Sığır kolajeni, özellikle insan cildinde ve kemik dokusunda en yoğun bulunan Tip 1 ve Tip 3 kolajen açısından doğadaki en zengin ve en güvenilir kaynaktır. Melit Farm ürünlerinde, izlenebilirliği tam ve yüksek saflıktaki hidrolize sığır kolajeni peptitlerini tercih ediyoruz."
    },
    en: {
      term: "Bovine Collagen",
      desc: "The quality of the source is paramount in collagen supplementation. Bovine collagen is nature's richest and most reliable source for Type 1 and Type 3 collagen, which are the most abundantly found types in human skin and bone tissue. In Melit Farm products, we prefer fully traceable and highly purified hydrolyzed bovine collagen peptides."
    },
    category: "collagen"
  },
  {
    tr: {
      term: "Lipozomal C Vitamini",
      desc: "Lipozomal C vitamini, geleneksel C vitaminlerinin aksine, hücre zarı ile aynı yapıda olan (fosfolipit) koruyucu bir kalkan içerisine alınmış özel bir vitamin formudur. Bu koruyucu kalkan sayesinde C vitamini, daha az etkilenerek ince bağırsağa ulaşır. Sonuç mu? Standart C vitaminlerine kıyasla çok daha yüksek bir emilim ve hücre içi biyoyararlanım! Üstelik C vitamini, vücudumuzun kendi kolajen oluşumunda görev alan önemli bir vitamindir."
    },
    en: {
      term: "Liposomal Vitamin C",
      desc: "Liposomal Vitamin C, unlike conventional Vitamin C, is a specialized vitamin form encapsulated within a protective shield (phospholipids) identical to our cell membranes. This protective coat enables the Vitamin C to travel past harsh digestive steps to reach the small intestine virtually undamaged. The result? Superior absorption and cellular bioavailability compared to standard Vitamin C! Moreover, Vitamin C is a crucial vitamin required by our body for its natural collagen synthesis."
    },
    category: "science"
  },
  {
    tr: {
      term: "Biyoyararlanım",
      desc: "En basit tanımıyla; yediğimiz ya da içtiğimiz gıdalardaki besin öğelerinin veya bileşenlerinin vücudumuz tarafından \"ne kadarının gerçekten işe yaradığıdır\". Bir bileşeni sadece tüketmek yetmez; önemli olan sindirim sistemimizin onu ne kadar verimli emdiği ve hücrelerimizin o bileşenden ne kadar faydalanabildiğidir. Biyoyararlanım ne kadar yüksekse, aldığınız verim de o kadar büyüktür."
    },
    en: {
      term: "Bioavailability",
      desc: "In its simplest definition: it is \"how much of the nutritional elements or active compounds we eat or drink actually works in our body\". Simply consuming a compound is not enough; what matters is how efficiently our digestive tract absorbs it and how well our cells can utilize it. The higher the bioavailability, the greater the impact and benefits you receive."
    },
    category: "science"
  },
  {
    tr: {
      term: "Protein",
      desc: "Proteinler, tepeden tırnağa vücudumuzun en temel inşaat malzemeleridir ve yaşamın sağlıklı bir şekilde sürdürülebilmesi için her gün mutlaka alınması gerekir. Kaslarımız, kemiklerimiz, cildimiz, saçlarımız ve organlarımız başta olmak üzere neredeyse tüm dokularımızın temelinde protein vardır. Hücrelerin yenilenmesi, dokuların onarılması ve özellikle aktif yaşamda kas kütlesinin korunması için yeterli miktarda protein tüketmek çok kritiktir."
    },
    en: {
      term: "Protein",
      desc: "Proteins are the fundamental building blocks of our body from head to toe, and must be consumed daily to sustain a healthy life. Protein lies at the base of almost all our tissues, particularly muscles, bones, skin, hair, and internal organs. Consuming sufficient protein is extremely critical for cell renewal, tissue repair, and preserving muscle mass especially in an active lifestyle."
    },
    category: "nutrition"
  },
  {
    tr: {
      term: "Yüksek proteinli gıda",
      desc: "Resmi mevzuatlara göre, bir gıdanın sağladığı toplam enerji (kalori) değerinin en az %20’si proteinden geliyorsa o ürün resmi olarak “Yüksek Proteinli” kabul edilir. Bu gıdalar, günlük protein ihtiyacınızı çok daha az porsiyonla ve verimli bir şekilde karşılamanızı sağlar. Melit Farm olarak tam da bu yüzden kolajen kaplı kuruyemiş ve kuru meyvelerimizi geliştirdik; böylece günün koşturmacasında hem lezzetli hem de yüksek proteinli bir ara öğün alternatifiyle beslenme rutininizi pratikçe destekleyebilirsiniz."
    },
    en: {
      term: "High-protein food",
      desc: "According to official regulations, if at least 20% of the total energy (calories) provided by a food comes from protein, that product is officially classified as \"High Protein\". These foods help you meet your daily protein requirements efficiently in smaller portions. This is precisely why we developed Melit Farm's collagen-coated nuts and dried fruits, so you can easily supplement your nutrition during the daily rush with a delicious and high-protein snack alternative."
    },
    category: "nutrition"
  },
  {
    tr: {
      term: "Antioksidan",
      desc: "Antioksidanlar, hücrelerimize zarar vererek yaşlanmayı hızlandıran ve hastalıklara davetiye çıkaran \"serbest radikallere\" (oksidatif strese) karşı savaşan fedakar koruyucu bileşiklerdir. Vücudumuz bir kısmını üretse de, en güçlü antioksidanları (C vitamini, E vitamini, polifenoller ve flavonoidler gibi) besinler yoluyla alırız. Özellikle kuru meyveler, taze kuruyemişler ve bitkisel gıdalar doğanın en zengin antioksidan depolarıdır."
    },
    en: {
      term: "Antioxidant",
      desc: "Antioxidants are self-sacrificing protective compounds that combat \"free radicals\" (oxidative stress) which damage our cells, accelerate aging, and pave the way for illnesses. While our body produces some, we receive the most potent antioxidants (like Vitamin C, Vitamin E, polyphenols, and flavonoids) through food. Dried fruits, fresh nuts, and plant-based foods represent nature's richest antioxidant reservoirs."
    },
    category: "nutrition"
  },
  {
    tr: {
      term: "Doymamış yağ asitleri",
      desc: "Kalp ve damar sağlığımızın en büyük dostu olan, \"sağlıklı yağlar\" olarak da bilinen ve genellikle bitkisel kaynaklarda bulunan mucizevi yağ türleridir. Kuruyemişler bu sağlıklı yağlar bakımından tam bir madendir! Özellikle kaju, badem, fındık ve ceviz içerdikleri doymamış yağ asitleriyle öne çıkar. Örneğin ceviz, beyin dostu Omega-3 yağ asitleriyle doluyken; badem ve fındık ise hücreleri koruyan tekli doymamış yağlar açısından son derece zengindir."
    },
    en: {
      term: "Unsaturated fatty acids",
      desc: "These are miraculous types of fats, also known as \"healthy fats\", usually found in plant-based sources, which act as the greatest supporters of cardiovascular health. Nuts are a complete treasure trove of these healthy fats! In particular, cashews, almonds, hazelnuts, and walnuts stand out due to their unsaturated fatty acids. For instance, walnuts are packed with brain-friendly Omega-3 fatty acids, whereas almonds and hazelnuts are incredibly rich in monounsaturated fats that protect cells."
    },
    category: "nutrition"
  },
  {
    tr: {
      term: "Diyet lifi (posa)",
      desc: "Diyet lifi, bitkisel gıdalarda bulunan ve sindirim enzimlerimiz tarafından tam olarak parçalanamayan, ancak sindirim sistemimizin tıkır tıkır çalışması için şart olan harika karbonhidratlardır. Dengeli bir beslenmenin olmazsa olmazı olan lifler, sindirimi düzenlemenin yanı sıra midede hacim kaplayarak çok daha uzun süre tok hissetmenize yardımcı olur. Bu yüzden lif zengini olan kuruyemişler ve kuru meyveler, gün içindeki acıkma krizlerini yöneten en masum ve en besleyici ara öğün alternatifleridir."
    },
    en: {
      term: "Dietary fiber",
      desc: "Dietary fiber represents wonderful carbohydrates found in plant foods that cannot be fully broken down by our digestive enzymes, but are vital for a smoothly functioning digestive system. An indispensable part of a balanced diet, fiber regulates digestion and expands inside the stomach to keep you feeling full much longer. For this reason, fiber-rich nuts and dried fruits are the cleanest, most nutritious snack alternatives to manage late-day hunger pangs."
    },
    category: "nutrition"
  },
  {
    tr: {
      term: "Temiz İçerik (Clean Label)",
      desc: "Bir gıda ürününün yapay renklendiriciler, yapay tatlandırıcılar, kimyasal koruyucular ve genetiği değiştirilmiş organizmalar (GDO) içermemesi; tüketicinin etiketini okuduğunda evinde veya doğada bulamayacağı hiçbir karmaşık kimyasalla karşılaşmaması demektir. Melit Farm olarak felsefemiz tamamen \"temiz içerik\" üzerine kurulu; paketlerimizde sadece doğanın sunduğu saf malzemeleri ve yüksek kaliteli fonksiyonel bileşenleri kullanıyoruz."
    },
    en: {
      term: "Clean Label",
      desc: "Clean Label means a food product does not contain artificial colors, artificial sweeteners, chemical preservatives, or genetically modified organisms (GMOs). When consumers read the label, they won't encounter any complex chemical compounds they wouldn't find at home or in nature. At Melit Farm, our philosophy is entirely built on \"clean ingredients\"; we use only pure ingredients offered by nature and premium, high-quality functional compounds in our packages."
    },
    category: "general"
  },
  {
    tr: {
      term: "İlave Şeker / Rafine Şeker",
      desc: "Gıdalara üretim aşamasında dışarıdan eklenen beyaz şeker, mısır şurubu, glukoz-fruktoz şurubu gibi yapay veya sonradan dahil edilmiş tatlandırıcılardır. Melit Farm ürünlerinde %0 İlave Şeker politikası uyguluyoruz; tatlılığımızın tek kaynağı kuru meyvelerin kendi doğal meyve şekeridir."
    },
    en: {
      term: "Added Sugar / Refined Sugar",
      desc: "These are artificial or subsequently added sweeteners such as table sugar, corn syrup, or glucose-fructose syrup added to food during production. In Melit Farm products, we enforce a strict 0% Added Sugar policy; the sole source of our sweetness is the natural fruit sugars present natively within dried fruits."
    },
    category: "nutrition"
  },
  {
    tr: {
      term: "Polifenol",
      desc: "Özellikle ham kakao, kırmızı kuru meyveler (turna yemişi, çilek, yaban mersini vb.) ve kuruyemişlerde bolca bulunan, bitkilere canlı renklerini veren çok güçlü bitkisel antioksidanlardır. Polifenoller, vücuttaki hücreleri serbest radikallerin yıpratıcı etkilerine karşı koruyarak adeta birer iç kalkan görevi üstlenirler."
    },
    en: {
      term: "Polyphenol",
      desc: "These are highly potent plant-based antioxidants that give fruits and vegetables their vibrant, lively colors. They are abundantly found in raw cacao, red dried fruits (cranberries, strawberries, blueberries, etc.), and nuts. Polyphenols serve as internal shields for the body, keeping cells protected from the degenerative effects of free radicals."
    },
    category: "nutrition"
  },
  {
    tr: {
      term: "Çapraz Bulaşma (Cross-Contamination)",
      desc: "Üretim veya paketleme süreçlerinde, bir besin bileşeninin (örneğin gluten veya yer fıstığı gibi alerjenlerin) aslında o ürünün kendi reçetesinde olmamasına rağmen başka ürünlerden istemeden ürüne geçmesi durumudur. Çapraz bulaşma; ortak üretim hatları, ekipman kullanımı, depolama koşulları veya üretim ortamındaki temaslar nedeniyle meydana gelebilir. Bu nedenle ürünlerimizin içeriğinde ilgili alerjen bulunmasa da etiketlerinde “eser miktarda içerebilir” uyarısına yer vermekteyiz."
    },
    en: {
      term: "Cross-Contamination",
      desc: "This is a situation where a food allergen component (such as gluten or peanuts), despite not being in the product's actual recipe, is unintentionally transferred to the product during manufacturing or packaging processes. Cross-contamination can happen due to shared production lines, machinery use, storage conditions, or contact in the processing environment. Therefore, even if our recipes contain no allergens, we display the \"may contain traces\" warning on our labels."
    },
    category: "general"
  },
  {
    tr: {
      term: "Oksidatif Stres",
      desc: "Hava kirliliği, stres, kötü beslenme veya doğal yaşlanma süreçleriyle vücudumuzda biriken \"serbest radikaller\" ile onlarla savaşan \"antioksidanlar\" arasındaki dengenin bozulması durumudur. Oksidatif stres, cildin erken yaşlanmasına ve kolajen liflerinin kırılmasına yol açar. Bu stresi durdurmanın en lezzetli yolu, antioksidan ve kolajen zengini fonksiyonel atıştırmalıkları beslenme rutinine dahil etmektir."
    },
    en: {
      term: "Oxidative Stress",
      desc: "This is an imbalance between the \"free radicals\" accumulating in our body due to air pollution, stress, poor diet, or natural aging, and the \"antioxidants\" tasked with fighting them. Oxidative stress leads to premature skin aging and fracturing of skin's collagen fibers. The most delicious way to stop this stress is incorporating antioxidant- and collagen-rich functional snacks into your daily nutrition."
    },
    category: "science"
  },
  {
    tr: {
      term: "Maskeleme Teknolojisi (Aroma Maskeleme)",
      desc: "Yüksek dozda kolajen veya vitamin içeren ürünlerde, bu bileşenlerin kendilerine has (genelde tüketiciler tarafından pek sevilmeyen) ham tat ve kokularını ortadan kaldırmak için kullanılan yenilikçi bir gıda işleme sanatıdır. Melit Farm'ın özel kaplama teknolojisi sayesinde, kolajen kuruyemişlerin üzerine kusursuzca maskelenerek yerleştirilir; böylece takviye alırken sadece taze yemişlerin enfes lezzetini duyarsınız."
    },
    en: {
      term: "Masking Technology (Aroma Masking)",
      desc: "This is an innovative food processing method used in products formulated with robust doses of collagen or vitamins to eliminate their raw, distinctive taste and odor (which consumers often find unappealing). Thanks to Melit Farm's proprietary coating technology, our collagen is seamlessly masked and applied onto our nuts, ensuring that when you snack, the only thing you experience is the delectable, fresh taste of the nuts."
    },
    category: "science"
  }
];

const categoryLabels: Record<string, { tr: string; en: string }> = {
  general: { tr: "Genel Kavram", en: "General" },
  collagen: { tr: "Kolajen Bilgisi", en: "Collagen" },
  science: { tr: "Bilim & Teknoloji", en: "Science & Tech" },
  nutrition: { tr: "Beslenme", en: "Nutrition" }
};

const categories = {
  tr: [
    { id: "all", label: "Hepsi" },
    { id: "general", label: "Genel Kavramlar" },
    { id: "collagen", label: "Kolajen" },
    { id: "science", label: "Bilim & Teknoloji" },
    { id: "nutrition", label: "Beslenme Değerleri" }
  ],
  en: [
    { id: "all", label: "All" },
    { id: "general", label: "General Concepts" },
    { id: "collagen", label: "Collagen" },
    { id: "science", label: "Science & Tech" },
    { id: "nutrition", label: "Nutrition Values" }
  ]
};

const Dictionary = () => {
  const { lang } = useLanguage();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredData = dictionaryData.filter(item => {
    const current = lang === 'tr' ? item.tr : item.en;
    const matchesCategory = activeCategory === "all" || item.category === activeCategory;
    const matchesSearch = current.term.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          current.desc.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section className="py-32 px-6 bg-[#FAF8F5] min-h-screen">
      <div className="max-w-6xl mx-auto">
        {/* Navigation & Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div>
            <button 
              onClick={() => { window.location.hash = ""; }}
              className="flex items-center gap-2 text-sm font-bold text-melit-brown/60 hover:text-melit-pink transition-colors mb-4 group cursor-pointer"
            >
              <ArrowLeft size={16} className="group-hover:-translate-x-1 duration-300 transition-transform" />
              {lang === 'tr' ? "Anasayfaya Dön" : "Back to Homepage"}
            </button>
            <h1 className="text-3xl md:text-5xl font-extrabold text-melit-brown tracking-tight">
              {lang === 'tr' ? "Fonksiyonel Gıda Sözlüğü" : "Functional Food Dictionary"}
            </h1>
            <p className="text-sm md:text-base text-melit-brown/70 font-light mt-2 max-w-2xl leading-relaxed">
              {lang === 'tr' 
                ? "Sağlıklı yaşam, hücresel beslenme ve kolajen dünyasına dair bilmek istediğiniz tüm temel kavramlar bu rehberde bir arada."
                : "All the essential concepts you want to know about healthy living, cellular nutrition, and the world of collagen in one comprehensive guide."}
            </p>
          </div>
          

        </div>

        {/* Filters and Search Bar Container */}
        <div className="bg-white rounded-3xl border border-melit-brown/10 p-6 md:p-8 shadow-sm mb-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            {/* Search Input */}
            <div className="lg:col-span-4 relative">
              <input
                type="text"
                placeholder={lang === 'tr' ? "Terim veya açıklamada ara..." : "Search term or definition..."}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#FAF8F5] border border-melit-brown/10 rounded-2xl py-3.5 pl-11 pr-4 text-sm text-melit-brown placeholder-melit-brown/40 focus:outline-none focus:border-melit-pink transition-all font-semibold"
              />
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-melit-brown/30" />
            </div>

            {/* Category Filter Pills */}
            <div className="lg:col-span-8 flex flex-wrap gap-2 justify-start lg:justify-end">
              {(categories[lang] || categories['tr']).map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-4 py-2 text-xs md:text-sm font-bold rounded-xl transition-all duration-300 select-none cursor-pointer border ${
                    activeCategory === cat.id 
                      ? "bg-melit-brown text-white border-melit-brown shadow-sm" 
                      : "bg-[#FAF8F5] text-melit-brown/70 hover:bg-[#EDA275]/10 border-melit-brown/5"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Terms list or Empty State */}
        <AnimatePresence mode="popLayout">
          {filteredData.length > 0 ? (
            <motion.div 
              layout
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              {filteredData.map((item, index) => {
                const current = lang === 'tr' ? item.tr : item.en;
                const catLabel = categoryLabels[item.category]?.[lang] || categoryLabels[item.category]?.tr;

                return (
                  <motion.div
                    key={current.term}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ delay: Math.min(index * 0.05, 0.4) }}
                    className="bg-white rounded-[24px] border border-melit-brown/5 hover:border-melit-pink/35 p-6 md:p-8 flex flex-col justify-between hover:shadow-lg hover:shadow-melit-brown/5 group transition-all duration-300 hover:-translate-y-1"
                  >
                    <div>
                      {/* Category Badge */}
                      <span className="inline-block px-3 py-1 bg-melit-pink/5 group-hover:bg-melit-pink/10 text-[10px] text-melit-pink font-extrabold uppercase tracking-widest rounded-lg mb-4 transition-colors">
                        {catLabel}
                      </span>
                      
                      {/* Term Title */}
                      <h3 className="text-xl font-extrabold text-melit-brown mb-3 tracking-tight group-hover:text-melit-pink duration-300 transition-colors">
                        {current.term}
                      </h3>
                      
                      {/* Description */}
                      <p className="text-sm md:text-base text-melit-brown/80 font-light leading-relaxed">
                        {current.desc}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          ) : (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center py-24 bg-white rounded-3xl border border-melit-brown/5 flex flex-col items-center justify-center p-6"
            >
              <div className="w-16 h-16 bg-melit-pink/5 rounded-full flex items-center justify-center text-melit-pink/60 mb-4 border border-melit-pink/15">
                <Search size={28} />
              </div>
              <h3 className="text-lg font-bold text-melit-brown tracking-tight">
                {lang === 'tr' ? "Aradığınız terim bulunamadı" : "No terms found for your search"}
              </h3>
              <p className="text-sm text-melit-brown/60 max-w-sm font-light mt-1 mb-6 leading-relaxed">
                {lang === 'tr'
                  ? "Lütfen farklı bir kelime deneyin veya kategori filtrelerini sıfırlayın."
                  : "Please try a different term or reset your category filters."}
              </p>
              <button
                onClick={() => { setSearchQuery(""); setActiveCategory("all"); }}
                className="px-6 py-2.5 bg-[#FAF8F5] border border-melit-brown/10 hover:border-melit-pink rounded-xl text-xs font-bold text-melit-brown hover:text-melit-pink transition-colors cursor-pointer"
              >
                {lang === 'tr' ? "Aramayı Temizle" : "Reset Filters"}
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Back to Home bottom button */}
        <div className="flex justify-center mt-16">
          <button 
            onClick={() => { window.location.hash = ""; window.scrollTo({ top: 0, behavior: "smooth" }); }}
            className="px-8 py-3.5 bg-melit-brown text-white hover:bg-melit-pink font-bold rounded-full text-xs uppercase tracking-widest duration-300 transition-all shadow-md shadow-melit-brown/10 cursor-pointer"
          >
            {lang === 'tr' ? "ANASAYFAYA DÖN" : "BACK TO HOMEPAGE"}
          </button>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-melit-brown text-melit-beige py-12 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        {/* Telif Hakları */}
        <div className="flex flex-col md:flex-row items-center justify-between text-[10px] uppercase tracking-[0.2em] opacity-40 font-bold">
          <p>{t('footerRights')}</p>
          <div className="flex space-x-8 mt-4 md:mt-0 font-bold">
            <a href="#" className="hover:underline">{t('footerLinkCookies')}</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  const [currentHash, setCurrentHash] = useState(window.location.hash);

  React.useEffect(() => {
    const handleHashChange = () => {
      setCurrentHash(window.location.hash);
      if (window.location.hash === "#sozluk" || window.location.hash === "#dictionary") {
        window.scrollTo(0, 0);
      }
    };
    
    window.addEventListener("hashchange", handleHashChange);
    return () => {
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, []);

  const isDictionaryActive = currentHash === "#sozluk" || currentHash === "#dictionary";

  React.useEffect(() => {
    if (!isDictionaryActive && currentHash && currentHash.startsWith("#") && currentHash.length > 1) {
      const targetId = currentHash.substring(1);
      // Wait for the elements to mount before scrolling
      const timer = setTimeout(() => {
        const element = document.getElementById(targetId);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }, 150);
      return () => clearTimeout(timer);
    }
  }, [isDictionaryActive, currentHash]);

  return (
    <LanguageProvider>
      <div className="min-h-screen bg-melit-beige">
        <Navbar />
        <main>
          <AnimatePresence mode="wait">
            {isDictionaryActive ? (
              <motion.div
                key="dictionary-page"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4 }}
              >
                <Dictionary />
              </motion.div>
            ) : (
              <motion.div
                key="main-landing"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
              >
                <Hero />
                <PainAndSolution />
                <Products />
                <WhatIsInside />
                <WhyRegularityMatters />
                <Faq />
                <Socials />
              </motion.div>
            )}
          </AnimatePresence>
        </main>
        <Footer />
        <Analytics />
      </div>
    </LanguageProvider>
  );
}
