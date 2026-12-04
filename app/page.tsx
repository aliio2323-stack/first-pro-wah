"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";

interface Product {
  id: number;
  name: string;
  price: number;
  oldPrice?: number;
  badge?: string;
  category: string;
  subCategory: string;
  emoji: string;
  image?: string; // رابط الصورة الحقيقية للمنتج (اختياري)
  inStock: boolean; // حالة التوفر في المخزون
  description: string;
  details: string;
}

// أسعار التوصيل التقديرية لكل مدينة بالدينار الليبي
const deliveryRates: Record<string, number> = {
  "طرابلس": 15,
  "بنغازي": 25,
  "مصراتة": 20,
  "سرت": 20,
  "الزاوية": 15,
  "زليتن": 20,
  "سبها": 35,
  "البيضاء": 30,
  "درنة": 30,
  "مدينة أخرى": 30,
};

const initialProducts: Product[] = [
  {
    id: 1,
    name: "طقم صحون بورسلين 24 قطعة",
    price: 380,
    oldPrice: 440,
    badge: "الأكثر مبيعاً",
    category: "الصحون والتقديم",
    subCategory: "صحون عشاء",
    emoji: "🍽️",
    image: "", // ضع رابط الصورة هنا لاحقاً مثل: "/images/plates.jpg"
    inStock: true,
    description: "بورسلين فاخر مقاوم للخدش بتصميم عصري.",
    details: "يتكون من 6 صحون مسطحة كبيرة، 6 صحون شوربة عميقة، 6 صحون حلويات، و6 سلطاني. آمن للغسيل في غسالة الصحون.",
  },
  {
    id: 2,
    name: "طقم فناجين قهوة عربية 12 قطعة",
    price: 95,
    category: "الصحون والتقديم",
    subCategory: "فناجين قهوة",
    emoji: "☕",
    image: "",
    inStock: true,
    description: "فناجين سيراميك بنقشة ذهبية راقية للضيافة.",
    details: "خامة سميكة تحافظ على حرارة القهوة مع حواف مطلية بلون ذهبي ثابت لا يتغير.",
  },
  {
    id: 3,
    name: "صينية تقديم خشب طبيعي",
    price: 110,
    category: "الصحون والتقديم",
    subCategory: "صواني ضيافة",
    emoji: "🪵",
    image: "",
    inStock: true,
    description: "خشب زان معالج ضد الرطوبة بتشطيب ناعم.",
    details: "مقاس 40×28 سم، مثالية لتقديم القهوة والشاي والحلويات بتصميم دافئ وعصري.",
  },
  {
    id: 4,
    name: "طقم طناجر جرانيت 10 قطع",
    price: 450,
    oldPrice: 520,
    badge: "عرض خاص",
    category: "أواني الطهي",
    subCategory: "طناجر جرانيت",
    emoji: "🍲",
    image: "",
    inStock: true,
    description: "طلاء جرانيت غير قابل للالتصاق بأغطية زجاجية.",
    details: "توزيع متساوٍ للحرارة، مقابض عازلة، يشمل 4 طناجر بمقاسات مختلفة ومقلاة عميقة.",
  },
  {
    id: 5,
    name: "مقلاة تيفال عميقة 28 سم",
    price: 120,
    category: "أواني الطهي",
    subCategory: "مقالي",
    emoji: "🍳",
    image: "",
    inStock: true,
    description: "قاعدة سميكة تمنع احتراق الطعام وسهلة التنظيف.",
    details: "مناسبة لجميع أنواع المواقد، خالية من المواد الضارة (PFOA Free).",
  },
  {
    id: 6,
    name: "قلاية هوائية ديجيتال 6 لتر",
    price: 580,
    oldPrice: 650,
    badge: "ضمان سنة",
    category: "أجهزة كهربائية",
    subCategory: "قلايات هوائية",
    emoji: "🍟",
    image: "",
    inStock: true,
    description: "طهي صحي بدون زيت مع شاشة لمس و8 برامج.",
    details: "قدرة 1700 واط، سلة داخلية قابلة للفك والتنظيف بسهولة، ضمان سنة كاملة.",
  },
  {
    id: 7,
    name: "خلاط كهربائي متعدد الاستخدام",
    price: 220,
    category: "أجهزة كهربائية",
    subCategory: "خلاطات",
    emoji: "🥤",
    image: "",
    inStock: false, // مثال لمنتج نفدت كميته
    description: "قوة 800 واط مع مطحنة توابل إضافية.",
    details: "شفرات فولاذية حادة لجرش الثلج والعصائر، وعاء زجاجي سعة 1.5 لتر.",
  },
  {
    id: 8,
    name: "طقم سكاكين احترافي 6 قطع",
    price: 135,
    category: "أدوات التقطيع",
    subCategory: "أطقم سكاكين",
    emoji: "🔪",
    image: "",
    inStock: true,
    description: "شفرات حادة مقاومة للصدأ مع حامل خشبي.",
    details: "يشمل سكين الشيف، سكين الخبز، سكين التقطيع، مقص مطبخ، وحامل خشبي أنيق.",
  },
];

