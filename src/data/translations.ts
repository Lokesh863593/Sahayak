import { LanguageCode } from '../types/sahayak';

export interface LanguageOption {
  code: LanguageCode;
  nativeLabel: string;
  englishName: string;
  speechLocale: string;
}

export const LANGUAGES: LanguageOption[] = [
  { code: 'en', nativeLabel: 'English', englishName: 'English', speechLocale: 'en-IN' },
  { code: 'ta', nativeLabel: 'தமிழ்', englishName: 'Tamil', speechLocale: 'ta-IN' },
  { code: 'hi', nativeLabel: 'हिन्दी', englishName: 'Hindi', speechLocale: 'hi-IN' },
  { code: 'te', nativeLabel: 'తెలుగు', englishName: 'Telugu', speechLocale: 'te-IN' },
  { code: 'kn', nativeLabel: 'ಕನ್ನಡ', englishName: 'Kannada', speechLocale: 'kn-IN' },
  { code: 'ml', nativeLabel: 'മലയാളം', englishName: 'Malayalam', speechLocale: 'ml-IN' },
];

export interface UIStrings {
  appName: string;
  tagline: string;
  heroTitle: string;
  heroSubtitle: string;
  heroDescription: string;
  getStarted: string;
  tryDemo: string;
  nav: {
    dashboard: string;
    documents: string;
    ask: string;
    actionPlans: string;
    cases: string;
    reminders: string;
    help: string;
    settings: string;
  };
  dashboard: {
    greeting: string;
    greetingSub: string;
    uploadTitle: string;
    uploadSubtitle: string;
    askTitle: string;
    askSubtitle: string;
    quickActions: string;
    understandNotice: string;
    checkDocuments: string;
    trackCase: string;
    setReminder: string;
    recentCases: string;
    upcomingDeadlines: string;
    viewAll: string;
  };
  upload: {
    title: string;
    subtitle: string;
    dropHint: string;
    uploadPdf: string;
    uploadImage: string;
    takePhoto: string;
    supportedTitle: string;
    readingDoc: string;
    readingSub: string;
    viewAnalysis: string;
  };
  analysis: {
    title: string;
    docPreview: string;
    docType: string;
    department: string;
    refNumber: string;
    amountDue: string;
    dueDate: string;
    requiredDocs: string;
    importantWarning: string;
    explainButton: string;
    sourceLabel: string;
    confidenceLabel: string;
    askAboutDoc: string;
    openActionPlan: string;
  };
  voice: {
    title: string;
    subtitle: string;
    ready: string;
    listening: string;
    processing: string;
    speaking: string;
    tapToSpeak: string;
    tapToStop: string;
    explain: string;
    requiredDocs: string;
    whatShouldIDo: string;
    setReminder: string;
    getHumanHelp: string;
    sampleQuestion: string;
    sampleResponse: string;
  };
  actionPlan: {
    title: string;
    deadline: string;
    checklistTitle: string;
    createDraft: string;
    setReminder: string;
    submit: string;
    getHumanHelp: string;
  };
  tracking: {
    title: string;
    currentStatus: string;
    expectedNextStep: string;
    deadline: string;
    department: string;
    referenceNumber: string;
    downloadSummary: string;
  };
  reminders: {
    title: string;
    markDone: string;
    completed: string;
    snooze: string;
    delete: string;
    addReminder: string;
  };
  help: {
    title: string;
    explanation: string;
    caseSummary: string;
    uploadedDoc: string;
    extractedInfo: string;
    requestHuman: string;
    callSupport: string;
    continueSahayak: string;
  };
  documents: {
    title: string;
    view: string;
    analyze: string;
    delete: string;
  };
  settings: {
    title: string;
    profile: string;
    language: string;
    voice: string;
    notifications: string;
    accessibility: string;
    privacy: string;
    largeText: string;
    highContrast: string;
    voiceFirstMode: string;
    reducedAnimations: string;
  };
  common: {
    searchPlaceholder: string;
    backToDashboard: string;
    statusActionRequired: string;
    statusDocsNeeded: string;
    statusUnderReview: string;
    statusResolved: string;
  };
}

