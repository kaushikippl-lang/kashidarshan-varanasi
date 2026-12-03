// Complete Data: All 23 Temples + All 25 Ghats + Heritage with Coordinates for Interactive Map
const placesData = [
  // ==========================================
  // 23 SACRED TEMPLES OF VARANASI
  // ==========================================
  {
    id: "kashi-vishwanath",
    name: "1. Shri Kashi Vishwanath Temple",
    category: "temples",
    mustVisit: true,
    deity: "Lord Shiva (One of the 12 Jyotirlingas)",
    location: "Vishwanath Gali / Kashi Vishwanath Dham",
    lat: 25.3109,
    lng: 83.0107,
    emoji: "🛕",
    gradient: "linear-gradient(135deg, #dc2626, #f59e0b)",
    time: "4:00 AM – 11:00 PM",
    fee: "Free (Sugam Darshan ₹300)",
    rule: "No mobile phones, cameras, bags, or smartwatches allowed inside.",
    shortDesc: "One of the 12 sacred Jyotirlingas dedicated to Lord Shiva, connected directly to Lalita Ghat.",
    fullDesc: "Shri Kashi Vishwanath Temple is the spiritual heart of Varanasi and one of the twelve Jyotirlingas. The grand Kashi Vishwanath Dham corridor connects the sanctum directly to the River Ganga.",
    tip: "Store mobile phones and leather items at official free lockers near Gate 4 (Godowlia) before entering."
  },
  {
    id: "maa-annapurna",
    name: "2. मां अन्नपूर्णा मंदिर (Maa Annapurna Temple)",
    category: "temples",
    mustVisit: true,
    deity: "मां अन्नपूर्णा (अन्न और समृद्धि की देवी)",
    location: "काशी विश्वनाथ मंदिर के पास, Vishwanath Gali",
    lat: 25.3105,
    lng: 83.0102,
    emoji: "🍲",
    gradient: "linear-gradient(135deg, #ea580c, #fbbf24)",
    time: "4:00 AM – 10:30 PM",
    fee: "Free Entry",
    rule: "Photography restricted inside the sanctum.",
    shortDesc: "अन्न और समृद्धि की देवी मां अन्नपूर्णा का पावन मंदिर, काशी विश्वनाथ मंदिर के ठीक पास स्थित।",
    fullDesc: "काशी विश्वनाथ मंदिर के समीप स्थित मां अन्नपूर्णा को काशी की अधिष्ठात्री देवी माना जाता है। मान्यता है कि इनके आशीर्वाद से काशी में कभी अन्न की कमी नहीं होती।",
    tip: "कंचन दर्शन और दैनिक निःशुल्क अन्न क्षेत्र प्रसाद का लाभ अवश्य लें।"
  },
  {
    id: "maa-vishalakshi",
    name: "3. मां विशालाक्षी मंदिर (Maa Vishalakshi Temple)",
    category: "temples",
    mustVisit: true,
    deity: "मां विशालाक्षी (प्रसिद्ध शक्तिपीठ)",
    location: "मीर घाट के पास (Near Meer Ghat)",
    lat: 25.3087,
    lng: 83.0104,
    emoji: "🔱",
    gradient: "linear-gradient(135deg, #be123c, #f43f5e)",
    time: "4:30 AM – 11:00 AM & 5:00 PM – 10:00 PM",
    fee: "Free Entry",
    rule: "No photography inside the main shrine.",
    shortDesc: "51 शक्तिपीठों में से एक प्रसिद्ध शक्तिपीठ, जहां माता सती के कुंडल गिरे थे।",
    fullDesc: "मीर घाट के पास स्थित मां विशालाक्षी मंदिर दक्षिण भारतीय द्रविड़ शैली के गोपुरम के लिए भी जाना जाता है। यह काशी का अत्यंत जागृत शक्तिपीठ है।",
    tip: "विश्वनाथ गली से मीर घाट की ओर पैदल उतरते हुए आसानी से दर्शन किए जा सकते हैं।"
  },
  {
    id: "kaal-bhairav",
    name: "4. Kaal Bhairav Temple (काशी के कोतवाल)",
    category: "temples",
    mustVisit: true,
    deity: "Lord Kaal Bhairav (Kotwal of Kashi)",
    location: "Ghasi Tola, Old Varanasi",
    lat: 25.3168,
    lng: 83.0124,
    emoji: "🐕",
    gradient: "linear-gradient(135deg, #1e293b, #b91c1c)",
    time: "5:00 AM – 1:30 PM & 4:30 PM – 9:30 PM",
    fee: "Free Entry",
    rule: "Strict no-camera and no-phone zone inside the inner sanctum.",
    shortDesc: "Known as the 'Kotwal of Kashi' (Guardian of Varanasi)—a pilgrimage to Kashi is incomplete without his darshan.",
    fullDesc: "Lord Kaal Bhairav is revered as the fierce guardian deity and administrator of Varanasi. Devotees seek his permission and protection when visiting or residing in Kashi.",
    tip: "Buy a black protective thread (Kala Dhaga) blessed at the temple outside the main entrance."
  },
  {
    id: "sankat-mochan",
    name: "5. Sankat Mochan Hanuman Temple",
    category: "temples",
    mustVisit: true,
    deity: "Lord Hanuman",
    location: "Saket Nagar, Near Lanka / BHU",
    lat: 25.2820,
    lng: 82.9995,
    emoji: "🐒",
    gradient: "linear-gradient(135deg, #d97706, #f59e0b)",
    time: "5:00 AM – 10:00 PM",
    fee: "Free Entry",
    rule: "Strict no-phone & no-camera policy inside premises (free lockers outside).",
    shortDesc: "Famous Hanuman temple established by saint-poet Goswami Tulsidas, renowned for besan laddoos.",
    fullDesc: "Founded by Goswami Tulsidas in the 16th century, Sankat Mochan Temple is surrounded by serene trees and draws massive crowds on Tuesdays and Saturdays.",
    tip: "Keep spectacles and prasad bags tucked away safely from the playful monkeys inside the courtyard."
  },
  {
    id: "durga-kund",
    name: "6. दुर्गा कुंड मंदिर (Durga Kund Temple)",
    category: "temples",
    mustVisit: true,
    deity: "मां दुर्गा (लाल रंग का प्रसिद्ध मंदिर)",
    location: "दुर्गा कुंड (Durga Kund, Near Bhelupur)",
    lat: 25.2886,
    lng: 82.9989,
    emoji: "🦁",
    gradient: "linear-gradient(135deg, #b91c1c, #ef4444)",
    time: "5:00 AM – 11:00 PM",
    fee: "Free Entry",
    rule: "Outer pond (Kund) photography allowed; inner sanctum restricted.",
    shortDesc: "लाल रंग का प्रसिद्ध भव्य मंदिर और ऐतिहासिक दुर्गा कुंड, जहां दर्शन से सभी संकट दूर होते हैं।",
    fullDesc: "18वीं शताब्दी में नागर शैली में निर्मित यह लाल रंग का मंदिर शक्ति उपासना का प्रमुख केंद्र है। इसके ठीक बगल में ऐतिहासिक दुर्गा कुंड स्थित है।",
    tip: "तुलसी मानस मंदिर यहां से मात्र 2 मिनट की पैदल दूरी पर है।"
  },
  {
    id: "tulsi-manas",
    name: "7. Tulsi Manas Mandir",
    category: "temples",
    mustVisit: true,
    deity: "Lord Rama",
    location: "Durgakund Road, Varanasi",
    lat: 25.2869,
    lng: 82.9984,
    emoji: "🏹",
    gradient: "linear-gradient(135deg, #f97316, #fde047)",
    time: "5:30 AM – 12:00 PM & 3:30 PM – 9:00 PM",
    fee: "Free Entry",
    rule: "Respect quiet atmosphere; check with guards before filming.",
    shortDesc: "White marble temple where Goswami Tulsidas composed the epic Ramcharitmanas.",
    fullDesc: "Constructed in 1964 in white marble, the walls of Tulsi Manas Mandir are engraved with verses and scenes from the Shri Ramcharitmanas.",
    tip: "Do not miss the upstairs gallery displaying animated Ramayana tableaux."
  },
  {
    id: "new-vishwanath-bhu",
    name: "8. New Vishwanath Temple (BHU)",
    category: "temples",
    mustVisit: true,
    deity: "Lord Shiva",
    location: "Banaras Hindu University (BHU) Campus",
    lat: 25.2677,
    lng: 82.9913,
    emoji: "🕌",
    gradient: "linear-gradient(135deg, #0284c7, #38bdf8)",
    time: "4:00 AM – 12:00 PM & 1:00 PM – 9:00 PM",
    fee: "Free Entry",
    rule: "Outer campus & garden photography allowed; follow temple dress decorum.",
    shortDesc: "Soaring white marble temple inside the lush BHU campus, featuring one of India's tallest temple spires.",
    fullDesc: "Also known as Birla Temple, this 250-foot-tall white marble shrine was conceptualized by Pandit Madan Mohan Malaviya and is open to visitors of all backgrounds.",
    tip: "Enjoy cold coffee or samosas at the famous BHU Vishwanath Temple (VT) canteen right outside!"
  },
  {
    id: "nepali-temple",
    name: "9. Nepali Temple (Kathwala Mandir)",
    category: "temples",
    mustVisit: true,
    deity: "Lord Shiva (Pashupatinath)",
    location: "Lalita Ghat, Varanasi",
    lat: 25.3096,
    lng: 83.0116,
    emoji: "🏯",
    gradient: "linear-gradient(135deg, #92400e, #d97706)",
    time: "6:00 AM – 8:00 PM",
    fee: "Free Entry",
    rule: "Great spot for architectural photography from the courtyard.",
    shortDesc: "Called 'Mini Pashupatinath', renowned for intricate Kathmandu-style terracotta & wooden carvings.",
    fullDesc: "Built in the 19th century by the King of Nepal, this pagoda-style temple is crafted from termite-resistant timber, stone, and terracotta overlooking Lalita Ghat.",
    tip: "Accessible right from Lalita Ghat or the Kashi Vishwanath Corridor riverfront gate."
  },
  {
    id: "gauri-kedareshwar",
    name: "10. Gauri Kedareshwar Temple",
    category: "temples",
    mustVisit: true,
    deity: "Lord Shiva (Kedareshwar)",
    location: "Kedar Ghat, Varanasi",
    lat: 25.2995,
    lng: 83.0075,
    emoji: "🕉️",
    gradient: "linear-gradient(135deg, #dc2626, #fbbf24)",
    time: "5:00 AM – 12:00 PM & 4:00 PM – 10:00 PM",
    fee: "Free Entry",
    rule: "Hand-held phones allowed in courtyard; no photography inside garbhagriha.",
    shortDesc: "Ancient Shiva shrine at Kedar Ghat painted in striking red-and-white vertical stripes.",
    fullDesc: "One of the oldest temples in Kashi, Gauri Kedareshwar represents the Kedarnath Jyotirlinga in Varanasi and is deeply revered by pilgrims from across India.",
    tip: "Visit Kedar Ghat early morning to witness peaceful bathing rituals along the red-and-white steps."
  },
  {
    id: "bharat-mata",
    name: "11. Bharat Mata Temple",
    category: "temples",
    mustVisit: true,
    deity: "Bharat Mata (Mother India)",
    location: "Mahatma Gandhi Kashi Vidyapith Campus",
    lat: 25.3176,
    lng: 82.9894,
    emoji: "🇮🇳",
    gradient: "linear-gradient(135deg, #ea580c, #16a34a)",
    time: "9:30 AM – 6:00 PM",
    fee: "Free Entry",
    rule: "Photography permitted with permission from caretaker.",
    shortDesc: "Unique temple dedicated to Mother India, housing a giant undivided relief map of India carved in Makrana marble.",
    fullDesc: "Inaugurated by Mahatma Gandhi in 1936, instead of traditional idols, this temple features an intricate scale relief map of undivided India showing mountains, rivers, and plains.",
    tip: "Located only 1.5 km from Varanasi Cantt Railway Station—easy to visit on arrival or departure."
  },
  {
    id: "mahamrityunjay",
    name: "12. Mahamrityunjay Mahadev Temple",
    category: "temples",
    mustVisit: false,
    deity: "Lord Shiva (Conqueror of Death)",
    location: "Daranagar / Maidagin, Varanasi",
    lat: 25.3215,
    lng: 83.0145,
    emoji: "🌿",
    gradient: "linear-gradient(135deg, #0d9488, #14b8a6)",
    time: "5:00 AM – 10:00 PM",
    fee: "Free Entry",
    rule: "No photography inside inner sanctum.",
    shortDesc: "Famous Shiva temple believed to grant good health and longevity, housing an ancient sacred well (Koop).",
    fullDesc: "Devotees visit Mahamrityunjay Mahadev to chant the Mahamrityunjaya Mantra and drink sacred water from the temple well, believed to cure ailments.",
    tip: "Located near Kaal Bhairav Temple in Daranagar—easily covered together."
  },
  {
    id: "sankatha-devi",
    name: "13. मां संकठा देवी मंदिर (Sankatha Devi Temple)",
    category: "temples",
    mustVisit: false,
    deity: "मां संकठा (संकटों से मुक्ति की देवी)",
    location: "Sankatha Ghat / Scindia Ghat Lane",
    lat: 25.3125,
    lng: 83.0132,
    emoji: "🌺",
    gradient: "linear-gradient(135deg, #db2777, #f472b6)",
    time: "5:00 AM – 10:00 PM",
    fee: "Free Entry",
    rule: "No photography inside sanctum.",
    shortDesc: "संकटों से मुक्ति दिलाने वाली मां संकठा देवी का प्राचीन मंदिर, संकठा और सिंधिया घाट के पास स्थित।",
    fullDesc: "संकठा घाट के समीप स्थित यह ऐतिहासिक मंदिर भक्तों के सभी कष्टों और संकटों को हरने के लिए प्रसिद्ध है। परिसर में नवग्रह मंदिर भी स्थित है।",
    tip: "शुक्रवार के दिन मां संकठा देवी के दर्शन का विशेष महत्व है।"
  },
  {
    id: "trilochan-mahadev",
    name: "14. Trilochan Mahadev Temple",
    category: "temples",
    mustVisit: false,
    deity: "Lord Shiva (Three-Eyed Lord)",
    location: "Machhodari / Trilochan Ghat",
    lat: 25.3238,
    lng: 83.0195,
    emoji: "👁️",
    gradient: "linear-gradient(135deg, #4f46e5, #818cf8)",
    time: "5:00 AM – 9:30 PM",
    fee: "Free Entry",
    rule: "Quiet heritage shrine; ask priest before taking photos.",
    shortDesc: "Ancient Shiva temple near Trilochan Ghat mentioned in the Kashi Khanda of Skanda Purana.",
    fullDesc: "Trilochan Mahadev is one of Kashi's most ancient Swayambhu (self-manifested) Shiva lingams, surrounded by peaceful stone courtyards near Pilpila Tirtha.",
    tip: "Best visited in the morning while walking along the northern ghats."
  },
  {
    id: "bindu-madhav",
    name: "15. Bindu Madhav Temple",
    category: "temples",
    mustVisit: false,
    deity: "Lord Vishnu",
    location: "Panchganga Ghat, Varanasi",
    lat: 25.3162,
    lng: 83.0168,
    emoji: "🐚",
    gradient: "linear-gradient(135deg, #0369a1, #38bdf8)",
    time: "5:30 AM – 12:00 PM & 4:30 PM – 9:00 PM",
    fee: "Free Entry",
    rule: "No photography inside main shrine.",
    shortDesc: "Principal Vaishnava temple of Varanasi overlooking the sacred Panchganga Ghat.",
    fullDesc: "Dedicated to Lord Vishnu as Bindu Madhav, this historic shrine stands above Panchganga Ghat—the mythical confluence of five sacred rivers.",
    tip: "Climb the steps from Panchganga Ghat for sweeping views of the Ganges riverfront."
  },
  {
    id: "swarved-mahamandir",
    name: "16. Swarved Mahamandir Dham",
    category: "temples",
    mustVisit: true,
    deity: "Spiritual Meditation Center & Swarved",
    location: "Umaraha, Ghazipur Highway, Varanasi",
    lat: 25.3854,
    lng: 83.0762,
    emoji: "🏛️",
    gradient: "linear-gradient(135deg, #b45309, #fbbf24)",
    time: "6:00 AM – 7:00 PM",
    fee: "Free Entry",
    rule: "Exterior & garden photography allowed; maintain silence in meditation halls.",
    shortDesc: "World's largest meditation center with a breathtaking 7-floor sandstone lotus dome & 4,000+ Swarved verses carved on marble.",
    fullDesc: "Located in Umaraha (~12 km from Varanasi), Swarved Mahamandir features stunning Makrana marble walls engraved with verses of the Swarved, pink sandstone carvings, and seating for 20,000+ meditators.",
    tip: "Visit around 4:00 PM to see the intricately carved sandstone facade glow in golden sunset light."
  },
  {
    id: "markandey-mahadev",
    name: "17. श्री मार्कण्डेय महादेव मंदिर (Markandey Mahadev)",
    category: "temples",
    mustVisit: true,
    deity: "Lord Shiva (Sangam of Ganga & Gomti)",
    location: "कैथी, वाराणसी–गाजीपुर मार्ग (~28 km)",
    lat: 25.4986,
    lng: 83.1684,
    emoji: "🌊",
    gradient: "linear-gradient(135deg, #0f766e, #10b981)",
    time: "4:00 AM – 10:00 PM",
    fee: "Free Entry",
    rule: "River sangam & outer courtyard filming allowed; sanctum restricted.",
    shortDesc: "गंगा और गोमती के पावन संगम तट (कैथी) पर स्थित प्राचीन शिव मंदिर, जहां ऋषि मार्कण्डेय ने तपस्या की थी।",
    fullDesc: "कैथी, वाराणसी में गंगा और गोमती के पवित्र संगम पर स्थित श्री मार्कण्डेय महादेव मंदिर पूर्वांचल के सबसे प्रसिद्ध शिवधामों में से एक है।",
    tip: "उमरहा स्थित स्वर्वेद महामंदिर और कैथी स्थित मार्कण्डेय महादेव मंदिर एक ही मार्ग पर हैं।"
  },
  {
    id: "maa-shailputri",
    name: "18. मां शैलपुत्री मंदिर (Maa Shailputri Temple)",
    category: "temples",
    mustVisit: true,
    deity: "मां शैलपुत्री (नवदुर्गा का प्रथम स्वरूप)",
    location: "अलईपुरा / वरुणा नदी तट, वाराणसी",
    lat: 25.3358,
    lng: 83.0165,
    emoji: "🏔️",
    gradient: "linear-gradient(135deg, #be185d, #f97316)",
    time: "5:00 AM – 10:00 PM",
    fee: "Free Entry",
    rule: "नवरात्रि में अत्यधिक भीड़ रहती है; मंदिर नियमों का पालन करें।",
    shortDesc: "नवरात्रि के पहले दिन विशेष दर्शन के लिए प्रसिद्ध हजारों वर्ष पुराना शक्तिपीठ।",
    fullDesc: "वरुणा नदी के तट पर अलईपुरा क्षेत्र में स्थित मां शैलपुत्री का यह प्राचीन दरबार नवदुर्गा के प्रथम स्वरूप को समर्पित है। शारदीय और चैत्र नवरात्रि की प्रतिपदा पर यहां लाखों भक्त उमड़ते हैं।",
    tip: "लाल फूल, नारियल और सुहाग सामग्री अर्पित करना अत्यंत शुभ माना जाता है।"
  },
  {
    id: "maa-lalita-gauri",
    name: "19. मां ललिता गौरी मंदिर (Maa Lalita Gauri Temple)",
    category: "temples",
    mustVisit: false,
    deity: "मां ललिता गौरी (प्राचीन देवी मंदिर)",
    location: "ललिता घाट, काशी विश्वनाथ कॉरिडोर के पास",
    lat: 25.3094,
    lng: 83.0112,
    emoji: "🌸",
    gradient: "linear-gradient(135deg, #e11d48, #fb7185)",
    time: "5:00 AM – 9:30 PM",
    fee: "Free Entry",
    rule: "गर्भगृह में फोटोग्राफी वर्जित।",
    shortDesc: "ललिता घाट पर स्थित प्राचीन गौरी पीठ, चैत्र नवरात्रि की षष्ठी तिथि पर विशेष आराधना के लिए प्रसिद्ध।",
    fullDesc: "काशी की नवगौरी यात्रा में मां ललिता गौरी का प्रमुख स्थान है। यह मंदिर ललिता घाट और नेपाली मंदिर के बिल्कुल समीप स्थित है।",
    tip: "ललिता घाट से विश्वनाथ कॉरिडोर जाते समय इस प्राचीन देवी मंदिर के दर्शन अवश्य करें।"
  },
  {
    id: "maa-rajrajeshwari",
    name: "20. मां राजराजेश्वरी मंदिर (Maa Rajarajeshwari Temple)",
    category: "temples",
    mustVisit: false,
    deity: "मां राजराजेश्वरी (त्रिपुर सुंदरी)",
    location: "ललिता घाट / काशी विश्वनाथ परिक्षेत्र",
    lat: 25.3098,
    lng: 83.0109,
    emoji: "👑",
    gradient: "linear-gradient(135deg, #7e22ce, #c084fc)",
    time: "5:30 AM – 9:00 PM",
    fee: "Free Entry",
    rule: "शांतिपूर्ण तांत्रिक व शक्ति उपासना स्थल; फोटोग्राफी निषिद्ध।",
    shortDesc: "दस महाविद्याओं में प्रमुख मां राजराजेश्वरी (त्रिपुर सुंदरी) की शक्ति उपासना का प्रमुख केंद्र।",
    fullDesc: "श्रीविद्या और शक्ति उपासना के साधकों के लिए मां राजराजेश्वरी मंदिर काशी का अत्यंत महत्वपूर्ण आध्यात्मिक केंद्र है।",
    tip: "पूर्णिमा और नवरात्रि के दिनों में विशेष श्रीसूक्त पाठ और आरती होती है।"
  },
  {
    id: "maa-kali-kaalbhairav",
    name: "21. मां काली मंदिर, काल भैरव क्षेत्र",
    category: "temples",
    mustVisit: false,
    deity: "मां काली (शक्ति उपासना)",
    location: "काल भैरव क्षेत्र, घसी टोला, वाराणसी",
    lat: 25.3171,
    lng: 83.0127,
    emoji: "⚔️",
    gradient: "linear-gradient(135deg, #111827, #dc2626)",
    time: "5:00 AM – 10:00 PM",
    fee: "Free Entry",
    rule: "गर्भगृह में कैमरा व मोबाइल प्रतिबंधित।",
    shortDesc: "काशी के कोतवाल काल भैरव मंदिर परिक्षेत्र के समीप स्थित शक्ति उपासना का प्रमुख काली मंदिर।",
    fullDesc: "काल भैरव मंदिर के दर्शन के साथ भक्त इस प्राचीन मां काली मंदिर में शक्ति उपासना और रक्षा सूत्र के लिए आते हैं।",
    tip: "काल भैरव मंदिर की गली में पैदल भ्रमण करते हुए दर्शन करें।"
  },
  {
    id: "ramnagar-durga-mandir",
    name: "22. रामनगर दुर्गा मंदिर (Ramnagar Durga Temple)",
    category: "temples",
    mustVisit: false,
    deity: "मां दुर्गा",
    location: "रामनगर क्षेत्र, वाराणसी",
    lat: 25.2658,
    lng: 83.0315,
    emoji: "🛕",
    gradient: "linear-gradient(135deg, #c2410c, #f59e0b)",
    time: "5:00 AM – 10:00 PM",
    fee: "Free Entry",
    rule: "बाहरी प्रांगण व तालाब की फोटोग्राफी की अनुमति है।",
    shortDesc: "रामनगर किले से लगभग 1.5 किमी दूर स्थित भव्य पत्थरों की नक्काशी वाला ऐतिहासिक दुर्गा मंदिर।",
    fullDesc: "काशी नरेश द्वारा निर्मित यह भव्य मंदिर अपनी सूक्ष्म पाषाण नक्काशी और विशाल सरोवर के लिए प्रसिद्ध है। रामनगर की विश्वप्रसिद्ध रामलीला के दौरान यहां विशेष उत्सव होता है।",
    tip: "रामनगर किला देखने के बाद इस भव्य मंदिर और इसके सरोवर को जरूर देखें।"
  },
  {
    id: "maa-kalratri-temple",
    name: "23. मां कालरात्रि मंदिर (Maa Kalratri Temple)",
    category: "temples",
    mustVisit: false,
    deity: "मां कालरात्रि (नवदुर्गा का सप्तम स्वरूप)",
    location: "कालिका गली, विश्वनाथ मंदिर के पास, वाराणसी",
    lat: 25.3114,
    lng: 83.0101,
    emoji: "🌹",
    gradient: "linear-gradient(135deg, #881337, #e11d48)",
    time: "5:00 AM – 10:00 PM",
    fee: "Free Entry",
    rule: "मंदिर के अंदर फोटोग्राफी वर्जित।",
    shortDesc: "चैत्र व शारदीय नवरात्रि की सप्तमी तिथि पर गुलाब के फूलों के भव्य श्रृंगार के लिए प्रसिद्ध प्राचीन मंदिर।",
    fullDesc: "मां कालरात्रि का स्वरूप विकराल होने के साथ-साथ भक्तों के लिए अत्यंत शुभफलदायी (शुभंकरी) है। सप्तमी तिथि पर यहां लाखों श्रद्धालु दर्शन हेतु उमड़ते हैं।",
    tip: "कालिका गली में स्थित होने के कारण विश्वनाथ मंदिर के पास से पैदल आसानी से पहुंचा जा सकता है।"
  },

  {
    id: "maa-sheetla-temple",
    name: "24. मां शीतला मंदिर (Maa Sheetla Temple)",
    category: "temples",
    mustVisit: false,
    deity: "मां शीतला देवी (आरोग्य एवं शीतलता की देवी)",
    location: "दशाश्वमेध घाट / शीतला घाट, वाराणसी",
    lat: 25.3079,
    lng: 83.0105,
    emoji: "🌺",
    gradient: "linear-gradient(135deg, #0d9488, #f59e0b)",
    time: "5:00 AM – 10:00 PM",
    fee: "Free Entry",
    rule: "मंदिर के अंदर फोटोग्राफी वर्जित।",
    shortDesc: "दशाश्वमेध घाट के समीप स्थित अत्यंत प्राचीन और जागृत देवी मंदिर, जहां शीतला अष्टमी व चैत्र नवरात्रि में विशेष पूजा होती है।",
    fullDesc: "दशाश्वमेध और शीतला घाट के पास स्थित मां शीतला मंदिर काशी के प्रमुख देवी स्थलों में से एक है। श्रद्धालु उत्तम स्वास्थ्य, शांति और परिवार की मंगलकामना के लिए यहां दर्शन करते हैं।",
    tip: "दशाश्वमेध घाट की गंगा आरती से पहले या बाद में इस पावन मंदिर के आसानी से दर्शन किए जा सकते हैं।"
  },

  // ==========================================
  // ALL 27 FAMOUS GHATS OF VARANASI
  // ==========================================
  {
    id: "dashashwamedh",
    name: "1. दशाश्वमेध घाट (Dashashwamedh Ghat)",
    category: "ghats",
    mustVisit: true,
    deity: "प्रसिद्ध: शाम की भव्य गंगा आरती",
    location: "गोदौलिया के पास (Near Godowlia)",
    lat: 25.3076,
    lng: 83.0103,
    emoji: "🪔",
    gradient: "linear-gradient(135deg, #f97316, #fbbf24)",
    time: "सुबह 5:30 AM एवं शाम 6:45 PM (गंगा आरती)",
    fee: "Free Entry (Boats extra)",
    rule: "हैंडहेल्ड कैमरा व फोन अनुमत; आरती के समय ट्राइपॉड प्रतिबंधित।",
    shortDesc: "वाराणसी का सबसे प्रसिद्ध मुख्य घाट, जो अपनी विश्वप्रसिद्ध शाम की गंगा आरती के लिए जाना जाता है।",
    fullDesc: "दशाश्वमेध घाट काशी की आध्यात्मिक धड़कन है। प्रतिदिन संध्या समय अर्चकों द्वारा शंखनाद, दीपों और मंत्रोच्चार के साथ भव्य गंगा आरती की जाती है।",
    tip: "अच्छी सीट के लिए शाम 5:45 PM तक पहुंचें या नदी से आरती देखने के लिए नाव बुक करें।"
  },
  {
    id: "assi",
    name: "2. अस्सी घाट (Assi Ghat)",
    category: "ghats",
    mustVisit: true,
    deity: "प्रसिद्ध: सुबह की सुबहे-बनारस, योग और आरती",
    location: "दक्षिणी वाराणसी (Southern Varanasi)",
    lat: 25.2862,
    lng: 83.0067,
    emoji: "🌅",
    gradient: "linear-gradient(135deg, #0d9488, #38bdf8)",
    time: "सुबह 5:00 AM – 8:00 AM (सुबहे-बनारस)",
    fee: "Free Entry",
    rule: "ट्रैवल व्लॉगर्स और फोटोग्राफी के लिए सर्वश्रेष्ठ घाट।",
    shortDesc: "अस्सी और गंगा के संगम पर स्थित घाट, जो सुबह की सुबहे-बनारस, योग और शास्त्रीय संगीत के लिए प्रसिद्ध है।",
    fullDesc: "दक्षिणी वाराणसी का यह सबसे जीवंत घाट है जहां सूर्योदय से पूर्व वैदिक मंत्रोच्चार, यज्ञ, योग और गंगा आरती का अद्भुत संगम देखने को मिलता है।",
    tip: "सुबह आरती के बाद अस्सी घाट के बाहर की प्रसिद्ध कुल्हड़ चाय और कचौड़ी का स्वाद जरूर लें।"
  },
  {
    id: "manikarnika",
    name: "3. मणिकर्णिका घाट (Manikarnika Ghat)",
    category: "ghats",
    mustVisit: true,
    deity: "प्रसिद्ध: अंतिम संस्कार और मोक्ष की धार्मिक मान्यता",
    location: "काशी विश्वनाथ क्षेत्र",
    lat: 25.3110,
    lng: 83.0138,
    emoji: "🔥",
    gradient: "linear-gradient(135deg, #334155, #ea580c)",
    time: "24 Hours",
    fee: "Free Entry",
    rule: "सख्त नियम: अंतिम संस्कार स्थल की फोटोग्राफी या वीडियो बनाना पूर्णतः वर्जित है।",
    shortDesc: "काशी का सबसे प्राचीन महाश्मशान घाट, जहां मोक्ष प्राप्ति की धार्मिक मान्यता है।",
    fullDesc: "हिंदू धर्म में मणिकर्णिका घाट को मोक्ष का द्वार माना जाता है। मान्यता है कि भगवान शिव स्वयं यहां दिवंगत आत्माओं को तारक मंत्र देते हैं।",
    tip: "घाट की गरिमा और संवेदनशीलता का सम्मान करें तथा कैमरा बंद रखें।"
  },
  {
    id: "harishchandra",
    name: "4. हरिश्चंद्र घाट (Harishchandra Ghat)",
    category: "ghats",
    mustVisit: false,
    deity: "प्रसिद्ध: प्राचीन श्मशान घाट (राजा हरिश्चंद्र की कथा)",
    location: "सोनारपुरा / केदार घाट के पास",
    lat: 25.2974,
    lng: 83.0072,
    emoji: "🕯️",
    gradient: "linear-gradient(135deg, #475569, #f59e0b)",
    time: "24 Hours",
    fee: "Free Entry",
    rule: "अंतिम संस्कार क्षेत्र में फोटोग्राफी निषिद्ध।",
    shortDesc: "सत्यवादी राजा हरिश्चंद्र की कथा से जुड़ा काशी के दो प्रमुख श्मशान घाटों में से एक प्राचीन घाट।",
    fullDesc: "पौराणिक मान्यता के अनुसार सत्यवादी राजा हरिश्चंद्र ने इसी घाट पर अपने सत्य की रक्षा हेतु कार्य किया था।",
    tip: "केदार घाट से पैदल दक्षिण की ओर चलते हुए इस घाट तक पहुंचा जा सकता है।"
  },
  {
    id: "panchganga",
    name: "5. पंचगंगा घाट (Panchganga Ghat)",
    category: "ghats",
    mustVisit: true,
    deity: "प्रसिद्ध: पांच नदियों के संगम की धार्मिक मान्यता",
    location: "पास में: बिंदु माधव मंदिर",
    lat: 25.3160,
    lng: 83.0172,
    emoji: "🌊",
    gradient: "linear-gradient(135deg, #0284c7, #2dd4bf)",
    time: "सुबह 5:30 AM – 9:00 AM",
    fee: "Free Entry",
    rule: "घाट के दृश्यों की फोटोग्राफी की जा सकती है।",
    shortDesc: "गंगा, यमुना, सरस्वती, किरण और धूतपापा—पांच नदियों के अदृश्य संगम की मान्यता वाला पावन घाट।",
    fullDesc: "पंचगंगा घाट के ठीक ऊपर प्रसिद्ध बिंदु माधव मंदिर स्थित है। कार्तिक मास में यहां हजारा दीपस्तंभ जलाए जाते हैं।",
    tip: "सीढ़ियां चढ़कर ऊपर स्थित बिंदु माधव मंदिर के दर्शन अवश्य करें।"
  },
  {
    id: "kedar-ghat",
    name: "6. केदार घाट (Kedar Ghat)",
    category: "ghats",
    mustVisit: true,
    deity: "प्रसिद्ध: केदारेश्वर महादेव मंदिर",
    location: "दक्षिणी मध्य घाट क्षेत्र, वाराणसी",
    lat: 25.2994,
    lng: 83.0078,
    emoji: "🛕",
    gradient: "linear-gradient(135deg, #dc2626, #f8fafc)",
    time: "सुबह 5:30 AM – 10:00 AM",
    fee: "Free Entry",
    rule: "घाट पर फोटोग्राफी की अनुमति है।",
    shortDesc: "लाल और सफेद धारियों वाली सीढ़ियों व केदारेश्वर महादेव मंदिर के कारण दक्षिण भारतीय श्रद्धालुओं में अत्यंत लोकप्रिय।",
    fullDesc: "केदार घाट काशी के सबसे स्वच्छ और शांत घाटों में से एक है, जहां केदारेश्वर महादेव का प्राचीन मंदिर स्थित है।",
    tip: "सुबह-सुबह यहां पारंपरिक दक्षिण भारतीय पूजा-अर्चना का शांत वातावरण देखने को मिलता है।"
  },
  {
    id: "tulsi-ghat",
    name: "7. तुलसी घाट (Tulsi Ghat)",
    category: "ghats",
    mustVisit: false,
    deity: "प्रसिद्ध: गोस्वामी तुलसीदास से संबंध",
    location: "अस्सी घाट के उत्तर में, भदैनी",
    lat: 25.2903,
    lng: 83.0069,
    emoji: "📜",
    gradient: "linear-gradient(135deg, #d97706, #fde047)",
    time: "सुबह व शाम",
    fee: "Free Entry",
    rule: "सांस्कृतिक आयोजनों व घाट की फोटोग्राफी अनुमत।",
    shortDesc: "गोस्वामी तुलसीदास जी की कर्मस्थली, जहां उन्होंने श्रीरामचरितमानस के कुछ अंश लिखे और रामलीला की शुरुआत की।",
    fullDesc: "तुलसी घाट पर गोस्वामी तुलसीदास जी का निवास स्थान, उनकी चरण पादुकाएं और हनुमान मंदिर स्थित हैं। यहां का प्रसिद्ध नाग नथैया उत्सव भी होता है।",
    tip: "अस्सी घाट से मात्र 5 मिनट पैदल उत्तर की ओर चलकर तुलसी घाट पहुंचा जा सकता है।"
  },
  {
    id: "chet-singh-ghat",
    name: "8. चेत सिंह घाट (Chet Singh Ghat)",
    category: "ghats",
    mustVisit: false,
    deity: "प्रसिद्ध: ऐतिहासिक चेत सिंह किला (1781 का संघर्ष)",
    location: "शिवाला क्षेत्र, वाराणसी",
    lat: 25.2952,
    lng: 83.0071,
    emoji: "🏰",
    gradient: "linear-gradient(135deg, #78350f, #d97706)",
    time: "सुबह 6:00 AM – 6:00 PM",
    fee: "Free Entry",
    rule: "ऐतिहासिक किले की बाहरी दीवारों की फोटोग्राफी अनुमत।",
    shortDesc: "1781 में काशी नरेश महाराजा चेत सिंह और वॉरेन हेस्टिंग्स की सेना के बीच हुए ऐतिहासिक संघर्ष का साक्षी किला-घाट।",
    fullDesc: "नदी किनारे ऊंची प्राचीर वाला चेत सिंह किला काशी के गौरवशाली इतिहास और वीरता का प्रतीक है।",
    tip: "नदी में नाव की सवारी करते समय इस किले का सबसे भव्य दृश्य दिखाई देता है।"
  },
  {
    id: "darbhanga-ghat",
    name: "9. दरभंगा घाट (Darbhanga Ghat)",
    category: "ghats",
    mustVisit: true,
    deity: "प्रसिद्ध: शाही महल जैसी वास्तुकला",
    location: "मुंशी घाट और दशाश्वमेध घाट के पास",
    lat: 25.3052,
    lng: 83.0094,
    emoji: "👑",
    gradient: "linear-gradient(135deg, #b45309, #fef08a)",
    time: "सुबह व शाम (फोटोग्राफी के लिए लोकप्रिय)",
    fee: "Free Entry",
    rule: "बाहरी घाट व शाही महल वास्तुकला फोटोग्राफी के लिए अत्यंत लोकप्रिय।",
    shortDesc: "दरभंगा के शाही परिवार द्वारा निर्मित भव्य बलुआ पत्थर के महल (बृजरामा पैलेस) के लिए प्रसिद्ध घाट।",
    fullDesc: "अपनी भव्य स्तंभों वाली शाही महल वास्तुकला के कारण दरभंगा घाट फोटोग्राफरों और व्लॉगर्स का पसंदीदा स्थान है।",
    tip: "सुबह की सुनहरी धूप में नाव से दरभंगा घाट की शानदार तस्वीरें आती हैं।"
  },
  {
    id: "man-mandir-ghat",
    name: "10. मान मंदिर घाट (Man Mandir Ghat)",
    category: "ghats",
    mustVisit: true,
    deity: "प्रसिद्ध: ऐतिहासिक महल और वेधशाला (जंतर-मंतर)",
    location: "दशाश्वमेध घाट के ठीक उत्तर में",
    lat: 25.3084,
    lng: 83.0108,
    emoji: "🔭",
    gradient: "linear-gradient(135deg, #1d4ed8, #38bdf8)",
    time: "9:00 AM – 5:00 PM (वेधशाला)",
    fee: "₹25 (वेधशाला प्रवेश)",
    rule: "छत पर स्थित खगोलीय वेधशाला से गंगा का अद्भुत दृश्य दिखता है।",
    shortDesc: "आमेर के महाराजा मान सिंह द्वारा निर्मित महल और सवाई जय सिंह द्वारा स्थापित ऐतिहासिक जंतर-मंतर वेधशाला।",
    fullDesc: "यहां राजस्थानी झरोखों वाला ऐतिहासिक महल और 18वीं सदी के विशाल खगोलीय यंत्र (जंतर-मंतर) स्थित हैं।",
    tip: "जंतर-मंतर की छत से पूरे अर्धचंद्राकार घाटों का विहंगम दृश्य देखें।"
  },
  {
    id: "scindia-ghat",
    name: "11. सिंधिया घाट (Scindia Ghat)",
    category: "ghats",
    mustVisit: true,
    deity: "प्रसिद्ध: झुका हुआ और आंशिक रूप से डूबा शिव मंदिर",
    location: "मणिकर्णिका घाट के उत्तर में",
    lat: 25.3122,
    lng: 83.0141,
    emoji: "⛩️",
    gradient: "linear-gradient(135deg, #0f766e, #f59e0b)",
    time: "सुबह व शाम",
    fee: "Free Entry",
    rule: "रत्नेश्वर महादेव (झुके हुए मंदिर) की फोटोग्राफी के लिए प्रसिद्ध।",
    shortDesc: "नदी किनारे 9 डिग्री झुके हुए रत्नेश्वर महादेव मंदिर और अग्नि देव की जन्मस्थली के रूप में प्रसिद्ध घाट।",
    fullDesc: "सिंधिया घाट के किनारे आंशिक रूप से जलमग्न और झुका हुआ रत्नेश्वर महादेव मंदिर वास्तुकला का अनूठा आश्चर्य है।",
    tip: "घाट की संकरी गलियों से ऊपर संकठा देवी मंदिर भी जाया जा सकता है।"
  },
  {
    id: "lalita-ghat",
    name: "12. ललिता घाट (Lalita Ghat)",
    category: "ghats",
    mustVisit: true,
    deity: "प्रसिद्ध: नेपाली मंदिर (नेपाल शैली की वास्तुकला)",
    location: "काशी विश्वनाथ कॉरिडोर नदी द्वार",
    lat: 25.3097,
    lng: 83.0117,
    emoji: "🏯",
    gradient: "linear-gradient(135deg, #92400e, #f59e0b)",
    time: "सुबह 5:30 AM – 9:00 PM",
    fee: "Free Entry",
    rule: "नेपाली मंदिर और कॉरिडोर प्रवेश द्वार का प्रमुख केंद्र।",
    shortDesc: "नेपाल शैली की काष्ठ वास्तुकला वाले नेपाली मंदिर (कठवाला मंदिर) और विश्वनाथ कॉरिडोर से जुड़ा प्रमुख घाट।",
    fullDesc: "ललिता घाट से सीधे श्री काशी विश्वनाथ धाम कॉरिडोर में प्रवेश किया जा सकता है। यहीं प्रसिद्ध नेपाली मंदिर भी स्थित है।",
    tip: "गंगा स्नान के बाद सीधे ललिता घाट मार्ग से बाबा विश्वनाथ के दर्शन हेतु जाया जा सकता है।"
  },
  {
    id: "namo-ghat",
    name: "13. नमो घाट (Namo Ghat)",
    category: "ghats",
    mustVisit: true,
    deity: "प्रसिद्ध: आधुनिक डिजाइन और नमस्ते हाथ की विशाल मूर्तियां",
    location: "राजघाट / मालवीय पुल के पास, उत्तरी वाराणसी",
    lat: 25.3292,
    lng: 83.0285,
    emoji: "🙏",
    gradient: "linear-gradient(135deg, #ea580c, #fbbf24)",
    time: "सुबह 5:00 AM – रात 10:00 PM",
    fee: "Free Entry",
    rule: "फोटोग्राफी, व्लॉगिंग और परिवार के साथ भ्रमण के लिए सर्वश्रेष्ठ।",
    shortDesc: "आधुनिक सुविधाओं, ओपन थिएटर और नमस्ते मुद्रा में बनी विशाल मूर्तियों वाला वाराणसी का नवीनतम मॉडल घाट।",
    fullDesc: "नमो घाट वाराणसी का पहला ऐसा घाट है जहां सीधे वाहन पार्किंग की सुविधा उपलब्ध है। यहां सूर्य नमस्कार की विशाल मूर्तियां आकर्षण का केंद्र हैं।",
    tip: "शाम के समय रोशनी में नहाई नमस्ते मूर्तियों के साथ फोटोग्राफी के लिए जरूर जाएं।"
  },
  {
    id: "raj-ghat",
    name: "14. राज घाट (Raj Ghat)",
    category: "ghats",
    mustVisit: false,
    deity: "प्रसिद्ध: उत्तरी वाराणसी का ऐतिहासिक नदी किनारा",
    location: "मालवीय पुल (Dufferin Bridge) के पास",
    lat: 25.3274,
    lng: 83.0268,
    emoji: "🌉",
    gradient: "linear-gradient(135deg, #0369a1, #64748b)",
    time: "सुबह 5:30 AM – 8:00 PM",
    fee: "Free Entry",
    rule: "फोटोग्राफी अनुमत।",
    shortDesc: "मालवीय पुल के समीप स्थित ऐतिहासिक घाट, जहां प्राचीन काशी के पुरातात्विक अवशेष भी मिले हैं।",
    fullDesc: "राज घाट उत्तरी छोर का प्रमुख ऐतिहासिक घाट है जहां से नावों का संचालन और संत रविदास स्मारक स्थल समीप है।",
    tip: "नमो घाट और राज घाट एक-दूसरे से जुड़े हुए हैं।"
  },
  {
    id: "prayag-ghat",
    name: "15. प्रयाग घाट (Prayag Ghat)",
    category: "ghats",
    mustVisit: false,
    deity: "प्रसिद्ध: धार्मिक स्नान और पूजा",
    location: "दशाश्वमेध घाट के ठीक बगल में",
    lat: 25.3072,
    lng: 83.0101,
    emoji: "💦",
    gradient: "linear-gradient(135deg, #0284c7, #38bdf8)",
    time: "सुबह 5:00 AM – 8:00 PM",
    fee: "Free Entry",
    rule: "सामान्य घाट नियम लागू।",
    shortDesc: "दशाश्वमेध घाट के पास स्थित पावन घाट, जहां स्नान करने से प्रयागराज संगम स्नान के समान पुण्य की मान्यता है।",
    fullDesc: "प्रयाग से दूर रहने वाले श्रद्धालु विशेष पर्वों पर प्रयाग घाट पर स्नान और पिंडदान/पूजा करते हैं।",
    tip: "दशाश्वमेध घाट आरती के समय यह घाट भी श्रद्धालुओं से भरा रहता है।"
  },
  {
    id: "rana-mahal-ghat",
    name: "16. राणा महल घाट (Rana Mahal Ghat)",
    category: "ghats",
    mustVisit: false,
    deity: "प्रसिद्ध: उदयपुर के राणा द्वारा निर्मित राजस्थानी महल घाट",
    location: "मुंशी घाट और चौसट्ठी घाट के बीच",
    lat: 25.3041,
    lng: 83.0089,
    emoji: "🏛️",
    gradient: "linear-gradient(135deg, #b45309, #fcd34d)",
    time: "सुबह व शाम",
    fee: "Free Entry",
    rule: "फोटोग्राफी अनुमत।",
    shortDesc: "मेवाड़ (उदयपुर) के महाराणा द्वारा निर्मित राजस्थानी शैली के सुंदर महल और सीढ़ियों वाला घाट।",
    fullDesc: "17वीं शताब्दी में निर्मित यह घाट राजस्थानी स्थापत्य कला और शांत वातावरण के लिए जाना जाता है।",
    tip: "घाट पर चलते हुए मुंशी घाट से केदार घाट के बीच पड़ता है।"
  },
  {
    id: "munshi-ghat",
    name: "17. मुंशी घाट (Munshi Ghat)",
    category: "ghats",
    mustVisit: false,
    deity: "प्रसिद्ध: नागपुर के दीवान श्रीधर नारायण मुंशी द्वारा निर्मित",
    location: "दरभंगा घाट के ठीक दक्षिण में",
    lat: 25.3048,
    lng: 83.0092,
    emoji: "🏰",
    gradient: "linear-gradient(135deg, #d97706, #fbbf24)",
    time: "सुबह व शाम",
    fee: "Free Entry",
    rule: "फोटोग्राफी के लिए सुंदर पृष्ठभूमि।",
    shortDesc: "दरभंगा घाट से सटा ऐतिहासिक और कलात्मक घाट, जो अपनी भव्य बलुआ पत्थर की इमारत के लिए प्रसिद्ध है।",
    fullDesc: "1812 में नागपुर रियासत के वित्त मंत्री श्रीधर नारायण मुंशी द्वारा बनवाया गया यह घाट काशी के सबसे सुंदर घाटों में गिना जाता है।",
    tip: "दरभंगा घाट और मुंशी घाट की संयुक्त वास्तुकला नाव से बेहद आकर्षक दिखती है।"
  },
  {
    id: "ahilyabai-ghat",
    name: "18. अहिल्याबाई घाट (Ahilyabai Ghat)",
    category: "ghats",
    mustVisit: false,
    deity: "प्रसिद्ध: महारानी अहिल्याबाई होल्कर द्वारा निर्मित",
    location: "दशाश्वमेध घाट और मुंशी घाट के बीच",
    lat: 25.3063,
    lng: 83.0098,
    emoji: "🪔",
    gradient: "linear-gradient(135deg, #ea580c, #fed7aa)",
    time: "सुबह व शाम",
    fee: "Free Entry",
    rule: "फोटोग्राफी अनुमत।",
    shortDesc: "इंदौर की पुण्यश्लोक महारानी अहिल्याबाई होल्कर के नाम पर प्रसिद्ध ऐतिहासिक घाट।",
    fullDesc: "काशी विश्वनाथ मंदिर का जीर्णोद्धार कराने वाली महारानी अहिल्याबाई होल्कर ने इस घाट का निर्माण कराया था।",
    tip: "दशाश्वमेध घाट से दक्षिण की ओर 2 मिनट चलने पर यह घाट आता है।"
  },
  {
    id: "narad-ghat",
    name: "19. नारद घाट (Narad Ghat)",
    category: "ghats",
    mustVisit: false,
    deity: "प्रसिद्ध: देवर्षि नारद से संबंधित पौराणिक घाट",
    location: "चौसट्ठी घाट और पांडे घाट के बीच",
    lat: 25.3025,
    lng: 83.0085,
    emoji: "🎶",
    gradient: "linear-gradient(135deg, #0d9488, #5eead4)",
    time: "सुबह व शाम",
    fee: "Free Entry",
    rule: "सामान्य घाट नियम।",
    shortDesc: "पौराणिक मान्यता के अनुसार देवर्षि नारद द्वारा स्थापित नारदेश्वर शिवलिंग वाला शांत घाट।",
    fullDesc: "पहले इसे कुवाई घाट कहा जाता था; बाद में यहां नारदेश्वर महादेव मंदिर के कारण यह नारद घाट के नाम से प्रसिद्ध हुआ।",
    tip: "सुबह की सैर के लिए यह एक शांत और रमणीय घाट है।"
  },
  {
    id: "chausathi-ghat",
    name: "20. चौसट्ठी घाट (Chausathi Ghat)",
    category: "ghats",
    mustVisit: false,
    deity: "प्रसिद्ध: चौसठ योगिनी मंदिर और होली उत्सव",
    location: "राणा महल घाट के दक्षिण में",
    lat: 25.3033,
    lng: 83.0087,
    emoji: "🌺",
    gradient: "linear-gradient(135deg, #be185d, #f472b6)",
    time: "सुबह व शाम",
    fee: "Free Entry",
    rule: "फोटोग्राफी अनुमत।",
    shortDesc: "प्राचीन चौसठ योगिनी देवी मंदिर और चैत्र मास के प्रसिद्ध गुलाल होली उत्सव के लिए जाना जाने वाला घाट।",
    fullDesc: "इस घाट की सीढ़ियों के ऊपर प्रसिद्ध चौसठ योगिनी मंदिर है, जहां विशेष रूप से होली के बाद श्रद्धालुओं की भारी भीड़ उमड़ती है।",
    tip: "घाट के ऊपर स्थित चौसठ योगिनी मंदिर के दर्शन अवश्य करें।"
  },
  {
    id: "janki-ghat",
    name: "21. जानकी घाट (Janki Ghat)",
    category: "ghats",
    mustVisit: false,
    deity: "प्रसिद्ध: सुरसंड की महारानी द्वारा निर्मित शांत घाट",
    location: "तुलसी घाट और आनंदमयी घाट के पास",
    lat: 25.2918,
    lng: 83.0070,
    emoji: "🌿",
    gradient: "linear-gradient(135deg, #059669, #6ee7b7)",
    time: "सुबह व शाम",
    fee: "Free Entry",
    rule: "फोटोग्राफी अनुमत।",
    shortDesc: "बिहार के सुरसंड की महारानी जानकी कुंवर द्वारा निर्मित स्वच्छ और शांत आध्यात्मिक घाट।",
    fullDesc: "1870 में निर्मित इस घाट पर चार सुंदर शिव मंदिर स्थित हैं और यह ध्यान व प्रातः भ्रमण के लिए जाना जाता है।",
    tip: "तुलसी घाट के समीप स्थित शांत वातावरण का आनंद लें।"
  },
  {
    id: "jain-ghat",
    name: "22. जैन घाट (Jain Ghat)",
    category: "ghats",
    mustVisit: false,
    deity: "प्रसिद्ध: जैन तीर्थंकर सुपार्श्वनाथ जी की जन्मस्थली क्षेत्र",
    location: "भदैनी क्षेत्र, अस्सी और हरिश्चंद्र घाट के बीच",
    lat: 25.2935,
    lng: 83.0070,
    emoji: "☸️",
    gradient: "linear-gradient(135deg, #d97706, #fef3c7)",
    time: "सुबह 6:00 AM – 7:00 PM",
    fee: "Free Entry",
    rule: "शांत और स्वच्छ धार्मिक परिवेश बनाए रखें।",
    shortDesc: "सातवें जैन तीर्थंकर भगवान सुपार्श्वनाथ की जन्मस्थली भदैनी के समीप स्थित पावन घाट।",
    fullDesc: "जैन धर्मावलंबियों के लिए यह घाट अत्यंत पवित्र है। घाट के ठीक ऊपर भव्य जैन मंदिर स्थित हैं।",
    tip: "घाट के ऊपर स्थित प्राचीन जैन मंदिरों के दर्शन भी करें।"
  },
  {
    id: "anandmayi-ghat",
    name: "23. आनंदमयी घाट (Anandmayi Ghat)",
    category: "ghats",
    mustVisit: false,
    deity: "प्रसिद्ध: मां आनंदमयी आश्रम से जुड़ा शांत घाट",
    location: "भदैनी / जानकी घाट के पास",
    lat: 25.2926,
    lng: 83.0070,
    emoji: "🧘",
    gradient: "linear-gradient(135deg, #0284c7, #bae6fd)",
    time: "सुबह 6:00 AM – 7:00 PM",
    fee: "Free Entry",
    rule: "ध्यान और शांतिपूर्ण वातावरण।",
    shortDesc: "प्रसिद्ध आध्यात्मिक संत श्री मां आनंदमयी आश्रम के समीप स्थित स्वच्छ और शांत घाट।",
    fullDesc: "यह घाट साधना, योग और शांतिपूर्ण गंगा दर्शन के लिए पर्यटकों और साधकों के बीच लोकप्रिय है।",
    tip: "अस्सी घाट से पैदल उत्तर की ओर 10 मिनट की दूरी पर है।"
  },
  {
    id: "trilochan-ghat",
    name: "24. त्रिलोचन घाट (Trilochan Ghat)",
    category: "ghats",
    mustVisit: false,
    deity: "प्रसिद्ध: प्राचीन त्रिलोचन महादेव मंदिर और पिलपिला तीर्थ",
    location: "मच्छोदरी / उत्तरी घाट क्षेत्र",
    lat: 25.3235,
    lng: 83.0205,
    emoji: "🔱",
    gradient: "linear-gradient(135deg, #4338ca, #93c5fd)",
    time: "सुबह 5:30 AM – 8:00 PM",
    fee: "Free Entry",
    rule: "फोटोग्राफी अनुमत।",
    shortDesc: "काशी के सबसे प्राचीन घाटों में से एक, जिसके समीप प्रसिद्ध त्रिलोचन महादेव मंदिर स्थित है।",
    fullDesc: "स्कंद पुराण के काशी खंड में वर्णित पिलपिला तीर्थ इसी त्रिलोचन घाट पर स्थित है, जहां स्नान का विशेष महत्व है।",
    tip: "सुबह नाव या पैदल मार्ग से त्रिलोचन महादेव मंदिर के साथ दर्शन करें।"
  },
  {
    id: "adi-keshav-ghat",
    name: "25. आदि केशव घाट (Adi Keshav Ghat)",
    category: "ghats",
    mustVisit: true,
    deity: "प्रसिद्ध: गंगा और वरुणा नदी का पावन संगम (काशी का आदि तीर्थ)",
    location: "राजघाट से आगे, वरुणा संगम, उत्तरी वाराणसी",
    lat: 25.3345,
    lng: 83.0352,
    emoji: "🌊",
    gradient: "linear-gradient(135deg, #0f766e, #34d399)",
    time: "सुबह 6:00 AM – 6:30 PM",
    fee: "Free Entry",
    rule: "प्राकृतिक व आध्यात्मिक फोटोग्राफी के लिए अद्भुत स्थान।",
    shortDesc: "गंगा और वरुणा के संगम पर स्थित काशी का सबसे प्राचीन पौराणिक घाट व आदि केशव विष्णु मंदिर।",
    fullDesc: "पौराणिक मान्यताओं के अनुसार भगवान विष्णु ने काशी में सर्वप्रथम यहीं अपने चरण रखे थे। यहां गंगा और वरुणा नदी का शांत संगम होता है।",
    tip: "पंचक्रोशी यात्रा का समापन इसी पावन आदि केशव घाट पर होता है।"
  },

  {
    id: "bhadaini-ghat",
    name: "26. भदैनी घाट (Bhadaini Ghat)",
    category: "ghats",
    mustVisit: false,
    deity: "प्रसिद्ध: स्थानीय धार्मिक गतिविधियां और नदी किनारे के सुंदर दृश्य",
    location: "अस्सी घाट के पास, भदैनी, वाराणसी",
    lat: 25.2911,
    lng: 83.0069,
    emoji: "🌅",
    gradient: "linear-gradient(135deg, #ea580c, #fde047)",
    time: "सुबह 5:30 AM – 8:00 PM",
    fee: "Free Entry",
    rule: "फोटोग्राफी और सुबह की सैर के लिए शांत घाट।",
    shortDesc: "अस्सी घाट के पास स्थित प्राचीन गंगा घाट, जो स्थानीय धार्मिक गतिविधियों, सूर्योदय और नदी किनारे के शांत दृश्यों के लिए जाना जाता है।",
    fullDesc: "अस्सी और तुलसी घाट के समीप स्थित भदैनी घाट अपने स्वच्छ जल प्रवाह, प्राचीन सूर्य मंदिर (लोलार्क कुंड क्षेत्र) और शांत प्रातःकालीन वातावरण के लिए प्रसिद्ध है।",
    tip: "अस्सी घाट से पैदल उत्तर की ओर 5 मिनट चलकर भदैनी घाट पहुंचा जा सकता है।"
  },
  {
    id: "prabhu-ghat",
    name: "27. प्रभु घाट (Prabhu Ghat)",
    category: "ghats",
    mustVisit: false,
    deity: "प्रसिद्ध: शांत वातावरण और गंगा के सुंदर दृश्य",
    location: "दक्षिणी घाट क्षेत्र (निषादराज घाट व चेत सिंह घाट के पास)",
    lat: 25.2943,
    lng: 83.0070,
    emoji: "🌊",
    gradient: "linear-gradient(135deg, #0284c7, #34d399)",
    time: "सुबह 5:30 AM – 8:00 PM",
    fee: "Free Entry",
    rule: "फोटोग्राफी व ध्यान के लिए उपयुक्त।",
    shortDesc: "वाराणसी के दक्षिणी घाट क्षेत्र में स्थित, शांत वातावरण और गंगा के मनमोहक दृश्यों के लिए जाना जाता है।",
    fullDesc: "भीड़भाड़ से दूर दक्षिणी घाट श्रृंखला में स्थित प्रभु घाट ध्यान, योग और सूर्योदय के समय गंगा के शांत प्रवाह को निहारने के लिए आदर्श स्थल है।",
    tip: "दक्षिणी घाटों (अस्सी से केदार घाट) की पैदल यात्रा के दौरान यहां अवश्य रुकें।"
  },

  // ==========================================
  // HERITAGE & SARNATH
  // ==========================================
  {
    id: "sarnath",
    name: "Sarnath & Dhamek Stupa",
    category: "heritage",
    mustVisit: true,
    deity: "Buddhist Heritage Site",
    location: "Sarnath (~10 km North-East of Varanasi)",
    lat: 25.3811,
    lng: 83.0214,
    emoji: "☸️",
    gradient: "linear-gradient(135deg, #059669, #a3e635)",
    time: "8:00 AM – 5:00 PM (Museum closed Fridays)",
    fee: "₹25 (Indians) / ₹300 (Foreigners)",
    rule: "Photography allowed in ruins; no cameras inside Archaeological Museum.",
    shortDesc: "Where Gautama Buddha delivered his first sermon after attaining enlightenment.",
    fullDesc: "Located 10 km northeast of Varanasi, Sarnath houses the monumental Dhamek Stupa, Ashokan Pillar remains, Mulagandha Kuti Vihar, and tranquil monastic gardens.",
    tip: "Visit Sarnath in the afternoon before heading further up the road to Swarved Mahamandir."
  },
  {
    id: "ramnagar",
    name: "Ramnagar Fort & Museum",
    category: "heritage",
    mustVisit: false,
    deity: "Royal Heritage of Kashi Naresh",
    location: "Eastern Bank of Ganga, Ramnagar",
    lat: 25.2711,
    lng: 83.0252,
    emoji: "🏰",
    gradient: "linear-gradient(135deg, #7c3aed, #ec4899)",
    time: "10:00 AM – 5:00 PM",
    fee: "₹20 (Indians) / ₹150 (Foreigners)",
    rule: "Outdoor courtyard filming allowed; museum gallery restricted.",
    shortDesc: "18th-century sandstone fort on the eastern bank of the Ganga showcasing royal vintage cars & armor.",
    fullDesc: "Built in 1750 by Kashi Naresh Raja Balwant Singh, the fort overlooks the Ganges and displays vintage American cars, palanquins, astronomical clocks, and royal manuscripts.",
    tip: "Try the famous thick Ramnagar Lassi right outside the main fort gate, then visit Ramnagar Durga Temple nearby."
  },
  {
    id: "chaukhandi-stupa",
    name: "Chaukhandi Stupa",
    category: "heritage",
    mustVisit: true,
    deity: "Ancient Buddhist Monument (ASI Protected)",
    location: "Sarnath Road, Sarnath, Varanasi",
    lat: 25.3746,
    lng: 83.0235,
    emoji: "🧱",
    gradient: "linear-gradient(135deg, #b45309, #f59e0b)",
    time: "6:00 AM – 6:00 PM",
    fee: "₹25 (Indians) / ₹300 (Foreigners)",
    rule: "Outdoor garden & monument photography allowed.",
    shortDesc: "Lofty brick Buddhist stupa crowned with an octagonal Mughal tower, marking where Lord Buddha met his first disciples.",
    fullDesc: "Originally built as a terraced temple during the Gupta period (4th–6th century) and later topped with an octagonal brick tower by Govardhan (son of Raja Todar Mal) to commemorate Emperor Humayun's visit.",
    tip: "Located just 800m before Dhamek Stupa on the main Sarnath road—stop here first when entering Sarnath."
  },
  {
    id: "man-mahal-observatory",
    name: "Man Mahal & Jantar Mantar Observatory",
    category: "heritage",
    mustVisit: true,
    deity: "17th-Century Rajput Palace & Astronomical Observatory",
    location: "Man Mandir Ghat, Near Dashashwamedh",
    lat: 25.3084,
    lng: 83.0108,
    emoji: "🔭",
    gradient: "linear-gradient(135deg, #1d4ed8, #38bdf8)",
    time: "9:00 AM – 5:00 PM",
    fee: "₹25 (Indians) / ₹300 (Foreigners)",
    rule: "Panoramic rooftop photography of Ganga ghats permitted.",
    shortDesc: "Historic riverside palace built by Raja Man Singh of Amer with rooftop astronomical instruments added by Sawai Jai Singh II.",
    fullDesc: "Built around 1600 AD with ornate Rajasthani jharokhas overlooking the Ganga, its terrace houses massive masonry astronomical instruments (Samrat Yantra, Nadivalaya Yantra) built in 1737.",
    tip: "Visit the terrace in the late afternoon for one of the best elevated views of Varanasi's ghats."
  },
  {
    id: "bharat-kala-bhavan",
    name: "Bharat Kala Bhavan Museum (BHU)",
    category: "heritage",
    mustVisit: true,
    deity: "Art & Archaeological Museum (BHU)",
    location: "Banaras Hindu University (BHU) Campus",
    lat: 25.2698,
    lng: 82.9936,
    emoji: "🏺",
    gradient: "linear-gradient(135deg, #9333ea, #f43f5e)",
    time: "10:30 AM – 4:30 PM (Closed Sundays & Univ. Holidays)",
    fee: "₹20 (Indians) / ₹250 (Foreigners)",
    rule: "Check at ticket counter for gallery camera pass.",
    shortDesc: "Premier university museum housing rare miniature paintings, Buddhist sculptures, ancient coins, and Banarasi textiles.",
    fullDesc: "Founded in 1920 with Rabindranath Tagore as its first chairman, Bharat Kala Bhavan preserves over 100,000 artifacts including Mughal & Pahari miniatures, terracotta, and Kashi heritage.",
    tip: "Combine with New Vishwanath Temple (BHU) located just 400m away inside the campus."
  },
  {
    id: "chunar-fort",
    name: "Chunar Fort (चुनार का किला)",
    category: "heritage",
    mustVisit: true,
    deity: "Historic Riverside Fortress (Ganga Bank)",
    location: "Chunar, Mirzapur–Varanasi Road (~38 km from Varanasi)",
    lat: 25.1257,
    lng: 82.8781,
    emoji: "🏯",
    gradient: "linear-gradient(135deg, #78350f, #ea580c)",
    time: "8:00 AM – 5:30 PM",
    fee: "₹25 – ₹50 (Nominal Entry)",
    rule: "Great scenic river-bend views for photography and travel vlogs.",
    shortDesc: "Majestic rocky fort perched on a bend of the River Ganga, associated with Maharaja Vikramaditya, Sher Shah Suri & Chandrakanta.",
    fullDesc: "Located ~38 km southwest of Varanasi on a rocky spur of the Vindhya range overlooking the Ganga, Chunar Fort features Sonwa Mandap, ancient dungeons, British cemetery, and dramatic river views.",
    tip: "Ideal for a half-day road trip from Varanasi; stop for Chunar's famous red clay pottery on the way."
  }
];

