"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  subCategory: string;
  emoji: string;
  description: string;
  details: string;
}

const initialProducts: Product[] = [
  {
    id: 1,
    name: "طقم صحون عشاء بورسلين 24 قطعة",
    price: 380,
    category: "الصحون والتقديم",
    subCategory: "صحون عشاء",
    emoji: "🍽️",
    description: "بورسلين فاخر مقاوم للخدش بتصميم عصري أنيق.",
    details: "يتكون من 6 صحون مسطحة كبيرة، 6 صحون شوربة عميقة، 6 صحون حلويات، و6 سلطاني. آمن للغسيل في غسالة الصحون.",
  },
  {
    id: 2,
    name: "طقم فناجين قهوة عربية 12 قطعة",
    price: 95,
    category: "الصحون والتقديم",
    subCategory: "فناجين قهوة",
    emoji: "☕",
    description: "فناجين سيراميك بنقشة ذهبية راقية للضيافة.",
    details: "خامة سميكة تحافظ على حرارة القهوة مع حواف مطلية بلون ذهبي ثابت لا يتغير مع الاستخدام.",
  },
  {
    id: 3,
    name: "صينية تقديم خشب طبيعي مع مقابض",
    price: 110,
    category: "الصحون والتقديم",
    subCategory: "صواني ضيافة",
    emoji: "🪵",
    description: "خشب زان معالج ضد الرطوبة بتشطيب ناعم.",
    details: "مقاس 40×28 سم، مثالية لتقديم القهوة والشاي والحلويات بتصميم دافئ وعصري.",
  },
  {
    id: 4,
    name: "طقم طناجر جرانيت 10 قطع",
    price: 450,
    category: "أواني الطهي",
    subCategory: "طناجر جرانيت",
    emoji: "🍲",
    description: "طلاء جرانيت غير قابل للالتصاق مع أغطية زجاجية.",
    details: "توزيع متساوٍ للحرارة، مقابض عازلة للحرارة، يشمل 4 طناجر بمقاسات مختلفة ومقلاة عميقة.",
  },
  {
    id: 5,
    name: "مقلاة تيفال عميقة مقاس 28 سم",
    price: 120,
    category: "أواني الطهي",
    subCategory: "مقالي",
    emoji: "🍳",
    description: "قاعدة سميكة تمنع احتراق الطعام وسهلة التنظيف.",
    details: "مناسبة لجميع أنواع المواقد، خالية من المواد الضارة (PFOA Free).",
  },
  {
    id: 6,
    name: "قلاية هوائية ديجيتال 6 لتر",
    price: 580,
    category: "أجهزة كهربائية",
    subCategory: "قلايات هوائية",
    emoji: "🍟",
    description: "طهي صحي بدون زيت مع شاشة لمس و8 برامج.",
    details: "قدرة 1700 واط، سلة داخلية قابلة للفك والتنظيف بسهولة، ضمان سنة كاملة.",
  },
  {
    id: 7,
    name: "خلاط كهربائي متعدد الاستخدامات",
    price: 220,
    category: "أجهزة كهربائية",
    subCategory: "خلاطات",
    emoji: "🥤",
    description: "قوة 800 واط مع مطحنة توابل إضافية.",
    details: "شفرات فولاذية حادة لجرش الثلج والعصائر، وعاء زجاجي سعة 1.5 لتر.",
  },
  {
    id: 8,
    name: "طقم سكاكين احترافي مع حامل خشبي",
    price: 135,
    category: "أدوات التقطيع",
    subCategory: "أطقم سكاكين",
    emoji: "🔪",
    description: "6 قطع حادة مقاومة للصدأ بتصميم عصري.",
    details: "يشمل سكين الشيف، سكين الخبز، سكين التقطيع، مقص مطبخ، وحامل خشبي أنيق.",
  },
];

const categoryTree: Record<string, string[]> = {
  "الكل": [],
  "الصحون والتقديم": ["الكل", "صحون عشاء", "فناجين قهوة", "صواني ضيافة"],
  "أواني الطهي": ["الكل", "طناجر جرانيت", "مقالي"],
  "أجهزة كهربائية": ["الكل", "قلايات هوائية", "خلاطات"],
  "أدوات التقطيع": ["الكل", "أطقم سكاكين"],
};

