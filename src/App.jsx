import React, { useState } from 'react';
import './App.css';

// 🛒 الأقسام
const categories = [
  "الكل", 
  "مخبوزات وفرن", 
  "تسالي وشيبسي", 
  "ألبان وجبن", 
  "مشروبات وجهينة", 
  "بقالة وزيوت", 
  "شوكولاتة وحلويات",
  "منظفات ورقيات",
  "مجمدات وسريعة"
];

// 📦 قائمة منتجات ضخمة جداً بالأسعار الحقيقية
const products = [
  // مخبوزات وفرن
  { id: 1, name: "رغيف فينو (سادة)", category: "مخبوزات وفرن", price: 2, image: "🥖", priceRange: "1.5 - 2.5 ج.م" },
  { id: 2, name: "رغيف كايزر كبير", category: "مخبوزات وفرن", price: 3, image: "🍔", priceRange: "2.5 - 3.5 ج.م" },
  { id: 3, name: "باتيه شوكولاتة / جبنة", category: "مخبوزات وفرن", price: 10, image: "🥐", priceRange: "8 - 12 ج.م" },
  { id: 4, name: "قرصة بالعجوة / سادة", category: "مخبوزات وفرن", price: 7, image: "🥯", priceRange: "5 - 8 ج.م" },
  { id: 5, name: "توست أبيض طازج", category: "مخبوزات وفرن", price: 35, image: "🍞", priceRange: "30 - 40 ج.م" },
  { id: 6, name: "بقسماط بالسمسم 250جم", category: "مخبوزات وفرن", price: 20, image: "🥖", priceRange: "18 - 22 ج.م" },

  // تسالي وشيبسي
  { id: 7, name: "شيبسي عائلي (طماطم/ملح)", category: "تسالي وشيبسي", price: 15, image: "🥔", priceRange: "15 - 18 ج.م" },
  { id: 8, name: "شيبسي جامبو", category: "تسالي وشيبسي", price: 20, image: "🍟", priceRange: "20 - 22 ج.م" },
  { id: 9, name: "دوريتوس حجم عائلي", category: "تسالي وشيبسي", price: 15, image: "📐", priceRange: "15 - 17 ج.م" },
  { id: 10, name: "بيك رولز / بيك ستيكس", category: "تسالي وشيبسي", price: 10, image: "🥨", priceRange: "8 - 10 ج.م" },
  { id: 11, name: "بسكويت شواطئ / لوكس", category: "تسالي وشيبسي", price: 5, image: "🍪", priceRange: "5 - 7 ج.م" },
  { id: 12, name: "كرنشى حار نار", category: "تسالي وشيبسي", price: 10, image: "🌶️", priceRange: "8 - 10 ج.م" },
  { id: 13, name: "سوداني مملح كيس", category: "تسالي وشيبسي", price: 10, image: "🥜", priceRange: "8 - 12 ج.م" },
  { id: 14, name: "لب سوبر 100جم", category: "تسالي وشيبسي", price: 20, image: "🌻", priceRange: "18 - 22 ج.م" },

  // ألبان وجبن
  { id: 15, name: "حليب جهينة / مراعي 1 لتر", category: "ألبان وجبن", price: 45, image: "🥛", priceRange: "42 - 47 ج.م" },
  { id: 16, name: "علبة جبنة عبور لاند / دومتي 250جم", category: "ألبان وجبن", price: 22, image: "🧀", priceRange: "20 - 24 ج.م" },
  { id: 17, name: "علبة جبنة 500جم (نصف كيلو)", category: "ألبان وجبن", price: 42, image: "📦", priceRange: "40 - 45 ج.م" },
  { id: 18, name: "زبادي جهينة / المراعي سادة", category: "ألبان وجبن", price: 9, image: "🥣", priceRange: "8 - 10 ج.م" },
  { id: 19, name: "جبنة مثلثات لافاش كيري (8 قطع)", category: "ألبان وجبن", price: 35, image: "🔺", priceRange: "32 - 38 ج.م" },
  { id: 20, name: "جبنة رومي مبشورة 250جم", category: "ألبان وجبن", price: 65, image: "🧀", priceRange: "60 - 70 ج.م" },
  { id: 21, name: "جبنة موزاريلا الحمد 300جم", category: "ألبان وجبن", price: 55, image: "🍕", priceRange: "50 - 60 ج.م" },
  { id: 22, name: "قشطة بوك 170جم", category: "ألبان وجبن", price: 40, image: "🍨", priceRange: "38 - 45 ج.م" },

  // مشروبات
  { id: 23, name: "كانز بيبسي / كوكاكولا / سبرايت", category: "مشروبات وجهينة", price: 15, image: "🥤", priceRange: "14 - 16 ج.م" },
  { id: 24, name: "زجاجة بيبسي 1 لتر", category: "مشروبات وجهينة", price: 25, image: "🍾", priceRange: "23 - 27 ج.م" },
  { id: 25, name: "عصير جهينة / بيتي 200مل", category: "مشروبات وجهينة", price: 10, image: "🧃", priceRange: "8 - 10 ج.م" },
  { id: 26, name: "مياه معدنية صغيرة (600مل)", category: "مشروبات وجهينة", price: 6, image: "💧", priceRange: "5 - 7 ج.م" },
  { id: 27, name: "مياه معدنية كبيرة (1.5 لتر)", category: "مشروبات وجهينة", price: 11, image: "🧴", priceRange: "10 - 12 ج.م" },
  { id: 28, name: "مشروب طاقة ريد بول", category: "مشروبات وجهينة", price: 55, image: "⚡", priceRange: "50 - 60 ج.م" },
  { id: 29, name: "شاي العروسة / ليبتون 100جم", category: "مشروبات وجهينة", price: 25, image: "☕", priceRange: "22 - 27 ج.م" },
  { id: 30, name: "نسكافيه بلاك كيس صغير", category: "مشروبات وجهينة", price: 5, image: "☕", priceRange: "4 - 6 ج.م" },

  // بقالة
  { id: 31, name: "كيس مكرونة حواء / الملكة 400جم", category: "بقالة وزيوت", price: 15, image: "🍝", priceRange: "14 - 16 ج.م" },
  { id: 32, name: "كيس أرز مصري 1 كيلو", category: "بقالة وزيوت", price: 32, image: "🍚", priceRange: "30 - 35 ج.م" },
  { id: 33, name: "زجاجة زيت خليط 700مل", category: "بقالة وزيوت", price: 55, image: "🏺", priceRange: "50 - 60 ج.م" },
  { id: 34, name: "كيس سكر 1 كيلو", category: "بقالة وزيوت", price: 35, image: "🧂", priceRange: "32 - 38 ج.م" },
  { id: 35, name: "كيس اندومي عادي", category: "بقالة وزيوت", price: 9, image: "🍜", priceRange: "8 - 10 ج.م" },
  { id: 36, name: "علبة تونة مفتتة", category: "بقالة وزيوت", price: 35, image: "🐟", priceRange: "30 - 40 ج.م" },
  { id: 37, name: "علبة فول مدمس جاردينو / أمريكانا", category: "بقالة وزيوت", price: 15, image: "🥫", priceRange: "12 - 17 ج.م" },
  { id: 38, name: "برطمان صلصة هاينز 300جم", category: "بقالة وزيوت", price: 25, image: "🍅", priceRange: "22 - 28 ج.م" },

  // شوكولاتة وحلويات
  { id: 39, name: "شوكولاتة جالاكسي / كادبوري", category: "شوكولاتة وحلويات", price: 25, image: "🍫", priceRange: "22 - 28 ج.م" },
  { id: 40, name: "مولتو حجم عادي", category: "شوكولاتة وحلويات", price: 10, image: "🍩", priceRange: "9 - 11 ج.م" },
  { id: 41, name: "مولتو ماغنم / XL", category: "شوكولاتة وحلويات", price: 15, image: "🧁", priceRange: "14 - 16 ج.م" },
  { id: 42, name: "شوكولاتة كيت كات 4 أصابع", category: "شوكولاتة وحلويات", price: 30, image: "🍫", priceRange: "28 - 35 ج.م" },
  { id: 43, name: "علكة كليرتس / هولس", category: "شوكولاتة وحلويات", price: 10, image: "🍬", priceRange: "8 - 10 ج.م" },

  // منظفات ورقيات
  { id: 44, name: "صابون ديتول / لوكس قطعة", category: "منظفات ورقيات", price: 18, image: "🧼", priceRange: "15 - 20 ج.م" },
  { id: 45, name: "مسحوق أريال / بونكس يدوي 500جم", category: "منظفات ورقيات", price: 35, image: "🧺", priceRange: "30 - 40 ج.م" },
  { id: 46, name: "سائل أطباق وفير / بيل 1 لتر", category: "منظفات ورقيات", price: 25, image: "🧴", priceRange: "22 - 28 ج.م" },
  { id: 47, name: "علبة مناديل زينة / فاين 550 منديل", category: "منظفات ورقيات", price: 30, image: "🧻", priceRange: "28 - 35 ج.م" },

  // مجمدات وسريعة
  { id: 48, name: "كيس بطاطس بوم فريت 1 كيلو", category: "مجمدات وسريعة", price: 65, image: "🍟", priceRange: "60 - 70 ج.م" },
  { id: 49, name: "كوكي ستربس حار 8 قطع", category: "مجمدات وسريعة", price: 85, image: "🍗", priceRange: "80 - 95 ج.م" },
  { id: 50, name: "برجر أطياب 8 قطع", category: "مجمدات وسريعة", price: 90, image: "🥩", priceRange: "85 - 100 ج.م" }
];

