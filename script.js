
// DOM Elements
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const langToggle = document.getElementById('lang-toggle');
const currentLangSpan = document.getElementById('current-lang');
const chatForm = document.getElementById('chat-form');
const chatInput = document.getElementById('chat-input');
const chatContainer = document.getElementById('chat-container');
const regForm = document.getElementById('registration-form');
const formStatus = document.getElementById('form-status');
const submitBtn = document.getElementById('submit-btn');

// --- Backend ----

fetch("http://127.0.0.1:5000/api/submit", {
    method: "POST",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify({
        name: "Tuhin",
        city: "Kolkata"
    })
})
.then(res => res.json())
.then(data => {
    console.log(data);
})
.catch(err => console.error(err));


// --- Mobile Menu ---
mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
});

// --- Translation Data ---
const translations = {
    // Navigation
    nav_features: {
        en: "Features",
        bn: "বৈশিষ্ট্য",
        hi: "सुविधाएं",
        or: "ବୈଶିଷ୍ଟ୍ୟ"
    },
    nav_how: {
        en: "How it Works",
        bn: "কিভাবে কাজ করে",
        hi: "ब्लॉक कैसे काम करता है",
        or: "କିପରି କାମ କରେ"
    },
    nav_demo: {
        en: "Demo",
        bn: "ডেমো",
        hi: "डेमो",
        or: "ଡେମୋ"
    },
    nav_impact: {
        en: "Impact",
        bn: "প্রভাব",
        hi: "प्रभाव",
        or: "ପ୍ରଭାବ"
    },
    nav_join: {
        en: "Join Now",
        bn: "যোগ দিন",
        hi: "अभी जुड़ें",
        or: "ଯୋଗ ଦିଅନ୍ତୁ"
    },

    // Hero Section
    hero_badge: {
        en: "Empowering Farmers",
        bn: "কৃষকদের ক্ষমতায়ন",
        hi: "किसानों का सशक्तिकरण",
        or: "କୃଷକ ସଶକ୍ତିକରଣ"
    },
    hero_title_1: {
        en: "Smart Farming Advice.",
        bn: "স্মার্ট কৃষি পরামর্শ।",
        hi: "स्मार्ट कृषि सलाह।",
        or: "ସ୍ମାର୍ଟ କୃଷି ପରାମର୍ଶ।"
    },
    hero_title_highlight: {
        en: "Any Phone. No Internet.",
        bn: "যেকোনো ফোন। ইন্টারনেট নেই।",
        hi: "कोई भी फोन। बिना इंटरनेट।",
        or: "ଯେକୌଣସି ଫୋନ। ଇଣ୍ଟରନେଟ୍ ନାହିଁ।"
    },
    hero_desc: {
        en: "Get expert crop, weather, and disease help via SMS & voice calls in your local language. Technology that respects your tradition.",
        bn: "এসএমএস এবং ভয়েস কলের মাধ্যমে আপনার স্থানীয় ভাষায় শস্য, আবহাওয়া এবং রোগের পরামর্শ পান। প্রযুক্তি যা আপনার ঐতিহ্যকে সম্মান করে।",
        hi: "अपनी स्थानीय भाषा में एसएमएस और वॉयस कॉल के माध्यम से फसल, मौसम और बीमारी की सलाह प्राप्त करें। तकनीक जो आपकी परंपरा का सम्मान करती है।",
        or: "ଏସଏମଏସ ଏବଂ ଭଏସ୍ କଲ୍ ମାଧ୍ୟମରେ ଆପଣଙ୍କ ସ୍ଥାନୀୟ ଭାଷାରେ ଫସଲ, ପାଣିପାଗ ଏବଂ ରୋଗ ପରାମର୍ଶ ପାଆନ୍ତୁ। ଆପଣଙ୍କ ପରମ୍ପରାକୁ ସମ୍ମାନ ଦେଉଥିବା ଜ୍ଞାନକୌଶଳ।"
    },
    hero_demo_btn: {
        en: "Try Demo",
        bn: "ডেমো দেখুন",
        hi: "डेमो देखें",
        or: "ଡେମୋ ଦେଖନ୍ତୁ"
    },
    hero_reg_btn: {
        en: "Register Number",
        bn: "নম্বর রেজিস্টার করুন",
        hi: "नंबर रजिस्टर करें",
        or: "ନମ୍ବର ପଞ୍ଜିକରଣ କରନ୍ତୁ"
    },
    hero_stats_farmers: {
        en: "Farmers Helped",
        bn: "কৃষকদের সাহায্য",
        hi: "किसानों की मदद",
        or: "କୃଷକମାନଙ୍କୁ ସାହାଯ୍ୟ"
    },
    hero_stats_loss: {
        en: "Less Crop Loss",
        bn: "কম শস্য ক্ষতি",
        hi: "कम फसल नुकसान",
        or: "କମ ଫସଲ କ୍ଷତି"
    },

    // Floating Cards
    card_disease_label: {
        en: "Disease Detected",
        bn: "রোগ সনাক্ত",
        hi: "बीमारी का पता चला",
        or: "ରୋଗ ଚିହ୍ନଟ"
    },
    card_disease_val: {
        en: "Early Blight",
        bn: "লিফ ব্লাইট",
        hi: "अर्ली ब्लाइट",
        or: "ପତ୍ର ରୋଗ"
    },
    card_weather_label: {
        en: "Weather Alert",
        bn: "আবহাওয়া সতর্কতা",
        hi: "मौसम चेतावनी",
        or: "ପାଣିପାଗ ସତର୍କତା"
    },
    card_weather_val: {
        en: "Heavy Rain Soon",
        bn: "শীঘ্রই ভারী বৃষ্টি",
        hi: "जल्द भारी बारिश",
        or: "ଶୀଘ୍ର ଭାରି ବର୍ଷା"
    },

    // Problem Section
    prob_badge: {
        en: "The Challenge",
        bn: "চ্যালেঞ্জ",
        hi: "चुनौती",
        or: "ଆହ୍ୱାନ"
    },
    prob_title: {
        en: "Farmers Deserve Better Support",
        bn: "কৃষকদের আরও ভালো সহায়তা প্রাপ্য",
        hi: "किसानों को बेहतर समर्थन चाहिए",
        or: "କୃଷକମାନେ ଉତ୍ତମ ସହାୟତା ପାଇବା ଉଚିତ"
    },
    prob_1_title: { en: "No Internet", bn: "ইন্টারনেট নেই", hi: "इंटरनेट नहीं", or: "ଇଣ୍ଟରନେଟ୍ ନାହିଁ" },
    prob_1_desc: {
        en: "Smartphones and data plans are expensive and unreliable in remote fields.",
        bn: "প্রত্যন্ত এলাকায় স্মার্টফোন এবং ডেটা প্ল্যান ব্যয়বহুল এবং অনির্ভরযোগ্য।",
        hi: "दूरदराज के क्षेत्रों में स्मार्टफोन और डेटा प्लान महंगे और अविश्वसनीय हैं।",
        or: "ଦୁର୍ଗମ ଅଞ୍ଚଳରେ ସ୍ମାର୍ଟଫୋନ୍ ଏବଂ ଡାଟା ପ୍ଲାନ୍ ମହଙ୍ଗା ଏବଂ ନିର୍ଭରଯୋଗ୍ୟ ନୁହେଁ."
    },
    prob_2_title: { en: "Crop Losses", bn: "শস্যের ক্ষতি", hi: "फसल का नुकसान", or: "ଫସଲ କ୍ଷତି" },
    prob_2_desc: {
        en: "Diseases and pests destroy up to 40% of harvest without timely advice.",
        bn: "সময়মতো পরামর্শ ছাড়া রোগ এবং পোকা ফসলের ৪০% পর্যন্ত নষ্ট করে।",
        hi: "समय पर सलाह के बिना बीमारियाँ और कीड़े 40% फसल नष्ट कर देते हैं।",
        or: "ସମୟାନୁସାରେ ପରାମର୍ଶ ବିନା ରୋଗ ଏବଂ ପୋକ ଫସଲର ୪୦% ନଷ୍ଟ କରିଦିଏ."
    },
    prob_3_title: { en: "No Access", bn: "পরামর্শের অভাব", hi: "पहुँच नहीं", or: "ପରାମର୍ଶର ଅଭାବ" },
    prob_3_desc: {
        en: "Agricultural experts are few and far between, leaving farmers alone.",
        bn: "কৃষি বিশেষজ্ঞের খুবই অভাব, ফলে কৃষকরা অসহায় হয়ে পড়ে।",
        hi: "कृषि विशेषज्ञ बहुत कम हैं, जिससे किसान अकेले रह जाते हैं।",
        or: "କୃଷି ବିଶେଷଜ୍ଞଙ୍କ ଅଭାବ, ଯାହା ଫଳରେ କୃଷକମାନେ ଅସହାୟ ହୋଇଯାଆନ୍ତି."
    },
    prob_4_title: { en: "Weather Risks", bn: "আবহাওয়া ঝুঁকি", hi: "मौसम जोखिम", or: "ପାଣିପାଗ ବିପଦ" },
    prob_4_desc: {
        en: "Unpredictable weather changes cause massive damage without warnings.",
        bn: "অপ্রত্যাশিত আবহাওয়া পরিবর্তন সতর্কতা ছাড়াই ব্যাপক ক্ষতি করে।",
        hi: "अप्रत्याशित मौसम परिवर्तन बिना चेतावनी के भारी नुकसान पहुँचाते हैं।",
        or: "ଅପ୍ରତ୍ୟାଶିତ ପାଣିପାଗ ପରିବର୍ତ୍ତନ ବିନା ସତର୍କତାରେ ବ୍ୟାପକ କ୍ଷତି ଘଟାଏ."
    },

    // Features
    feat_badge: { en: "Our Solution", bn: "আমাদের সমাধান", hi: "हमारा समाधान", or: "ଆମର ସମାଧାନ" },
    feat_title: { en: "Everything You Need to Grow Better", bn: "ভাল ফলনের জন্য আপনার যা প্রয়োজন", hi: "बेहतर फसल के लिए सब कुछ", or: "ଉତ୍ତମ ଫସଲ ପାଇଁ ଆପଣଙ୍କୁ ଯାହା ଦରକାର" },
    feat_1_title: { en: "SMS AI Assistant", bn: "এসএমএস এআই সহকারী", hi: "एसएमएस एआई सहायक", or: "SMS AI ସହାୟକ" },
    feat_1_desc: {
        en: "Ask any farming question via simple SMS processing and get instant answers powered by AI.",
        bn: "সহজ এসএমএস-এর মাধ্যমে যেকোনো কৃষি প্রশ্ন জিজ্ঞাসা করুন এবং এআই দ্বারা তাৎক্ষণিক উত্তর পান।",
        hi: "साधारण एसएमएस के माध्यम से कोई भी कृषि प्रश्न पूछें और एआई द्वारा तुरंत उत्तर प्राप्त करें।",
        or: "ସରଳ SMS ମାଧ୍ୟମରେ ଯେକୌଣସି କୃଷି ପ୍ରଶ୍ନ ପଚାରନ୍ତୁ ଏବଂ AI ଦ୍ୱାରା ତୁରନ୍ତ ଉତ୍ତର ପାଆନ୍ତୁ."
    },
    feat_2_title: { en: "Weather Alerts", bn: "আবহাওয়া সতর্কতা", hi: "मौसम अपडेट", or: "ପାଣିପାଗ ସୂଚନା" },
    feat_2_desc: {
        en: "Receive early warnings about storms, heavy rain, or drought directly on your phone.",
        bn: "ঝড়, ভারী বৃষ্টি বা খরা সম্পর্কে আগাম সতর্কতা সরাসরি আপনার ফোনে পান।",
        hi: "तूफान, भारी बारिश या सूखे के बारे में पूर्व चेतावनी सीधे अपने फोन पर प्राप्त करें।",
        or: "ଝଡ଼, ଭାରି ବର୍ଷା କିମ୍ବା ମରୁଡ଼ି ବିଷୟରେ ଆଗୁଆ ସୂଚନା ସିଧାସଳଖ ଆପଣଙ୍କ ଫୋନରେ ପାଆନ୍ତୁ."
    },
    feat_3_title: { en: "Crop Advisory", bn: "ফসল পরামর্শ", hi: "फसल सलाह", or: "ଫସଲ ପରାମର୍ଶ" },
    feat_3_desc: {
        en: "Get personalized recommendations for fertilizers and best crops for your specific soil.",
        bn: "আপনার নির্দিষ্ট মাটির জন্য সার এবং সেরা ফসলের ব্যক্তিগত সুপারিশ পান।",
        hi: "अपनी विशिष्ट मिट्टी के लिए खाद और सर्वोत्तम फसल के लिए व्यक्तिगत सुझाव प्राप्त करें।",
        or: "ଆପଣଙ୍କ ନିର୍ଦ୍ଦିଷ୍ଟ ମାଟି ପାଇଁ ସାର ଏବଂ ସର୍ବୋତ୍ତମ ଫସଲ ପାଇଁ ବ୍ୟକ୍ତିଗତ ପରାମର୍ଶ ପାଆନ୍ତୁ."
    },
    feat_4_title: { en: "Disease Detection", bn: "রোগ নির্ণয়", hi: "रोग पहचान", or: "ରୋଗ ଚିହ୍ନଟ" },
    feat_4_desc: {
        en: "Upload a photo (if internet available) or describe symptoms to identify diseases instantly.",
        bn: "ছবি আপলোড করুন (নেট থাকলে) বা লক্ষণগুলি বর্ণনা করে তাৎক্ষণিকভাবে রোগ সনাক্ত করুন।",
        hi: "फोटो अपलोड करें (यदि नेट है) या लक्षणों का वर्णन करके तुरंत बीमारी पहचानें।",
        or: "ଫଟୋ ଅପଲୋଡ୍ କରନ୍ତୁ (ଯଦି ନେଟ୍ ଅଛି) କିମ୍ବା ଲକ୍ଷଣ ବର୍ଣ୍ଣନା କରି ତୁରନ୍ତ ରୋଗ ଚିହ୍ନଟ କରନ୍ତୁ."
    },
    feat_5_title: { en: "Voice Support", bn: "ভয়েস সাপোর্ট", hi: "वॉयस सपोर्ट", or: "ଭଏସ୍ ସପୋର୍ଟ" },
    feat_5_desc: {
        en: "Call our automated line to speak and listen in your local dialect (Bengali, Hindi, etc.).",
        bn: "আমাদের স্বয়ংক্রিয় লাইনে কল করুন এবং আপনার স্থানীয় ভাষায় কথা বলুন ও শুনুন।",
        hi: "हमारी स्वचालित लाइन पर कॉल करें और अपनी स्थानीय भाषा में बात करें और सुनें।",
        or: "ଆମର ସ୍ୱୟଂଚାଳିତ ଲାଇନକୁ କଲ୍ କରନ୍ତୁ ଏବଂ ଆପଣଙ୍କ ସ୍ଥାନୀୟ ଭାଷାରେ କଥା ହୁଅନ୍ତୁ ଓ ଶୁଣନ୍ତୁ."
    },
    feat_cta_title: { en: "Start Farming Smarter Today", bn: "আজই স্মার্ট কৃষি শুরু করুন", hi: "आज ही स्मार्ट खेती शुरू करें", or: "ଆଜି ହିଁ ସ୍ମାର୍ଟ କୃଷି ଆରମ୍ଭ କରନ୍ତୁ" },
    feat_cta_btn: { en: "Register Now", bn: "এখনই রেজিস্টার করুন", hi: "अभी रजिस्टर करें", or: "ବର୍ତ୍ତମାନ ପଞ୍ଜିକରଣ କରନ୍ତୁ" },

    // How It Works
    how_badge: { en: "Simple Process", bn: "সহজ প্রক্রিয়া", hi: "सरल प्रक्रिया", or: "ସରଳ ପ୍ରକ୍ରିୟା" },
    how_title: { en: "How It Works", bn: "এটা কিভাবে কাজ করে", hi: "यह कैसे काम करता है", or: "ଏହା କିପରି କାମ କରେ" },
    step_1_title: { en: "Register", bn: "রেজিস্টার", hi: "रजिस्टर", or: "ପଞ୍ଜିକରଣ" },
    step_1_desc: { en: "Sign up with your phone number and prefered language.", bn: "আপনার ফোন নম্বর এবং পছন্দের ভাষা দিয়ে সাইন আপ করুন।", hi: "अपने फोन नंबर और पसंदीदा भाषा के साथ साइन अप करें।", or: "ଆପଣଙ୍କ ଫୋନ୍ ନମ୍ବର ଏବଂ ପସନ୍ଦର ଭାଷା ସହିତ ସାଇନ୍ ଅପ୍ କରନ୍ତୁ." },
    step_2_title: { en: "Ask", bn: "প্রশ্ন করুন", hi: "पूछें", or: "ପଚାରନ୍ତୁ" },
    step_2_desc: { en: "Send an SMS or make a voice call with your query.", bn: "আপনার প্রশ্ন নিয়ে এসএমএস পাঠান বা ভয়েস কল করুন।", hi: "अपने प्रश्न के साथ एसएमएस भेजें या वॉयस कॉल करें।", or: "ଆପଣଙ୍କ ପ୍ରଶ୍ନ ସହିତ SMS ପଠାନ୍ତୁ କିମ୍ବା ଭଏସ୍ କଲ୍ କରନ୍ତୁ." },
    step_3_title: { en: "AI Process", bn: "এআই প্রসেসিং", hi: "एआई प्रोसेसिंग", or: "AI ପ୍ରକ୍ରିୟାକରଣ" },
    step_3_desc: { en: "Our system analyzes your question instantly.", bn: "আমাদের সিস্টেম তাৎক্ষণিকভাবে আপনার প্রশ্ন বিশ্লেষণ করে।", hi: "हमारा सिस्टम आपके प्रश्न का तुरंत विश्लेषण करता है।", or: "ଆମର ସିଷ୍ଟମ୍ ତୁରନ୍ତ ଆପଣଙ୍କ ପ୍ରଶ୍ନ ବିଶ୍ଳେଷଣ କରେ." },
    step_4_title: { en: "Get Advice", bn: "পরামর্শ পান", hi: "सलाह प्राप्त करें", or: "ପରାମର୍ଶ ପାଆନ୍ତୁ" },
    step_4_desc: { en: "Receive expert advice back on your phone immediately.", bn: "অবিলম্বে আপনার ফোনে বিশেষজ্ঞের পরামর্শ পান।", hi: "तुरंत अपने फोन पर विशेषज्ञ सलाह प्राप्त करें।", or: "ତୁରନ୍ତ ଆପଣଙ୍କ ଫୋନରେ ବିଶେଷଜ୍ଞ ପରାମର୍ଶ ପାଆନ୍ତୁ." },

    // Demo Section
    demo_badge: { en: "Live Demo", bn: "লাইভ ডেমো", hi: "लाइव डेमो", or: "ଲାଇଭ୍ ଡେମୋ" },
    demo_title: { en: "See It In Action", bn: "এটি বাস্তবে দেখুন", hi: "इसे क्रियान्वित देखें", or: "ଏହାକୁ ବାସ୍ତବରେ ଦେଖନ୍ତୁ" },
    demo_desc: {
        en: "Experience how a farmer interacts with KrishakSathi. It's as simple as chatting with a friend. No app installation required.",
        bn: "একজন কৃষক কিভাবে কৃষকসাথী ব্যবহার করেন তা দেখুন। এটি বন্ধুর সাথে চ্যাট করার মতোই সহজ। কোনো অ্যাপ ইন্সটল করার দরকার নেই।",
        hi: "अनुभव करें कि एक किसान कृषकसाथी के साथ कैसे बातचीत करता है। यह दोस्त के साथ चैट करने जितना आसान है। कोई ऐप इंस्टॉल करने की आवश्यकता नहीं है।",
        or: "ଜଣେ କୃଷକ କିପରି କୃଷକସାଥୀ ବ୍ୟବହାର କରନ୍ତି ତାହା ଦେଖନ୍ତୁ। ଏହା ସାଙ୍ଗ ସହିତ ଚାଟ୍ କରିବା ପରି ସହଜ। କୌଣସି ଆପ୍ ଇନଷ୍ଟଲ୍ କରିବା ଆବଶ୍ୟକ ନାହିଁ।"
    },
    demo_feat_1_title: { en: "Multilingual Support", bn: "বহুভাষিক সহায়তা", hi: "बहुभाषी समर्थन", or: "ବହୁଭାଷୀ ସହାୟତା" },
    demo_feat_1_desc: { en: "Supports Bengali, Hindi, and English seamlessly.", bn: "বাংলা, হিন্দি এবং ইংরেজি সমর্থন করে।", hi: "बंगाली, हिंदी और अंग्रेजी का समर्थन करता है।", or: "ବଙ୍ଗଳା, ହିନ୍ଦୀ ଏବଂ ଇଂରାଜୀକୁ ସମର୍ଥନ କରେ।" },
    demo_feat_2_title: { en: "24/7 Availability", bn: "২৪/৭ প্রাপ্যতা", hi: "24/7 उपलब्धता", or: "24/7 ଉପଲବ୍ଧତା" },
    demo_feat_2_desc: { en: "Get answers day or night, rain or shine.", bn: "দিন বা রাত, রোদ বা বৃষ্টি, সব সময় উত্তর পান।", hi: "दिन हो या रात, बारिश हो या धूप, हमेशा उत्तर पाएं।", or: "ଦିନ ହେଉ ବା ରାତି, ଖରା ହେଉ ବା ବର୍ଷା, ସବୁବେଳେ ଉତ୍ତର ପାଆନ୍ତୁ।" },
    chat_time: { en: "Today, 9:23 AM", bn: "আজ, সকাল ৯:২৩", hi: "आज, सुबह 9:23", or: "ଆଜି, ସକାଳ 9:23" },
    chat_placeholder: { en: "Type a message...", bn: "একটি বার্তা লিখুন...", hi: "एक संदेश लिखें...", or: "ଏକ ବାର୍ତ୍ତା ଲେଖନ୍ତୁ..." },

    // Impact
    impact_title: { en: "Making Real Impact", bn: "বাস্তব প্রভাব তৈরি করছে", hi: "वास्तविक प्रभाव", or: "ବାସ୍ତବିକ ପ୍ରଭାବ" },
    imp_1: { en: "Farmers Registered", bn: "কৃষক নিবন্ধিত", hi: "पंजीकृत किसान", or: "ପଞ୍ଜିକୃତ କୃଷକ" },
    imp_2: { en: "Reduction in Crop Loss", bn: "শস্য ক্ষতি হ্রাস", hi: "फसल नुकसान में कमी", or: "ଫସଲ କ୍ଷତି ହ୍ରାସ" },
    imp_3: { en: "Support Availability", bn: "সহায়তা প্রাপ্যতা", hi: "सहायता उपलब्धता", or: "ସହାୟତା ଉପଲବ୍ଧତା" },
    imp_4: { en: "Internet Required", bn: "ইন্টারনেট প্রয়োজন", hi: "इंटरनेट आवश्यकता", or: "ଇଣ୍ଟରନେଟ୍ ଆବଶ୍ୟକ" },

    // Register
    join_badge: { en: "Join Us", bn: "যোগ দিন", hi: "जुड़ें", or: "ଯୋଗ ଦିନ୍ତୁ" },
    join_title: { en: "Start Your Smart Farming Journey", bn: "আপনার স্মার্ট কৃষি যাত্রা শুরু করুন", hi: "अपनी स्मार्ट कृषि यात्रा शुरू करें", or: "ଆପଣଙ୍କ ସ୍ମାର୍ଟ କୃଷି ଯାତ୍ରା ଆରମ୍ଭ କରନ୍ତୁ" },
    label_name: { en: "Full Name", bn: "পুরো নাম", hi: "पूरा नाम", or: "ପୂରା ନାମ" },
    label_phone: { en: "Phone Number", bn: "ফোন নম্বর", hi: "फोन नंबर", or: "ଫୋନ୍ ନମ୍ବର" },
    label_lang: { en: "Preferred Language", bn: "পছন্দের ভাষা", hi: "पसंदीदा भाषा", or: "ପସନ୍ଦର ଭାଷା" },
    label_dist: { en: "District", bn: "জেলা", hi: "ज़िला", or: "ଜିଲ୍ଲା" },
    form_submit_btn: { en: "Join KrishakSathi", bn: "কৃষকসাথীতে যোগ দিন", hi: "कृषकसाथी से जुड़ें", or: "କୃଷକସାଥୀରେ ଯୋଗ ଦିଅନ୍ତୁ" },

    // Footer
    footer_desc: {
        en: "Empowering rural farmers with accessible technology. Solving real problems with SMS, voice, and AI.",
        bn: "সহজলভ্য প্রযুক্তির মাধ্যমে গ্রামীণ কৃষকদের ক্ষমতায়ন। এসএমএস, ভয়েস এবং এআই দিয়ে বাস্তব সমস্যার সমাধান।",
        hi: "सुलभ तकनीक के साथ ग्रामीण किसानों का सशक्तिकरण। एसएमएस, वॉयस और एआई के साथ वास्तविक समस्याओं का समाधान।",
        or: "ସହଜ ଲଭ୍ୟ ଜ୍ଞାନକୌଶଳ ମାଧ୍ୟମରେ ଗ୍ରାମୀଣ କୃଷକମାନଙ୍କୁ ସଶକ୍ତିକରଣ। SMS, ଭଏସ୍ ଏବଂ AI ସହିତ ବାସ୍ତବିକ ସମସ୍ୟାର ସମାଧାନ।"
    },
    footer_quick: { en: "Quick Links", bn: "দ্রুত লিঙ্ক", hi: "त्वरित लिंक", or: "ଶୀଘ୍ର ଲିଙ୍କ୍" },
    footer_cont: { en: "Contact", bn: "যোগাযোগ", hi: "संपर्क", or: "ଯୋଗାଯୋଗ" }
};