const EN_STRINGS: UIStrings = {
  appName: 'Sahayak',
  tagline: 'Voice-First Civic Companion',
  heroTitle: 'Sahayak',
  heroSubtitle: 'Understand your notice. Know what to do next.',
  heroDescription:
    'Sahayak turns confusing government notices, bills and service requirements into simple, guided and trackable actions.',
  getStarted: 'Get Started',
  tryDemo: 'Try Demo',
  nav: {
    dashboard: 'Dashboard',
    documents: 'My Documents',
    ask: 'Ask Sahayak',
    actionPlans: 'Action Plans',
    cases: 'My Cases',
    reminders: 'Reminders',
    help: 'Help',
    settings: 'Profile & Settings',
  },
  dashboard: {
    greeting: 'Good morning! How can Sahayak help you today?',
    greetingSub: 'Speak in your language or upload a notice to get clear, step-by-step guidance.',
    uploadTitle: 'Upload Notice or Bill',
    uploadSubtitle: 'Take a photo or upload a document',
    askTitle: 'Ask Sahayak',
    askSubtitle: 'Speak your question',
    quickActions: 'Quick Actions',
    understandNotice: 'Understand a Notice',
    checkDocuments: 'Check Documents',
    trackCase: 'Track a Case',
    setReminder: 'Set Reminder',
    recentCases: 'Recent Cases',
    upcomingDeadlines: 'Upcoming Deadlines',
    viewAll: 'View all',
  },
  upload: {
    title: 'Upload your document',
    subtitle: 'Share a notice, bill, or official letter. Sahayak reads it in simple language for you.',
    dropHint: 'Drag and drop your notice or bill here, or choose an option below',
    uploadPdf: 'Upload PDF',
    uploadImage: 'Upload Image',
    takePhoto: 'Take Photo',
    supportedTitle: 'Try a sample Indian civic document',
    readingDoc: 'Reading your document…',
    readingSub: 'Extracting department details, bill amount, due date, and required papers',
    viewAnalysis: 'View Simple Explanation',
  },
  analysis: {
    title: 'Document Analysis',
    docPreview: 'Document Preview',
    docType: 'Document Type',
    department: 'Department',
    refNumber: 'Reference Number',
    amountDue: 'Amount Due',
    dueDate: 'Due Date',
    requiredDocs: 'Required Documents',
    importantWarning: 'Important Warning',
    explainButton: 'Explain This to Me',
    sourceLabel: 'Source from document',
    confidenceLabel: 'Extraction confidence',
    askAboutDoc: 'Ask Sahayak',
    openActionPlan: 'Open Action Plan',
  },
  voice: {
    title: 'Ask Sahayak',
    subtitle: 'Speak naturally. I’ll help you understand what to do.',
    ready: 'Ready to listen',
    listening: 'Listening… Speak now',
    processing: 'Understanding your question…',
    speaking: 'Speaking response…',
    tapToSpeak: 'Tap Microphone to Speak',
    tapToStop: 'Tap to Finish Speaking',
    explain: 'Explain',
    requiredDocs: 'Required Documents',
    whatShouldIDo: 'What Should I Do?',
    setReminder: 'Set Reminder',
    getHumanHelp: 'Get Human Help',
    sampleQuestion: 'I got this electricity bill. I think it is wrong. What should I do?',
    sampleResponse:
      'I found the bill amount, due date and department information. I can help you understand the issue and prepare the next steps.',
  },
  actionPlan: {
    title: 'Your Action Plan',
    deadline: 'Deadline',
    checklistTitle: 'Required Documents Checklist',
    createDraft: 'Create Draft',
    setReminder: 'Set Reminder',
    submit: 'Submit',
    getHumanHelp: 'Get Human Help',
  },
  tracking: {
    title: 'Case Tracking',
    currentStatus: 'Current Status',
    expectedNextStep: 'Expected Next Step',
    deadline: 'Deadline',
    department: 'Department',
    referenceNumber: 'Reference Number',
    downloadSummary: 'Download Case Summary',
  },
  reminders: {
    title: 'Reminders',
    markDone: 'Mark as Completed',
    completed: 'Completed',
    snooze: 'Snooze',
    delete: 'Delete',
    addReminder: 'Add New Reminder',
  },
  help: {
    title: 'Get Human Help',
    explanation:
      'Sahayak recommends human assistance when a case is unclear, high-risk or requires official verification.',
    caseSummary: 'Case Summary',
    uploadedDoc: 'Uploaded Document',
    extractedInfo: 'Extracted Information',
    requestHuman: 'Request Human Assistance',
    callSupport: 'Call Support',
    continueSahayak: 'Continue with Sahayak',
  },
  documents: {
    title: 'My Documents',
    view: 'View',
    analyze: 'Analyze',
    delete: 'Delete',
  },
  settings: {
    title: 'Profile & Settings',
    profile: 'Citizen Profile',
    language: 'Preferred Language',
    voice: 'Voice Settings',
    notifications: 'Notification Settings',
    accessibility: 'Accessibility Settings',
    privacy: 'Privacy Settings',
    largeText: 'Large Text',
    highContrast: 'High Contrast',
    voiceFirstMode: 'Voice-First Mode',
    reducedAnimations: 'Reduced Animations',
  },
  common: {
    searchPlaceholder: 'Search notices, cases, or services…',
    backToDashboard: 'Back to Dashboard',
    statusActionRequired: 'Action Required',
    statusDocsNeeded: 'Documents Needed',
    statusUnderReview: 'Under Review',
    statusResolved: 'Resolved',
  },
};