// Data: Travel Vlogs
const defaultVlogs = [
  {
    title: "Complete Kashi Temple Walk: Vishwanath, Annapurna, Vishalakshi & Kalratri",
    creator: "Aarav Explores",
    location: "Kashi Vishwanath & Annapurna",
    note: "Best started at 6:00 AM. Keep phones in Gate 4 lockers before entering the main temple zone.",
    link: "https://www.youtube.com/results?search_query=kashi+vishwanath+annapurna+vishalakshi+vlog"
  },
  {
    title: "All 25 Ghats Boat Ride: Assi Ghat to Namo & Adi Keshav Sangam",
    creator: "Kashi Trails",
    location: "Dashashwamedh Ghat",
    note: "Morning sunrise boat covers all ghats from Assi, Tulsi, Kedar, Darbhanga, Manikarnika up to Namo Ghat.",
    link: "https://www.youtube.com/results?search_query=varanasi+all+ghats+boat+ride+vlog"
  },
  {
    title: "Swarved Mahamandir & Markandey Mahadev Kaithi Highway Trip",
    creator: "TasteOfKashi",
    location: "Swarved Mahamandir (Umaraha)",
    note: "Golden hour at Swarved Mahamandir is unbeatable, followed by evening aarti at Markandey Mahadev Sangam.",
    link: "https://www.youtube.com/results?search_query=swarved+mahamandir+markandey+mahadev+varanasi+vlog"
  }
];

