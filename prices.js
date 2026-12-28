[12/28/2026 11:21 AM] @ Shita: <!DOCTYPE html>
<html lang="am">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Tana Accessorie Store | ጣና አክሰሰሪ ስቶር - መርካቶ</title>
  <style>
    :root {
      --primary: #0284c7;
      --primary-dark: #0369a1;
      --navy: #0f172a;
      --bg: #f1f5f9;
      --card: #ffffff;
      --text: #1e293b;
      --muted: #64748b;
      --border: #e2e8f0;
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
      font-family: 'Noto Sans Ethiopic', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    }

    body {
      background-color: var(--bg);
      color: var(--text);
      line-height: 1.55;
    }

    header {
      background: var(--navy);
      color: white;
      position: sticky;
      top: 0;
      z-index: 100;
      box-shadow: 0 3px 12px rgba(0, 0, 0, 0.2);
    }

    .nav-container {
      max-width: 1180px;
      margin: 0 auto;
      padding: 12px 16px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 10px;
    }

    .brand {
      display: flex;
      align-items: center;
      gap: 10px;
      text-decoration: none;
      color: white;
    }

    .brand-logo {
      width: 42px;
      height: 42px;
      background: linear-gradient(135deg, #38bdf8, #0284c7);
      border-radius: 11px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 21px;
      flex-shrink: 0;
    }

    .brand-text h1 { font-size: 1.05rem; line-height: 1.2; }
    .brand-text span { font-size: 0.74rem; color: #94a3b8; display: block; }

    .cart-btn {
      background: var(--primary);
      color: white;
      border: none;
      padding: 9px 14px;
      border-radius: 10px;
      cursor: pointer;
      font-weight: 700;
      display: flex;
      align-items: center;
      gap: 7px;
      font-size: 0.88rem;
      white-space: nowrap;
    }

    .cart-btn:hover { background: var(--primary-dark); }

    .cart-count {
      background: white;
      color: var(--navy);
      padding: 1px 7px;
      border-radius: 999px;
      font-size: 0.8rem;
      font-weight: 800;
    }

    .hero {
      background: linear-gradient(135deg, #0f172a 0%, #0369a1 100%);
      color: white;
      padding: 32px 16px;
      text-align: center;
    }

    .hero-content { max-width: 820px; margin: 0 auto; }
    .hero h2 { font-size: 1.55rem; margin-bottom: 8px; }
    .hero p { color: #e2e8f0; font-size: 0.94rem; margin-bottom: 16px; }

    .badges {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 8px;
      font-size: 0.82rem;
    }

    .badge {
      background: rgba(255, 255, 255, 0.15);
      padding: 5px 12px;
      border-radius: 999px;
    }

    .contact-strip {
      background: #e0f2fe;
      color: #0c4a6e;
      text-align: center;
      padding: 8px 14px;
      font-size: 0.84rem;
      font-weight: 600;
      border-bottom: 1px solid #bae6fd;
    }

    .contact-strip a { color: #0369a1; text-decoration: none; font-weight: 800; }

    .controls { max-width: 1180px; margin: 18px auto 10px; padding: 0 16px; }

    .search-box {
      width: 100%;
      padding: 12px 16px;
      border: 1px solid var(--border);
      border-radius: 12px;
      font-size: 0.94rem;
      margin-bottom: 12px;
      outline: none;
      background: white;
    }

    .search-box:focus {
      border-color: var(--primary);
      box-shadow: 0 0 0 3px rgba(2, 132, 199, 0.15);
    }

    .categories { display: flex; gap: 8px; overflow-x: auto; padding-bottom: 8px; }

    .cat-btn {
      background: white;
      border: 1px solid var(--border);
      padding: 8px 14px;
      border-radius: 999px;
      cursor: pointer;
      white-space: nowrap;
      font-size: 0.85rem;
      font-weight: 600;
      color: var(--text);
    }

    .cat-btn.active { background: var(--primary); color: white; border-color: var(--primary); }
[12/28/2026 11:21 AM] @ Shita: .count-info {
      max-width: 1180px;
      margin: 4px auto 0;
      padding: 0 18px;
      font-size: 0.82rem;
      color: var(--muted);
    }

    .grid {
      max-width: 1180px;
      margin: 12px auto 50px;
      padding: 0 16px;
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(255px, 1fr));
      gap: 16px;
    }

    .card {
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 16px;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      transition: transform 0.2s, box-shadow 0.2s;
    }

    .card:hover { transform: translateY(-2px); box-shadow: 0 10px 20px rgba(15, 23, 42, 0.07); }

    .card-img {
      height: 155px;
      background: linear-gradient(180deg, #f8fafc, #e2e8f0);
      display: flex;
      align-items: center;
      justify-content: center;
      position: relative;
      overflow: hidden;
    }

    .card-img img { width: 100%; height: 100%; object-fit: cover; }
    .placeholder-icon { font-size: 3.2rem; }

    .tag {
      position: absolute; top: 10px; left: 10px;
      background: var(--navy); color: white;
      font-size: 0.7rem; padding: 3px 9px; border-radius: 6px; font-weight: 600;
    }

    .brand-tag {
      position: absolute; top: 10px; right: 10px;
      background: var(--primary); color: white;
      font-size: 0.7rem; padding: 3px 8px; border-radius: 6px; font-weight: 700;
    }

    .card-body { padding: 14px; display: flex; flex-direction: column; flex: 1; }
    .card-title { font-size: 0.96rem; font-weight: 700; margin-bottom: 5px; }
    .card-desc { font-size: 0.82rem; color: var(--muted); margin-bottom: 10px; flex: 1; }

    .model-select-wrap { margin-bottom: 12px; }
    .model-select-wrap label { display: block; font-size: 0.76rem; font-weight: 700; color: var(--navy); margin-bottom: 4px; }
    .model-select { width: 100%; padding: 7px 10px; border: 1px solid #cbd5e1; border-radius: 8px; font-size: 0.83rem; background: #f8fafc; outline: none; }

    .card-footer {
      display: flex; justify-content: space-between; align-items: center;
      gap: 8px; padding-top: 10px; border-top: 1px solid var(--border);
    }

    .price { font-size: 1rem; font-weight: 800; color: var(--primary-dark); }

    .add-btn {
      background: var(--navy); color: white; border: none;
      padding: 8px 13px; border-radius: 9px; cursor: pointer;
      font-size: 0.84rem; font-weight: 700;
    }

    .add-btn:hover { background: var(--primary); }

    .modal-overlay {
      position: fixed; inset: 0; background: rgba(15, 23, 42, 0.65);
      display: none; justify-content: center; align-items: center;
      z-index: 200; padding: 14px;
    }

    .modal-overlay.open { display: flex; }

    .modal {
      background: white; width: 100%; max-width: 490px;
      border-radius: 18px; max-height: 92vh;
      display: flex; flex-direction: column; overflow: hidden;
    }

    .modal-header {
      padding: 15px 18px; border-bottom: 1px solid var(--border);
      display: flex; justify-content: space-between; align-items: center;
    }

    .close-btn { background: none; border: none; font-size: 1.5rem; cursor: pointer; color: var(--muted); }
    .modal-body { padding: 16px 18px; overflow-y: auto; flex: 1; }

    .cart-item {
      display: flex; justify-content: space-between; align-items: center;
      padding: 10px 0; border-bottom: 1px solid var(--border); gap: 10px;
    }

    .qty-controls { display: flex; align-items: center; gap: 7px; }
    .qty-btn { width: 26px; height: 26px; border: 1px solid var(--border); background: #f8fafc; border-radius: 6px; cursor: pointer; font-weight: bold; }

    .total-row { display: flex; justify-content: space-between; font-weight: 800; font-size: 1.08rem; margin: 14px 0; }
    .form-group { margin-bottom: 10px; }
    .form-group label { display: block; font-size: 0.82rem; margin-bottom: 4px; font-weight: 700; }
    .form-group input { width: 100%; padding: 9px 12px; border: 1px solid var(--border); border-radius: 9px; font-size: 0.9rem; }
[12/28/2026 11:21 AM] @ Shita: .order-btn {
      width: 100%; background: #0088cc; color: white; border: none;
      padding: 13px; border-radius: 10px; font-size: 0.96rem;
      font-weight: 700; cursor: pointer; margin-top: 6px;
    }

    .order-btn:hover { background: #006da3; }

    .copy-btn {
      width: 100%; background: #f1f5f9; color: var(--navy);
      border: 1px solid #cbd5e1; padding: 10px; border-radius: 10px;
      font-size: 0.88rem; font-weight: 700; cursor: pointer; margin-top: 8px;
    }

    .call-link {
      display: block; text-align: center; margin-top: 10px;
      color: var(--primary-dark); text-decoration: none;
      font-size: 0.92rem; font-weight: 700;
    }

    footer {
      background: var(--navy); color: #cbd5e1; text-align: center;
      padding: 28px 16px; font-size: 0.86rem; line-height: 1.8;
    }

    footer a { color: #38bdf8; text-decoration: none; font-weight: 700; }
  </style>
</head>
<body>

  <header>
    <div class="nav-container">
      <a href="#" class="brand">
        <div class="brand-logo">⚡</div>
        <div class="brand-text">
          <h1>Tana Accessorie Store</h1>
          <span>📍 መርካቶ • የሁሉም ስልክ አክሰሰሪዎች</span>
        </div>
      </a>
      <button class="cart-btn" onclick="openCart()">
        🛒 ዘንቢል <span class="cart-count" id="cartCount">0</span>
      </button>
    </div>
  </header>

  <div class="contact-strip">
    📍 አድራሻ: መርካቶ | 📞 ይደውሉ: <a id="stripPhone" href="tel:0927536245">0927536245</a> | 🚚 ያሉበት ድረስ በፍጥነት እናደርሳለን!
  </div>

  <section class="hero">
    <div class="hero-content">
      <h2>Tana Accessorie Store — ሁሉም የስልክ አክሰሰሪዎች በአንድ ቦታ!</h2>
      <p>ለSamsung (ከA04/A07 እስከ A55 እና S-Series)፣ ለiPhone፣ ለTecno፣ ለInfinix እና Redmi ከቨሮች፣ ስክሪን ፕሮቴክተሮች፣ ሁሉም ዓይነት ቻርጀሮች፣ ኬብሎች፣ ኤርፖዶች፣ ፓወር ባንኮች እና ስማርት ሰዓቶች።</p>
      <div class="badges">
        <span class="badge">📱 Samsung A07 – A55</span>
        <span class="badge">🍏 iPhone ሁሉም ሞዴል</span>
        <span class="badge">📲 Tecno / Infinix / Redmi</span>
        <span class="badge">📍 መርካቶ</span>
        <span class="badge">💳 ክፍያ ዕቃው ሲደርስ</span>
      </div>
    </div>
  </section>

  <section class="controls">
    <input type="text" id="searchInput" class="search-box" placeholder="🔍 ይፈልጉ (ለምሳሌ: A07, A55, iPhone, Tecno, AirPods, ቻርጀር, ኬብል, ስክሪን...)" oninput="renderProducts()" />
    <div class="categories">
      <button class="cat-btn active" onclick="setCategory('all', this)">ሁሉም (All)</button>
      <button class="cat-btn" onclick="setCategory('covers', this)">📱 ከቨሮች (Covers)</button>
      <button class="cat-btn" onclick="setCategory('screen', this)">🛡️ ስክሪን ፕሮቴክተር</button>
      <button class="cat-btn" onclick="setCategory('chargers', this)">⚡ ቻርጀር እና ኬብል</button>
      <button class="cat-btn" onclick="setCategory('audio', this)">🎧 ኤርፖድ እና ኢርፎን</button>
      <button class="cat-btn" onclick="setCategory('power', this)">🔋 ፓወር ባንክ እና ሰዓት</button>
      <button class="cat-btn" onclick="setCategory('other', this)">📸 ሌሎች አክሰሰሪዎች</button>
    </div>
  </section>

  <div class="count-info" id="countInfo"></div>
  <main class="grid" id="productGrid"></main>

  <footer>
    <p><strong>Tana Accessorie Store (ጣና አክሰሰሪ ስቶር)</strong></p>
    <p>📍 አድራሻ፦ መርካቶ፣ አዲስ አበባ (በጅምላም በችርቻሮም እናቀርባለን)</p>
    <p>📞 ስልክ፦ <a id="footerPhone" href="tel:0927536245">0927536245</a> | 📩 ቴሌግራም፦ <a id="footerTelegram" href="https://t.me/tana_store" target="_blank">Tana Store</a></p>
  </footer>

  <div class="modal-overlay" id="cartModal">
    <div class="modal">
      <div class="modal-header">
        <h3>🛒 የእርስዎ ትዕዛዝ</h3>
        <button class="close-btn" onclick="closeCart()">&times;</button>
      </div>
      <div class="modal-body">
        <div id="cartItems"></div>
        <div class="total-row">
          <span>ጠቅላላ ዋጋ፦</span>
          <span id="cartTotal">0 ብር</span>
        </div>
[12/28/2026 11:21 AM] @ Shita: <div class="form-group">
          <label>ሙሉ ስምዎ</label>
          <input type="text" id="custName" placeholder="ለምሳሌ: ዳዊት አበበ" />
        </div>
        <div class="form-group">
          <label>ስልክ ቁጥር</label>
          <input type="tel" id="custPhone" placeholder="09XXXXXXXX" />
        </div>
        <div class="form-group">
          <label>የመድረሻ አድራሻ</label>
          <input type="text" id="custAddress" placeholder="ለምሳሌ: ቦሌ / መገናኛ / መርካቶ" />
        </div>
        <div class="form-group">
          <label>ተጨማሪ ማስታወሻ (የስልክ ሞዴል ወይም ከለር ካለ)</label>
          <input type="text" id="custNote" placeholder="ለምሳሌ: ጥቁር ከለር / Samsung A15" />
        </div>

        <button class="order-btn" onclick="sendTelegramOrder()">📩 በቴሌግራም ይዘዙ (Tana Store)</button>
        <button class="copy-btn" onclick="copyOrderText()">📋 ትዕዛዙን Copy አድርግ (በቴሌግራም/SMS ለመላክ)</button>
        <a id="modalCallLink" href="tel:0927536245" class="call-link">📞 ቀጥታ ይደውሉ: 0927536245</a>
      </div>
    </div>
  </div>

  <!-- ዋጋዎችን ከprices.js ያነባል -->
  <script src="prices.js"></script>

  <script>
    const STORE_NAME = "Tana Accessorie Store";
    const TELEGRAM_USERNAME = (typeof STORE_SETTINGS !== "undefined" && STORE_SETTINGS.telegram) ? STORE_SETTINGS.telegram : "tana_store";
    const STORE_PHONE = (typeof STORE_SETTINGS !== "undefined" && STORE_SETTINGS.phone) ? STORE_SETTINGS.phone : "0927536245";

    // ስልክ እና ቴሌግራምን በገጹ ላይ በራሱ ያድሳል
    document.getElementById("stripPhone").href = "tel:" + STORE_PHONE;
    document.getElementById("stripPhone").innerText = STORE_PHONE;
    document.getElementById("footerPhone").href = "tel:" + STORE_PHONE;
    document.getElementById("footerPhone").innerText = STORE_PHONE;
    document.getElementById("modalCallLink").href = "tel:" + STORE_PHONE;
    document.getElementById("modalCallLink").innerText = "📞 ቀጥታ ይደውሉ: " + STORE_PHONE;
    document.getElementById("footerTelegram").href = "https://t.me/" + TELEGRAM_USERNAME;

    const samsungModels = [
      "Samsung Galaxy A03 / A03s / A03 Core",
      "Samsung Galaxy A04 / A04s / A04e",
      "Samsung Galaxy A05 / A05s",
      "Samsung Galaxy A06",
      "Samsung Galaxy A07",
      "Samsung Galaxy A12 / A13",
      "Samsung Galaxy A14",
      "Samsung Galaxy A15",
      "Samsung Galaxy A16",
      "Samsung Galaxy A23 / A24",
      "Samsung Galaxy A25",
      "Samsung Galaxy A32 / A33 / A34",
      "Samsung Galaxy A35",
      "Samsung Galaxy A52 / A53 / A54",
      "Samsung Galaxy A55",
      "Samsung Galaxy S21 / S22 / S23 / S24",
      "Samsung Galaxy S22 / S23 / S24 Ultra",
      "ሌላ የሳምሰንግ ሞዴል (ማስታወሻ ላይ ይጻፉ)"
    ];

    const iphoneModels = [
      "iPhone 7 / 8 / SE",
      "iPhone 7 Plus / 8 Plus",
      "iPhone X / XS / XR",
      "iPhone XS Max",
      "iPhone 11",
      "iPhone 11 Pro / 11 Pro Max",
      "iPhone 12 / 12 Mini",
      "iPhone 12 Pro / 12 Pro Max",
      "iPhone 13 / 13 Mini",
      "iPhone 13 Pro / 13 Pro Max",
      "iPhone 14 / 14 Plus",
      "iPhone 14 Pro / 14 Pro Max",
      "iPhone 15 / 15 Plus",
      "iPhone 15 Pro / 15 Pro Max",
      "iPhone 16 / 16 Plus",
      "iPhone 16 Pro / 16 Pro Max"
    ];

    const tecnoModels = [
      "Tecno Pop 6 / Pop 7 / Pop 7 Pro",
      "Tecno Pop 8 / Pop 9",
      "Tecno Spark 8 / Spark 9",
      "Tecno Spark 10 / 10C / 10 Pro",
      "Tecno Spark 20 / 20C / 20 Pro",
      "Tecno Spark 30 / 30C",
      "Tecno Camon 18 / 19 / 19 Pro",
      "Tecno Camon 20 / 20 Pro / 20 Premier",
      "Tecno Camon 30 / 30 Pro",
      "Tecno Pova 4 / Pova 5 / Pova 6",
      "ሌላ የቴክኖ ሞዴል (ማስታወሻ ላይ ይጻፉ)"
    ];

    const infinixRedmiModels = [
      "Infinix Smart 7 / Smart 8 / Smart 9",
      "Infinix Hot 20 / Hot 30 / Hot 30i",
      "Infinix Hot 40 / Hot 40i / Hot 50",
      "Infinix Note 30 / Note 40",
      "Redmi A1 / A2 / A3",
      "Redmi 12 / 12C / 13 / 13C",
      "Redmi Note 11 / Note 12",
      "Redmi Note 13 / Note 13 Pro",
      "Redmi Note 14 / Note 14 Pro",
      "ሌላ ሞዴል (ማስታወሻ ላይ ይጻፉ)"
    ];
[12/28/2026 11:21 AM] @ Shita: const products = [
      { id: 1, name: "Samsung Silicone & Soft ከቨር", category: "covers", brand: "Samsung", price: 200, desc: "ውስጡ ለስላሳ (Microfiber) ስልክ የማይቧጭር፣ በተለያዩ ከለሮች ከA03/A07 እስከ A55።", icon: "📱", tag: "A04–A55", image: "", models: samsungModels },
      { id: 2, name: "Samsung Armor / ካሜራ መከላከያ ከቨር", category: "covers", brand: "Samsung", price: 250, desc: "ካሜራውን የሚሸፍን እና ከከባድ ውድቀት የሚከላከል ጠንካራ Shockproof ከቨር።", icon: "🛡️", tag: "Shockproof", image: "", models: samsungModels },
      { id: 3, name: "Samsung Clear (ነጭ/ግልጽ) Anti-Yellow ከቨር", category: "covers", brand: "Samsung", price: 150, desc: "የስልኩን ውበት ሳይሸፍን ከውድቀት የሚጠብቅ ጠንካራ ግልጽ ከቨር።", icon: "✨", tag: "Clear", image: "", models: samsungModels },
      { id: 4, name: "iPhone MagSafe Clear & Silicone ከቨር", category: "covers", brand: "iPhone", price: 250, desc: "ለiPhone ከX እስከ 16 Pro Max፣ ማግኔት ያለው ወይም ለስላሳ Silicone ከቨር።", icon: "🍏", tag: "MagSafe", image: "", models: iphoneModels },
      { id: 5, name: "iPhone Matte / Luxury ካሜራ መከላከያ ከቨር", category: "covers", brand: "iPhone", price: 300, desc: "የአይፎን ካሜራዎችን የሚጠብቅ፣ በእጅ የማያንሸራትት ውብ Matte ከቨር።", icon: "💎", tag: "Luxury", image: "", models: iphoneModels },
      { id: 6, name: "Tecno ጠንካራ እና ዘመናዊ ከቨር", category: "covers", brand: "Tecno", price: 150, desc: "ለሁሉም የTecno Pop, Spark, Camon እና Pova ስልኮች በተለያየ ዲዛይን።", icon: "📲", tag: "ለቴክኖ", image: "", models: tecnoModels },
      { id: 7, name: "Infinix እና Redmi ዘመናዊ ከቨር", category: "covers", brand: "Infinix/Redmi", price: 150, desc: "ለInfinix Hot/Smart/Note እና ለXiaomi Redmi ሞዴሎች የሚሆን ከቨር።", icon: "📱", tag: "Infinix/Redmi", image: "", models: infinixRedmiModels },

      { id: 8, name: "Samsung 9D / 11D ሙሉ ስክሪን (Tempered Glass)", category: "screen", brand: "Samsung", price: 100, desc: "ከA03/A07 እስከ A55 እና S-Series ስክሪንዎን ከመሰበር የሚከላከል ጠንካራ መስታወት።", icon: "🛡️", tag: "A04–A55", image: "", models: samsungModels },
      { id: 9, name: "Samsung Privacy (Anti-Spy) እና Matte ስክሪን", category: "screen", brand: "Samsung", price: 200, desc: "ከጎን ያለ ሰው እንዳያይብዎ የሚያደርግ (Privacy) ወይም ለጌም ምቹ Matte ስክሪን።", icon: "🕶️", tag: "Privacy/Matte", image: "", models: samsungModels },
      { id: 10, name: "iPhone HD Clear & Privacy (Anti-Spy) ስክሪን", category: "screen", brand: "iPhone", price: 150, desc: "ለiPhone 7 እስከ 16 Pro Max ሙሉ ስክሪን ፕሮቴክተር (HD እና Privacy አለን)።", icon: "🍏", tag: "Privacy / HD", image: "", models: iphoneModels },
      { id: 11, name: "iPhone የካሜራ ሌንስ መከላከያ (Camera Lens Glass)", category: "screen", brand: "iPhone", price: 150, desc: "የአይፎን ካሜራዎችን ከመሰበር እና ከመቧጨር የሚጠብቅ አንጸባራቂ ቀለበት።", icon: "📷", tag: "Camera Guard", image: "", models: iphoneModels },
      { id: 12, name: "Tecno 9D ሙሉ ስክሪን ፕሮቴክተር", category: "screen", brand: "Tecno", price: 100, desc: "ለTecno Spark, Camon, Pop እና Pova ስልኮች ጠንካራ መስታወት።", icon: "✨", tag: "ለቴክኖ", image: "", models: tecnoModels },
      { id: 13, name: "Infinix እና Redmi 9D ስክሪን ፕሮቴክተር", category: "screen", brand: "Infinix/Redmi", price: 100, desc: "ለሁሉም Infinix እና Redmi ስልኮች የሚሆን ጠንካራ ስክሪን መከላከያ።", icon: "🛡️", tag: "Infinix/Redmi", image: "", models: infinixRedmiModels },

      { id: 14, name: "iPhone 20W USB-C Fast Charger (ከኬብሉ ጋር)", category: "chargers", brand: "iPhone", price: 650, desc: "የአይፎን Battery Health ሳይጎዳ በ30 ደቂቃ 50% የሚሞላ ፈጣን ቻርጀር።", icon: "⚡", tag: "20W Fast", image: "", models: ["20W Adapter + Lightning (iPhone 7–14)", "20W Adapter + Type-C (iPhone 15–16)"] },
      { id: 15, name: "Samsung 25W / 45W Super Fast Charger", category: "chargers", brand: "Samsung", price: 750, desc: "ለA15/A25/A35/A55 እና S-Series Super Fast Charging የሚሰጥ (ከType-C ኬብል ጋር)።", icon: "⚡", tag: "Super Fast", image: "", models: ["25W Super Fast Charger", "45W Ultra Fast Charger"] },
      { id: 16, name: "Tecno / Infinix / Redmi 18W–33W–45W ቻርጀር", category: "chargers", brand: "Android", price: 450, desc: "ለTecno, Infinix, Redmi እና ሌሎች አንድሮይድ ስልኮች (Type-C እና Micro USB)።", icon: "🔌", tag: "Tested", image: "", models: ["18W Type-C Fast Charger", "18W Micro-USB (ለቀደሙ ስልኮች)", "33W / 45W Turbo Fast Charger"] },
[12/28/2026 11:21 AM] @ Shita: { id: 17, name: "Original iPhone Fast Cable (Lightning / Type-C)", category: "chargers", brand: "iPhone", price: 200, desc: "ዳታ የሚያስተላልፍ እና በፍጥነት የሚሞላ ጠንካራ የአይፎን ኬብል።", icon: "🔗", tag: "Fast Cable", image: "", models: ["USB to Lightning", "Type-C to Lightning", "Type-C to Type-C (iPhone 15/16)"] },
      { id: 18, name: "Original Type-C & Micro-USB Fast Cable", category: "chargers", brand: "Android", price: 150, desc: "ለሳምሰንግ፣ ቴክኖ፣ ኢንፊኒክስ እና ሬድሚ በፍጥነት የሚሞላ ጠንካራ ኬብል።", icon: "➰", tag: "Strong Cable", image: "", models: ["USB to Type-C", "Type-C to Type-C (Super Fast)", "USB to Micro-USB"] },
      { id: 19, name: "3-in-1 Heavy Duty ኬብል (ለሁሉም ስልኮች)", category: "chargers", brand: "Universal", price: 250, desc: "iPhone፣ Type-C እና Micro-USB በአንድ ኬብል ላይ ያለው ጠንካራ ገመድ።", icon: "🔀", tag: "3-in-1", image: "" },
      { id: 20, name: "የመኪና ፈጣን ቻርጀር (Dual Port Car Charger)", category: "chargers", brand: "Universal", price: 400, desc: "መኪና ውስጥ Type-C እና USB በአንድ ጊዜ በፍጥነት የሚሞላ።", icon: "🚗", tag: "Car Charger", image: "" },

      { id: 21, name: "AirPods Pro (2nd Gen) / AirPods 3", category: "audio", brand: "Apple/Universal", price: 1200, desc: "ለiPhone፣ Samsung እና Tecno የሚሆን፣ Pop-up እና ጥራት ያለው ድምፅ (ANC)።", icon: "🎧", tag: "ተወዳጅ", image: "", models: ["AirPods Pro 2nd Gen", "AirPods 3rd Gen", "AirPods Max (ትልቁ ሄድሴት)"] },
      { id: 22, name: "Samsung Galaxy Buds / Oraimo Earbuds", category: "audio", brand: "Android/iOS", price: 1100, desc: "ረጅም ባትሪ ያለው (እስከ 24 ሰዓት ከቦክሱ ጋር) እና ለጥሪ ንጹህ ድምፅ ያለው።", icon: "🎵", tag: "Long Battery", image: "", models: ["Samsung Galaxy Buds Pro", "Oraimo FreePods", "M10 / TWS Powerbank Earbuds"] },
      { id: 23, name: "Gaming Low-Latency Wireless Earbuds", category: "audio", brand: "Gaming", price: 1150, desc: "ለPUBG እና ለሌሎች ጌሞች ድምፅ ሳይዘገይ የሚያሰማ LED መብራት ያለው።", icon: "🎮", tag: "Gaming", image: "" },
      { id: 24, name: "ባለ ገመድ ኢርፎን (3.5mm / Type-C / iPhone)", category: "audio", brand: "Universal", price: 200, desc: "ጥራት ያለው ባስ እና ማይክ ያለው ባለገመድ ኢርፎን (ለስልክዎ ቀዳዳ ይምረጡ)።", icon: "🎼", tag: "Wired", image: "", models: ["3.5mm Jack (ለTecno/Infinix/Redmi)", "Type-C (ለSamsung A54/A55/S-Series)", "Lightning (ለiPhone 7–14)"] },
      { id: 25, name: "Bluetooth Neckband Earphone (ስፖርት ኢርፎን)", category: "audio", brand: "Universal", price: 650, desc: "አንገት ላይ የሚታሰር፣ ለረጅም ጉዞ እና ለስፖርት በጣም ምቹ (ባትሪው የማያልቅ)።", icon: "🏃", tag: "Sport", image: "" },
      { id: 26, name: "Portable Bluetooth Speaker (JBL-Style / Mini)", category: "audio", brand: "Universal", price: 950, desc: "ከፍተኛ ድምፅ፣ USB ፍላሽ እና ሚሞሪ ካርድ የሚቀበል፣ ውሃ የማይጎዳው ስፒከር።", icon: "🔊", tag: "High Bass", image: "" },

      { id: 27, name: "Fast Power Bank (10,000mAh – 30,000mAh)", category: "power", brand: "Oraimo/Anker", price: 1600, desc: "ዲጂታል የባትሪ መጠን ማሳያ ያለው፣ በፍጥነት የሚሞላ እና ዋስትና ያለው ፓወር ባንክ።", icon: "🔋", tag: "Tested", image: "", models: ["10,000mAh Slim", "20,000mAh Fast", "30,000mAh Heavy"] },
      { id: 28, name: "MagSafe Wireless Power Bank (5,000/10,000mAh)", category: "power", brand: "iPhone/MagSafe", price: 1800, desc: "ያለ ኬብል ከiPhone ጀርባ ላይ ተጣብቆ የሚሞላ ዘመናዊ ፓወር ባንክ።", icon: "🧲", tag: "Wireless", image: "" },
      { id: 29, name: "Smart Watch Series 9 / Ultra 2 (49mm)", category: "power", brand: "Universal", price: 1900, desc: "ስልክ መደወል/ማንሳት፣ ቴሌግራም/ዋትስአፕ ማሳየት፣ የልብ ምት እና 2-3 ማሰሪያ ያለው።", icon: "⌚", tag: "አዲስ", image: "", models: ["Ultra 2 (ትልቁ ካሬ 49mm)", "Series 9 (45mm)", "Round Smart Watch (ክብ)"] },
      { id: 30, name: "የስማርት ሰዓት ማሰሪያዎች (Watch Straps)", category: "power", brand: "Universal", price: 150, desc: "ለApple Watch / Ultra 45mm & 49mm Silicone, Ocean, Alpine እና የብረት ማሰሪያዎች።", icon: "🎗️", tag: "Straps", image: "" },

      { id: 31, name: "Ring Light + Tripod Stand (ለTikTok እና YouTube)", category: "other", brand: "Universal", price: 1100, desc: "3 ዓይነት ብርሃን ያለው 26cm/33cm Ring Light ከ2.1 ሜትር ረጅም ስታንድ ጋር።", icon: "💡", tag: "ለቲክቶክ", image: "", models: ["26cm Ring Light + 2.1m Stand", "33cm Ring Light + 2.1m Stand", "Selfie Stick Tripod (ተንቀሳቃሽ)"] },
[12/28/2026 11:21 AM] @ Shita: { id: 32, name: "የመኪና እና የጠረጴዛ ስልክ መያዣ (Phone Holder)", category: "other", brand: "Universal", price: 350, desc: "መኪና ውስጥ ወይም ጠረጴዛ ላይ ስልክዎን በጥብቅ የሚይዝ ማግኔት/ክሊፕ መያዣ።", icon: "🚘", tag: "Holder", image: "", models: ["የመኪና መያዣ (Dashboard/Air Vent)", "የጠረጴዛ የሚታጠፍ ስታንድ (Desk Stand)"] },
      { id: 33, name: "PopSocket / MagSafe Ring Holder", category: "other", brand: "Universal", price: 100, desc: "ስልክ በእጅ ለመያዝ እና ፊልም ለማየት ከጀርባ የሚጣበቅ።", icon: "⭕", tag: "Grip", image: "" },
      { id: 34, name: "OTG Adapter (ፍላሽ ከስልክ ጋር ማገናኛ)", category: "other", brand: "Universal", price: 100, desc: "USB Flash ወይም Mouse ቀጥታ ከስልክዎ ጋር ለማገናኘት (Type-C / Micro / iPhone)።", icon: "🔄", tag: "OTG", image: "", models: ["Type-C to USB OTG", "Micro-USB to USB OTG", "iPhone Lightning to USB OTG"] },
      { id: 35, name: "Memory Card & USB Flash Drive (32GB–128GB)", category: "other", brand: "SanDisk/Original", price: 450, desc: "ለስልክ፣ ለስፒከር እና ለኮምፒውተር ኦሪጅናል ሚሞሪ ካርድ እና ፍላሽ ድራይቭ።", icon: "💾", tag: "Storage", image: "", models: ["32GB Memory / Flash", "64GB Memory / Flash", "128GB Memory / Flash"] },
      { id: 36, name: "Gaming Finger Sleeves & Phone Cooling Fan", category: "other", brand: "Gaming", price: 100, desc: "ለPUBG / FreeFire ተጫዋቾች የጣት ጓንት እና ስልክ እንዳይግል የሚያቀዘቅዝ ፋን።", icon: "❄️", tag: "Pro Gamer", image: "", models: ["Gaming Finger Sleeves (ጥንድ)", "RGB Phone Cooling Fan (ማቀዝቀዣ)"] }
    ];

    if (typeof ITEM_PRICES !== "undefined") {
      products.forEach(p => {
        if (ITEM_PRICES[p.id] !== undefined) {
          p.price = Number(ITEM_PRICES[p.id]);
        }
      });
    }

    let currentCategory = "all";
    let cart = [];

    function setCategory(cat, btn) {
      currentCategory = cat;
      document.querySelectorAll(".cat-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderProducts();
    }

    function renderProducts() {
      const search = document.getElementById("searchInput").value.toLowerCase();
      const grid = document.getElementById("productGrid");
      const countInfo = document.getElementById("countInfo");

      const filtered = products.filter(p => {
        const matchCat = currentCategory === "all" || p.category === currentCategory;
        const modelsText = p.models ? p.models.join(" ").toLowerCase() : "";
        const matchSearch =
          p.name.toLowerCase().includes(search) ||
          p.desc.toLowerCase().includes(search) ||
          p.brand.toLowerCase().includes(search) ||
          modelsText.includes(search);
        return matchCat && matchSearch;
      });

      countInfo.innerText = ጠቅላላ ${filtered.length} ምርቶች ታይተዋል;

      if (filtered.length === 0) {
        grid.innerHTML = <p style="grid-column: 1/-1; text-align:center; color:#64748b; padding:30px;">የፈለጉት ዕቃ አልተገኘም። ሌላ ቃል ሞክረው ይፈልጉ ወይም ${STORE_PHONE} ላይ ይደውሉ።</p>;
        return;
      }

      grid.innerHTML = filtered.map(p => 
        <div class="card">
          <div class="card-img">
            ${p.tag ? <span class="tag">${p.tag}</span> : ""}
            ${p.brand ? <span class="brand-tag">${p.brand}</span> : ""}
            ${p.image
              ? <img src="${p.image}" alt="${p.name}" onerror="this.style.display='none'; this.nextElementSibling.style.display='block';" /><span class="placeholder-icon" style="display:none;">${p.icon}</span>
              : <span class="placeholder-icon">${p.icon}</span>
            }
          </div>
          <div class="card-body">
            <div class="card-title">${p.name}</div>
            <div class="card-desc">${p.desc}</div>
            ${p.models ? 
              <div class="model-select-wrap">
                <label>የስልክዎን ሞዴል / ዓይነት ይምረጡ፦</label>
                <select class="model-select" id="model-${p.id}">
                  ${p.models.map(m => <option value="${m}">${m}</option>).join("")}
[12/28/2026 11:21 AM] @ Shita: </select>
              </div>
             : ""}
            <div class="card-footer">
              <span class="price">${p.price.toLocaleString()} ብር</span>
              <button class="add-btn" onclick="addToCart(${p.id})">+ ይዘዙ</button>
            </div>
          </div>
        </div>
      ).join("");
    }

    function addToCart(id) {
      const item = products.find(p => p.id === id);
      const selectEl = document.getElementById(model-${id});
      const selectedModel = selectEl ? selectEl.value : "";
      const displayName = selectedModel ? ${item.name} (${selectedModel}) : item.name;
      const cartKey = ${id}-${selectedModel};

      const existing = cart.find(c => c.cartKey === cartKey);
      if (existing) {
        existing.qty += 1;
      } else {
        cart.push({ cartKey, name: displayName, price: item.price, qty: 1 });
      }
      updateCartUI();
      openCart();
    }

    function changeQty(index, delta) {
      if (!cart[index]) return;
      cart[index].qty += delta;
      if (cart[index].qty <= 0) cart.splice(index, 1);
      updateCartUI();
    }

    function updateCartUI() {
      const count = cart.reduce((sum, item) => sum + item.qty, 0);
      document.getElementById("cartCount").innerText = count;

      const itemsDiv = document.getElementById("cartItems");
      if (cart.length === 0) {
        itemsDiv.innerHTML = <p style="text-align:center; color:#64748b; padding:16px 0;">ዘንቢልዎ ባዶ ነው።</p>;
        document.getElementById("cartTotal").innerText = "0 ብር";
        return;
      }

      let total = 0;
      itemsDiv.innerHTML = cart.map((item, idx) => {
        total += item.price * item.qty;
        return 
          <div class="cart-item">
            <div>
              <strong style="font-size:0.88rem;">${item.name}</strong><br>
              <small style="color:#64748b;">${item.price.toLocaleString()} ብር × ${item.qty}</small>
            </div>
            <div class="qty-controls">
              <button class="qty-btn" onclick="changeQty(${idx}, -1)">-</button>
              <span>${item.qty}</span>
              <button class="qty-btn" onclick="changeQty(${idx}, 1)">+</button>
            </div>
          </div>
        ;
      }).join("");

      document.getElementById("cartTotal").innerText = total.toLocaleString() + " ብር";
    }

    function openCart() {
      updateCartUI();
      document.getElementById("cartModal").classList.add("open");
    }

    function closeCart() {
      document.getElementById("cartModal").classList.remove("open");
    }

    function buildOrderMessage() {
      if (cart.length === 0) {
        alert("እባክዎ መጀመሪያ ቢያንስ አንድ ዕቃ ይምረጡ!");
        return null;
      }
      const name = document.getElementById("custName").value.trim() || "አልተጠቀሰም";
      const phone = document.getElementById("custPhone").value.trim();
      const address = document.getElementById("custAddress").value.trim() || "አልተጠቀሰም";
      const note = document.getElementById("custNote").value.trim();

      if (!phone) {
        alert("እባክዎ ስልክ ቁጥርዎን ያስገቡ!");
        return null;
      }

      let total = 0;
      let orderList = cart.map((item, i) => {
        total += item.price * item.qty;
        return ${i + 1}. ${item.name} (x${item.qty}) - ${(item.price * item.qty).toLocaleString()} ብር;
      }).join("\n");

      return (
        🛒 አዲስ ትዕዛዝ - ${STORE_NAME} (መርካቶ)\n\n +
        ${orderList}\n\n +
        💰 ጠቅላላ: ${total.toLocaleString()} ብር\n +
        👤 ስም: ${name}\n +
        📞 ስልክ: ${phone}\n +
        📍 አድራሻ: ${address} +
        (note ? \n📝 ማስታወሻ: ${note} : "")
      );
    }

    function sendTelegramOrder() {
      const message = buildOrderMessage();
      if (!message) return;
      const url = https://t.me/${TELEGRAM_USERNAME}?text=${encodeURIComponent(message)};
      window.open(url, "_blank");
    }
[12/28/2026 11:21 AM] @ Shita: function copyOrderText() {
      const message = buildOrderMessage();
      if (!message) return;
      navigator.clipboard.writeText(message).then(() => {
        alert("ትዕዛዙ ኮፒ ተደርጓል! አሁን በቴሌግራም ወይም በSMS ወደ " + STORE_PHONE + " መላክ ይችላሉ።");
      }).catch(() => {
        alert("ኮፒ ማድረግ አልተቻለም፤ እባክዎ ቀጥታ ወደ " + STORE_PHONE + " ይደውሉ።");
      });
    }

    renderProducts();
  </script>
</body>
</html>