const TA_STRINGS: UIStrings = {
  appName: 'சகாயக் (Sahayak)',
  tagline: 'குரல் வழி குடிமக்கள் உதவியாளர்',
  heroTitle: 'சகாயக் (Sahayak)',
  heroSubtitle: 'உங்கள் அறிவிப்பைப் புரிந்துகொள்ளுங்கள். அடுத்து என்ன செய்ய வேண்டும் என்பதைத் தெரிந்துகொள்ளுங்கள்.',
  heroDescription:
    'குழப்பமான அரசு அறிவிப்புகள், மின் கட்டண ரசீதுகள் மற்றும் சேவை தேவைகளை எளிய, வழிகாட்டப்பட்ட செயல்களாக சகாயக் மாற்றுகிறது.',
  getStarted: 'தொடங்குங்கள்',
  tryDemo: 'டெமோ பார்க்கவும்',
  nav: {
    dashboard: 'முகப்பு',
    documents: 'என் ஆவணங்கள்',
    ask: 'சகாயக்கிடம் கேளுங்கள்',
    actionPlans: 'செயல் திட்டம்',
    cases: 'என் வழக்குகள்',
    reminders: 'நினைவூட்டல்கள்',
    help: 'உதவி',
    settings: 'சுயவிவரம் & அமைப்புகள்',
  },
  dashboard: {
    greeting: 'காலை வணக்கம்! இன்று சகாயக் உங்களுக்கு எப்படி உதவலாம்?',
    greetingSub: 'உங்கள் மொழியில் பேசுங்கள் அல்லது அறிவிப்பைப் பதிவேற்றி எளிய வழிகாட்டுதலைப் பெறுங்கள்.',
    uploadTitle: 'அறிவிப்பு அல்லது பில்லைப் பதிவேற்றவும்',
    uploadSubtitle: 'புகைப்படம் எடுக்கவும் அல்லது ஆவணத்தைப் பதிவேற்றவும்',
    askTitle: 'சகாயக்கிடம் கேளுங்கள்',
    askSubtitle: 'உங்கள் கேள்வியைப் பேசுங்கள்',
    quickActions: 'விரைவு செயல்கள்',
    understandNotice: 'அறிவிப்பைப் புரிந்துகொள்',
    checkDocuments: 'ஆவணங்களைச் சரிபார்',
    trackCase: 'வழக்கைக் கண்காணி',
    setReminder: 'நினைவூட்டல் அமை',
    recentCases: 'சமீபத்திய வழக்குகள்',
    upcomingDeadlines: 'வரவிருக்கும் கடைசி தேதிகள்',
    viewAll: 'அனைத்தையும் பார்',
  },
  upload: {
    title: 'உங்கள் ஆவணத்தைப் பதிவேற்றவும்',
    subtitle: 'அறிவிப்பு, மின் கட்டண பில் அல்லது அரசு கடிதத்தைப் பகிரவும். சகாயக் எளிய தமிழில் விளக்கும்.',
    dropHint: 'உங்கள் ஆவணத்தை இங்கே இழுத்து விடவும் அல்லது கீழே உள்ள விருப்பத்தைத் தேர்ந்தெடுக்கவும்',
    uploadPdf: 'PDF பதிவேற்றம்',
    uploadImage: 'படம் பதிவேற்றம்',
    takePhoto: 'புகைப்படம் எடுக்கவும்',
    supportedTitle: 'மாதிரி ஆவணத்தை முயற்சிக்கவும்',
    readingDoc: 'உங்கள் ஆவணத்தைப் படிக்கிறது…',
    readingSub: 'துறை விவரங்கள், கட்டணத் தொகை, கடைசி தேதி மற்றும் தேவையான ஆவணங்களை எடுக்கிறது',
    viewAnalysis: 'எளிய விளக்கத்தைப் பார்',
  },
  analysis: {
    title: 'ஆவண பகுப்பாய்வு',
    docPreview: 'ஆவண முன்னோட்டம்',
    docType: 'ஆவண வகை',
    department: 'துறை',
    refNumber: 'குறிப்பு எண்',
    amountDue: 'செலுத்த வேண்டிய தொகை',
    dueDate: 'கடைசி தேதி',
    requiredDocs: 'தேவையான ஆவணங்கள்',
    importantWarning: 'முக்கிய எச்சரிக்கை',
    explainButton: 'எனக்கு எளிமையாக விளக்குங்கள்',
    sourceLabel: 'ஆவணத்தில் உள்ள ஆதாரம்',
    confidenceLabel: 'துல்லிய அளவு',
    askAboutDoc: 'சகாயக்கிடம் கேளுங்கள்',
    openActionPlan: 'செயல் திட்டத்தைத் திற',
  },
  voice: {
    title: 'சகாயக்கிடம் கேளுங்கள்',
    subtitle: 'இயல்பாகப் பேசுங்கள். அடுத்து என்ன செய்ய வேண்டும் என்பதை நான் உதவுவேன்.',
    ready: 'கேட்கத் தயாராக உள்ளது',
    listening: 'கேட்கிறது… இப்போது பேசுங்கள்',
    processing: 'உங்கள் கேள்வியைப் புரிந்துகொள்கிறது…',
    speaking: 'பதில் சொல்கிறது…',
    tapToSpeak: 'பேச மைக்ரோஃபோனைத் தட்டவும்',
    tapToStop: 'நிறுத்தத் தட்டவும்',
    explain: 'விளக்கு',
    requiredDocs: 'தேவையான ஆவணங்கள்',
    whatShouldIDo: 'நான் என்ன செய்ய வேண்டும்?',
    setReminder: 'நினைவூட்டல் அமை',
    getHumanHelp: 'மனித உதவி பெறுங்கள்',
    sampleQuestion: 'எனக்கு இந்த மின்சார பில் வந்துள்ளது. இது தவறாக உள்ளது என நினைக்கிறேன். நான் என்ன செய்ய வேண்டும்?',
    sampleResponse:
      'பில் தொகை, கடைசி தேதி மற்றும் மின்சார வாரிய விவரங்களைக் கண்டறிந்துள்ளேன். சிக்கலைப் புரிந்துகொண்டு அடுத்த படிகளைத் தயார் செய்ய உதவுகிறேன்.',
  },
  actionPlan: {
    title: 'உங்கள் செயல் திட்டம்',
    deadline: 'கடைசி தேதி',
    checklistTitle: 'தேவையான ஆவணங்கள் பட்டியல்',
    createDraft: 'மனு நகல் உருவாக்கு',
    setReminder: 'நினைவூட்டல் அமை',
    submit: 'சமர்ப்பிக்கவும்',
    getHumanHelp: 'மனித உதவி பெறுங்கள்',
  },
  tracking: {
    title: 'வழக்கு கண்காணிப்பு',
    currentStatus: 'தற்போதைய நிலை',
    expectedNextStep: 'எதிர்பார்க்கப்படும் அடுத்த படி',
    deadline: 'கடைசி தேதி',
    department: 'துறை',
    referenceNumber: 'குறிப்பு எண்',
    downloadSummary: 'வழக்கு சுருக்கத்தைப் பதிவிறக்கு',
  },
  reminders: {
    title: 'நினைவூட்டல்கள்',
    markDone: 'முடிந்ததாகக் குறி',
    completed: 'முடிந்தது',
    snooze: 'ஒத்திவை',
    delete: 'நீக்கு',
    addReminder: 'புதிய நினைவூட்டல் சேர்',
  },
  help: {
    title: 'மனித உதவி பெறுங்கள்',
    explanation:
      'வழக்கு தெளிவாக இல்லாதபோதோ, அதிக ஆபத்து உள்ளபோதோ அல்லது அதிகாரப்பூர்வ சரிபார்ப்பு தேவைப்படும்போதோ சகாயக் மனித உதவியைப் பரிந்துரைக்கிறது.',
    caseSummary: 'வழக்கு சுருக்கம்',
    uploadedDoc: 'பதிவேற்றப்பட்ட ஆவணம்',
    extractedInfo: 'எடுக்கப்பட்ட தகவல்கள்',
    requestHuman: 'மனித உதவியைக் கோரவும்',
    callSupport: 'உதவி மையத்தை அழைக்கவும்',
    continueSahayak: 'சகாயக்குடன் தொடரவும்',
  },
  documents: {
    title: 'என் ஆவணங்கள்',
    view: 'பார்',
    analyze: 'பகுப்பாய்வு',
    delete: 'நீக்கு',
  },
  settings: {
    title: 'சுயவிவரம் & அமைப்புகள்',
    profile: 'குடிமகன் சுயவிவரம்',
    language: 'விருப்ப மொழி',
    voice: 'குரல் அமைப்புகள்',
    notifications: 'அறிவிப்பு அமைப்புகள்',
    accessibility: 'அணுகல்தன்மை அமைப்புகள்',
    privacy: 'தனியுரிமை அமைப்புகள்',
    largeText: 'பெரிய எழுத்து',
    highContrast: 'அதிக மாறுபாடு (High Contrast)',
    voiceFirstMode: 'குரல்-முதல் முறை',
    reducedAnimations: 'குறைந்த அனிமேஷன்',
  },
  common: {
    searchPlaceholder: 'அறிவிப்புகள், வழக்குகள் அல்லது சேவைகளைத் தேடுங்கள்…',
    backToDashboard: 'முகப்பிற்குத் திரும்பு',
    statusActionRequired: 'நடவடிக்கை தேவை',
    statusDocsNeeded: 'ஆவணங்கள் தேவை',
    statusUnderReview: 'பரிசீலனையில் உள்ளது',
    statusResolved: 'தீர்க்கப்பட்டது',
  },
};

