// =========================================================
// i18n.js - used on every page (load it before the other scripts)
// Switches the site between English and Arabic:
// 1) The English text in the HTML is the original.
// 2) "translations" gives the Arabic for each English text.
// 3) The chosen language is saved in localStorage, so it stays
//    the same when the user opens another page or comes back later.
// =========================================================

// ---------- 1. Arabic translations of the page texts ----------
// \u2066 ... \u2069 around a phone number keeps its digits in the right
// order (left-to-right) inside Arabic text
// Key = the English text exactly as it is in the HTML (spaces ignored)
const translations = {
  // Page titles and descriptions
  "Abu Karar Seafood | Fresh Fish in Hilla": "أبو كرار للأسماك | أسماك طازجة في الحلة",
  "Our Fish | Abu Karar Seafood": "أسماكنا | أبو كرار للأسماك",
  "About Us | Abu Karar Seafood": "من نحن | أبو كرار للأسماك",
  "Contact Us | Abu Karar Seafood": "اتصل بنا | أبو كرار للأسماك",
  "Daily Prices | Abu Karar Seafood": "الأسعار اليومية | أبو كرار للأسماك",
  "Today's fish prices per kilo at Abu Karar Seafood Shop in Hilla.":
    "أسعار السمك اليوم للكيلو في محل أبو كرار للأسماك في الحلة.",
  "Abu Karar Seafood Shop in Hilla, Iraq: fresh sea and river fish, cleaning and delivery.":
    "محل أبو كرار للأسماك في الحلة، العراق: أسماك بحرية ونهرية طازجة، مع خدمة التنظيف والتوصيل.",
  "Types of fresh fish and seafood sold at Abu Karar Seafood Shop in Hilla.":
    "أنواع الأسماك والمأكولات البحرية الطازجة في محل أبو كرار للأسماك في الحلة.",
  "Learn about Abu Karar Seafood Shop in Hilla, its mission and services.":
    "تعرّف على محل أبو كرار للأسماك في الحلة، ورسالته وخدماته.",
  "Address, phone and WhatsApp for Abu Karar Seafood Shop in Hilla.":
    "العنوان ورقم الهاتف والواتساب لمحل أبو كرار للأسماك في الحلة.",

  // Header and navigation
  "Abu Karar Seafood logo": "شعار أبو كرار للأسماك",
  "Abu Karar": "أبو كرار",
  "Seafood Shop - Hilla": "لبيع الأسماك - الحلة",
  "Main navigation": "القائمة الرئيسية",
  "Home": "الرئيسية",
  "Our Fish": "أسماكنا",
  "Prices": "الأسعار",
  "About": "من نحن",
  "Contact": "اتصل بنا",

  // Home page
  "Fresh Sea Fish in the Heart of Hilla": "أسماك بحرية طازجة في قلب الحلة",
  "Abu Karar Seafood Shop offers a wide choice of fresh sea fish, river fish and shrimp. We can clean your fish for you and deliver it to your door.":
    "يقدّم محل أبو كرار للأسماك تشكيلة واسعة من الأسماك البحرية والنهرية والروبيان الطازج. ننظّف سمكك ونوصله إلى باب بيتك.",
  "See Our Fish": "شاهد أسماكنا",
  "Call 0781 513 1067": "اتصل \u20660781 513 1067\u2069",
  "Rows of fresh silver pomfret (zubaidi) fish laid out at Abu Karar shop":
    "صفوف من سمك الزبيدي الطازج معروضة في محل أبو كرار",
  "Why Buy From Us?": "ليش تشتري منّا؟",
  "Everything you need to bring fresh fish home, from choosing it to cooking it.":
    "كل ما تحتاجه لتأخذ السمك الطازج إلى بيتك، من اختياره إلى طبخه.",
  "Fresh Fish": "أسماك طازجة",
  "Sea fish such as zubaidi, hamour and sea bream, plus river fish and shrimp.":
    "أسماك بحرية مثل الزبيدي والهامور والشانك، إضافة إلى الأسماك النهرية والروبيان.",
  "Cleaning Service": "خدمة التنظيف",
  "We clean, scale and cut your fish so it is ready for the pan or the grill.":
    "ننظّف سمكك ونقشّره ونقطّعه حتى يكون جاهزاً للقلي أو الشوي.",
  "Delivery Service": "خدمة التوصيل",
  "Too busy to come to the shop? We deliver your order to your home.":
    "مشغول وما تكدر تجي للمحل؟ نوصّل طلبك إلى بيتك.",
  "Book on WhatsApp": "احجز على واتساب",
  "Reserve your fish in advance on WhatsApp: 0780 746 9500.":
    "احجز سمكك مسبقاً على واتساب: \u20660780 746 9500\u2069.",
  "Ready to Order?": "جاهز تطلب؟",
  "Call us for questions, or send us a WhatsApp message to book your order.":
    "اتصل بنا لأي سؤال، أو أرسل لنا رسالة واتساب لحجز طلبك.",
  "Contact Page": "صفحة التواصل",

  // Footer
  "Abu Karar Seafood": "أبو كرار للأسماك",
  "Fresh sea and river fish in Hilla, with cleaning and delivery services.":
    "أسماك بحرية ونهرية طازجة في الحلة، مع خدمة التنظيف والتوصيل.",
  "Nader 3rd, Hilla, Babylon, Iraq": "نادر الثالثة، الحلة، بابل، العراق",
  "Calls:": "للاتصال:",
  "WhatsApp (booking):": "واتساب (للحجز):",
  "Quick Links": "روابط سريعة",
  "Abu Karar Seafood Shop. All rights reserved.": "محل أبو كرار للأسماك. جميع الحقوق محفوظة.",

  // Fish page
  "Different types of fresh fish and seafood available at our shop":
    "أنواع مختلفة من الأسماك والمأكولات البحرية الطازجة متوفرة في محلنا",
  "Choose Your Fish": "اختر سمكتك",
  "Use the buttons to show sea fish, river fish or shellfish only.":
    "استخدم الأزرار لعرض الأسماك البحرية أو النهرية أو القشريات فقط.",
  "All": "الكل",
  "Sea Fish": "أسماك بحرية",
  "River Fish": "أسماك نهرية",
  "Shellfish": "قشريات",

  "Silver Pomfret": "زبيدي",
  "Silver pomfret (zubaidi) fish arranged in rows": "سمك زبيدي مرتّب في صفوف",
  "A flat, silver sea fish with soft white meat. A favourite in Iraq, usually fried or grilled.":
    "سمكة بحرية مسطّحة فضية بلحم أبيض طري. مفضّلة في العراق، وعادةً تُقلى أو تُشوى.",
  "Grouper": "هامور",
  "Four spotted grouper (hamour) fish side by side": "أربع سمكات هامور منقّطة جنب بعض",
  "Firm, white meat with a mild taste. Great for grilling, frying or cooking in sauce.":
    "لحم أبيض متماسك وطعم خفيف. ممتاز للشوي أو القلي أو الطبخ بالمرق.",
  "Salmon": "سلمون",
  "Fresh salmon steaks with pink flesh on white paper": "شرائح سلمون طازجة بلحم وردي على ورق أبيض",
  "Rich, pink meat full of healthy oils. Good for the oven, the grill or the pan.":
    "لحم وردي غني بالزيوت الصحية. مناسب للفرن أو الشوي أو المقلاة.",
  "Mullet": "بياح",
  "A box full of small grey mullet fish": "صندوق مليان سمك بياح رمادي صغير",
  "Small to medium silver fish with a tasty, oily meat. Popular for frying.":
    "سمك فضي صغير إلى متوسط بلحم دهني لذيذ. مشهور للقلي.",
  "Yellowfin Sea Bream": "شانك",
  "Grey sea bream with yellow fins in a red basket": "سمك شانك رمادي بزعانف صفراء في سلة حمراء",
  "A silver-grey sea fish with yellow fins and sweet white meat. Very good grilled whole.":
    "سمكة بحرية رمادية فضية بزعانف صفراء ولحم أبيض حلو. ممتازة مشوية كاملة.",
  "Threadfin Bream": "بسّي",
  "Pink threadfin bream fish with yellow stripes in rows": "سمك بسّي وردي بخطوط صفراء في صفوف",
  "A pink fish with thin yellow stripes. Its tender meat is ideal for frying.":
    "سمكة وردية بخطوط صفراء رفيعة. لحمها الطري مثالي للقلي.",
  "Croaker": "نويبي",
  "Three large silver croaker fish on a white table": "ثلاث سمكات نويبي فضية كبيرة على طاولة بيضاء",
  "A long silver fish with mild, flaky white meat. Good for frying and grilling.":
    "سمكة فضية طويلة بلحم أبيض خفيف سهل التفتيت. جيدة للقلي والشوي.",
  "Trevally": "جش",
  "Silver trevally fish with yellow tails": "سمك جش فضي بذيول صفراء",
  "A silver fish with a yellow tail and firm meat that stays juicy when grilled.":
    "سمكة فضية بذيل أصفر ولحم متماسك يبقى طرياً عند الشوي.",
  "Tuna": "تونة",
  "A hand holding a fresh blue tuna above a pile of tuna": "يد تمسك سمكة تونة زرقاء طازجة فوق كومة من التونة",
  "Firm, dark-red meat. Cut it into steaks for grilling or cook it in sauce.":
    "لحم أحمر داكن متماسك. قطّعه شرائح للشوي أو اطبخه بالمرق.",
  "Common Carp": "كارب",
  "Large common carp fish with big golden scales": "سمك كارب كبير بقشور ذهبية كبيرة",
  "A big freshwater fish with large scales. A classic choice for Iraqi masgouf.":
    "سمكة نهرية كبيرة بقشور كبيرة. الاختيار التقليدي للمسكوف العراقي.",
  "Grass Carp": "كارب عشبي",
  "Green grass carp fish on ice": "سمك كارب عشبي أخضر على الثلج",
  "A long greenish freshwater fish with firm meat. Good for frying and grilling.":
    "سمكة نهرية طويلة مخضرّة بلحم متماسك. جيدة للقلي والشوي.",
  "Shrimp": "روبيان",
  "A hand holding four large fresh shrimp": "يد تمسك أربع حبات روبيان كبيرة طازجة",
  "Large fresh shrimp, perfect for rice dishes like machboos, or for grilling and frying.":
    "روبيان كبير طازج، مثالي لأكلات الرز مثل المچبوس، أو للشوي والقلي.",

  "Cleaned & Ready to Cook": "منظّف وجاهز للطبخ",
  "With our cleaning service, we scale, gut, open and cut your fish in the shop, so you take it home ready for cooking.":
    "مع خدمة التنظيف، نقشّر سمكك وننظّفه ونفتحه ونقطّعه في المحل، حتى تأخذه للبيت جاهزاً للطبخ.",
  "A whole salmon cleaned and opened flat (butterflied)": "سمكة سلمون كاملة منظّفة ومفتوحة",
  "Salmon opened flat": "سلمون مفتوح",
  "Two skin-on fish fillets with the bones removed": "شريحتا سمك بالجلد بدون عظم",
  "Boneless fillets": "فيليه بدون عظم",
  "Three fish cleaned and split open on a wooden board": "ثلاث سمكات منظّفة ومفتوحة على لوح خشبي",
  "Split for grilling": "مفتوح للشوي",
  "Salmon cut into neat portions": "سلمون مقطّع قطعاً مرتّبة",
  "Cut into portions": "مقطّع قطعاً",

  // About page
  "About Abu Karar Seafood": "عن أبو كرار للأسماك",
  "A local fish shop serving the people of Hilla": "محل أسماك محلي يخدم أهل الحلة",
  "Who We Are": "من نحن",
  "Customers can choose their fish at the shop, ask us to clean it, and have it delivered to their home. Orders can also be booked in advance on WhatsApp.":
    "يكدر الزبون يختار سمكه في المحل، ويطلب تنظيفه، ونوصّله إلى بيته. ويمكن أيضاً حجز الطلبات مسبقاً على واتساب.",
  "A whole salmon on a white tray in front of boxes of fish at the shop":
    "سمكة سلمون كاملة على صينية بيضاء أمام صناديق السمك في المحل",
  "Fresh fish on display at the shop.": "أسماك طازجة معروضة في المحل.",
  "Our Mission": "رسالتنا",
  "To give every family in Hilla easy access to fresh, good-quality fish, cleaned and ready to cook, at the shop or at their door.":
    "أن نوفّر لكل عائلة في الحلة سمكاً طازجاً بجودة عالية، منظّفاً وجاهزاً للطبخ، في المحل أو عند باب البيت.",
  "What We Offer": "ماذا نقدّم",
  "A wide choice of sea fish, river fish and shrimp": "تشكيلة واسعة من الأسماك البحرية والنهرية والروبيان",
  "Cleaning service: scaling, gutting, filleting and cutting": "خدمة التنظيف: تقشير وتنظيف وتفليه وتقطيع",
  "Home delivery service": "خدمة التوصيل إلى البيت",
  "Booking orders in advance on WhatsApp": "حجز الطلبات مسبقاً على واتساب",
  "Answers to your questions by phone": "الإجابة على أسئلتك بالهاتف",
  "Shop Information": "معلومات المحل",
  "Main details about the shop and its services": "أهم المعلومات عن المحل وخدماته",
  "Item": "البند",
  "Details": "التفاصيل",
  "Shop name": "اسم المحل",
  "Abu Karar Seafood Shop": "محل أبو كرار لبيع الأسماك البحرية",
  "Address": "العنوان",
  "Phone (calls and questions)": "الهاتف (للاتصال والاستفسار)",
  "WhatsApp (booking only)": "واتساب (للحجز فقط)",
  "Cleaning service": "خدمة التنظيف",
  "Delivery service": "خدمة التوصيل",
  "Available": "متوفرة",

  // Prices page
  "Daily Prices": "الأسعار اليومية",
  "Today's fish prices at our shop": "أسعار السمك اليوم في محلنا",
  "Today's Prices": "أسعار اليوم",
  "Last updated:": "آخر تحديث:",
  "Prices per kilo in Iraqi dinars (IQD)": "الأسعار للكيلو بالدينار العراقي",
  "Fish": "السمك",
  "Type": "النوع",
  "Price per kg (IQD)": "سعر الكيلو (دينار)",
  "Availability": "التوفر",
  "Limited": "كمية محدودة",
  "Out of stock": "غير متوفر",
  "Prices change daily with the market. Call us on":
    "الأسعار تتغير يومياً حسب السوق. اتصل بنا على",
  "to confirm today's price, or book on WhatsApp.":
    "لتأكيد سعر اليوم، أو احجز على واتساب.",

  // Contact page
  "Contact Us": "اتصل بنا",
  "Call us, book on WhatsApp, or send us a message": "اتصل بنا، أو احجز على واتساب، أو أرسل لنا رسالة",
  "Find Us": "موقعنا",
  "Open in Google Maps": "افتح في خرائط Google",
  "Services": "الخدمات",
  "Fish cleaning and home delivery": "تنظيف السمك والتوصيل إلى البيت",
  "Send Us a Message": "أرسل لنا رسالة",
  "Name": "الاسم",
  "Email": "البريد الإلكتروني",
  "Subject": "الموضوع",
  "Message": "الرسالة",
  "Send Message": "إرسال الرسالة"
};