// Data: Banarasi Food Culture (Complete 30 Iconic Banarasi Delicacies - No Duplicates)
const foodData = [
  {
    id: "chaat",
    name: "1. बनारसी टमाटर चाट (Banarasi Tamatar Chaat)",
    spot: "Kashi Chat Bhandar (Godowlia) / Deena Chaat Bhandar",
    time: "Evening (4 PM – 9 PM)",
    desc: "मसालेदार टमाटर, उबले आलू, देसी घी, नमकपारा और खट्टी-मीठी चटनी के साथ कुल्हड़ में परोसी जाने वाली काशी की सबसे प्रसिद्ध चाट।"
  },
  {
    id: "kachori",
    name: "2. कचौड़ी-सब्जी (Kachori Sabzi)",
    spot: "Kachori Gali / Ram Bhandar (Thatheri Bazar)",
    time: "Breakfast (7 AM – 11 AM)",
    desc: "दाल भरी खस्ता कचौड़ी के साथ आलू-कद्दू की मसालेदार रसेदार सब्जी—बनारस का पारंपरिक सुबह का नाश्ता।"
  },
  {
    id: "chura-matar",
    name: "3. चूड़ा मटर (Chura Matar)",
    spot: "Gopala Ji / Chowk & Assi Tea Stalls",
    time: "Morning / Evening Snack (Winter Special)",
    desc: "देसी घी, हरी मटर, काजू, किशमिश और हल्के गरम मसालों के साथ भुना हुआ पोहा (चूड़ा मटर)।"
  },
  {
    id: "baati",
    name: "4. बाटी-चोखा (Baati Chokha)",
    spot: "Baati Chokha Restaurant (Teliyabagh) / Lanka",
    time: "Lunch / Dinner",
    desc: "अंगीठी पर सिंकी सत्तू भरी देसी घी में डूबी बाटी, साथ में भुने बैंगन, टमाटर और आलू का चटपटा चोखा।"
  },
  {
    id: "golgappe",
    name: "5. गोलगप्पे / पानी पूरी (Banarasi Golgappe)",
    spot: "Godowlia / Lanka / Rathyatra",
    time: "Evening (4 PM – 9 PM)",
    desc: "कुरकुरी सूजी व आटे की पूरियां, तीखे पुदीना-इमली जलजीरा और मसालेदार मटर-आलू के साथ।"
  },
  {
    id: "banarasi-chaat",
    name: "6. बनारसी चाट (Banarasi Mix Chaat)",
    spot: "Deena Chaat Bhandar (Luxa) / Kashi Chat Bhandar",
    time: "Evening (4 PM – 9:30 PM)",
    desc: "दही, सोंठ, हरी चटनी, भुने जीरे और कुरकुरी पापड़ी से सजी पारंपरिक बनारसी चाट।"
  },
  {
    id: "dahi-bada",
    name: "7. दही बड़ा (Dahi Bada)",
    spot: "Chowk / Godowlia / Bhelupur",
    time: "Afternoon / Evening",
    desc: "मुलायम उड़द दाल के वड़े, गाढ़े मीठे-नमकीन दही, इमली की चटनी और भुने मसालों के साथ।"
  },
  {
    id: "samosa",
    name: "8. बनारसी समोसा (Banarasi Samosa)",
    spot: "Ram Bhandar / Lanka / Assi Crossing",
    time: "Morning & Evening Tea Time",
    desc: "खस्ता परत और मसालेदार आलू-मटर व काजू-किशमिश की भरावन वाला गरमागरम बनारसी समोसा।"
  },
  {
    id: "aloo-tikki",
    name: "9. आलू टिक्की (Aloo Tikki Chaat)",
    spot: "Kashi Chat Bhandar / Sigra / Lanka",
    time: "Evening",
    desc: "तवे पर कुरकुरी सिकी आलू टिक्की, छोले, दही, मीठी सोंठ और मसालों के साथ।"
  },
  {
    id: "matar-chaat",
    name: "10. मटर चाट (Matar Chaat)",
    spot: "Godowlia / Dashashwamedh Road",
    time: "Evening",
    desc: "उबले सफेद मटर को तवे पर मसालों, प्याज, टमाटर, नींबू और चटनी के साथ पकाकर बनाई गई स्वादिष्ट चाट।"
  },
  {
    id: "palak-chaat",
    name: "11. पालक चाट (Palak Patta Chaat)",
    spot: "Kashi Chat Bhandar (Godowlia) / Deena Chaat",
    time: "Evening",
    desc: "कुरकुरे तले हुए पालक के पत्तों पर ठंडा दही, मीठी-तीखी चटनी, अनार के दाने और सेव डालकर तैयार की गई अनोखी चाट।"
  },
  {
    id: "puri-sabzi",
    name: "12. बनारसी पूड़ी-सब्जी (Banarasi Puri Sabzi)",
    spot: "Chachi Ki Kachori (Lanka) / Thatheri Bazar",
    time: "Breakfast (7 AM – 11 AM)",
    desc: "फूली हुई गरमागरम पूड़ियां और हींग-जीरे के तड़के वाली चटपटी आलू-टमाटर की सब्जी।"
  },
  {
    id: "malaiyo",
    name: "13. मलइयो (Makhan Malaiyo — Winter Special)",
    spot: "Thatheri Bazar / Chowk / Neelkanth",
    time: "Winter Mornings (Nov – Feb)",
    desc: "ओस की बूंदों और केसर-इलायची से तैयार मखमली झागदार दूध की मिठाई, जो मुंह में रखते ही घुल जाती है।"
  },
  {
    id: "lal-peda",
    name: "14. बनारसी लाल पेड़ा (Banarasi Lal Peda)",
    spot: "Sankat Mochan / Kashi Vishwanath Gali / Chowk",
    time: "All Day (Prasad & Mithai)",
    desc: "धीमी आंच पर भुने हुए खोये और इलायची से बना सुर्ख भूरा-लाल पेड़ा, जो बाबा विश्वनाथ व संकट मोचन के प्रसाद में प्रसिद्ध है।"
  },
  {
    id: "launglata",
    name: "15. लौंगलता (Launglata)",
    spot: "Ram Bhandar / Rajbandhu (Kachori Gali)",
    time: "Morning & Evening",
    desc: "खोया और मेवे से भरी मैदे की परत, जिसे लौंग से बंद कर तलने के बाद केसरिया चाशनी में डुबोया जाता है।"
  },
  {
    id: "rabri",
    name: "16. रबड़ी (Banarasi Lachha Rabri)",
    spot: "Thatheri Bazar / Chowk / Godowlia",
    time: "Afternoon / Night",
    desc: "कड़ाही में दूध को घंटों औटाकर बनाई गई लच्छेदार मलाईदार रबड़ी, पिस्ता और केसर के साथ।"
  },
  {
    id: "jalebi",
    name: "17. देसी घी की जलेबी (Banarasi Jalebi)",
    spot: "Ram Bhandar / Kachori Gali / Lanka",
    time: "Morning Breakfast",
    desc: "शुद्ध देसी घी में तली कुरकुरी और रसीली गरमागरम जलेबी, जिसे अक्सर दही या कचौड़ी-सब्जी के साथ खाया जाता है।"
  },
  {
    id: "imarti",
    name: "18. इमरती (Banarasi Imarti)",
    spot: "Chowk / Thatheri Bazar / Bhelupur",
    time: "Morning / Festive",
    desc: "उड़द दाल के घोल से बनी फूल के आकार की कुरकुरी और केसरिया चाशनी में डूबी पारंपरिक मिठाई।"
  },
  {
    id: "malai-gilauri",
    name: "19. मलाई गिलौरी (Malai Gilauri)",
    spot: "Shreeji Sweets / Ksheer Sagar / Chowk",
    time: "All Day",
    desc: "दूध की पतली मलाई की परत में मेवे, मिश्री और इलायची भरकर पान की गिलौरी के आकार में बनी शाही मिठाई।"
  },
  {
    id: "kalakand",
    name: "20. कलाकंद (Banarasi Kalakand)",
    spot: "Ksheer Sagar / Madhur Milan / Chowk",
    time: "All Day",
    desc: "ताजे छेने और गाढ़े दूध से बना दानेदार, मुलायम और कम मीठा पारंपरिक कलाकंद।"
  },
  {
    id: "gulab-jamun",
    name: "21. गुलाब जामुन (Garama-Garam Gulab Jamun)",
    spot: "Chowk / Godowlia / Sigra",
    time: "Evening / Night",
    desc: "खोये से बने नरम और रसीले गरमागरम गुलाब जामुन, इलायची की खुशबू वाली चाशनी के साथ।"
  },
  {
    id: "malai-laddu",
    name: "22. मलाई लड्डू (Malai Laddu)",
    spot: "Ksheer Sagar / Rajbandhu / Bhelupur",
    time: "All Day",
    desc: "ताजी मलाई, छेना और केसर से तैयार बेहद मुलायम और मुंह में घुल जाने वाले लड्डू।"
  },
  {
    id: "thandai",
    name: "23. बनारसी ठंडाई (Banarasi Thandai)",
    spot: "Badal Thandai (Godowlia) / Mishrambu (Gyanvapi)",
    time: "Afternoon / Evening",
    desc: "बादाम, पिस्ता, खरबूजे के बीज, गुलाब की पंखुड़ियों, सौंफ और केसर को सिलबट्टे पर पीसकर बनाई गई शाही ठंडाई।"
  },
  {
    id: "kesar-doodh",
    name: "24. केसर दूध (Kesar Badam Kadhai Doodh)",
    spot: "Chowk / Godowlia / Lanka (Night Stalls)",
    time: "Night (8 PM – 11 PM)",
    desc: "कड़ाही में उबलता केसरिया दूध, मोटी मलाई की परत, बादाम और पिस्ता के साथ कुल्हड़ में।"
  },
  {
    id: "kulhad-chai",
    name: "25. कुल्हड़ वाली चाय (Kulhad Wali Chai)",
    spot: "Pappu Ki Adi (Assi) / Laxmi Chai Wale (Chowk)",
    time: "Morning & Evening Adda",
    desc: "मिट्टी के सौंधे कुल्हड़ में अदरक-इलायची वाली कड़क बनारसी चाय—बनारस की अड़ी संस्कृति की जान।"
  },
  {
    id: "lassi",
    name: "26. बनारसी लस्सी (Kulhad Rabri & Peda Lassi)",
    spot: "Blue Lassi (Kachori Gali) / Pehelwan Lassi (Lanka)",
    time: "Afternoon",
    desc: "हाथ से मथी हुई गाढ़ी दही की लस्सी, जिसके ऊपर रबड़ी, मलाई और पेड़ा सजाया जाता है।"
  },
  {
    id: "badam-milk",
    name: "27. बादाम दूध (Chilled Badam Milk)",
    spot: "Godowlia / Sigra / Lanka",
    time: "Afternoon / Evening",
    desc: "पिसे हुए बादाम, केसर और इलायची से बना ठंडा और पौष्टिक केसरिया बादाम दूध।"
  },
  {
    id: "paan",
    name: "28. बनारसी मीठा पान (Banarasi Meetha Paan)",
    spot: "Keshav Tambul Bhandar (Lanka) / Deepak Tambul (Godowlia)",
    time: "Post-Meal / Evening",
    desc: "मगही पान के पत्ते में गुलकंद, सौंफ, इलायची, नारियल और चेरी से सजा विश्वप्रसिद्ध बनारसी मीठा पान।"
  },
  {
    id: "sada-paan",
    name: "29. बनारसी सादा पान (Banarasi Sada Paan)",
    spot: "Keshav Tambul Bhandar / Chowk / Dashashwamedh",
    time: "Post-Meal",
    desc: "पारंपरिक कत्था, चूना, सुपारी और सुगंधित मसालों वाला असली बनारसी सादा पान।"
  },
  {
    id: "dum-aloo",
    name: "30. बनारसी दम आलू (Banarasi Dum Aloo)",
    spot: "Kashi Chat Bhandar / Local Banarasi Thali Restaurants",
    time: "Lunch / Dinner / Evening",
    desc: "छोटे तले हुए आलुओं को टमाटर, काजू, दही और सुगंधित बनारसी मसालों की गाढ़ी ग्रेवी में पकाकर बनाया गया व्यंजन।"
  }
];