const HI_STRINGS: UIStrings = {
  ...EN_STRINGS,
  appName: 'सहायक (Sahayak)',
  tagline: 'आवाज़-प्रथम नागरिक साथी',
  heroSubtitle: 'अपने नोटिस को समझें। जानें आगे क्या करना है।',
  getStarted: 'शुरू करें',
  tryDemo: 'डेमो देखें',
  nav: {
    dashboard: 'डैशबोर्ड',
    documents: 'मेरे दस्तावेज़',
    ask: 'सहायक से पूछें',
    actionPlans: 'कार्य योजना',
    cases: 'मेरे मामले',
    reminders: 'रिमाइंडर',
    help: 'मदद',
    settings: 'प्रोफ़ाइल और सेटिंग्स',
  },
  dashboard: {
    ...EN_STRINGS.dashboard,
    greeting: 'सुप्रभात! आज सहायक आपकी क्या मदद कर सकता है?',
    uploadTitle: 'नोटिस या बिल अपलोड करें',
    uploadSubtitle: 'फ़ोटो लें या दस्तावेज़ अपलोड करें',
    askTitle: 'सहायक से पूछें',
    askSubtitle: 'अपना सवाल बोलें',
  },
  voice: {
    ...EN_STRINGS.voice,
    title: 'सहायक से पूछें',
    subtitle: 'सहजता से बोलें। मैं आपको आगे का रास्ता समझाऊँगा।',
  },
};

