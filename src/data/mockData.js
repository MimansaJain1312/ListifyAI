export const SELLERS = {
  s1: {
    id: "s1",
    name: "Alex Vance",
    email: "alex@example.com",
    password: "alex123",
    phone: "9876543210",
    type: "seller",
    initials: "AV",
    ic: "#2E5077",
    craft: "Techtronics & Gadgets Store",
    location: "Bengaluru, Karnataka",
    bio: "Founder of Techtronics. We specialize in high-performance audio gear, ergonomic accessories, and smart home gadgets for modern creators and professionals.",
    heritage: ["Amazon Verified", "Flipkart Assured", "Shopify Storefront"],
    story: "Techtronics was founded in 2021 with a mission to bring premium, high-fidelity consumer electronics to online shoppers across India. Every product undergoes strict quality testing for durability and performance.",
    joinDate: "January 2024",
    products: ["p1", "p3"],
    profileComplete: true,
    milestones: ["Store launch — Jan 2024", "100+ listings — Mar 2024", "Amazon Choice badge — Oct 2024"],
    notifications: [
      { id: "n1", text: "Festival Sale alert — update inventory for Noise-Cancelling Headphones.", type: "festival", read: false },
      { id: "n2", text: "Tip: Add technical specification details to your Desk Lamp listing.", type: "listing", read: true }
    ],
    buyerAlert: "Buyers often ask about warranty coverage and technical compatibility."
  },
  s2: {
    id: "s2",
    name: "Rohan Kapoor",
    email: "rohan@example.com",
    password: "rohan123",
    phone: "9988776655",
    type: "seller",
    initials: "RK",
    ic: "#4D8098",
    craft: "VogueThread Apparel",
    location: "Mumbai, Maharashtra",
    bio: "Head Designer at VogueThread. We craft sustainable everyday apparel, breathable organic cotton wear, and modern fusion clothing.",
    heritage: ["100% Organic Cotton", "ISO Certified Manufacturing", "Flipkart Fashion Partner"],
    story: "VogueThread creates contemporary apparel engineered for comfort and longevity. Combining sustainable organic fabrics with precision stitching, our collections deliver timeless style for everyday wear.",
    joinDate: "March 2024",
    products: ["p2", "p5"],
    profileComplete: true,
    milestones: ["Store launch — Mar 2024", "Featured in Spring Collection — Apr 2024"],
    notifications: [
      { id: "n3", text: "Spring fashion campaign post ready — 12 days to launch!", type: "festival", read: false }
    ],
    buyerAlert: "Multiple buyers inquired about size charts and fabric care instructions."
  },
  s3: {
    id: "s3",
    name: "Kavitha Rao",
    email: "kavitha@example.com",
    password: "kavitha123",
    phone: "9123456789",
    type: "seller",
    initials: "KR",
    ic: "#1F3A5F",
    craft: "Aura Living — Home & Lifestyle Essentials",
    location: "Jaipur, Rajasthan",
    bio: "Founder of Aura Living. Curators of fine ceramic dinnerware, handcrafted decor pieces, and eco-friendly home goods built to elevate your living spaces.",
    heritage: ["Artisanal Ceramic", "Lead-Free Glaze", "Amazon Home Select"],
    story: "Aura Living brings together traditional craftsmanship and minimalist modern aesthetics. Our ceramics and home decor items are crafted by master artisans using eco-friendly clays and lead-free glaze finishes.",
    joinDate: "June 2024",
    products: ["p4", "p6"],
    profileComplete: true,
    milestones: ["Store launch — Jun 2024", "Best Seller in Home Goods — 2024"],
    notifications: [],
    buyerAlert: "Buyers frequently ask if ceramics are microwave and dishwasher safe."
  },
};