function App() {
  const [cart, setCart] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("الكل");
  const [searchQuery, setSearchQuery] = useState("");
  const [deliveryFee, setDeliveryFee] = useState(5);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [customNote, setCustomNote] = useState("");

  const MESSENGER_USERNAME = "omar.ahmed"; 

  const addToCart = (product) => {
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
      setCart(cart.map(item => item.id === product.id ? { ...item, qty: item.qty + 1 } : item));
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

  const updateQty = (id, delta) => {
    setCart(cart.map(item => {
      if (item.id === id) {
        const newQty = item.qty + delta;
        return newQty > 0 ? { ...item, qty: newQty } : null;
      }
      return item;
    }).filter(Boolean));
  };

  const filteredProducts = products.filter(p => {
    const matchesCat = selectedCategory === "الكل" || p.category === selectedCategory;
    const matchesSearch = p.name.includes(searchQuery);
    return matchesCat && matchesSearch;
  });

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  const total = subtotal > 0 ? subtotal + deliveryFee : 0;

  const sendToMessenger = () => {
    if (cart.length === 0 && !customNote.trim()) {
      alert("يرجى إضافة منتجات أو كتابة طلب خاص أولاً!");
      return;
    }

    let message = `🛒 *طلب جديد من تطبيق عمريتو (Omrito)* 🛒\n------------------------------\n`;
    
    if (cart.length > 0) {
      message += `📋 *المنتجات:*\n`;
      cart.forEach((item, index) => {
        message += `${index + 1}. ${item.name} | العدد: ${item.qty} | السعر: ${item.price * item.qty} ج.م\n`;
      });
      message += `------------------------------\n`;
      message += `💵 المجموع: ${subtotal} ج.م\n`;
      message += `🛵 خدمة التوصيل: ${deliveryFee} ج.م\n`;
      message += `💰 *الإجمالي الكلي: ${total} ج.م*\n`;
    }

    if (customNote.trim()) {
      message += `------------------------------\n📝 *طلب خاص / نواقص مش موجودة:*\n"${customNote}"\n`;
    }

    navigator.clipboard.writeText(message);
    alert("تم نسخ الطلب! هيتفتح الماسنجر دلوقتي، اعمل الصاق (Paste) وابعتهولنا فوراً 🚀");

    const messengerUrl = `https://m.me/${MESSENGER_USERNAME}`;
    window.open(messengerUrl, '_blank');
  };

  return (
    <div className="app">
      <header className="header">
        <div className="logo-section">
          <h1>🛒 عمريتو <span>Omrito Mart</span></h1>
          <p>مول منطقتك وسوبرماركت بأسعار حقيقية ⚡</p>
        </div>
        <button className="cart-trigger" onClick={() => setIsCartOpen(true)}>
          🛒 السلة <span className="badge">{cart.reduce((a, c) => a + c.qty, 0)}</span>
        </button>
      </header>

      <section className="controls">
        <input 
          type="text" 
          placeholder="ابحث عن منتج (شيبسي، فينو، لبن...)" 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="search-bar"
        />
        <div className="categories-scroll">
          {categories.map(cat => (
            <button 
              key={cat} 
              className={`cat-btn ${selectedCategory === cat ? 'active' : ''}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      <main className="products-grid">
        {filteredProducts.map(product => (
          <div key={product.id} className="product-card">
            <div className="img-holder">{product.image}</div>
            <h3>{product.name}</h3>
            <span className="price-tag">{product.price} ج.م</span>
            <span className="price-range">السعر بالسوق: {product.priceRange}</span>
            <button className="add-btn" onClick={() => addToCart(product)}>أضف للعربة +</button>
          </div>
        ))}
      </main>

      {isCartOpen && (
        <div className="modal-backdrop">
          <div className="modal-content">
            <div className="modal-header">
              <h2>🧾 إيصال الطلب - Omrito</h2>
              <button className="close-x" onClick={() => setIsCartOpen(false)}>✕</button>
            </div>

            {cart.length === 0 && !customNote ? (
              <p className="empty-msg">السلة فاضية حتى الآن! تصفح المنتجات وأضف ما تحتاجه.</p>
            ) : (
              <div className="cart-items-list">
                {cart.map(item => (
                  <div key={item.id} className="cart-item">
                    <div>
                      <h4>{item.name}</h4>
                      <span className="item-price">{item.price * item.qty} ج.م</span>
                    </div>
                    <div className="qty-controls">
                      <button onClick={() => updateQty(item.id, -1)}>-</button>
                      <span>{item.qty}</span>
                      <button onClick={() => updateQty(item.id, 1)}>+</button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="custom-note-section">
              <label>✍️ عايز حاجة مش موجودة في القائمة؟ اكتبها هنا:</label>
              <textarea 
                placeholder="مثال: هات معاك كيس ملح، أو كيس بيكنج بودر..."
                value={customNote}
                onChange={(e) => setCustomNote(e.target.value)}
              />
            </div>

            <div className="summary-section">
              <div className="sum-row">
                <span>مجموع المنتجات:</span>
                <span>{subtotal} ج.م</span>
              </div>
              <div className="sum-row">
                <span>خدمة التوصيل:</span>
                <select value={deliveryFee} onChange={(e) => setDeliveryFee(Number(e.target.value))}>
                  <option value={5}>5 ج.م (توصيل قريب)</option>
                  <option value={10}>10 ج.م (توصيل عادي)</option>
                </select>
              </div>
              <hr />
              <div className="sum-row total">
                <span>الإجمالي الكلي:</span>
                <span>{total} ج.م</span>
              </div>
            </div>

            <button className="messenger-submit-btn" onClick={sendToMessenger}>
              💬 تأكيد وإرسال الطلب عبر ماسنجر
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;