const TE_STRINGS: UIStrings = {
  ...EN_STRINGS,
  appName: 'సహాయక్ (Sahayak)',
  tagline: 'వాయిస్-ఫస్ట్ పౌర సహాయకుడు',
  heroSubtitle: 'మీ నోటీసును అర్థం చేసుకోండి. తర్వాత ఏమి చేయాలో తెలుసుకోండి.',
  getStarted: 'ప్రారంభించండి',
  tryDemo: 'డెమో చూడండి',
  dashboard: {
    ...EN_STRINGS.dashboard,
    greeting: 'శుభోదయం! ఈ రోజు సహాయక్ మీకు ఎలా సహాయపడగలదు?',
    uploadTitle: 'నోటీసు లేదా బిల్లు అప్‌లోడ్ చేయండి',
    askTitle: 'సహాయక్‌ని అడగండి',
  },
};

const KN_STRINGS: UIStrings = {
  ...EN_STRINGS,
  appName: 'ಸಹಾಯಕ್ (Sahayak)',
  tagline: 'ಧ್ವನಿ-ಮೊದಲ ನಾಗರಿಕ ಸಂಗಾತಿ',
  heroSubtitle: 'ನಿಮ್ಮ ನೋಟಿಸ್ ಅನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಿ. ಮುಂದೆ ಏನು ಮಾಡಬೇಕೆಂದು ತಿಳಿಯಿರಿ.',
  getStarted: 'ಪ್ರಾರಂಭಿಸಿ',
  tryDemo: 'ಡೆಮೋ ನೋಡಿ',
  dashboard: {
    ...EN_STRINGS.dashboard,
    greeting: 'ಶುಭೋದಯ! ಇಂದು ಸಹಾಯಕ್ ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಬಹುದು?',
    uploadTitle: 'ನೋಟಿಸ್ ಅಥವಾ ಬಿಲ್ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ',
    askTitle: 'ಸಹಾಯಕ್ ಅನ್ನು ಕೇಳಿ',
  },
};

