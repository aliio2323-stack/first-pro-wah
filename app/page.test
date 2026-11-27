"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  emoji: string;
  description: string;
}

const initialProducts: Product[] = [
  {
    id: 1,
    name: "طقم أواني طهي جرانيت 10 قطع",
    price: 450,
    category: "أواني الطهي",
    emoji: "🍲",
    description: "طقم غير قابل للالتصاق عالي الجودة مع أغطية زجاجية.",
  },
  {
    id: 2,
    name: "خلاط كهربائي متعدد الاستخدامات",
    price: 220,
    category: "أجهزة كهربائية",
    emoji: "🥤",
    description: "قوة 800 واط مع مطحنة توابل إضافية وشفرات قوية.",
  },
  {
    id: 3,
    name: "طقم سكاكين احترافي مع حامل خشبي",
    price: 135,
    category: "أدوات التقطيع",
    emoji: "🔪",
    description: "6 قطع حادة مقاومة للصدأ بتصميم عصري أنيق.",
  },
  {
    id: 4,
    name: "قلاية هوائية ديجيتال 6 لتر",
    price: 580,
    category: "أجهزة كهربائية",
    emoji: "🍟",
    description: "طهي صحي بدون زيت مع شاشة لمس وبرامج جاهزة.",
  },
];  
export default function KitchenStore() {
  const [cart, setCart] = useState<{ product: Product; qty: number }[]>([]);
  const [selectedCategory, setSelectedCategory] = useState("الكل");
  const [searchQuery, setSearchQuery] = useState("");
  const [customerName, setCustomerName] = useState("");
const [customerCity, setCustomerCity] = useState("طرابلس");
const [customerPhone, setCustomerPhone] = useState("");
  const [isCartOpen, setIsCartOpen] = useState(false);

  const whatsappNumber = "218924213315";
  const categories = ["الكل", "أواني الطهي", "أجهزة كهربائية", "أدوات التقطيع"];

const filteredProducts = initialProducts.filter((p) => {
  const matchesCategory = selectedCategory === "الكل" || p.category === selectedCategory;
  const matchesSearch =
    p.name.includes(searchQuery) || p.description.includes(searchQuery);
  return matchesCategory && matchesSearch;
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



return "https://wa.me/" + whatsappNumber + "?text=" + encodeURIComponent(message);
};return (
<div dir="rtl" className="min-h-screen bg-[#12091c] text-purple-50 font-sans overflow-x-hidden">
<header className="bg-[#1b0e29]/90 backdrop-blur-md border-b border-purple-800/40 sticky top-0 z-10">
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
<motion.button
whileTap={{ scale: 0.95 }}
onClick={() => setIsCartOpen(true)}
className="bg-purple-700 hover:bg-purple-600 text-white px-4 py-2.5 rounded-xl font-medium flex items-center gap-2 border border-purple-500/30"
>
<span>🛒 السلة</span>
<span className="bg-purple-950 text-purple-200 text-xs font-bold px-2.5 py-0.5 rounded-full">{totalItems}</span>
</motion.button>
</div>
</header>

  <section className="bg-gradient-to-l from-[#2d144b] via-[#3b1863] to-[#230e3b] border-b border-purple-800/30 text-white py-14 px-4 text-center">
    <h2 className="text-3xl font-bold mb-3 text-purple-100">جهّزي مطبخك بأحدث الأدوات العصرية</h2>
    <p className="text-purple-200/80 text-sm">توصيل سريع لجميع المدن الليبية • الدفع عند الاستلام</p>
  </section>

  <main className="max-w-6xl mx-auto px-4 py-8">
    <div className="mb-6 relative">
      <input
        type="text"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        placeholder="🔍 ابحث عن منتج (مثال: قلاية، خلاط، أواني)..."
        className="w-full bg-[#1c0f2b] text-purple-100 placeholder-purple-300/50 border border-purple-700/50 focus:border-purple-400 focus:outline-none rounded-2xl px-5 py-3.5 text-sm shadow-lg shadow-black/20 transition-colors"
      />
      {searchQuery && (
        <button
          onClick={() => setSearchQuery("")}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-purple-300 hover:text-white text-sm bg-purple-900/60 px-2.5 py-1 rounded-lg"
        >
          مسح
        </button>
      )}
    </div>
    <div className="flex gap-2 overflow-x-auto pb-4 mb-6">
      {categories.map((cat) => (
        <motion.button
          key={cat}
          whileTap={{ scale: 0.92 }}
          onClick={() => setSelectedCategory(cat)}
          className={
            selectedCategory === cat
              ? "px-5 py-2 rounded-full text-sm font-medium bg-purple-600 text-white"
              : "px-5 py-2 rounded-full text-sm font-medium bg-[#1d102b] text-purple-200/80 border border-purple-800/40"
          }
        >
          {cat}
        </motion.button>
      ))}
    </div>

    <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      <AnimatePresence mode="popLayout">
        {filteredProducts.map((product) => (
          <motion.div
            layout
            key={product.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            whileHover={{ y: -6 }}
            className="bg-[#1c0f2b] rounded-2xl border border-purple-800/40 overflow-hidden flex flex-col justify-between"
          >
            <div>
              <div className="h-44 bg-[#26143b] flex items-center justify-center text-6xl border-b border-purple-800/30">
                {product.emoji}
              </div>
              <div className="p-5">
                <span className="text-xs text-purple-300 bg-purple-900/60 px-2.5 py-1 rounded-md">{product.category}</span>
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

  <AnimatePresence>
    {isCartOpen && (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={() => setIsCartOpen(false)}
        className="fixed inset-0 bg-black/70 z-50 flex justify-end"
      >
        <motion.div initial={{ x: "-100%" }}
          animate={{ x: 0 }}
          exit={{ x: "-100%" }}
          onClick={(e) => e.stopPropagation()}
          className="bg-[#1a0d29] border-r border-purple-800/50 text-purple-50 w-full max-w-md h-full p-6 flex flex-col justify-between"
        >
          <div>
            <div className="flex justify-between items-center border-b border-purple-800/40 pb-4">
              <h3 className="text-xl font-bold">سلة المشتريات ({totalItems})</h3>
              <button onClick={() => setIsCartOpen(false)} className="text-purple-300 text-2xl">✕</button>
            </div>
            {cart.length === 0 ? (
              <p className="text-center text-purple-300/50 mt-16">السلة فارغة حالياً</p>
            ) : (
              <div className="mt-4 space-y-3 max-h-[60vh] overflow-y-auto">
                {cart.map((item) => (
                  <div key={item.product.id} className="flex justify-between items-center bg-[#25133b] p-3.5 rounded-xl">
                    <div>
                      <h4 className="font-semibold text-sm">{item.product.name}</h4>
                      <p className="text-xs text-purple-300/80">{item.qty} × {item.product.price} د.ل</p>
                    </div>
                    <button onClick={() => removeFromCart(item.product.id)} className="text-rose-400 text-xs">حذف</button>
                  </div>
                ))}
              </div>
            )}
          </div>
          {cart.length > 0 && (
            <div className="border-t border-purple-800/40 pt-4">
              <div className="flex justify-between text-lg font-bold mb-4">
                <div className="space-y-2.5 mb-4 bg-[#221136] p-3.5 rounded-xl border border-purple-800/40">
  <p className="text-xs font-bold text-purple-200 mb-1">بيانات التوصيل:</p>
  <input
    type="text"
    placeholder="الاسم الكامل"
    value={customerName}
    onChange={(e) => setCustomerName(e.target.value)}
    className="w-full bg-[#160b24] text-purple-100 placeholder-purple-400/50 border border-purple-700/50 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-purple-400"
  />
  <div className="grid grid-cols-2 gap-2">
    <select
      value={customerCity}
      onChange={(e) => setCustomerCity(e.target.value)}
      className="bg-[#160b24] text-purple-100 border border-purple-700/50 rounded-lg px-2.5 py-2 text-xs focus:outline-none focus:border-purple-400"
    >
      <option value="طرابلس">طرابلس</option>
      <option value="بنغازي">بنغازي</option>
      <option value="مصراتة">مصراتة</option>
      <option value="سرت">سرت</option>
      <option value="الزاوية">الزاوية</option>
      <option value="سبها">سبها</option>
      <option value="البيضاء">البيضاء</option>
      <option value="زليتن">زليتن</option>
      <option value="درنة">درنة</option>
      <option value="مدينة أخرى">مدينة أخرى</option>
    </select>
    <input
      type="tel"
      placeholder="رقم الهاتف (09X...)"
      value={customerPhone}
      onChange={(e) => setCustomerPhone(e.target.value)}
      className="bg-[#160b24] text-purple-100 placeholder-purple-400/50 border border-purple-700/50 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-purple-400"
    />
  </div>
</div>
                <span>الإجمالي:</span>
                <span className="text-purple-300">{totalPrice} د.ل</span>
              </div>
            <a
  href={getWhatsAppUrl()}
  target="_blank"
  rel="noopener noreferrer"
  onClick={(e) => {
    if (!customerName.trim() || !customerPhone.trim()) {
      e.preventDefault();
      alert("يرجى إدخال الاسم ورقم الهاتف لإتمام الطلب");
    }
  }}
  className="block text-center w-full bg-emerald-600 hover:bg-emerald-500 text-white py-3.5 rounded-xl font-bold shadow-lg shadow-emerald-950/50 transition-colors"
>
  إرسال الطلب عبر واتساب 💬
</a>
            </div>
          )}
        </motion.div>
      </motion.div>
    )}
  </AnimatePresence>
  <footer className="bg-[#160b22] border-t border-purple-800/40 text-purple-200/80 mt-16">
    <div className="max-w-6xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
      <div>
        <div className="flex items-center gap-2 mb-3">
          <span className="text-2xl">🍳</span>
          <h3
            style={{ fontFamily: "var(--font-ruqaa), serif" }}
            className="text-2xl font-bold text-purple-200"
          >
            متجر الكوجينة
          </h3>
        </div>
        <p className="text-sm text-purple-300/70 leading-relaxed">
          وجهتك الأولى لأحدث مستلزمات وأدوات المطبخ العصرية في ليبيا بجودة عالية وأسعار منافسة.
        </p>
      </div>

      <div>
        <h4 className="font-bold text-purple-100 mb-3">خدماتنا وضماناتنا</h4>
        <ul className="space-y-2 text-sm text-purple-300/70">
          <li>🚚 توصيل سريع لجميع المدن الليبية</li>
          <li>💵 الدفع نقداً عند استلام الطلب</li>
          <li>🔄 إمكانية الاستبدال خلال 3 أيام</li>
          <li>📞 دعم فني متواصل عبر واتساب</li>
        </ul>
      </div>

      <div>
        <h4 className="font-bold text-purple-100 mb-3">تواصل معنا</h4>
        <p className="text-sm text-purple-300/70 mb-3">
          أوقات العمل: يومياً من 10:00 صباحاً حتى 10:00 مساءً
        </p>
        <a
          href="https://wa.me"
          target="_blank"
          className="inline-block bg-purple-800/60 hover:bg-purple-700 text-purple-100 text-sm px-4 py-2 rounded-xl border border-purple-600/40 transition-colors"
        >
          تواصل مباشرة عبر واتساب 💬
        </a>
      </div>
    </div>

    <div className="border-t border-purple-900/50 py-4 text-center text-xs text-purple-400/60">
      © {new Date().getFullYear()} متجر الكوجينة - جميع الحقوق محفوظة 🇱🇾
    </div>
  </footer>
</div>
);
}