// Data: Activities
const activitiesData = [
  {
    id: "act1",
    name: "Sunrise Boat Ride Across All 25 Famous Ghats",
    time: "morning",
    timeLabel: "🌅 Morning (5:30 AM)",
    desc: "Glide past Assi, Kedar, Darbhanga, Dashashwamedh, Manikarnika, Panchganga, and Namo Ghat."
  },
  {
    id: "act2",
    name: "Navdurga & Old Kashi Shakti Peeth Walk",
    time: "morning",
    timeLabel: "🌅 Morning (7:30 AM)",
    desc: "Walk the sacred circuit covering Kashi Vishwanath, Annapurna, Vishalakshi, Kalratri, and Kaal Bhairav."
  },
  {
    id: "act3",
    name: "Banarasi Silk Saree & Handloom Tour",
    time: "afternoon",
    timeLabel: "☀️ Afternoon (2:00 PM)",
    desc: "Visit master weavers in Madanpura or Sarai Mohana to see intricate brocade weaving firsthand."
  },
  {
    id: "act4",
    name: "Evening Ganga Aarti & Deepdaan",
    time: "evening",
    timeLabel: "🪔 Evening (6:45 PM)",
    desc: "Float a flower-and-diya leaf lamp on the sacred river during the grand evening Aarti."
  }
];