// Whole blocks that contain HTML tags (used with data-i18n-html="key")
const htmlTranslations = {
  aboutIntro:
    "محل أبو كرار لبيع الأسماك البحرية هو محل أسماك في منطقة نادر الثالثة في الحلة، بابل. نبيع الأسماك البحرية والنهرية والروبيان الطازج للعوائل والمطاعم في المدينة."
};

// ---------- 2. Texts that the JavaScript files write ----------
// {n} and {name} are replaced with real values
const messages = {
  en: {
    langButton: "العربية",
    langButtonLabel: "التبديل إلى العربية",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    showingFish: "Showing {n} types of fish",
    errorName: "Please enter your name (at least 3 letters).",
    errorEmail: "Please enter a valid email, e.g. name@example.com",
    errorSubject: "Please enter a subject.",
    errorMessage: "Your message must be at least 10 characters.",
    thanks: "Thank you, {name}! Your message has been sent."
  },
  ar: {
    langButton: "English",
    langButtonLabel: "Switch to English",
    openMenu: "فتح القائمة",
    closeMenu: "إغلاق القائمة",
    showingFish: "عدد الأنواع المعروضة: {n}",
    errorName: "يرجى إدخال اسمك (3 أحرف على الأقل).",
    errorEmail: "يرجى إدخال بريد إلكتروني صحيح، مثل name@example.com",
    errorSubject: "يرجى إدخال الموضوع.",
    errorMessage: "يجب أن تكون الرسالة 10 أحرف على الأقل.",
    thanks: "شكراً {name}! تم إرسال رسالتك."
  }
};