const ML_STRINGS: UIStrings = {
  ...EN_STRINGS,
  appName: 'സഹായക് (Sahayak)',
  tagline: 'വോയ്‌സ്-ഫസ്റ്റ് പൗര സഹായി',
  heroSubtitle: 'നിങ്ങളുടെ നോട്ടീസ് മനസ്സിലാക്കുക. അടുത്തതായി എന്തുചെയ്യണമെന്ന് അറിയുക.',
  getStarted: 'ആരംഭിക്കുക',
  tryDemo: 'ഡെമോ കാണുക',
  dashboard: {
    ...EN_STRINGS.dashboard,
    greeting: 'സുപ്രഭാതം! ഇന്ന് സഹായക് നിങ്ങളെ എങ്ങനെ സഹായിക്കാം?',
    uploadTitle: 'നോട്ടീസ് അല്ലെങ്കിൽ ബിൽ അപ്‌ലോഡ് ചെയ്യുക',
    askTitle: 'സഹായക്കിനോട് ചോദിക്കുക',
  },
};

export const TRANSLATIONS: Record<LanguageCode, UIStrings> = {
  en: EN_STRINGS,
  ta: TA_STRINGS,
  hi: HI_STRINGS,
  te: TE_STRINGS,
  kn: KN_STRINGS,
  ml: ML_STRINGS,
};