// State
let itinerary = JSON.parse(localStorage.getItem("kashi_plan")) || [];
let tastedFoods = JSON.parse(localStorage.getItem("kashi_foods")) || [];
let userVlogs = JSON.parse(localStorage.getItem("kashi_vlogs")) || defaultVlogs;
let qaPosts = JSON.parse(localStorage.getItem("kashi_qa")) || [
  { name: "Rohan S.", text: "Swarved Mahamandir (Umaraha) and Markandey Mahadev (Kaithi) are on the same Ghazipur highway—best covered together by cab or auto!", votes: 18 },
  { name: "Meera K.", text: "Pro tip: Take an e-rickshaw to Godowlia and walk to Vishwanath, Annapurna, Vishalakshi & Kalratri temples—all are within 5–10 mins walk.", votes: 14 }
];

let currentPlaceFilter = "all";
let currentSearchQuery = "";

// Render Places, Temples & Ghats
function renderPlaces() {
  const grid = document.getElementById("placesGrid");
  const filtered = placesData.filter(p => {
    const matchesCategory = currentPlaceFilter === "all" || p.category === currentPlaceFilter;
    const q = currentSearchQuery.toLowerCase();
    const matchesQuery = !q ||
      p.name.toLowerCase().includes(q) ||
      p.deity.toLowerCase().includes(q) ||
      p.location.toLowerCase().includes(q) ||
      p.shortDesc.toLowerCase().includes(q);
    return matchesCategory && matchesQuery;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<p class="muted">No matching temple, ghat, or place found. Try clearing your search filter.</p>`;
    return;
  }

  grid.innerHTML = filtered.map(place => {
    const isAdded = itinerary.includes(place.name);
    const catLabel = place.category === "temples" ? "Temple" : place.category === "ghats" ? "Ghat" : "Heritage";
    return `
      <div class="card">
        <div class="card-banner" style="background: ${place.gradient}">
          <span class="card-tag">${catLabel}</span>
          ${place.mustVisit ? `<span class="must-visit-badge">⭐ Must Visit</span>` : ""}
          <span>${place.emoji}</span>
        </div>
        <div class="card-body">
          <h4>${place.name}</h4>
          <div class="deity-pill">${place.deity}</div>
          <p>${place.shortDesc}</p>
          <div class="card-meta">📍 ${place.location}</div>
          <div class="card-actions">
            <button class="btn btn-outline" onclick="openPlaceModal('${place.id}')">Details</button>
            <button class="btn btn-outline" onclick="focusOnMap('${place.id}')">🗺️ Map</button>
            <button class="btn btn-primary" onclick="togglePlanItem('${place.name}')">
              ${isAdded ? "✓ Added" : "+ Plan"}
            </button>
          </div>
        </div>
      </div>
    `;
  }).join("");
}

// --- INTERACTIVE LEAFLET MAP OF VARANASI ---
let map;
let markersLayer;
let markerMap = {};

function initVaranasiMap() {
  map = L.map("varanasiMap").setView([25.3085, 83.0105], 13);

  // Use CartoDB Voyager & Esri World Imagery (Works smoothly on both file:// and web hosting without 403 blocks)
  const streetLayer = L.tileLayer("https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png", {
    subdomains: "abcd",
    maxZoom: 19,
    attribution: "&copy; OpenStreetMap &copy; CARTO | KashiDarshan Guide"
  });

  const satelliteLayer = L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", {
    maxZoom: 18,
    attribution: "Tiles &copy; Esri | KashiDarshan Guide"
  });

  streetLayer.addTo(map);

  L.control.layers(
    { "🗺️ Varanasi Street Map": streetLayer, "🛰️ Satellite View": satelliteLayer },
    null,
    { position: "topright" }
  ).addTo(map);

  markersLayer = L.layerGroup().addTo(map);
  renderMapPins("all");
}

function renderMapPins(filter = "all") {
  markersLayer.clearLayers();
  markerMap = {};
  const listContainer = document.getElementById("mapLocationList");
  const filtered = filter === "all" ? placesData : placesData.filter(p => p.category === filter);

  listContainer.innerHTML = filtered.map(p => `
    <div class="map-list-item" id="map-item-${p.id}" onclick="focusOnMap('${p.id}', false)">
      <h5>${p.emoji} ${p.name}</h5>
      <small>📍 ${p.location}</small>
    </div>
  `).join("");

  filtered.forEach(p => {
    const gmapsUrl = `https://www.google.com/maps/search/?api=1&query=${p.lat},${p.lng}`;
    const popupHtml = `
      <div style="min-width:200px">
        <strong>${p.name}</strong><br/>
        <span style="font-size:12px;color:#b53d0e;">${p.deity}</span><br/>
        <span style="font-size:12px;">📍 ${p.location}</span><br/>
        <a href="${gmapsUrl}" target="_blank" style="display:inline-block;margin-top:6px;color:#0f766e;font-weight:700;font-size:12px;">Navigate via Google Maps ↗</a>
      </div>
    `;
    const marker = L.marker([p.lat, p.lng]).bindPopup(popupHtml);
    marker.on("click", () => updateMapFooter(p));
    markersLayer.addLayer(marker);
    markerMap[p.id] = marker;
  });
}