const comingSoonCategories = [
  "مفروشات وستائر",
  "إضاءة وديكور",
  "تنظيم المنزل",
  "معطرات جو",
];export default function KitchenStore() {
const [cart, setCart] = useState<{ product: Product; qty: number }[]>([]);
const [selectedCategory, setSelectedCategory] = useState("الكل");
const [selectedSubCategory, setSelectedSubCategory] = useState("الكل");
const [searchQuery, setSearchQuery] = useState("");
const [isCartOpen, setIsCartOpen] = useState(false);
const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
const [cartShake, setCartShake] = useState(false);
const [toastMessage, setToastMessage] = useState("");

const [customerName, setCustomerName] = useState("");
const [customerCity, setCustomerCity] = useState("طرابلس");
const [customerPhone, setCustomerPhone] = useState("");

const whatsappNumber = "218924213315";
const mainCategories = Object.keys(categoryTree);
const subCategories = categoryTree[selectedCategory] || [];

const handleSelectCategory = (cat: string) => {
setSelectedCategory(cat);
setSelectedSubCategory("الكل");
};

const filteredProducts = initialProducts.filter((p) => {
const matchesCat = selectedCategory === "الكل" || p.category === selectedCategory;
const matchesSub = selectedSubCategory === "الكل" || p.subCategory === selectedSubCategory;
const matchesSearch =
p.name.includes(searchQuery) || p.description.includes(searchQuery);
return matchesCat && matchesSub && matchesSearch;
});

const addToCart = (product: Product) => {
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
setToastMessage(`تمت إضافة "${product.name}" للسلة ✓`);
setTimeout(() => setCartShake(false), 500);
setTimeout(() => setToastMessage(""), 2500);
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
const totalPrice = cart.reduce((sum, item) => sum + item.product.price * item.qty, 0);

const getWhatsAppUrl = () => {
let message = "السلام عليكم، أرغب بطلب المنتجات التالية:\n\n";
cart.forEach((item, index) => {
message +=
index +
1 +
". " +
item.product.name +
" (" +
item.qty +
") - " +
item.product.price * item.qty +
" د.ل\n";
});
message += "\n💰 الإجمالي الكلي: " + totalPrice + " دينار ليبي\n";
message += "------------------\n";
message += "👤 الاسم: " + (customerName || "غير محدد") + "\n";
message += "📍 المدينة: " + customerCity + "\n";
message += "📱 الهاتف: " + (customerPhone || "غير محدد");

return "https://wa.me" + whatsappNumber + "?text=" + encodeURIComponent(message);
};
  
return (
<div dir="rtl" className="min-h-screen bg-[#12091c] text-purple-50 font-sans overflow-x-hidden">
<header className="bg-[#1b0e29]/90 backdrop-blur-md border-b border-purple-800/40 sticky top-0 z-20">
<div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
<div className="flex items-center gap-3">
<span className="text-3xl bg-purple-900/60 p-2 rounded-xl border border-purple-700/40">🍳</span>
<div>
<h1 style={{ fontFamily: "var(--font-ruqaa), serif" }} className="text-3xl font-bold text-purple-200">
متجر الكوجينة
</h1>
<p className="text-xs text-purple-300/70">أرقى مستلزمات وأدوات المطبخ في ليبيا</p>
</div>
</div>
<button
onClick={() => setIsCartOpen(true)}
className="bg-purple-700 hover:bg-purple-600 text-white px-4 py-2.5 rounded-xl font-medium flex items-center gap-2 border border-purple-500/30"
>
<span>🛒 السلة</span>
<span className="bg-purple-950 text-purple-200 text-xs font-bold px-2.5 py-0.5 rounded-full">{totalItems}</span>
</button>
</div>
</header>

  <section className="bg-gradient-to-l from-[#2d144b] via-[#3b1863] to-[#230e3b] border-b border-purple-800/30 text-white py-12 px-4 text-center">
    <h2 className="text-3xl font-bold mb-2 text-purple-100">جهّزي مطبخك بأحدث الأدوات العصرية</h2>
    <p className="text-purple-200/80 text-sm">توصيل سريع لجميع المدن الليبية • الدفع عند الاستلام</p>
  </section>

  <main className="max-w-6xl mx-auto px-4 py-8">
    <div className="mb-6 relative">
      <input
        type="text"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        placeholder="🔍 ابحث عن منتج (مثال: صحون، طناجر، قلاية)..."
        className="w-full bg-[#1c0f2b] text-purple-100 placeholder-purple-300/50 border border-purple-700/50 focus:border-purple-400 focus:outline-none rounded-2xl px-5 py-3.5 text-sm"
      />
      {searchQuery && (
        <button
          onClick={() => setSearchQuery("")}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-purple-300 text-xs bg-purple-900/60 px-2.5 py-1 rounded-lg"
        >
          مسح
        </button>
      )}
    </div>

    <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-3">
      {mainCategories.map((cat) => (
        <button
          key={cat}
          onClick={() => handleSelectCategory(cat)}
          className={
            selectedCategory === cat
              ? "px-5 py-2.5 rounded-full text-sm font-bold bg-purple-600 text-white shrink-0"
              : "px-5 py-2.5 rounded-full text-sm font-medium bg-[#1d102b] text-purple-200/80 border border-purple-800/40 shrink-0"
          }
        >
          {cat}
        </button>
      ))}
      <div className="h-6 w-[1px] bg-purple-800/40 mx-1 shrink-0" />
      {comingSoonCategories.map((soonCat) => (
        <div
          key={soonCat}
          className="px-4 py-2 rounded-full text-xs font-medium bg-[#170c24]/50 text-purple-300/35 border border-purple-800/20 flex items-center gap-1.5 shrink-0 select-none"
        >
          <span>{soonCat}</span>
          <span className="bg-purple-900/30 text-purple-300/50 text-[10px] px-2 py-0.5 rounded-full">قريباً</span>
        </div>
      ))}
    </div>

    {subCategories.length > 0 && (
      <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-6 pr-2 border-r-2 border-purple-500/50">
        <span className="text-xs text-purple-300/60 ml-1 shrink-0">الأقسام الفرعية:</span>
        {subCategories.map((sub) => (
          <button
            key={sub}
            onClick={() => setSelectedSubCategory(sub)}
            className={
              selectedSubCategory === sub
                ? "px-3.5 py-1.5 rounded-xl text-xs font-bold bg-purple-500/30 text-purple-100 border border-purple-400/50 shrink-0"
                : "px-3.5 py-1.5 rounded-xl text-xs font-medium bg-[#1a0e26] text-purple-300/70 border border-purple-800/30 shrink-0"
            }
          >
            {sub}
          </button>
        ))}
      </div>
    )}

    <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      <AnimatePresence mode="popLayout">
        {filteredProducts.map((product) => (
          <motion.div
            layout
            key={product.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="bg-[#1c0f2b] rounded-2xl border border-purple-800/40 overflow-hidden flex flex-col justify-between"
          >
            <div onClick={() => setSelectedProduct(product)} className="cursor-pointer">
              <div className="h-44 bg-[#26143b] flex items-center justify-center text-6xl border-b border-purple-800/30 relative">
                <span>{product.emoji}</span>
                <span className="absolute bottom-2 left-2 text-[11px] bg-black/40 text-purple-200 px-2.5 py-1 rounded-lg">
                  اضغط للتفاصيل
                </span>
              </div>
              <div className="p-5">
                <div className="flex items-center gap-2">
                  <span className="text-[11px] text-purple-300 bg-purple-900/60 px-2.5 py-0.5 rounded-md">{product.category}</span>
                  <span className="text-[11px] text-purple-200/70 bg-purple-950/80 px-2 py-0.5 rounded-md">{product.subCategory}</span>
                </div>
                <h3 className="text-lg font-bold mt-3 text-purple-50">{product.name}</h3>
                <p className="text-sm text-purple-200/70 mt-1.5">{product.description}</p>
              </div>
            </div>
            <div className="p-5 pt-3 flex items-center justify-between border-t border-purple-800/30 bg-[#170c24]">
              <span className="text-xl font-bold text-purple-200">{product.price} د.ل</span>
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => addToCart(product)}
                className="bg-purple-700 hover:bg-purple-600 text-white px-4 py-2 rounded-xl text-sm font-medium"
              >
                + أضف للسلة
              </motion.button>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </motion.div>
  </main>
