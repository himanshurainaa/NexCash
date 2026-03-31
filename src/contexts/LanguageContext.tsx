import React, { createContext, useContext, useState, ReactNode } from "react";

export type Language = 
  | "English" 
  | "Hindi" 
  | "Marathi" 
  | "Tamil" 
  | "Telugu" 
  | "Bengali" 
  | "Gujarati" 
  | "Kannada" 
  | "Malayalam" 
  | "Punjabi";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  English: {
    dashboard: "Dashboard",
    chat: "CFO Chat",
    benchmarks: "Benchmarks",
    alerts: "Alerts",
    settings: "Settings",
    logout: "Logout",
    currentBalance: "Current Balance",
    avgRevenue: "Avg. Monthly Revenue",
    pendingInvoices: "Pending Invoices",
    nextGst: "Next GST Filing",
    cashFlowForecast: "Cash Flow Forecast",
    criticalAlerts: "Critical Alerts",
    cfoNudges: "CFO Nudges",
    askCfo: "Ask your CFO anything...",
    comingSoon: "Coming Soon",
    poolingData: "We're pooling data from 10,000+ bakeries to bring you real-time benchmarks.",
    howItWorks: "How it Works",
    step1Title: "Connect Your Data",
    step1Desc: "Connect via bank APIs or upload a simple CSV file.",
    step2Title: "AI Analysis",
    step2Desc: "Our AI learns your income, expenses, and cash flow patterns.",
    step3Title: "Actionable Insights",
    step3Desc: "Get forecasts, alerts, and insights to plan ahead.",
    connectData: "Connect Data",
    uploadCsv: "Upload CSV",
    bankApi: "Bank API",
    recentTransactions: "Recent Transactions",
    date: "Date",
    description: "Description",
    amount: "Amount",
    status: "Status",
    paid: "Paid",
    pending: "Pending",
    viewAll: "View All",
  },
  Hindi: {
    dashboard: "डैशबोर्ड",
    chat: "CFO चैट",
    benchmarks: "बेंचमार्क",
    alerts: "अलर्ट",
    settings: "सेटिंग्स",
    logout: "लॉगआउट",
    currentBalance: "वर्तमान शेष",
    avgRevenue: "औसत मासिक राजस्व",
    pendingInvoices: "लंबित चालान",
    nextGst: "अगला GST फाइलिंग",
    cashFlowForecast: "कैश फ्लो पूर्वानुमान",
    criticalAlerts: "महत्वपूर्ण अलर्ट",
    cfoNudges: "CFO सुझाव",
    askCfo: "अपने CFO से कुछ भी पूछें...",
    comingSoon: "जल्द आ रहा है",
    poolingData: "हम आपको रीयल-टाइम बेंचमार्क देने के लिए 10,000+ बेकरी से डेटा एकत्र कर रहे हैं।",
    howItWorks: "यह कैसे काम करता है",
    step1Title: "अपना डेटा कनेक्ट करें",
    step1Desc: "बैंक API के माध्यम से कनेक्ट करें या एक साधारण CSV फ़ाइल अपलोड करें।",
    step2Title: "AI विश्लेषण",
    step2Desc: "हमारा AI आपकी आय, व्यय और कैश फ्लो पैटर्न सीखता है।",
    step3Title: "कार्रवाई योग्य अंतर्दृष्टि",
    step3Desc: "आगे की योजना बनाने के लिए पूर्वानुमान, अलर्ट और अंतर्दृष्टि प्राप्त करें।",
    connectData: "डेटा कनेक्ट करें",
    uploadCsv: "CSV अपलोड करें",
    bankApi: "बैंक API",
    recentTransactions: "हाल के लेनदेन",
    date: "तारीख",
    description: "विवरण",
    amount: "राशि",
    status: "स्थिति",
    paid: "भुगतान किया",
    pending: "लंबित",
    viewAll: "सभी देखें",
  },
  Marathi: {
    dashboard: "डॅशबोर्ड",
    chat: "CFO चॅट",
    benchmarks: "बेंचमार्क",
    alerts: "अलर्ट",
    settings: "सेटिंग्ज",
    logout: "लॉगआउट",
    currentBalance: "चालू शिल्लक",
    avgRevenue: "सरासरी मासिक महसूल",
    pendingInvoices: "प्रलंबित इनव्हॉइस",
    nextGst: "पुढील GST फाइलिंग",
    cashFlowForecast: "कॅश फ्लो अंदाज",
    criticalAlerts: "गंभीर अलर्ट",
    cfoNudges: "CFO सूचना",
    askCfo: "तुमच्या CFO ला काहीही विचारा...",
    comingSoon: "लवकरच येत आहे",
    poolingData: "आम्ही तुम्हाला रिअल-टाइम बेंचमार्क देण्यासाठी १०,०००+ बेकरींमधून डेटा गोळा करत आहोत.",
  },
  Tamil: {
    dashboard: "டாஷ்போர்டு",
    chat: "CFO அரட்டை",
    benchmarks: "பெஞ்ச்மார்க்குகள்",
    alerts: "எச்சரிக்கைகள்",
    settings: "அமைப்புகள்",
    logout: "வெளியேறு",
    currentBalance: "தற்போதைய இருப்பு",
    avgRevenue: "சராசரி மாத வருவாய்",
    pendingInvoices: "நிலுவையில் உள்ள இன்வாய்ஸ்கள்",
    nextGst: "அடுத்த GST தாக்கல்",
    cashFlowForecast: "பணப்புழக்க முன்னறிவிப்பு",
    criticalAlerts: "முக்கிய எச்சரிக்கைகள்",
    cfoNudges: "CFO குறிப்புகள்",
    askCfo: "உங்கள் CFO-விடம் எதையும் கேளுங்கள்...",
    comingSoon: "விரைவில்",
    poolingData: "உங்களுக்கு நிகழ்நேர பெஞ்ச்மார்க்குகளை வழங்க 10,000+ பேக்கரிகளில் இருந்து தரவைச் சேகரிக்கிறோம்.",
  },
  Telugu: {
    dashboard: "డ్యాష్‌బోర్డ్",
    chat: "CFO చాట్",
    benchmarks: "బెంచ్‌మార్క్‌లు",
    alerts: "అలర్ట్‌లు",
    settings: "సెట్టింగ్‌లు",
    logout: "లాగ్ అవుట్",
    currentBalance: "ప్రస్తుత నిల్వ",
    avgRevenue: "సగటు నెలవారీ ఆదాయం",
    pendingInvoices: "పెండింగ్ ఇన్‌వాయిస్‌లు",
    nextGst: "తదుపరి GST ఫైలింగ్",
    cashFlowForecast: "నగదు ప్రవాహ అంచనా",
    criticalAlerts: "ముఖ్యమైన అలర్ట్‌లు",
    cfoNudges: "CFO సూచనలు",
    askCfo: "మీ CFOని ఏదైనా అడగండి...",
    comingSoon: "త్వరలో వస్తుంది",
    poolingData: "మీకు రియల్-టైమ్ బెంచ్‌మార్క్‌లను అందించడానికి మేము 10,000+ బేకరీల నుండి డేటాను సేకరిస్తున్నాము.",
  },
  Bengali: {
    dashboard: "ড্যাশবোর্ড",
    chat: "CFO চ্যাট",
    benchmarks: "বেঞ্চমার্ক",
    alerts: "অ্যালার্ট",
    settings: "সেটিংস",
    logout: "লগআউট",
    currentBalance: "বর্তমান ব্যালেন্স",
    avgRevenue: "গড় মাসিক রাজস্ব",
    pendingInvoices: "বকেয়া ইনভয়েস",
    nextGst: "পরবর্তী GST ফাইলিং",
    cashFlowForecast: "ক্যাশ ফ্লো পূর্বাভাস",
    criticalAlerts: "গুরুত্বপূর্ণ অ্যালার্ট",
    cfoNudges: "CFO পরামর্শ",
    askCfo: "আপনার CFO-কে যেকোনো কিছু জিজ্ঞাসা করুন...",
    comingSoon: "শীঘ্রই আসছে",
    poolingData: "আমরা আপনাকে রিয়েল-টাইম বেঞ্চমার্ক দেওয়ার জন্য ১০,০০০+ বেকারি থেকে ডেটা সংগ্রহ করছি।",
  },
  Gujarati: {
    dashboard: "ડેશબોર્ડ",
    chat: "CFO ચેટ",
    benchmarks: "બેન્ચમાર્ક",
    alerts: "એલર્ટ",
    settings: "સેટિંગ્સ",
    logout: "લોગઆઉટ",
    currentBalance: "વર્તમાન બેલેન્સ",
    avgRevenue: "સરેરાશ માસિક આવક",
    pendingInvoices: "બાકી ઇન્વૉઇસ",
    nextGst: "આગામી GST ફાઇલિંગ",
    cashFlowForecast: "કેશ ફ્લો પૂર્વાનુમાન",
    criticalAlerts: "ગંભીર એલર્ટ",
    cfoNudges: "CFO સૂચનો",
    askCfo: "તમારા CFO ને કંઈ પણ પૂછો...",
    comingSoon: "ટૂંક સમયમાં આવી રહ્યું છે",
    poolingData: "અમે તમને રીઅલ-ટાઇમ બેન્ચમાર્ક આપવા માટે 10,000+ બેકરીઓ પાસેથી ડેટા એકત્રિત કરી રહ્યા છીએ.",
  },
  Kannada: {
    dashboard: "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
    chat: "CFO ಚಾಟ್",
    benchmarks: "ಬೆಂಚ್‌ಮಾರ್ಕ್‌ಗಳು",
    alerts: "ಅಲರ್ಟ್‌ಗಳು",
    settings: "ಸೆಟ್ಟಿಂಗ್‌ಗಳು",
    logout: "ಲಾಗ್‌ಔಟ್",
    currentBalance: "ಪ್ರಸ್ತುತ ಬ್ಯಾಲೆನ್ಸ್",
    avgRevenue: "ಸರಾಸರಿ ಮಾಸಿಕ ಆದಾಯ",
    pendingInvoices: "ಬಾಕಿ ಇರುವ ಇನ್‌ವಾಯ್ಸ್‌ಗಳು",
    nextGst: "ಮುಂದಿನ GST ಫೈಲಿಂಗ್",
    cashFlowForecast: "ನಗದು ಹರಿವಿನ ಮುನ್ಸೂಚನೆ",
    criticalAlerts: "ನಿರ್ಣಾಯಕ ಅಲರ್ಟ್‌ಗಳು",
    cfoNudges: "CFO ಸೂಚನೆಗಳು",
    askCfo: "ನಿಮ್ಮ CFO ಅನ್ನು ಯಾವುದನ್ನಾದರೂ ಕೇಳಿ...",
    comingSoon: "ಶೀಘ್ರದಲ್ಲೇ ಬರಲಿದೆ",
    poolingData: "ನಿಮಗೆ ನೈಜ-ಸಮಯದ ಬೆಂಚ್‌ಮಾರ್ಕ್‌ಗಳನ್ನು ನೀಡಲು ನಾವು 10,000+ ಬೇಕರಿಗಳಿಂದ ಡೇಟಾವನ್ನು ಸಂಗ್ರಹಿಸುತ್ತಿದ್ದೇವೆ.",
  },
  Malayalam: {
    dashboard: "ഡാഷ്‌ബോർഡ്",
    chat: "CFO ചാറ്റ്",
    benchmarks: "ബെഞ്ച്മാർക്കുകൾ",
    alerts: "അലേർട്ടുകൾ",
    settings: "ക്രമീകരണങ്ങൾ",
    logout: "ലോഗ് ഔട്ട്",
    currentBalance: "നിലവിലെ ബാലൻസ്",
    avgRevenue: "ശരാശരി പ്രതിമാസ വരുമാനം",
    pendingInvoices: "ബാക്കിയുള്ള ഇൻവോയ്സുകൾ",
    nextGst: "അടുത്ത GST ഫയലിംഗ്",
    cashFlowForecast: "ക്യാഷ് ഫ്ലോ പ്രവചനം",
    criticalAlerts: "നിർണ്ണായക അലേർട്ടുകൾ",
    cfoNudges: "CFO നിർദ്ദേശങ്ങൾ",
    askCfo: "നിങ്ങളുടെ CFO-യോട് എന്തും ചോദിക്കൂ...",
    comingSoon: "ഉടൻ വരുന്നു",
    poolingData: "നിങ്ങൾക്ക് തത്സമയ ബെഞ്ച്മാർക്കുകൾ നൽകുന്നതിനായി ഞങ്ങൾ 10,000+ ബേക്കറികളിൽ നിന്ന് ഡാറ്റ ശേഖരിക്കുന്നു.",
  },
  Punjabi: {
    dashboard: "ਡੈਸ਼ਬੋਰਡ",
    chat: "CFO ਚੈਟ",
    benchmarks: "ਬੈਂਚਮਾਰਕ",
    alerts: "ਅਲਰਟ",
    settings: "ਸੈਟਿੰਗਾਂ",
    logout: "ਲੌਗਆਉਟ",
    currentBalance: "ਮੌਜੂਦਾ ਬੈਲੇਂਸ",
    avgRevenue: "ਔਸਤ ਮਾਸਿਕ ਆਮਦਨ",
    pendingInvoices: "ਬਕਾਇਆ ਇਨਵੌਇਸ",
    nextGst: "ਅਗਲੀ GST ਫਾਈਲਿੰਗ",
    cashFlowForecast: "ਕੈਸ਼ ਫਲੋ ਪੂਰਵ ਅਨੁਮਾਨ",
    criticalAlerts: "ਗੰਭੀਰ ਅਲਰਟ",
    cfoNudges: "CFO ਸੁਝਾਅ",
    askCfo: "ਆਪਣੇ CFO ਨੂੰ ਕੁਝ ਵੀ ਪੁੱਛੋ...",
    comingSoon: "ਜਲਦੀ ਆ ਰਿਹਾ ਹੈ",
    poolingData: "ਅਸੀਂ ਤੁਹਾਨੂੰ ਰੀਅਲ-ਟਾਈਮ ਬੈਂਚਮਾਰਕ ਦੇਣ ਲਈ 10,000+ ਬੇਕਰੀਆਂ ਤੋਂ ਡੇਟਾ ਇਕੱਠਾ ਕਰ ਰਹੇ ਹਾਂ।",
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("English");

  const t = (key: string) => {
    return translations[language][key] || translations["English"][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