function updateMapFooter(place) {
  document.getElementById("selectedMapPlace").textContent = `📍 ${place.name} — ${place.location}`;
  document.getElementById("googleMapsDirectBtn").href = `https://www.google.com/maps/search/?api=1&query=${place.lat},${place.lng}`;

  document.querySelectorAll(".map-list-item").forEach(el => el.classList.remove("active"));
  const activeEl = document.getElementById(`map-item-${place.id}`);
  if (activeEl) {
    activeEl.classList.add("active");
    activeEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
}

function focusOnMap(id, scrollSection = true) {
  const place = placesData.find(p => p.id === id);
  if (!place) return;

  if (scrollSection) {
    document.getElementById("map-section").scrollIntoView({ behavior: "smooth" });
  }

  if (!markerMap[id]) {
    document.querySelector("#mapCategoryFilters .active").classList.remove("active");
    document.querySelector('#mapCategoryFilters [data-mapfilter="all"]').classList.add("active");
    renderMapPins("all");
  }

  map.flyTo([place.lat, place.lng], 15, { duration: 1.2 });
  setTimeout(() => {
    if (markerMap[id]) markerMap[id].openPopup();
    updateMapFooter(place);
  }, 400);
}

// Render Vlogs
function renderVlogs() {
  const grid = document.getElementById("vlogsGrid");
  grid.innerHTML = userVlogs.map((v, idx) => `
    <div class="card">
      <div class="card-banner" style="background: linear-gradient(135deg, #1e293b, #0f766e); color: #fff;">
        <span class="card-tag">🎥 ${v.location}</span>
        <span>🎬</span>
      </div>
      <div class="card-body">
        <h4>${v.title}</h4>
        <div class="card-meta">By ${v.creator}</div>
        <p>${v.note}</p>
        <div class="card-actions">
          <button class="btn btn-primary" onclick="openVlogModal(${idx})">▶ Watch & Filming Notes</button>
        </div>
      </div>
    </div>
  `).join("");
}

// Render Food
function renderFood() {
  const grid = document.getElementById("foodGrid");
  grid.innerHTML = foodData.map(item => {
    const isTasted = tastedFoods.includes(item.id);
    return `
      <div class="card">
        <div class="card-body">
          <span class="eyebrow">${item.time}</span>
          <h4>${item.name}</h4>
          <p>${item.desc}</p>
          <div class="card-meta">📍 ${item.spot}</div>
          <button class="btn btn-outline tasted-btn ${isTasted ? "tasted" : ""}" onclick="toggleFood('${item.id}')">
            ${isTasted ? "✓ Tasted in Kashi!" : "Mark as Tasted"}
          </button>
        </div>
      </div>
    `;
  }).join("");

  updateFoodieScore();
}

function toggleFood(id) {
  if (tastedFoods.includes(id)) {
    tastedFoods = tastedFoods.filter(f => f !== id);
  } else {
    tastedFoods.push(id);
  }
  localStorage.setItem("kashi_foods", JSON.stringify(tastedFoods));
  renderFood();
}

function updateFoodieScore() {
  const count = tastedFoods.length;
  const total = foodData.length;
  const pct = Math.round((count / total) * 100);
  let rank = "Kashi Novice";
  if (count >= 25) rank = "Kashi Culinary Legend 👑";
  else if (count >= 15) rank = "Certified Banarasi Gourmet 🏆";
  else if (count >= 7) rank = "Ghat Street Foodie 🍲";
  else if (count >= 1) rank = "Chaat Explorer 🥄";

  document.getElementById("foodieRank").textContent = `${rank} (${count}/${total})`;
  document.getElementById("foodieProgress").style.width = `${pct}%`;
}

// Render Activities
function renderActivities(timeFilter = "all") {
  const grid = document.getElementById("activitiesGrid");
  const filtered = timeFilter === "all" ? activitiesData : activitiesData.filter(a => a.time === timeFilter);

  grid.innerHTML = filtered.map(act => {
    const isAdded = itinerary.includes(act.name);
    return `
      <div class="card">
        <div class="card-body">
          <span class="eyebrow">${act.timeLabel}</span>
          <h4>${act.name}</h4>
          <p>${act.desc}</p>
          <button class="btn btn-primary" onclick="togglePlanItem('${act.name}')">
            ${isAdded ? "✓ In My Kashi Plan" : "+ Add Activity to Plan"}
          </button>
        </div>
      </div>
    `;
  }).join("");
}

// Transport Calculator
const routeMatrix = {
  "cantt-godowlia": { dist: "4.2 km", time: "18 mins", shared: "₹20 – ₹30 / person", reserved: "₹120 – ₹160", cab: "₹180 – ₹240", boat: "N/A (Use Road)", tip: "Vehicles stop at Godowlia barricading; walk 400m to Kashi Vishwanath & Dashashwamedh Ghat." },
  "cantt-assi": { dist: "6.5 km", time: "25 mins", shared: "₹30 – ₹40 / person", reserved: "₹160 – ₹220", cab: "₹230 – ₹300", boat: "N/A (Use Road)", tip: "Take an auto via Sigra & Ravindrapuri for smoother traffic." },
  "cantt-sarnath": { dist: "12.0 km", time: "35 mins", shared: "₹30 – ₹50 / person", reserved: "₹240 – ₹320", cab: "₹320 – ₹420", boat: "N/A (Use Road)", tip: "Swarved Mahamandir (Umaraha) is just 4 km ahead of Sarnath on the Ghazipur highway." },
  "cantt-kaithi": { dist: "28.5 km", time: "55 mins", shared: "₹50 – ₹70 (Bus/Shared Jeep)", reserved: "₹550 – ₹700", cab: "₹750 – ₹950", boat: "N/A (Use Road)", tip: "Book a round-trip cab/auto so you can cover both Swarved Mahamandir & Markandey Mahadev." },
  "godowlia-assi": { dist: "3.1 km", time: "15 mins", shared: "₹15 – ₹20 / person", reserved: "₹80 – ₹110", cab: "₹140 – ₹180", boat: "₹100 – ₹150 (Shared Boat)", tip: "Taking a boat along the ghats between Assi & Dashashwamedh is scenic and traffic-free!" },
  "airport-godowlia": { dist: "25.5 km", time: "55 mins", shared: "₹60 – ₹80 (AC EV Bus)", reserved: "₹550 – ₹700", cab: "₹700 – ₹900", boat: "N/A (Use Road)", tip: "Use official prepaid taxi counter or UP Govt EV city bus outside Arrivals." }
};

document.getElementById("calcFareBtn").addEventListener("click", () => {
  const o = document.getElementById("originSelect").value;
  const d = document.getElementById("destSelect").value;
  const mode = document.getElementById("modeSelect").value;

  if (o === d) {
    document.getElementById("resDist").textContent = "0 km";
    document.getElementById("resTime").textContent = "0 mins";
    document.getElementById("resPrice").textContent = "₹0 (Same Location)";
    document.getElementById("resTip").textContent = "💡 You are already at your selected destination!";
    return;
  }

  const key = routeMatrix[`${o}-${d}`] ? `${o}-${d}` : routeMatrix[`${d}-${o}`] ? `${d}-${o}` : null;
  const data = key ? routeMatrix[key] : {
    dist: "8.0 km",
    time: "25 mins",
    shared: "₹25 – ₹40 / person",
    reserved: "₹160 – ₹220",
    cab: "₹240 – ₹320",
    boat: "₹120 – ₹200 (Ghat Route)",
    tip: "Confirm the fare with the E-rickshaw/auto driver before boarding."
  };

  let price = data.shared;
  if (mode === "reserved_auto") price = data.reserved;
  if (mode === "cab") price = data.cab;
  if (mode === "boat") price = data.boat;

  document.getElementById("resDist").textContent = data.dist;
  document.getElementById("resTime").textContent = data.time;
  document.getElementById("resPrice").textContent = price;
  document.getElementById("resTip").textContent = `💡 ${data.tip}`;
});

// Itinerary Management
function togglePlanItem(name) {
  if (itinerary.includes(name)) {
    itinerary = itinerary.filter(i => i !== name);
  } else {
    itinerary.push(name);
  }
  localStorage.setItem("kashi_plan", JSON.stringify(itinerary));
  updatePlanUI();
  renderPlaces();
  renderActivities(document.querySelector("#timeFilters .active").dataset.time);
}

function updatePlanUI() {
  document.getElementById("planCount").textContent = itinerary.length;
  const list = document.getElementById("planList");
  if (itinerary.length === 0) {
    list.innerHTML = `<p class="muted">No temples or ghats added yet. Click "+ Plan" on any card!</p>`;
    return;
  }
  list.innerHTML = itinerary.map(item => `
    <li>
      <span>${item}</span>
      <button onclick="togglePlanItem('${item}')">✕</button>
    </li>
  `).join("");
}

// Modals
function openPlaceModal(id) {
  const place = placesData.find(p => p.id === id);
  if (!place) return;
  document.getElementById("modalCategory").textContent = place.category.toUpperCase();
  document.getElementById("modalTitle").textContent = place.name;
  document.getElementById("modalDeity").textContent = `🙏 ${place.deity}`;
  document.getElementById("modalDesc").textContent = place.fullDesc;
  document.getElementById("modalLocation").textContent = place.location;
  document.getElementById("modalTime").textContent = place.time;
  document.getElementById("modalFee").textContent = place.fee;
  document.getElementById("modalRule").textContent = place.rule;
  document.getElementById("modalTip").textContent = `💡 Local Tip: ${place.tip}`;

  document.getElementById("modalLocateMapBtn").onclick = () => {
    document.getElementById("placeModal").classList.add("hidden");
    focusOnMap(place.id);
  };

  const addBtn = document.getElementById("modalAddPlanBtn");
  addBtn.textContent = itinerary.includes(place.name) ? "✓ In My Plan" : "+ Add to My Plan";
  addBtn.onclick = () => {
    togglePlanItem(place.name);
    document.getElementById("placeModal").classList.add("hidden");
  };

  document.getElementById("placeModal").classList.remove("hidden");
}

function openVlogModal(idx) {
  const v = userVlogs[idx];
  document.getElementById("vlogModalLoc").textContent = v.location;
  document.getElementById("vlogModalTitle").textContent = v.title;
  document.getElementById("vlogModalCreator").textContent = `Creator: ${v.creator}`;
  document.getElementById("vlogModalNote").textContent = v.note;
  const extLink = document.getElementById("vlogExternalLink");
  extLink.href = v.link || `https://www.youtube.com/results?search_query=${encodeURIComponent(v.title + " varanasi")}`;
  document.getElementById("vlogModal").classList.remove("hidden");
}

// Q&A Wall
function renderQA() {
  const list = document.getElementById("qaList");
  list.innerHTML = qaPosts.map((post, i) => `
    <div class="qa-item">
      <div>
        <strong>${post.name}</strong>
        <p>${post.text}</p>
      </div>
      <button class="upvote-btn" onclick="upvoteQA(${i})">👍 ${post.votes}</button>
    </div>
  `).join("");
}

function upvoteQA(idx) {
  qaPosts[idx].votes += 1;
  localStorage.setItem("kashi_qa", JSON.stringify(qaPosts));
  renderQA();
}

// Event Listeners
document.querySelectorAll("#placeFilters .filter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelector("#placeFilters .active").classList.remove("active");
    btn.classList.add("active");
    currentPlaceFilter = btn.dataset.filter;
    renderPlaces();
  });
});