// ---------- 3. Helper functions ----------

// The current language: "en" or "ar" (set early by lang-init.js)
function getLang() {
  return document.documentElement.lang === "ar" ? "ar" : "en";
}

// Returns a message from "messages" in the current language
// Example: t("showingFish", { n: 5 })  ->  "Showing 5 types of fish"
function t(key, values) {
  let text = messages[getLang()][key];
  for (const name in values) {
    text = text.replace("{" + name + "}", values[name]);
  }
  return text;
}

// Remembers the original English of every text and attribute,
// so we can switch back to English without reloading the page
const originalTexts = new WeakMap();
const originalAttrs = new WeakMap();
const translatedAttrs = ["alt", "aria-label", "title"];

// Translates one piece of English text (or returns it unchanged)
function translate(english, lang) {
  if (lang !== "ar") return english;
  const key = english.replace(/\s+/g, " ").trim();
  return translations[key] || english;
}

// Translates a text node but keeps the spaces around it
function translateTextNode(node, lang) {
  if (!originalTexts.has(node)) originalTexts.set(node, node.nodeValue);
  const english = originalTexts.get(node);
  const result = translate(english, lang);
  if (result === english) {
    node.nodeValue = english;
  } else {
    const before = english.match(/^\s*/)[0];
    const after = english.match(/\s*$/)[0];
    node.nodeValue = before + result + after;
  }
}