const categoryTree: Record<string, string[]> = {
  "الكل": [],
  "المفضلة ❤️": [],
  "الصحون والتقديم": ["الكل", "صحون عشاء", "فناجين قهوة", "صواني ضيافة"],
  "أواني الطهي": ["الكل", "طناجر جرانيت", "مقالي"],
  "أجهزة كهربائية": ["الكل", "قلايات هوائية", "خلاطات"],
  "أدوات التقطيع": ["الكل", "أطقم سكاكين"],
};

const comingSoonCategories = ["مفروشات وستائر", "إضاءة وديكور", "تنظيم المنزل", "معطرات جو"];

export default function KitchenStore() {
  const [cart, setCart] = useState<{ product: Product; qty: number }[]>([]);
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [selectedCategory, setSelectedCategory] = useState("الكل");
  const [selectedSubCategory, setSelectedSubCategory] = useState("الكل");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<"default" | "price-asc" | "price-desc">("default");
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cartShake, setCartShake] = useState(false);
  const [toastMessage, setToastMessage] = useState("");

  // بيانات التوصيل
  const [customerName, setCustomerName] = useState("");
  const [customerCity, setCustomerCity] = useState("طرابلس");
  const [customerAddress, setCustomerAddress] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [formError, setFormError] = useState("");

  const whatsappNumber = "218924213315";
  const mainCategories = Object.keys(categoryTree);
  const subCategories = categoryTree[selectedCategory] || [];

  // استرجاع السلة والمفضلة وبيانات العميل عند فتح الموقع
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem("kojina_cart");
      const savedWishlist = localStorage.getItem("kojina_wishlist");
      const savedCustomer = localStorage.getItem("kojina_customer");

      if (savedCart) setCart(JSON.parse(savedCart));
      if (savedWishlist) setWishlist(JSON.parse(savedWishlist));
      if (savedCustomer) {
        const parsed = JSON.parse(savedCustomer);
        if (parsed.name) setCustomerName(parsed.name);
        if (parsed.city) setCustomerCity(parsed.city);
        if (parsed.address) setCustomerAddress(parsed.address);
        if (parsed.phone) setCustomerPhone(parsed.phone);
      }

      // فتح منتج معين إذا تم الدخول عبر رابط مشاركة (?product=ID)
      const params = new URLSearchParams(window.location.search);
      const productIdParam = params.get("product");
      if (productIdParam) {
        const found = initialProducts.find((p) => p.id === Number(productIdParam));
        if (found) setSelectedProduct(found);
      }
    } catch (e) {
      console.error("Error loading local data", e);
    }
  }, []);

  // حفظ السلة والمفضلة تلقائياً
  useEffect(() => {
    localStorage.setItem("kojina_cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("kojina_wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem(
      "kojina_customer",
      JSON.stringify({
        name: customerName,
        city: customerCity,
        address: customerAddress,
        phone: customerPhone,
      })
    );
  }, [customerName, customerCity, customerAddress, customerPhone]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(""), 2600);
  };

  const handleSelectCategory = (cat: string) => {
    setSelectedCategory(cat);
    setSelectedSubCategory("الكل");
  };

  const toggleWishlist = (id: number, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setWishlist((prev) => {
      const exists = prev.includes(id);
      if (exists) {
        showToast("تمت الإزالة من المفضلة");
        return prev.filter((item) => item !== id);
      } else {
        showToast("تمت الإضافة إلى المفضلة ❤️");
        return [...prev, id];
      }
    });
  };

  // تصفية وترتيب المنتجات
  const filteredProducts = initialProducts
    .filter((p) => {
      if (selectedCategory === "المفضلة ❤️") {
        return wishlist.includes(p.id);
      }
      const matchesCat = selectedCategory === "الكل" || p.category === selectedCategory;
      const matchesSub = selectedSubCategory === "الكل" || p.subCategory === selectedSubCategory;
      const matchesSearch =
        p.name.includes(searchQuery) ||
        p.description.includes(searchQuery) ||
        p.subCategory.includes(searchQuery);
      return matchesCat && matchesSub && matchesSearch;
    })
    .sort((a, b) => {
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      return 0;
    });

  const addToCart = (product: Product) => {
    if (!product.inStock) return;
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { product, qty: 1 }];
    });
    setCartShake(true);
    showToast(`تمت إضافة "${product.name}" للسلة ✓`);
    setTimeout(() => setCartShake(false), 500);
  };

  const updateQty = (id: number, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.product.id === id ? { ...item, qty: Math.max(0, item.qty + delta) } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const removeFromCart = (id: number) => {
    setCart((prev) => prev.filter((item) => item.product.id !== id));
  };

  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const subTotal = cart.reduce((sum, item) => sum + item.product.price * item.qty, 0);
  const deliveryCost = deliveryRates[customerCity] ?? 25;
  const finalTotal = subTotal + deliveryCost;

  // التحقق من صحة رقم الهاتف الليبي
  const validateOrder = () => {
    if (!customerName.trim() || customerName.trim().length < 3) {
      setFormError("يرجى إدخال الاسم الثلاثي أو الكامل بشكل صحيح.");
      return false;
    }
    const cleanPhone = customerPhone.replace(/\s+/g, "");
    const libyanPhoneRegex = /^(09[1-6]\d{7}|(\+?218)?9[1-6]\d{7})$/;
    if (!libyanPhoneRegex.test(cleanPhone)) {
      setFormError("يرجى إدخال رقم هاتف ليبي صحيح (مثال: 091XXXXXXX أو 092XXXXXXX).");
      return false;
    }
    if (!customerAddress.trim()) {
      setFormError("يرجى كتابة الحي أو أقرب نقطة دالة لتسهيل التوصيل.");
      return false;
    }
    setFormError("");
    return true;
  };

  const getWhatsAppUrl = () => {
    let message = "السلام عليكم متجر الكوجينة، أرغب بتأكيد الطلب التالي:\n\n";
    cart.forEach((item, index) => {
      message += `${index + 1}. ${item.product.name} (${item.qty}) - ${item.product.price * item.qty} د.ل\n`;
    });
    message += "\n------------------\n";
    message += `🛍️ قيمة المنتجات: ${subTotal} د.ل\n`;
    message += `🚚 التوصيل (${customerCity}): ${deliveryCost} د.ل\n`;
    message += `💰 الإجمالي الكلي: ${finalTotal} دينار ليبي\n`;
    message += "------------------\n";
    message += `👤 الاسم: ${customerName}\n`;
    message += `📍 المدينة: ${customerCity}\n`;
    message += `🏠 العنوان: ${customerAddress}\n`;
    message += `📱 الهاتف: ${customerPhone}`;
    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
  };

  const shareProduct = (product: Product) => {
    const productUrl = `${window.location.origin}${window.location.pathname}?product=${product.id}`;
    const shareText = `شاهد هذا المنتج الرائع من متجر الكوجينة:\n${product.name} بسعر ${product.price} د.ل فقط!\n${productUrl}`;
    if (navigator.share) {
      navigator.share({ title: product.name, text: shareText, url: productUrl });
    } else {
      navigator.clipboard.writeText(shareText);
      showToast("تم نسخ رابط المنتج للمشاركة ✓");
    }
  };

  return (
    <div dir="rtl" className="min-h-screen bg-[#12091c] text-purple-50 font-sans overflow-x-hidden">
      {/* الهيدر */}
      <header className="bg-[#1b0e29]/95 backdrop-blur-md border-b border-purple-800/40 sticky top-0 z-20">
        <div className="max-w-6xl mx-auto px-3 sm:px-4 py-3 flex justify-between items-center">
          <div
            onClick={() => handleSelectCategory("الكل")}
            className="cursor-pointer flex items-center bg-gradient-to-l from-purple-800/70 via-purple-900/50 to-[#231038] border border-purple-500/40 rounded-2xl px-3 py-1.5 shadow-lg shadow-purple-950/50"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-purple-600 to-fuchsia-500 flex items-center justify-center text-xl shadow-inner -ml-2 z-10 border border-purple-300/40">
              🍳
            </div>
            <div className="pr-3 pl-1">
              <h1
                style={{ fontFamily: "var(--font-ruqaa), serif" }}
                className="text-2xl sm:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-l from-white via-purple-100 to-purple-300 leading-none"
              >
                متجر الكوجينة
              </h1>
              <p className="text-[10px] text-purple-300/80 mt-0.5">أناقة المطبخ الليبي</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => handleSelectCategory("المفضلة ❤️")}
              className="bg-[#25133b] hover:bg-purple-900/70 text-purple-200 px-3 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-1 border border-purple-700/40"
              title="المفضلة"
            >
              <span>❤️</span>
              <span className="hidden sm:inline">المفضلة</span>
              {wishlist.length > 0 && (
                <span className="bg-rose-600 text-white text-[10px] px-1.5 py-0.5 rounded-full">
                  {wishlist.length}
                </span>
              )}
            </button>

            <button
              onClick={() => setIsCartOpen(true)}
              className="bg-purple-700 hover:bg-purple-600 text-white px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-1.5 border border-purple-400/30 shadow-md"
            >
              <span>🛒 السلة</span>
              <span className="bg-purple-950 text-purple-200 text-xs font-bold px-2 py-0.5 rounded-full">
                {totalItems}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* البانر الترحيبي */}
      <section className="bg-gradient-to-l from-[#2d144b] via-[#3b1863] to-[#230e3b] border-b border-purple-800/30 text-white py-6 sm:py-9 px-4 text-center">
        <h2 className="text-xl sm:text-3xl font-bold mb-1.5 text-purple-100">
          جهّزي مطبخك بأحدث الأدوات العصرية
        </h2>
        <div className="flex flex-wrap justify-center gap-2 sm:gap-4 mt-3 text-[11px] sm:text-xs text-purple-200/90">
          <span className="bg-black/25 px-3 py-1 rounded-full border border-purple-500/20">
            🚚 توصيل لكل مدن ليبيا
          </span>
          <span className="bg-black/25 px-3 py-1 rounded-full border border-purple-500/20">
            💵 الدفع عند الاستلام
          </span>
          <span className="bg-black/25 px-3 py-1 rounded-full border border-purple-500/20">
            🔄 ضمان الاستبدال
          </span>
        </div>
      </section>

      {/* المحتوى الرئيسي */}
      <main className="max-w-6xl mx-auto px-3 sm:px-4 py-5">
        {/* شريط البحث والترتيب */}
        <div className="mb-4 flex flex-col sm:flex-row gap-2">
          <div className="relative flex-1">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="🔍 ابحث عن منتج (صحون، طناجر، قلاية)..."
              className="w-full bg-[#1c0f2b] text-purple-100 placeholder-purple-300/50 border border-purple-700/50 focus:border-purple-400 focus:outline-none rounded-xl px-4 py-2.5 text-xs sm:text-sm"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-purple-300 text-xs bg-purple-900/60 px-2 py-0.5 rounded-md"
              >
                مسح
              </button>
            )}
          </div>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="bg-[#1c0f2b] text-purple-200 border border-purple-700/50 rounded-xl px-3 py-2.5 text-xs sm:text-sm focus:outline-none"
          >
            <option value="default">الترتيب: الافتراضي</option>
            <option value="price-asc">السعر: من الأقل للأعلى</option>
            <option value="price-desc">السعر: من الأعلى للأقل</option>
          </select>
        </div>

        {/* التصنيفات الرئيسية */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-2.5 mb-2.5">
          {mainCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => handleSelectCategory(cat)}
              className={
                selectedCategory === cat
                  ? "px-4 py-2 rounded-full text-xs sm:text-sm font-bold bg-purple-600 text-white shrink-0"
                  : "px-4 py-2 rounded-full text-xs sm:text-sm font-medium bg-[#1d102b] text-purple-200/80 border border-purple-800/40 shrink-0"
              }
            >
              {cat}
            </button>
          ))}
          <div className="h-5 w-[1px] bg-purple-800/40 mx-1 shrink-0" />
          {comingSoonCategories.map((soonCat) => (
            <div
              key={soonCat}
              className="px-3 py-1.5 rounded-full text-[11px] font-medium bg-[#170c24]/50 text-purple-300/35 border border-purple-800/20 flex items-center gap-1 shrink-0 select-none"
            >
              <span>{soonCat}</span>
              <span className="bg-purple-900/30 text-purple-300/50 text-[9px] px-1.5 py-0.5 rounded-full">
                قريباً
              </span>
            </div>
          ))}
        </div>

        {/* التصنيفات الفرعية */}
        {subCategories.length > 0 && (
          <div className="flex items-center gap-1.5 overflow-x-auto pb-3 mb-4 pr-2 border-r-2 border-purple-500/50">
            <span className="text-[11px] text-purple-300/60 ml-1 shrink-0">فرعي:</span>
            {subCategories.map((sub) => (
              <button
                key={sub}
                onClick={() => setSelectedSubCategory(sub)}
                className={
                  selectedSubCategory === sub
                    ? "px-3 py-1 rounded-lg text-xs font-bold bg-purple-500/30 text-purple-100 border border-purple-400/50 shrink-0"
                    : "px-3 py-1 rounded-lg text-xs font-medium bg-[#1a0e26] text-purple-300/70 border border-purple-800/30 shrink-0"
                }
              >
                {sub}
              </button>
            ))}
          </div>
        )}

        {/* شبكة المنتجات */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-16 bg-[#1c0f2b]/50 rounded-2xl border border-purple-800/30">
            <p className="text-purple-300/70 text-sm">لا توجد منتجات تطابق بحثك حالياً.</p>
            <button
              onClick={() => {
                setSelectedCategory("الكل");
                setSelectedSubCategory("الكل");
                setSearchQuery("");
              }}
              className="mt-3 bg-purple-700 text-white text-xs px-4 py-2 rounded-xl"
            >
              عرض كل المنتجات
            </button>
          </div>
        ) : (
          <motion.div layout className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product) => {
                const isFav = wishlist.includes(product.id);
                return (
                  <motion.div
                    layout
                    key={product.id}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className={`bg-[#1c0f2b] rounded-2xl border border-purple-800/40 overflow-hidden flex flex-col justify-between shadow-md ${
                      !product.inStock ? "opacity-75" : ""
                    }`}
                  >
                    <div onClick={() => setSelectedProduct(product)} className="cursor-pointer">
                      <div className="h-32 sm:h-44 bg-[#26143b] flex items-center justify-center text-4xl sm:text-6xl border-b border-purple-800/30 relative overflow-hidden">
                        {product.image ? (
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <span>{product.emoji}</span>
                        )}

                        {product.badge && product.inStock && (
                          <span className="absolute top-2 right-2 text-[10px] font-bold bg-fuchsia-600 text-white px-2 py-0.5 rounded-full shadow">
                            {product.badge}
                          </span>
                        )}

                        {!product.inStock && (
                          <span className="absolute top-2 right-2 text-[10px] font-bold bg-rose-600 text-white px-2 py-0.5 rounded-full shadow">
                            نفدت الكمية
                          </span>
                        )}

                        <button
                          onClick={(e) => toggleWishlist(product.id, e)}
                          className="absolute top-2 left-2 bg-black/45 hover:bg-black/70 w-7 h-7 rounded-full flex items-center justify-center text-xs"
                          aria-label="إضافة للمفضلة"
                        >
                          {isFav ? "❤️" : "🤍"}
                        </button>

                        <span className="absolute bottom-1.5 left-1.5 text-[9px] sm:text-[11px] bg-black/55 text-purple-200 px-2 py-0.5 rounded-md">
                          التفاصيل
                        </span>
                      </div>

                      <div className="p-2.5 sm:p-4">
                        <span className="text-[10px] text-purple-300/80 bg-purple-900/50 px-2 py-0.5 rounded">
                          {product.subCategory}
                        </span>
                        <h3 className="text-xs sm:text-base font-bold mt-1.5 text-purple-50 line-clamp-1">
                          {product.name}
                        </h3>
                        <p className="text-[11px] sm:text-xs text-purple-200/65 mt-1 line-clamp-2">
                          {product.description}
                        </p>
                      </div>
                    </div>

                    <div className="p-2.5 sm:p-4 pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-t border-purple-800/30 bg-[#170c24]">
                      <div>
                        <span className="text-sm sm:text-lg font-bold text-purple-200">
                          {product.price} د.ل
                        </span>
                        {product.oldPrice && (
                          <span className="text-[10px] sm:text-xs text-purple-400/50 line-through mr-1.5">
                            {product.oldPrice} د.ل
                          </span>
                        )}
                      </div>
                      <motion.button
                        whileTap={product.inStock ? { scale: 0.9 } : undefined}
                        disabled={!product.inStock}
                        onClick={() => addToCart(product)}
                        className={`w-full sm:w-auto px-3 py-1.5 rounded-xl text-xs font-bold text-center ${
                          product.inStock
                            ? "bg-purple-700 hover:bg-purple-600 text-white"
                            : "bg-purple-950/60 text-purple-400/40 cursor-not-allowed"
                        }`}
                      >
                        {product.inStock ? "+ أضف" : "غير متوفر"}
                      </motion.button>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}
      </main>

      {/* رسالة الإشعارات السريعة */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-24 left-4 z-40 bg-emerald-600 text-white text-xs font-bold px-3.5 py-2 rounded-xl shadow-xl"
          >
            {toastMessage}
          </motion.div>
        )}
      </AnimatePresence>

      {/* زر السلة العائم */}
      <motion.button
        onClick={() => setIsCartOpen(true)}
        animate={
          cartShake ? { rotate: [0, -14, 14, -10, 10, 0], scale: [1, 1.25, 1] } : { rotate: 0, scale: 1 }
        }
        transition={{ duration: 0.45 }}
        className="fixed bottom-5 left-5 z-40 bg-gradient-to-tr from-purple-700 to-fuchsia-600 text-white w-14 h-14 sm:w-16 sm:h-16 rounded-full shadow-2xl border-2 border-purple-300/40 flex items-center justify-center"
        aria-label="سلة المشتريات"
      >
        <span className="text-2xl">🛒</span>
        {totalItems > 0 && (
          <span className="absolute -top-1 -right-1 bg-rose-500 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center border-2 border-[#12091c]">
            {totalItems}
          </span>
        )}
      </motion.button>

      {/* نافذة تفاصيل المنتج */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProduct(null)}
            className="fixed inset-0 bg-black/75 z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#1c0f2b] border border-purple-700/50 rounded-3xl max-w-md w-full overflow-hidden shadow-2xl"
            >
              <div className="h-52 bg-[#28153e] flex items-center justify-center text-6xl relative overflow-hidden">
                {selectedProduct.image ? (
                  <img
                    src={selectedProduct.image}
                    alt={selectedProduct.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  selectedProduct.emoji
                )}
                <button
                  onClick={() => setSelectedProduct(null)}
                  className="absolute top-3 left-3 bg-black/50 text-purple-200 w-8 h-8 rounded-full flex items-center justify-center"
                >
                  ✕
                </button>
              </div>
              <div className="p-5">
                <div className="flex justify-between items-start gap-2">
                  <div>
                    <span className="text-xs bg-purple-900/70 text-purple-200 px-2.5 py-0.5 rounded-md">
                      {selectedProduct.category} • {selectedProduct.subCategory}
                    </span>
                    <h3 className="text-lg font-bold text-purple-50 mt-2">{selectedProduct.name}</h3>
                  </div>
                  <div className="flex gap-1.5 shrink-0">
                    <button
                      onClick={() => toggleWishlist(selectedProduct.id)}
                      className="bg-purple-900/60 hover:bg-purple-800 text-purple-200 text-xs px-2.5 py-1.5 rounded-xl border border-purple-700/40"
                    >
                      {wishlist.includes(selectedProduct.id) ? "❤️" : "🤍"}
                    </button>
                    <button
                      onClick={() => shareProduct(selectedProduct)}
                      className="bg-purple-900/60 hover:bg-purple-800 text-purple-200 text-xs px-3 py-1.5 rounded-xl border border-purple-700/40"
                    >
                      مشاركة 🔗
                    </button>
                  </div>
                </div>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="text-2xl font-bold text-purple-300">
                    {selectedProduct.price} د.ل
                  </span>
                  {selectedProduct.oldPrice && (
                    <span className="text-sm text-purple-400/50 line-through">
                      {selectedProduct.oldPrice} د.ل
                    </span>
                  )}
                </div>
                <div className="bg-[#25133b] p-3.5 rounded-2xl mt-3 border border-purple-800/40">
                  <p className="text-xs font-bold text-purple-300 mb-1">الوصف والمواصفات:</p>
                  <p className="text-xs sm:text-sm text-purple-100/85 leading-relaxed">
                    {selectedProduct.details}
                  </p>
                </div>
                <button
                  disabled={!selectedProduct.inStock}
                  onClick={() => {
                    addToCart(selectedProduct);
                    setSelectedProduct(null);
                  }}
                  className={`w-full mt-4 py-3 rounded-xl font-bold ${
                    selectedProduct.inStock
                      ? "bg-purple-600 hover:bg-purple-500 text-white"
                      : "bg-purple-950 text-purple-400/50 cursor-not-allowed"
                  }`}
                >
                  {selectedProduct.inStock ? "+ أضف المنتج إلى السلة" : "نفدت الكمية حالياً"}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* القائمة الجانبية للسلة */}
      <AnimatePresence>
        {isCartOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-black/70 z-50 flex justify-end"
          >
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#1a0d29] border-r border-purple-800/50 text-purple-50 w-full max-w-md h-full p-5 flex flex-col justify-between overflow-y-auto"
            >
              <div>
                <div className="flex justify-between items-center border-b border-purple-800/40 pb-3">
                  <h3 className="text-lg font-bold">سلة المشتريات ({totalItems})</h3>
                  <button onClick={() => setIsCartOpen(false)} className="text-purple-300 text-xl">
                    ✕
                  </button>
                </div>
                {cart.length === 0 ? (
                  <p className="text-center text-purple-300/50 mt-16 text-sm">السلة فارغة حالياً</p>
                ) : (
                  <div className="mt-3 space-y-2.5 max-h-[32vh] overflow-y-auto">
                    {cart.map((item) => (
                      <div
                        key={item.product.id}
                        className="flex justify-between items-center bg-[#25133b] p-3 rounded-xl"
                      >
                        <div>
                          <h4 className="font-semibold text-xs sm:text-sm">{item.product.name}</h4>
                          <p className="text-xs text-purple-300/80">
                            {item.qty} × {item.product.price} د.ل
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => updateQty(item.product.id, -1)}
                            className="bg-purple-900/80 w-6 h-6 rounded font-bold"
                          >
                            -
                          </button>
                          <span className="text-xs font-bold">{item.qty}</span>
                          <button
                            onClick={() => updateQty(item.product.id, 1)}
                            className="bg-purple-900/80 w-6 h-6 rounded font-bold"
                          >
                            +
                          </button>
                          <button
                            onClick={() => removeFromCart(item.product.id)}
                            className="text-rose-400 text-xs mr-1"
                          >
                            حذف
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {cart.length > 0 && (
                <div className="border-t border-purple-800/40 pt-3 mt-3">
                  <div className="space-y-2 mb-3 bg-[#221136] p-3 rounded-xl border border-purple-800/40">
                    <p className="text-xs font-bold text-purple-200">بيانات التوصيل:</p>
                    <input
                      type="text"
                      placeholder="الاسم الكامل *"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full bg-[#160b24] text-purple-100 placeholder-purple-400/50 border border-purple-700/50 rounded-lg px-3 py-2 text-xs focus:outline-none"
                    />
                    <div className="grid grid-cols-2 gap-2">
                      <select
                        value={customerCity}
                        onChange={(e) => setCustomerCity(e.target.value)}
                        className="bg-[#160b24] text-purple-100 border border-purple-700/50 rounded-lg px-2 py-2 text-xs"
                      >
                        {Object.keys(deliveryRates).map((city) => (
                          <option key={city} value={city}>
                            {city} ({deliveryRates[city]} د.ل)
                          </option>
                        ))}
                      </select>
                      <input
                        type="tel"
                        placeholder="رقم الهاتف (091...) *"
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        className="bg-[#160b24] text-purple-100 placeholder-purple-400/50 border border-purple-700/50 rounded-lg px-3 py-2 text-xs focus:outline-none"
                      />
                    </div>
                    <input
                      type="text"
                      placeholder="العنوان التفصيلي (الحي / أقرب نقطة دالة) *"
                      value={customerAddress}
                      onChange={(e) => setCustomerAddress(e.target.value)}
                      className="w-full bg-[#160b24] text-purple-100 placeholder-purple-400/50 border border-purple-700/50 rounded-lg px-3 py-2 text-xs focus:outline-none"
                    />
                    {formError && (
                      <p className="text-[11px] text-rose-400 font-medium">{formError}</p>
                    )}
                  </div>

                  {/* ملخص الفاتورة */}
                  <div className="space-y-1 text-xs text-purple-200/80 mb-3 px-1">
                    <div className="flex justify-between">
                      <span>المجموع الفرعي:</span>
                      <span>{subTotal} د.ل</span>
                    </div>
                    <div className="flex justify-between">
                      <span>تكلفة التوصيل ({customerCity}):</span>
                      <span>{deliveryCost} د.ل</span>
                    </div>
                    <div className="flex justify-between text-base font-bold text-purple-100 pt-1 border-t border-purple-800/40">
                      <span>الإجمالي النهائي:</span>
                      <span className="text-purple-300">{finalTotal} د.ل</span>
                    </div>
                  </div>

                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => {
                      if (!validateOrder()) {
                        e.preventDefault();
                      }
                    }}
                    className="block text-center w-full bg-emerald-600 hover:bg-emerald-500 text-white py-3 rounded-xl font-bold text-sm"
                  >
                    إرسال الطلب عبر واتساب 💬
                  </a>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* الفوتر */}
      <footer className="bg-[#160b22] border-t border-purple-800/40 text-purple-200/80 mt-12">
        <div className="max-w-6xl mx-auto px-4 py-8 grid grid-cols-1 md:grid-cols-3 gap-6 text-xs sm:text-sm">
          <div>
            <h3
              style={{ fontFamily: "var(--font-ruqaa), serif" }}
              className="text-2xl font-bold text-purple-200 mb-2"
            >
              متجر الكوجينة 🍳
            </h3>
            <p className="text-purple-300/70 leading-relaxed">
              وجهتك الأولى لأحدث مستلزمات وأدوات المطبخ العصرية في ليبيا بجودة عالية وأسعار منافسة.
            </p>
          </div>
          <div>
            <h4 className="font-bold text-purple-100 mb-2">خدماتنا وضماناتنا</h4>
            <ul className="space-y-1.5 text-purple-300/70">
              <li>🚚 توصيل سريع لجميع المدن الليبية</li>
              <li>💵 الدفع نقداً عند استلام الطلب</li>
              <li>🔄 إمكانية الاستبدال خلال 3 أيام</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-purple-100 mb-2">تواصل معنا</h4>
            <p className="text-purple-300/70 mb-2.5">يومياً من 10:00 صباحاً حتى 10:00 مساءً</p>
            <a
              href={`https://wa.me/${whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-purple-800/60 hover:bg-purple-700 text-purple-100 px-4 py-2 rounded-xl border border-purple-600/40"
            >
              تواصل مباشرة عبر واتساب 💬
            </a>
          </div>
        </div>
        <div className="border-t border-purple-900/50 py-3 text-center text-[11px] text-purple-400/60">
          © {new Date().getFullYear()} متجر الكوجينة - جميع الحقوق محفوظة 🇱🇾
        </div>
      </footer>
    </div>
  );
}