document.getElementById("placeSearchInput").addEventListener("input", e => {
  currentSearchQuery = e.target.value;
  renderPlaces();
});

document.querySelectorAll("#mapCategoryFilters .filter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelector("#mapCategoryFilters .active").classList.remove("active");
    btn.classList.add("active");
    renderMapPins(btn.dataset.mapfilter);
  });
});

document.querySelectorAll("#timeFilters .filter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelector("#timeFilters .active").classList.remove("active");
    btn.classList.add("active");
    renderActivities(btn.dataset.time);
  });
});

document.getElementById("openVlogFormBtn").addEventListener("click", () => {
  document.getElementById("vlogFormCard").classList.remove("hidden");
});

document.getElementById("cancelVlogBtn").addEventListener("click", () => {
  document.getElementById("vlogFormCard").classList.add("hidden");
});

document.getElementById("vlogForm").addEventListener("submit", e => {
  e.preventDefault();
  const newVlog = {
    title: document.getElementById("vlogTitle").value,
    creator: document.getElementById("vlogCreator").value,
    location: document.getElementById("vlogLocation").value,
    link: document.getElementById("vlogLink").value,
    note: document.getElementById("vlogNote").value
  };
  userVlogs.unshift(newVlog);
  localStorage.setItem("kashi_vlogs", JSON.stringify(userVlogs));
  renderVlogs();
  e.target.reset();
  document.getElementById("vlogFormCard").classList.add("hidden");
});