export const PRODUCTS = {
  p1: {
    id: "p1",
    sellerId: "s1",
    category: "Electronics",
    emoji: "🎧",
    bg: "linear-gradient(135deg, #131B2E 0%, #1F3A5F 58%, #4D8098 100%)",
    title: "Wireless ANC Headphones — 40h Battery & Deep Bass",
    price: 4999,
    score: 9,
    heritage: ["Amazon Eligible", "Flipkart Compliant", "Shopify Ready"],
    tags: ["electronics", "headphones", "bluetooth", "noise cancelling", "audio"],
    description: "Premium over-ear wireless headphones featuring Hybrid Active Noise Cancellation (ANC), 40-hour playback time, ultra-soft memory foam ear cushions, and crystal-clear hands-free calling.",
    storySnippet: "Engineered for music lovers and remote professionals. Equipped with 40mm custom neodymium drivers for punchy bass and detailed treble, offering seamless multi-device Bluetooth pairing.",
    t: {
      Hindi: { title: "वायरलेस एएनसी हेडफ़ोन", desc: "40 घंटे का बैटरी बैकअप और एक्टिव नॉइज़ कैंसलेशन के साथ प्रीमियम वायरलेस हेडफ़ोन।" },
      Assamese: { title: "ৱায়াৰলেছ এ এন চি হেডফোন", desc: "৪০ ঘণ্টাৰ বেটাৰী বেকআপ আৰু এক্টিভ নয়েজ কেন্সেলেচনৰ সৈতে প্ৰিমিয়াম ৱায়াৰলেছ হেডফোন।" },
      Tamil: { title: "வயர்லெஸ் ஹெட்ஃபோன்கள்", desc: "40 மணிநேர பேட்டரி மற்றும் சத்தம் நீக்கும் அம்சத்துடன் பிரீமியம் ஹெட்ஃபோன்கள்." },
      Bengali: { title: "ওয়্যারলেস হেডফোন", desc: "৪০ ঘণ্টার ব্যাটারি এবং অ্যাক্টিভ নয়েজ ক্যানসেলেশন সহ প্রিমিয়াম হেডফোন।" }
    },
    instagram: {
      caption: "Silence the noise. Elevate your sound. 🎧✨\n\n40 hours of uninterrupted playback, hybrid active noise cancellation, and plush memory foam comfort. Ready for your daily commute or deep focus sessions.\n\n#ListifyAI #WirelessHeadphones #TechGadgets #AudioGear",
      angle: "Minimalist desk setup shot — highlights sleek metallic earcups and glowing LED indicator"
    },
    whatsapp: "🎧 *Wireless ANC Headphones* — ₹4,999\n\n40h Battery | Hybrid Noise Cancellation | Multi-Point Bluetooth | Soft Cushion Fit.\n\nOffered by Techtronics. Free shipping nationwide 🚚",
    qa: [
      { q: "What is the warranty period?", a: "1-Year replacement warranty covering manufacturing defects." },
      { q: "Is it compatible with iOS and Android?", a: "Yes, compatible with iOS, Android, macOS, and Windows via Bluetooth 5.3." },
      { q: "Does it support fast charging?", a: "Yes, 10 minutes of USB-C fast charging provides 4 hours of playback." },
      { q: "Is a carrying case included?", a: "Yes, includes a hard-shell travel case, 3.5mm audio cable, and USB-C charging cable." }
    ],
    angles: [
      "🎧 Focus & Productivity — 'Tune out office distractions and get into deep work'",
      "✈️ Travel Companion — 'Compact foldable design built for long flights'",
      "⚡ Fast Charging Showcase — '4 hours of battery in just 10 minutes'",
      "🎁 Premium Tech Gift — 'The perfect upgrade for audio enthusiasts'"
    ],
    festivalPosts: [],
    uploaded: "Feb 2024"
  },
  p2: {
    id: "p2",
    sellerId: "s2",
    category: "Apparel & Fashion",
    emoji: "🧥",
    bg: "linear-gradient(135deg, #1F3A5F 0%, #2E5077 55%, #659BAE 100%)",
    title: "Handcrafted Organic Cotton Casual Kurta Shirt",
    price: 1299,
    score: 8,
    heritage: ["Amazon Eligible", "Flipkart Compliant"],
    tags: ["apparel", "kurta", "cotton", "casual", "fashion"],
    description: "A versatile casual kurta shirt tailored from 100% organic breathable cotton. Features a mandarin collar, wooden buttons, and a relaxed tailored fit suitable for work, casual outings, or festive wear.",
    storySnippet: "Tailored by VogueThread using ethically sourced organic cotton yarn. Designed for effortless comfort in warm climates, featuring reinforced double-stitched seams.",
    t: {
      Hindi: { title: "कॉटन कैजुअल कुर्ता शर्ट", desc: "100% ऑर्गेनिक कॉटन से बना आरामदायक और स्टाइलिस कैजुअल कुर्ता शर्ट।" },
      Assamese: { title: "অৰ্গেনিক কটন কেজুৱেল কুৰ্তা ছাৰ্ট", desc: "১০০% অৰ্গেনিক কপাহেৰে তৈয়াৰী আৰামদায়ক আৰু আকৰ্ষণীয় কেজুৱেল কুৰ্তা ছাৰ্ট।" },
      Tamil: { title: "பருத்தி சாதாரண குர்தா சட்டை", desc: "100% ஆர்கானிக் பருத்தியால் செய்யப்பட்ட சாதாரண குர்தா சட்டை." },
      Bengali: { title: "কটন ক্যাজুয়াল কুর্তা শার্ট", desc: "১০০% অর্গানিক কটন দিয়ে তৈরি আরামদায়ক কুর্তা শার্ট।" }
    },
    instagram: {
      caption: "Effortless style meets organic comfort. 🌿👔\n\nCrafted from 100% breathable organic cotton with wooden accent buttons. The ultimate wardrobe essential for work and weekends.\n\n#ListifyAI #OrganicCotton #MensFashion #SustainableApparel",
      angle: "Lifestyle outdoor shot in natural daylight highlighting fabric texture"
    },
    whatsapp: "👔 *Organic Cotton Casual Kurta Shirt* — ₹1,299\n\n100% Organic Cotton | Mandarin Collar | Wooden Buttons | Sizes S to XXL.\n\nShips in 3–5 days 🚚",
    qa: [
      { q: "What sizes are available?", a: "Available in S (38), M (40), L (42), XL (44), XXL (46)." },
      { q: "Is the fabric pre-shrunk?", a: "Yes, the cotton fabric is pre-washed and pre-shrunk." },
      { q: "What are the washing instructions?", a: "Machine wash cold with similar colors. Line dry in shade." }
    ],
    angles: [
      "🌿 Sustainable Fashion — 'Look good while keeping your footprint light'",
      "💼 Work & Weekend Fusion — 'Dress up with trousers or casual with denim'",
      "☀️ Breathable Comfort — 'Stay cool all day long'"
    ],
    festivalPosts: [],
    uploaded: "Feb 2024"
  },
  p3: {
    id: "p3",
    sellerId: "s1",
    category: "Gadgets",
    emoji: "💡",
    bg: "linear-gradient(135deg, #131B2E 0%, #2E5077 50%, #7CB3AF 100%)",
    title: "Ergonomic LED Desk Lamp with 10W Wireless Charger",
    price: 2499,
    score: 9,
    heritage: ["Amazon Eligible", "Shopify Ready"],
    tags: ["gadgets", "desk lamp", "led", "wireless charger", "office"],
    description: "Modern architectural LED desk lamp with 5 color temperatures, 10 brightness levels, touch sensor controls, auto-off timer, and an integrated 10W Qi fast wireless charging pad at the base.",
    storySnippet: "Designed for modern workspaces. Reduces eye strain with flicker-free, anti-glare illumination while keeping your smartphone charged wirelessly on your desk.",
    t: {
      Hindi: { title: "वायरलेस चार्जर के साथ एलईडी डेस्क लैंप", desc: "5 कलर टेम्परेचर और वायरलेस चार्जिंग पैड के साथ मॉडर्न डेस्क लैंप।" },
      Assamese: { title: "ৱায়াৰলেছ চাৰ্জাৰসহ এল ই ডি ডেস্ক লেম্প", desc: "৫টা ৰঙৰ উষ্ণতা আৰু ৱায়াৰলেছ চাৰ্জিং পেডৰ সৈতে আধুনিক ডেস্ক লেম্প।" },
      Tamil: { title: "எல்இடி மேஜை விளக்கு", desc: "வயரிலெஸ் சார்ஜருடன் கூடிய நவீன எல்இடி மேஜை விளக்கு." },
      Bengali: { title: "এলইডি ডেস্ক ল্যাম্প", desc: "ওয়ারলেস চার্জিং সুবিধা সহ আধুনিক প্রযুক্তি নির্ভর ডেস্ক ল্যাম্প।" }
    },
    instagram: {
      caption: "Illuminate your desk. Charge your phone wirelessly. 💡🔋\n\n5 color temperature modes, 10 brightness levels, and a built-in 10W wireless charging station. Zero cord clutter for your workstation.\n\n#ListifyAI #DeskSetup #WorkspaceGoals #TechGadgets",
      angle: "Warm nighttime workspace aesthetic with glowing lamp illuminating a notebook"
    },
    whatsapp: "💡 *LED Desk Lamp with 10W Wireless Charger* — ₹2,499\n\nTouch Control | Eye-Care Anti-Glare | Fast Wireless Charging Pad | USB Output.\n\nDispatched by Techtronics 🚚",
    qa: [
      { q: "Will it charge iPhone and Samsung phones wirelessly?", a: "Yes, compatible with all Qi-enabled smartphones (iPhone 8+, Samsung Galaxy S/Note, Pixel, AirPods)." },
      { q: "Is the lamp arm adjustable?", a: "Yes, features a multi-angle flexible arm and 180-degree swivel base." },
      { q: "Is a power adapter included?", a: "Yes, comes with a 24W power adapter in the box." }
    ],
    angles: [
      "🖥️ Desk Setup Upgrade — 'Clean aesthetic without messy cables'",
      "👁️ Eye Care Technology — 'No flicker, reduced glare for midnight study sessions'",
      "🔋 2-in-1 Utility — 'Smart lamp plus fast wireless phone charging pad'"
    ],
    festivalPosts: [],
    uploaded: "Mar 2024"
  },
  p4: {
    id: "p4",
    sellerId: "s3",
    category: "Home & Kitchen",
    emoji: "☕",
    bg: "linear-gradient(135deg, #2E5077 0%, #4D8098 55%, #9ED0C4 100%)",
    title: "Artisanal Ceramic Coffee Mug Set (Pack of 4)",
    price: 899,
    score: 8,
    heritage: ["Amazon Eligible", "Flipkart Compliant"],
    tags: ["home decor", "kitchen", "ceramic", "coffee mugs", "tableware"],
    description: "Set of 4 handcrafted ceramic coffee mugs in earthy dual-glaze matte finish. Each mug holds 350ml, featuring ergonomic handles and durable chip-resistant microwave and dishwasher safe stoneware.",
    storySnippet: "Hand-thrown and kiln-fired by master ceramic artisans at Aura Living. Uses non-toxic, lead-free food-safe glazes to celebrate the ritual of your morning coffee.",
    t: {
      Hindi: { title: "सिरेमिक कॉफ़ी मग सेट (4 का पैक)", desc: "माइक्रोवेव और डिशवॉशर सुरक्षित हैंडक्राफ्टेड सिरेमिक कॉफ़ी मग।" },
      Assamese: { title: "হাতেৰে গঢ়া চিৰামিক কফি মগৰ চেট (৪টা)", desc: "মাইক্ৰ'ৱেভ আৰু ডিচৱাশ্বাৰত ব্যৱহাৰযোগ্য হাতেৰে গঢ়া চিৰামিক কফি মগ।" },
      Tamil: { title: "செராமிக் காபி கப் தொகுப்பு", desc: "கைவினை செராமிக் காபி கப் 4 எண்ணிக்கை கொண்ட தொகுப்பு." },
      Bengali: { title: "সেরামিক কফি মগ সেট", desc: "হাতে তৈরি মাইক্রোওয়েভ সেফ সেরামিক কফি মগের সেট।" }
    },
    instagram: {
      caption: "Elevate your morning coffee ritual. ☕🌿\n\nHandcrafted stoneware ceramic mugs featuring a dual-tone matte glaze finish. Microwave safe, dishwasher friendly, 350ml capacity.\n\n#ListifyAI #CeramicMugs #CoffeeLovers #HomeDecor",
      angle: "Cozy morning flatlay with steam rising from filled coffee mug"
    },
    whatsapp: "☕ *Artisanal Ceramic Coffee Mug Set (Pack of 4)* — ₹899\n\n350ml Stoneware | Dual-Glaze Finish | Microwave & Dishwasher Safe.\n\nDelivered in protective eco-packaging 🚚",
    qa: [
      { q: "Are these mugs microwave safe?", a: "Yes, 100% microwave and dishwasher safe." },
      { q: "Is the glaze lead-free?", a: "Yes, non-toxic and lead-free food-safe stoneware." },
      { q: "What is the capacity of each mug?", a: "350 ml per mug." }
    ],
    angles: [
      "☕ Coffee Ritual — 'Start your day with handcrafted stoneware'",
      "🎁 Housewarming Gift — 'Thoughtful ceramic tableware for every kitchen'",
      "🍂 Earthy Aesthetic — 'Minimalist design suited for modern homes'"
    ],
    festivalPosts: [],
    uploaded: "Apr 2024"
  },
  p5: {
    id: "p5",
    sellerId: "s2",
    category: "Beauty",
    emoji: "✨",
    bg: "linear-gradient(135deg, #2E5077 0%, #4D8098 65%, #FFD6DC 145%)",
    title: "Organic Vitamin C & Hyaluronic Acid Face Serum (30ml)",
    price: 649,
    score: 9,
    heritage: ["Shopify Ready", "Amazon Eligible"],
    tags: ["beauty", "skincare", "serum", "vitamin c", "organic"],
    description: "Advanced brightening face serum formulated with 20% Vitamin C, Ferulic Acid, Hyaluronic Acid, and Botanical Extracts. Fades dark spots, boosts collagen production, and restores skin luminosity.",
    storySnippet: "Dermatologically tested and free from parabens, sulfates, and artificial fragrances. Formulated with stabilized Vitamin C for high absorption and gentle daily hydration.",
    t: {
      Hindi: { title: "ऑर्गेनिक विटामिन सी फेस सीरम", desc: "त्वचा की चमक बढ़ाने और दाग-धब्बे कम करने वाला विटामिन सी फेस सीरम।" },
      Assamese: { title: "অৰ্গেনিক ভিটামিন চি ফেচ চিৰাম (৩০ মি.লি.)", desc: "ছালৰ উজ্জ্বলতা বৃদ্ধি কৰা আৰু ক'লা দাগ আঁতৰোৱা ভিটামিন চি ফেচ চিৰাম।" },
      Tamil: { title: "விட்டமின் சி ஃபேஸ் சீரம்", desc: "சருமத்தின் பொலிவை அதிகரிக்க இயற்கையான விட்டமின் சி சீரம்." },
      Bengali: { title: "ভিটামিন সি ফেস সিরাম", desc: "ত্বকের উজ্জ্বলতা বৃদ্ধির জন্য অর্গানিক ভিটামিন সি ফেস সিরাম।" }
    },
    instagram: {
      caption: "Unlock your natural glow. ✨🍊\n\nFormulated with 20% Stabilized Vitamin C + Hyaluronic Acid to brighten complexion, reduce pigmentation, and hydrate deeply.\n\n#ListifyAI #SkincareRoutine #GlowSerum #OrganicBeauty",
      angle: "Clean beauty aesthetic backdrop showing serum dropper application"
    },
    whatsapp: "✨ *Organic Vitamin C Face Serum (30ml)* — ₹649\n\nBrightens skin tone | 20% Vitamin C + Hyaluronic Acid | Dermat Tested.\n\nShips nationwide 🚚",
    qa: [
      { q: "Is this suitable for sensitive skin?", a: "Yes, dermatologically tested and formulated with soothing botanical extracts." },
      { q: "How often should I apply it?", a: "Apply 3–4 drops daily in the morning after cleansing, followed by sunscreen." },
      { q: "Is it cruelty-free?", a: "100% Cruelty-free, vegan, and free from synthetic parabens/sulfates." }
    ],
    angles: [
      "✨ Radiant Skin — 'Fade dark spots and boost natural skin collagen'",
      "🌿 Clean Beauty — '100% Vegan, cruelty-free, and chemical-free formulation'",
      "☀️ Morning Skincare Routine — 'The perfect daily serum before sunscreen'"
    ],
    festivalPosts: [],
    uploaded: "May 2024"
  },
  p6: {
    id: "p6",
    sellerId: "s3",
    category: "Books",
    emoji: "📖",
    bg: "linear-gradient(135deg, #131B2E 0%, #2E5077 55%, #4D8098 100%)",
    title: "Hardcover Faux Leather Productivity Planner & Journal",
    price: 799,
    score: 9,
    heritage: ["Amazon Eligible", "Flipkart Compliant"],
    tags: ["books", "planner", "journal", "stationery", "productivity"],
    description: "Undated 12-month goal productivity planner featuring 100gsm bleed-proof ivory paper, ribbon bookmark, elastic closure band, habit trackers, weekly reflection spreads, and an expandable back pocket.",
    storySnippet: "Designed to help professionals, students, and creators organize goals, track daily habits, and maintain focus. Built with durable lay-flat binding for comfortable writing.",
    t: {
      Hindi: { title: "प्रोडक्टिविटी प्लानर और जर्नल", desc: "लक्ष्य निर्धारण और दैनिक आदतों को ट्रैक करने के लिए प्लानर।" },
      Assamese: { title: "প্ৰডাক্টিভিটি প্লেনাৰ আৰু জাৰ্নেল", desc: "দৈনন্দিন লক্ষ্য আৰু অভ্যাস অনুসৰণ কৰাৰ বাবে প্ৰিমিয়াম প্লেনাৰ।" },
      Tamil: { title: "திட்டமிடல் புத்தகம்", desc: "இலக்குகளை திட்டமிட மற்றும் கண்காணிக்க உதவும் புத்தகம்." },
      Bengali: { title: "প্রোডাক্টিভিটি প্ল্যানার", desc: "দৈনন্দিন লক্ষ্য এবং অভ্যাস ট্র্যাক করার জন্য প্রিমিয়াম প্ল্যানার।" }
    },
    instagram: {
      caption: "Turn ambitions into achievements. 📖✍️\n\nUndated 12-month goal planner crafted with premium 100gsm ivory paper, lay-flat binding, habit trackers, and weekly goal spreads.\n\n#ListifyAI #ProductivityPlanner #Journaling #GoalSetting",
      angle: "Flatlay with fountain pen and coffee mug next to open planner page"
    },
    whatsapp: "📖 *Productivity Planner & Journal* — ₹799\n\nUndated 12 Months | 100gsm Bleed-Proof Paper | Habit Tracker | Lay-Flat Binding.\n\nDispatched in 2–4 days 🚚",
    qa: [
      { q: "Is it dated or undated?", a: "It is undated, so you can start using it anytime of the year." },
      { q: "Will fountain pen ink bleed through the pages?", a: "No, uses thick 100gsm acid-free ivory paper designed to prevent ink bleed-through." },
      { q: "How many pages are in the planner?", a: "240 pages including weekly spreads, habit trackers, and notes pages." }
    ],
    angles: [
      "🎯 Goal Achievement — 'Organize your year and track habit consistency'",
      "✍️ Premium Journaling — 'No bleed-through 100gsm ivory paper'",
      "🎁 Thoughtful Gift — 'Ideal for students, professionals, and entrepreneurs'"
    ],
    festivalPosts: [],
    uploaded: "Jun 2024"
  }
};

export const BUYERS = {
  b1: {
    id: "b1",
    name: "Anjali Singh",
    email: "anjali@example.com",
    password: "anjali123",
    phone: "9876501234",
    type: "buyer",
    initials: "AS",
    wishlist: ["p1", "p3"],
    cart: []
  },
};

export const CATEGORIES = [
  "All",
  "Electronics",
  "Apparel & Fashion",
  "Home & Kitchen",
  "Gadgets",
  "Beauty",
  "Books"
];

export const LANGUAGES = ["English", "Hindi", "Assamese", "Tamil", "Bengali"];