// --- Language Toggle Logic ---
const languages = ['en', 'bn', 'hi', 'or'];
const langNames = { en: 'EN', bn: 'বাংলা', hi: 'हिंदी', or: 'ଓଡ଼ିଆ' };
let currentLangIndex = 0;

function updatePageLanguage(langCode) {
    // Update button text
    currentLangSpan.textContent = langNames[langCode];

    // Select all elements with data-i18n attribute
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[key] && translations[key][langCode]) {
            el.innerText = translations[key][langCode];
        }
    });

    // Handle Placeholders separately
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (translations[key] && translations[key][langCode]) {
            el.placeholder = translations[key][langCode];
        }
    });
}

langToggle.addEventListener('click', () => {
    currentLangIndex = (currentLangIndex + 1) % languages.length;
    const newLang = languages[currentLangIndex];

    updatePageLanguage(newLang);
    console.log(`Switched to ${newLang}`);
});

// Mobile language toggle support
const mobileLangToggle = document.getElementById('mobile-lang-toggle');
if (mobileLangToggle) {
    mobileLangToggle.addEventListener('click', () => {
        currentLangIndex = (currentLangIndex + 1) % languages.length;
        const newLang = languages[currentLangIndex];
        mobileLangToggle.innerText = langNames[newLang];
        updatePageLanguage(newLang);
    });
}