document.getElementById("qaForm").addEventListener("submit", e => {
  e.preventDefault();
  qaPosts.unshift({
    name: document.getElementById("qaName").value,
    text: document.getElementById("qaText").value,
    votes: 1  
  });
  localStorage.setItem("kashi_qa", JSON.stringify(qaPosts));
  renderQA();
  e.target.reset();
});

// Drawer & Modals Close
const drawer = document.getElementById("planDrawer");
const backdrop = document.getElementById("drawerBackdrop");

document.getElementById("openPlanBtn").addEventListener("click", () => {
  drawer.classList.add("open");
  backdrop.classList.remove("hidden");
});

function closeDrawer() {
  drawer.classList.remove("open");
  backdrop.classList.add("hidden");
}

document.getElementById("closePlanBtn").addEventListener("click", closeDrawer);
backdrop.addEventListener("click", closeDrawer);

document.getElementById("copyPlanBtn").addEventListener("click", () => {
  if (itinerary.length === 0) return;
  const text = "🕉️ My Varanasi (KashiDarshan) Itinerary:\n- " + itinerary.join("\n- ");
  navigator.clipboard.writeText(text);
  alert("Itinerary copied to clipboard!");
});

document.getElementById("clearPlanBtn").addEventListener("click", () => {
  itinerary = [];
  localStorage.setItem("kashi_plan", JSON.stringify(itinerary));
  updatePlanUI();
  renderPlaces();
  renderActivities(document.querySelector("#timeFilters .active").dataset.time);
});

document.getElementById("closeModalBtn").addEventListener("click", () => {
  document.getElementById("placeModal").classList.add("hidden");
});

document.getElementById("closeVlogModalBtn").addEventListener("click", () => {
  document.getElementById("vlogModal").classList.add("hidden");
});

document.getElementById("menuToggle").addEventListener("click", () => {
  document.getElementById("navLinks").classList.toggle("show");
});

// Initialize
renderPlaces();
initVaranasiMap();
renderVlogs();
renderFood();
renderActivities();
renderQA();
updatePlanUI();


const qaForm = document.getElementById("qaForm");
const qaList = document.getElementById("qaList");

async function saveQuestion(name, text) {
  await fetch("/api/qa", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, text }),
  });
}

async function loadQuestions() {
  if (!qaList) return;
  const res = await fetch("/api/qa");
  const posts = await res.json();

  if (posts.length === 0) {
    qaList.innerHTML = `<p class="muted">No questions yet. Be the first to post a Varanasi tip!</p>`;
    return;
  }

  qaList.innerHTML = posts
    .map(
      (post) => `
      <div class="qa-item">
        <strong>${post.name}</strong>
        <p>${post.text}</p>
      </div>
    `
    )
    .join("");
}

if (qaForm) {
  qaForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const nameInput = document.getElementById("qaName");
    const textInput = document.getElementById("qaText");

    await saveQuestion(nameInput.value.trim(), textInput.value.trim());
    nameInput.value = "";
    textInput.value = "";
    await loadQuestions(); // Refresh the wall immediately
  });
}
// --- Auto-Sync Q&A and Vlogs to Node.js SQLite Database ---
(function () {
  // 1. Q&A Form ko SQLite se connect karo
  const qaFormEl = document.getElementById("qaForm");
  if (qaFormEl) {
    qaFormEl.addEventListener(
      "submit",
      async () => {
        const name = document.getElementById("qaName")?.value.trim();
        const text = document.getElementById("qaText")?.value.trim();
        if (!name || !text) return;

        try {
          await fetch("/api/qa", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, text }),
          });
        } catch (err) {
          console.error("Q&A DB save error:", err);
        }
      },
      true // capture phase: purane script ke input clear karne se pehle data read karega
    );
  }

  // 2. Vlog Form ko SQLite se connect karo
  const vlogFormEl = document.getElementById("vlogForm");
  if (vlogFormEl) {
    vlogFormEl.addEventListener(
      "submit",
      async () => {
        const title = document.getElementById("vlogTitle")?.value.trim();
        const creator = document.getElementById("vlogCreator")?.value.trim();
        const location = document.getElementById("vlogLocation")?.value.trim();
        const link = document.getElementById("vlogLink")?.value.trim() || "";
        const note = document.getElementById("vlogNote")?.value.trim();
        if (!title || !creator || !location || !note) return;

        try {
          await fetch("/api/vlogs", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ title, creator, location, link, note }),
          });
        } catch (err) {
          console.error("Vlog DB save error:", err);
        }
      },
      true
    );
  }
})();
