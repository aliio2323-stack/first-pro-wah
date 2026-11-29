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
};5 rounded-xl text-xs font-medium bg-[#1a0e26] text-purple-300/70 border border-purple-800/30 hover:text-purple-100 shrink-0"
            }
          >
            {sub}
          </button>
        ))}
      </motion.div>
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
            whileHover={{ y: -5 }}
            className="bg-[#1c0f2b] rounded-2xl border border-purple-800/40 overflow-hidden flex flex-col justify-between shadow-lg shadow-black/20"
          >
            <div onClick={() => setSelectedProduct(product)} className="cursor-pointer group">
              <div className="h-44 bg-[#26143b] flex items-center justify-center text-6xl border-b border-purple-800/30 relative">
                <span className="group-hover:scale-110 transition-transform">{product.emoji}</span>
                <span className="absolute bottom-2 left-2 text-[11px] bg-black/40 text-purple-200 px-2.5 py-1 rounded-lg">
                  اضغط للتفاصيل والوصف
                </span>
              </div>
              <div className="p-5">
                <div className="flex items-center gap-2">
                  <span className="text-[11px] text-purple-300 bg-purple-900/60 px-2.5 py-0.5 rounded-md">
                    {product.category}
                  </span>
                  <span className="text-[11px] text-purple-200/70 bg-purple-950/80 px-2 py-0.5 rounded-md border border-purple-800/30">
                    {product.subCategory}
                  </span>
                </div>
                <h3 className="text-lg font-bold mt-3 text-purple-50">{product.name}</h3>
                <p className="text-sm text-purple-200/70 mt-1.5 line-clamp-2">{product.description}</p>
              </div>
            </div>
            <div className="p-5 pt-3 flex items-center justify-between border-t border-purple-800/30 bg-[#170c24]">
              <span className="text-xl font-bold text-purple-200">{product.price} د.ل</span>
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => addToCart(product)}
                className="bg-purple-700 hover:bg-purple-600 text-white px-4 py-2 rounded-xl text-sm font-medium shadow-md shadow-purple-950/50"
              >
                + أضف للسلة
              </motion.button>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </motion.div>
  </main>

  <AnimatePresence>
    {toastMessage && (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 20 }}
        className="fixed bottom-24 left-6 z-40 bg-emerald-600 text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-xl"
      >
        {toastMessage}
      </motion.div>
    )}
  </AnimatePresence>

  <motion.button
    onClick={() => setIsCartOpen(true)}
    animate={
      cartShake
        ? { rotate: [0, -14, 14, -10, 10, 0], scale: [1, 1.25, 1] }
        : { rotate: 0, scale: 1 }
    }
    transition={{ duration: 0.45 }}
    whileHover={{ scale: 1.08 }}
    whileTap={{ scale: 0.92 }}
    className="fixed bottom-6 left-6 z-40 bg-gradient-to-tr from-purple-700 to-purple-500 text-white w-16 h-16 rounded-full shadow-2xl shadow-purple-900/80 border-2 border-purple-300/40 flex items-center justify-center"
    aria-label="سلة المشتريات"
  >
    <span className="text-2xl">🛒</span>
    {totalItems > 0 && (
      <span className="absolute -top-1 -right-1 bg-rose-500 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center border-2 border-[#12091c]">
        {totalItems}
      </span>
    )}
  </motion.button>

  <AnimatePresence>
    {selectedProduct && (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}exit={{ opacity: 0 }}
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
          <div className="h-48 bg-[#28153e] flex items-center justify-center text-7xl relative">
            {selectedProduct.emoji}
            <button
              onClick={() => setSelectedProduct(null)}
              className="absolute top-4 left-4 bg-black/40 text-purple-200 w-9 h-9 rounded-full flex items-center justify-center text-lg"
            >
              ✕
            </button>