// --- Chat Demo Logic ---
const chatScenarios = [
    {
        trigger: ['hi', 'hello', 'help', 'নমস্কার', 'नमस्ते', 'ନମସ୍କାର'],
        response: {
            en: "Namaste! I am KrishakSathi. How can I help you with your crops today?",
            bn: "নমস্কার! আমি কৃষকসাথী। আজ আমি আপনাকে কীভাবে সাহায্য করতে পারি?",
            hi: "नमस्ते! मैं कृषकसाथी हूँ। आज मैं आपकी फसलों में कैसे मदद कर सकता हूँ?",
            or: "ନମସ୍କାର! ମୁଁ କୃଷକସାଥୀ। ଆଜି ମୁଁ ଆପଣଙ୍କୁ କିପରି ସାହାଯ୍ୟ କରିପାରିବି?"
        }
    },
    {
        trigger: ['rice', 'paddy', 'dhan', 'ধান', 'धान', 'ଧାନ'],
        response: {
            en: "For rice crops, please send a photo of the affected area or describe the symptoms. Is it regarding pests or fertilizers?",
            bn: "ধানের জন্য, অনুগ্রহ করে ক্ষতিগ্রস্ত জায়গার একটি ছবি পাঠান বা লক্ষণগুলি বর্ণনা করুন। এটি কি পোকা বা সার সম্পর্কিত?",
            hi: "चावल की फसल के लिए, कृपया प्रभावित क्षेत्र की फोटो भेजें या लक्षणों का वर्णन करें। क्या यह कीटों या उर्वरकों के बारे में है?",
            or: "ଧାନ ଫସଲ ପାଇଁ, ଦୟାକରି ପ୍ରଭାବିତ ଅଞ୍ଚଳର ଏକ ଫଟୋ ପଠାନ୍ତୁ କିମ୍ବା ଲକ୍ଷଣ ବର୍ଣ୍ଣନା କରନ୍ତୁ। ଏହା ପୋକ କିମ୍ବା ସାର ବିଷୟରେ କି?"
        }
    },
    {
        trigger: ['weather', 'rain', 'brishit', 'brishti', 'barish', 'ବର୍ଷା', 'বৃষ্টি', 'बारिश'],
        response: {
            en: "Heavy rainfall is expected in your district tomorrow. Please ensure proper drainage.",
            bn: "আগামীকাল আপনার জেলায় ভারী বৃষ্টির সম্ভাবনা রয়েছে। অনুগ্রহ করে উপযুক্ত নিকাশি ব্যবস্থা নিশ্চিত করুন।",
            hi: "कल आपके जिले में भारी बारिश की उम्मीद है। कृपया उचित जल निकासी सुनिश्चित करें।",
            or: "ଆସନ୍ତାକାଲି ଆପଣଙ୍କ ଜିଲ୍ଲାରେ ଭାରି ବର୍ଷା ହେବାର ସମ୍ଭାବନା ଅଛି। ଦୟାକରି ଉପଯୁକ୍ତ ଜଳ ନିଷ୍କାସନ ନିଶ୍ଚିତ କରନ୍ତୁ।"
        }
    }
];