// Should this text be left alone?
// - text that is already Arabic (lang="ar")
// - text written by other scripts (data-i18n-skip)
// - blocks handled by data-i18n-html
function isSkipped(element) {
  // ("body [lang=ar]" so the <html lang="ar"> of the page itself does not count)
  return element.closest('body [lang="ar"], [data-i18n-skip], [data-i18n-html], script, style') !== null;
}

// ---------- 4. Apply a language to the whole page ----------
function applyLanguage(lang) {
  const html = document.documentElement;
  html.lang = lang;
  html.dir = lang === "ar" ? "rtl" : "ltr";

  // a) Page title and description
  if (!originalTexts.has(document)) originalTexts.set(document, document.title);
  document.title = translate(originalTexts.get(document), lang);

  const description = document.querySelector('meta[name="description"]');
  if (description) {
    if (!originalAttrs.has(description)) originalAttrs.set(description, { content: description.content });
    description.content = translate(originalAttrs.get(description).content, lang);
  }

  // b) Every visible text in the body
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const textNodes = [];
  while (walker.nextNode()) textNodes.push(walker.currentNode);
  textNodes.forEach(function (node) {
    if (node.nodeValue.trim() !== "" && !isSkipped(node.parentElement)) {
      translateTextNode(node, lang);
    }
  });

  // c) Attributes such as alt (images) and aria-label (screen readers)
  document.body.querySelectorAll("[alt], [aria-label], [title]").forEach(function (element) {
    if (element.closest("[data-i18n-skip]")) return;
    if (!originalAttrs.has(element)) {
      const saved = {};
      translatedAttrs.forEach(function (attr) {
        if (element.hasAttribute(attr)) saved[attr] = element.getAttribute(attr);
      });
      originalAttrs.set(element, saved);
    }
    const saved = originalAttrs.get(element);
    for (const attr in saved) {
      element.setAttribute(attr, translate(saved[attr], lang));
    }
  });

  // d) Blocks that contain HTML tags
  document.querySelectorAll("[data-i18n-html]").forEach(function (element) {
    if (!originalTexts.has(element)) originalTexts.set(element, element.innerHTML);
    const arabic = htmlTranslations[element.dataset.i18nHtml];
    element.innerHTML = lang === "ar" && arabic ? arabic : originalTexts.get(element);
  });

  // e) The language button shows the OTHER language
  const langButton = document.getElementById("langToggle");
  if (langButton) {
    langButton.textContent = t("langButton");
    langButton.setAttribute("aria-label", t("langButtonLabel"));
    langButton.lang = lang === "ar" ? "en" : "ar";
  }

  // f) Tell the other scripts (menu, fish filter, contact form) to update their texts
  document.dispatchEvent(new CustomEvent("site:langchange", { detail: { lang: lang } }));
}

// ---------- 5. The language button ----------
const langToggle = document.getElementById("langToggle");

langToggle.addEventListener("click", function () {
  const newLang = getLang() === "ar" ? "en" : "ar";
  try {
    localStorage.setItem("siteLang", newLang); // remember the choice
  } catch (error) {
    // localStorage is blocked: the language still changes on this page
  }
  applyLanguage(newLang);
});

// Translate the page as soon as it loads (if Arabic was chosen before)
applyLanguage(getLang());