function addMessage(text, sender) {
    const div = document.createElement('div');
    div.className = `chat-bubble text-sm ${sender === 'user' ? 'chat-user' : 'chat-ai'}`;
    div.innerText = text;
    chatContainer.appendChild(div);
    chatContainer.scrollTop = chatContainer.scrollHeight;
}

function handleUserMessage(msg) {
    addMessage(msg, 'user');
    chatInput.value = '';

    // Simulate thinking delay
    setTimeout(() => {
        const lowerMsg = msg.toLowerCase();
        const currentLang = languages[currentLangIndex];

        let reply = translations.demo_desc[currentLang] || "I didn't understand. Try asking about rice or weather."; // Fallback logic simplification

        // Find best match in scenarios
        for (const scenario of chatScenarios) {
            if (scenario.trigger.some(t => lowerMsg.includes(t))) {
                reply = scenario.response[currentLang] || scenario.response['en'];
                break;
            }
        }

        // Default generic response if no match
        if (!reply || reply === translations.demo_desc[currentLang]) {
            if (currentLang === 'bn') reply = "আমি বুঝতে পারিনি। ধান বা আবহাওয়া সম্পর্কে জিজ্ঞাসা করার চেষ্টা করুন।";
            else if (currentLang === 'hi') reply = "मुझे समझ नहीं आया। चावल या मौसम के बारे में पूछने की कोशिश करें।";
            else if (currentLang === 'or') reply = "ମୁଁ ବୁଝିପାରିଲି ନାହିଁ। ଧାନ କିମ୍ବା ପାଣିପାଗ ବିଷୟରେ ପଚାରିବାକୁ ଚେଷ୍ଟା କରନ୍ତୁ।";
            else reply = "I'm not sure about that. Try asking about 'rice' or 'weather'.";
        }

        addMessage(reply, 'ai');
    }, 1500);
}

chatForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const msg = chatInput.value.trim();
    if (msg) handleUserMessage(msg);
});

// Initial Welcome
setTimeout(() => {
    addMessage("Welcome to KrishakSathi! Ask me about your crops.", 'ai');
}, 1000);


// --- Registration Form Handling ---
regForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const currentLang = languages[currentLangIndex];

    const originalBtnText = submitBtn.innerText;
    submitBtn.innerText = currentLang === 'en' ? 'Registering...' : '...';
    submitBtn.disabled = true;
    submitBtn.classList.add('opacity-75', 'cursor-not-allowed');

    fetch("http://127.0.0.1:5000/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            name: document.getElementById("name").value,
            phone: document.getElementById("phone").value,
            language: languages[currentLangIndex],
            district: document.getElementById("district").value
        })
    })
    .then(res => res.json())
    .then(data => {
        if (data.success) {
            formStatus.textContent = "Registration Successful!";
            formStatus.classList.remove("hidden");
        }
    });

    // Simulate API call
    setTimeout(() => {
        submitBtn.innerText = '✓';
        submitBtn.classList.remove('bg-primary', 'hover:bg-green-800');
        submitBtn.classList.add('bg-green-600');

        formStatus.textContent = currentLang === 'en' ? "Registration Successful!" : "সফল!";
        formStatus.classList.remove('hidden', 'text-red-500');
        formStatus.classList.add('text-green-600', 'font-medium');

        regForm.reset();

        // Reset button after 3 seconds
        setTimeout(() => {
            // Re-fetch the text from translations to respect current language
            const key = submitBtn.querySelector('span') ? submitBtn.querySelector('span').getAttribute('data-i18n') : 'form_submit_btn';
            updatePageLanguage(languages[currentLangIndex]); // Easy way to reset text

            submitBtn.disabled = false;
            submitBtn.classList.remove('opacity-75', 'cursor-not-allowed', 'bg-green-600');
            submitBtn.classList.add('bg-primary', 'hover:bg-green-800');
            formStatus.classList.add('hidden');
        }, 5000);

    }, 2000);
});

// Disease

function predictDisease() {
    const imageInput = document.getElementById("leafImage");
    const formData = new FormData();

    formData.append("image", imageInput.files[0]);

    fetch("http://127.0.0.1:5000/api/predict", {
        method: "POST",
        body: formData
    })
    .then(res => res.json())
    .then(data => {
        document.getElementById("result").innerText =
            `Disease: ${data.disease} (${data.confidence}%)`;
    });
}

