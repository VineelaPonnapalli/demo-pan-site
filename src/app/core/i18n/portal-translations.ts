import type { PortalLanguage } from '../services/language.service';
import { PAN_REGISTER_TRANSLATIONS, type PanRegisterTranslations } from './pan-register-translations';

export interface PortalTranslationBundle {
  header: {
    govtLine: string;
    deptLine: string;
    portalLine: string;
    languagePrefix: string;
    switchTo: string;
    currentLang: string;
    nav: Record<'home' | 'panServices' | 'itdPan' | 'help', string>;
    navAria: Record<'home' | 'panServices' | 'itdPan' | 'help', string>;
  };
  breadcrumb: { home: string; panApplication: string; panRegister: string; accessibility: string };
  accessibilityPage: {
    title: string;
    intro: string;
    commitmentTitle: string;
    commitment: string;
    featuresTitle: string;
    features: string[];
    screenReaderTitle: string;
    screenReaderIntro: string;
    screenReaders: Array<{ name: string; url: string; ariaLabel: string }>;
    officialTitle: string;
    officialAccessibility: string;
    officialAccessibilityAria: string;
    officialScreenReader: string;
    officialScreenReaderAria: string;
  };
  externalRedirect: {
    title: string;
    intro: string;
    serviceLabel: string;
    pathLabel: string;
    configureHint: string;
    backHome: string;
  };
  footer: {
    accessibility: string;
    skipToMain: string;
    accessibilityStatement: string;
    screenReader: string;
    lastUpdated: string;
    copyright: string;
    linkAria: {
      accessibility: string;
      screenReader: string;
    };
  };
  pan: {
    title: string;
    intro: string;
    keyInfoSr: string;
    keyInfoTitle: string;
    documentsTitle: string;
    documentsNote: string;
    documentsLinkLabel: string;
    documentsLinkAria: string;
    examplesLabel: string;
    feeTitle: string;
    feeAmountSr: string;
    feeNote: string;
    applyTitle: string;
    applyIntro: string;
    proceedTo: string;
    opensNewTab: string;
    quickLinksTitle: string;
    quickLinksIntro: string;
    ekycTitle: string;
    ekycIntro: string;
    ekycStepsAria: string;
    expandStep: string;
    collapseStep: string;
    keyInfo: Array<{ id: string; emphasis?: string; summary: string }>;
    documents: Array<{ id: string; category: string; description: string; examples: string }>;
    fees: Array<{ id: string; label: string; note?: string }>;
    services: Record<
      string,
      { title: string; provider: string; description: string; ariaLabel: string }
    >;
    quickLinks: Record<string, { label: string; description: string; ariaLabel: string }>;
    ekycSteps: Array<{ id: string; title: string; content: string }>;
  };
  panRegister: PanRegisterTranslations;
}

export const PORTAL_TRANSLATIONS: Record<PortalLanguage, PortalTranslationBundle> = {
  en: {
    header: {
      govtLine: 'Government of India',
      deptLine: 'Income Tax Department',
      portalLine: 'PAN Portal',
      languagePrefix: 'Language:',
      switchTo: 'Switch portal language to',
      currentLang: 'Current language is',
      nav: {
        home: 'Home',
        panServices: 'PAN Services',
        itdPan: 'PAN information',
        help: 'Help',
      },
      navAria: {
        home: 'PAN Portal home',
        panServices: 'Jump to PAN application services on this page',
        itdPan: 'Open PAN information page',
        help: 'Open how to apply for PAN help page',
      },
    },
    breadcrumb: {
      home: 'Home',
      panApplication: 'PAN Application',
      panRegister: 'New PAN Application',
      accessibility: 'Accessibility',
    },
    accessibilityPage: {
      title: 'Accessibility Statement',
      intro:
        'The PAN Portal is committed to making PAN-related information and services accessible to all users, including persons with disabilities, in line with Government of India accessibility guidelines.',
      commitmentTitle: 'Our commitment',
      commitment:
        'We aim to provide semantic structure, keyboard navigation, sufficient colour contrast, and screen reader support across this portal. We continue to review and improve accessibility as content and features are updated.',
      featuresTitle: 'Accessibility features on this portal',
      features: [
        'Skip link to jump directly to main content',
        'Semantic HTML5 landmarks (header, navigation, main, footer)',
        'Visible focus indicators on interactive elements',
        'Bilingual interface (English and Hindi)',
        'ARIA labels on buttons, links, and accordion controls',
        'Responsive layout for different screen sizes and zoom levels',
      ],
      screenReaderTitle: 'Screen reader help',
      screenReaderIntro:
        'This portal is designed to work with common screen readers. For best results, use an up-to-date browser and screen reader combination.',
      screenReaders: [
        {
          name: 'NVDA (Windows, free)',
          url: 'https://www.nvaccess.org/',
          ariaLabel: 'NVDA screen reader website, opens in new tab',
        },
        {
          name: 'JAWS (Windows)',
          url: 'https://www.freedomscientific.com/products/software/jaws/',
          ariaLabel: 'JAWS screen reader website, opens in new tab',
        },
        {
          name: 'VoiceOver (macOS / iOS, built-in)',
          url: 'https://www.apple.com/accessibility/voiceover/',
          ariaLabel: 'Apple VoiceOver information, opens in new tab',
        },
        {
          name: 'TalkBack (Android, built-in)',
          url: 'https://support.google.com/accessibility/android/answer/6283677',
          ariaLabel: 'Google TalkBack help, opens in new tab',
        },
      ],
      officialTitle: 'Official portal resources',
      officialAccessibility: 'Official accessibility statement',
      officialAccessibilityAria: 'Open official accessibility statement',
      officialScreenReader: 'Official screen reader help',
      officialScreenReaderAria: 'Open official screen reader help',
    },
    externalRedirect: {
      title: 'External service',
      intro: 'This portal routes you to the configured backend service for the selected action.',
      serviceLabel: 'Service',
      pathLabel: 'Path',
      configureHint: 'Set serviceUrl in environment configuration to connect to your deployment backend.',
      backHome: 'Back to home',
    },
    footer: {
      accessibility: 'Accessibility',
      skipToMain: 'Skip to main content',
      accessibilityStatement: 'Accessibility statement',
      screenReader: 'Screen reader help',
      lastUpdated: 'Last updated:',
      copyright: 'Government of India. All rights reserved.',
      linkAria: {
        accessibility: 'Open accessibility statement for PAN Portal',
        screenReader: 'Open screen reader help on PAN Portal',
      },
    },
    pan: {
      title: 'Apply for Permanent Account Number (PAN)',
      intro:
        'Apply online through an authorised service provider. Select a route below or review key information, documents, and fees before you begin.',
      keyInfoSr: 'Key information for PAN application',
      keyInfoTitle: 'Key Information',
      documentsTitle: 'Documents Required',
      documentsNote:
        'Document requirements may vary by applicant category (individual, HUF, company, etc.). Refer to Form 49A / 49AA instructions on the',
      documentsLinkLabel: 'PAN information page',
      documentsLinkAria: 'Open PAN information page',
      examplesLabel: 'Examples:',
      feeTitle: 'Fee Details',
      feeAmountSr: 'Fee amount:',
      feeNote:
        'Fees are as published for authorised PAN service providers and may be revised by notification. Payment is made on the service provider website.',
      applyTitle: 'Direct Application Options',
      applyIntro:
        'Choose an authorised service provider to apply for a new PAN, request changes or correction, or reprint your PAN card.',
      proceedTo: 'Proceed to',
      opensNewTab: '(opens in new tab)',
      quickLinksTitle: 'Related PAN Services',
      quickLinksIntro:
        'Track application status, apply for Instant e-PAN, download forms, and locate service centers.',
      ekycTitle: 'How to Apply via e-KYC',
      ekycIntro:
        'Expand each step below for guidance on completing an Aadhaar-based e-KYC application.',
      ekycStepsAria: 'e-KYC application steps',
      expandStep: 'Expand step',
      collapseStep: 'Collapse step',
      keyInfo: [
        {
          id: 'pan-definition',
          emphasis: 'PAN',
          summary:
            ' is a ten-character alphanumeric identifier issued by the Income Tax Department under Section 139A of the Income-tax Act, 1961.',
        },
        {
          id: 'pan-mandatory',
          summary:
            'Quoting PAN is mandatory for specified financial transactions, TDS/TCS, and filing of income tax returns.',
        },
        {
          id: 'forms',
          summary:
            'Indian citizens use Form 49A; foreign citizens / entities use Form 49AA for allotment of PAN.',
        },
        {
          id: 'authorised-agencies',
          emphasis: 'authorised service providers',
          summary:
            ' — authorised Protean and UTI service providers only, as notified on the official portal.',
        },
        {
          id: 'ekyc',
          summary:
            'Aadhaar-based e-KYC is available for eligible applicants; keep your Aadhaar-linked mobile number ready for OTP verification.',
        },
      ],
      documents: [
        {
          id: 'poi',
          category: 'Proof of Identity',
          description:
            'Any one document from the authorised list prescribed for PAN application.',
          examples: 'Aadhaar, passport, voter ID, driving licence, ration card with photograph, etc.',
        },
        {
          id: 'poa',
          category: 'Proof of Address',
          description: 'Document establishing address as per the list notified under Rule 114(4).',
          examples:
            'Aadhaar, passport, utility bill, bank account statement, employer certificate, etc.',
        },
        {
          id: 'pob',
          category: 'Proof of Date of Birth',
          description: 'Document evidencing date of birth of the applicant.',
          examples: 'Birth certificate, matriculation certificate, passport, Aadhaar, etc.',
        },
        {
          id: 'photo',
          category: 'Photograph',
          description: 'Required where physical submission or non e-KYC mode is applicable.',
          examples:
            'Recent colour photograph as per specifications on the service provider portal.',
        },
      ],
      fees: [
        {
          id: 'fee-india',
          label: 'Communication address in India',
          note: 'Excludes applicable GST; payable online at the time of application.',
        },
        {
          id: 'fee-foreign',
          label: 'Communication address outside India',
          note: 'Includes dispatch charges for communication address outside India.',
        },
      ],
      services: {
        'protean': {
          title: 'Apply through Protean',
          provider:
            'Protean e-Gov Technologies Limited',
          description:
            'Apply for a new PAN, changes or correction in PAN data, and reprint of PAN card through the authorised Protean portal.',
          ariaLabel: 'Start new PAN application on this portal',
        },
        uti: {
          title: 'Apply through UTI',
          provider: 'UTI Infrastructure Technology And Services Limited',
          description:
            'Apply for a new PAN, changes or correction in PAN data, and reprint of PAN card through the authorised UTI portal.',
          ariaLabel: 'Apply for PAN through UTI portal',
        },
      },
      quickLinks: {
        'instant-epan': {
          label: 'Instant e-PAN (free)',
          description: 'Allotment of PAN using Aadhaar on the e-filing portal.',
          ariaLabel: 'Apply for Instant e-PAN',
        },
        'track-protean': {
          label: 'Track PAN status — Protean',
          description: 'Track application status using acknowledgement number.',
          ariaLabel: 'Track PAN application status on Protean portal',
        },
        'track-uti': {
          label: 'Track PAN status — UTI',
          description: 'Track application status using acknowledgement number.',
          ariaLabel: 'Track PAN application status on UTI portal',
        },
        'track-provider-a': {
          label: 'Track PAN status — Provider A',
          description: 'Status tracking via the central portal.',
          ariaLabel: 'Track PAN status for Protean applications',
        },
        'track-provider-b': {
          label: 'Track PAN status — Provider B',
          description: 'Status tracking via the central portal.',
          ariaLabel: 'Track PAN status for UTI applications',
        },
        'pan-form': {
          label: 'Download PAN application / correction form',
          description: 'Form for changes or correction in PAN data (PDF).',
          ariaLabel: 'Download PAN correction form',
        },
        'protean-centers': {
          label: 'Protean PAN application centers',
          description: 'Locate TIN/PAN facilitation centers.',
          ariaLabel: 'Find Protean PAN application centers',
        },
        'uti-centers': {
          label: 'UTI branch locator',
          description: 'Find UTI PAN application centers.',
          ariaLabel: 'Find UTI PAN application branches',
        },
      },
      ekycSteps: [
        {
          id: 'step-1',
          title: 'Step 1: Select application type',
          content:
            'On the authorised portal, choose Form 49A (Indian citizens) or Form 49AA (foreign citizens) and the relevant request type (new PAN, change/correction, or reprint).',
        },
        {
          id: 'step-2',
          title: 'Step 2: Fill applicant details',
          content:
            'Enter personal or entity particulars exactly as they appear on your supporting documents. Verify spelling and date formats before proceeding.',
        },
        {
          id: 'step-3',
          title: 'Step 3: Authenticate via Aadhaar e-KYC',
          content:
            'Complete Aadhaar-based e-KYC where available. An OTP is sent to the mobile number registered with Aadhaar for verification.',
        },
        {
          id: 'step-4',
          title: 'Step 4: Upload documents (if applicable)',
          content:
            'Upload scanned copies of prescribed proofs when required. Files must meet format, resolution, and size limits specified on the portal.',
        },
        {
          id: 'step-5',
          title: 'Step 5: Pay application fee',
          content:
            'Pay the applicable processing fee online based on your communication address (India or outside India). Save the payment acknowledgement.',
        },
        {
          id: 'step-6',
          title: 'Step 6: Submit and download acknowledgement',
          content:
            'Review all entries, digitally sign where required, submit the application, and download the acknowledgement slip with your 15-digit acknowledgement number.',
        },
      ],
    },
    panRegister: PAN_REGISTER_TRANSLATIONS.en,
  },
  hi: {
    header: {
      govtLine: 'भारत सरकार',
      deptLine: 'आयकर विभाग',
      portalLine: 'पैन पोर्टल',
      languagePrefix: 'भाषा:',
      switchTo: 'पोर्टल भाषा इसमें बदलें',
      currentLang: 'वर्तमान भाषा',
      nav: {
        home: 'मुख्य पृष्ठ',
        panServices: 'पैन सेवाएँ',
        itdPan: 'पैन जानकारी',
        help: 'सहायता',
      },
      navAria: {
        home: 'पैन पोर्टल मुख्य पृष्ठ',
        panServices: 'इस पृष्ठ पर पैन आवेदन सेवाओं पर जाएँ',
        itdPan: 'आयकर विभाग पोर्टल पर पैन जानकारी, नई विंडो में खुलता है',
        help: 'आयकर विभाग पोर्टल पर पैन के लिए आवेदन कैसे करें, नई विंडो में खुलता है',
      },
    },
    breadcrumb: {
      home: 'मुख्य पृष्ठ',
      panApplication: 'पैन आवेदन',
      panRegister: 'नया पैन आवेदन',
      accessibility: 'सुगम्यता',
    },
    accessibilityPage: {
      title: 'सुगम्यता विवरण',
      intro:
        'पैन पोर्टल का उद्देश्य सभी उपयोगकर्ताओं, जिनमें दिव्यांगजन भी शामिल हैं, के लिए पैन संबंधी जानकारी और सेवाएँ सुलभ बनाना है, भारत सरकार की सुगम्यता दिशानिर्देशों के अनुरूप।',
      commitmentTitle: 'हमारी प्रतिबद्धता',
      commitment:
        'हम इस पोर्टल पर सार्थक संरचना, कीबोर्ड नेविगेशन, पर्याप्त रंग कंट्रास्ट और स्क्रीन रीडर समर्थन प्रदान करने का प्रयास करते हैं। सामग्री और सुविधाओं के अद्यतन के साथ सुगम्यता की समीक्षा जारी रहती है।',
      featuresTitle: 'इस पोर्टल पर सुगम्यता सुविधाएँ',
      features: [
        'मुख्य सामग्री पर सीधे जाने के लिए स्किप लिंक',
        'सार्थक HTML5 लैंडमार्क (हेडर, नेविगेशन, मुख्य, फुटर)',
        'इंटरैक्टिव तत्वों पर दृश्य फोकस संकेत',
        'द्विभाषी इंटरफ़ेस (अंग्रेज़ी और हिंदी)',
        'बटन, लिंक और अकॉर्डियन नियंत्रणों पर ARIA लेबल',
        'विभिन्न स्क्रीन आकार और ज़ूम स्तर के लिए उत्तरदायी लेआउट',
      ],
      screenReaderTitle: 'स्क्रीन रीडर सहायता',
      screenReaderIntro:
        'यह पोर्टल सामान्य स्क्रीन रीडर के साथ काम करने हेतु डिज़ाइन किया गया है। सर्वोत्तम परिणाम के लिए अद्यतन ब्राउज़र और स्क्रीन रीडर का उपयोग करें।',
      screenReaders: [
        {
          name: 'NVDA (Windows, निःशुल्क)',
          url: 'https://www.nvaccess.org/',
          ariaLabel: 'NVDA स्क्रीन रीडर वेबसाइट, नई विंडो में खुलता है',
        },
        {
          name: 'JAWS (Windows)',
          url: 'https://www.freedomscientific.com/products/software/jaws/',
          ariaLabel: 'JAWS स्क्रीन रीडर वेबसाइट, नई विंडो में खुलता है',
        },
        {
          name: 'VoiceOver (macOS / iOS, अंतर्निहित)',
          url: 'https://www.apple.com/accessibility/voiceover/',
          ariaLabel: 'Apple VoiceOver जानकारी, नई विंडो में खुलता है',
        },
        {
          name: 'TalkBack (Android, अंतर्निहित)',
          url: 'https://support.google.com/accessibility/android/answer/6283677',
          ariaLabel: 'Google TalkBack सहायता, नई विंडो में खुलता है',
        },
      ],
      officialTitle: 'आधिकारिक पोर्टल संसाधन',
      officialAccessibility: 'आधिकारिक सुगम्यता विवरण',
      officialAccessibilityAria: 'आधिकारिक सुगम्यता विवरण खोलें',
      officialScreenReader: 'आधिकारिक स्क्रीन रीडर सहायता',
      officialScreenReaderAria: 'आधिकारिक स्क्रीन रीडर सहायता खोलें',
    },
    externalRedirect: {
      title: 'बाहरी सेवा',
      intro: 'यह पोर्टल चयनित क्रिया के लिए कॉन्फ़िगर किए गए बैकएंड सेवा पर मार्गदर्शन करता है।',
      serviceLabel: 'सेवा',
      pathLabel: 'पथ',
      configureHint: 'अपने परिनियोजन बैकएंड से कनेक्ट करने के लिए environment में serviceUrl सेट करें।',
      backHome: 'मुख्य पृष्ठ पर वापस',
    },
    footer: {
      accessibility: 'सुगम्यता',
      skipToMain: 'मुख्य सामग्री पर जाएँ',
      accessibilityStatement: 'सुगम्यता विवरण',
      screenReader: 'स्क्रीन रीडर सहायता',
      lastUpdated: 'अंतिम अद्यतन:',
      copyright: 'भारत सरकार। सर्वाधिकार सुरक्षित।',
      linkAria: {
        accessibility: 'पैन पोर्टल का सुगम्यता विवरण खोलें',
        screenReader: 'पैन पोर्टल पर स्क्रीन रीडर सहायता खोलें',
      },
    },
    pan: {
      title: 'स्थायी खाता संख्या (पैन) के लिए आवेदन करें',
      intro:
        'अधिकृत सेवा प्रदाता के माध्यम से ऑनलाइन आवेदन करें। आवेदन शुरू करने से पहले नीचे मार्ग चुनें या मुख्य जानकारी, दस्तावेज़ और शुल्क देखें।',
      keyInfoSr: 'पैन आवेदन के लिए मुख्य जानकारी',
      keyInfoTitle: 'मुख्य जानकारी',
      documentsTitle: 'आवश्यक दस्तावेज़',
      documentsNote:
        'दस्तावेज़ आवश्यकताएँ आवेदक श्रेणी (व्यक्ति, एचयूएफ, कंपनी आदि) के अनुसार भिन्न हो सकती हैं। फॉर्म 49A / 49AA निर्देश देखें',
      documentsLinkLabel: 'पैन जानकारी पृष्ठ',
      documentsLinkAria: 'पैन जानकारी पृष्ठ खोलें',
      examplesLabel: 'उदाहरण:',
      feeTitle: 'शुल्क विवरण',
      feeAmountSr: 'शुल्क राशि:',
      feeNote:
        'शुल्क अधिकृत पैन सेवा प्रदाताओं द्वारा प्रकाशित हैं और अधिसूचना से संशोधित हो सकते हैं। भुगतान सेवा प्रदाता की वेबसाइट पर किया जाता है।',
      applyTitle: 'प्रत्यक्ष आवेदन विकल्प',
      applyIntro:
        'नया पैन, संशोधन/सुधार या पैन कार्ड पुनर्मुद्रण के लिए अधिकृत सेवा प्रदाता चुनें।',
      proceedTo: 'इस पर आगे बढ़ें',
      opensNewTab: '(नई विंडो में खुलता है)',
      quickLinksTitle: 'संबंधित पैन सेवाएँ',
      quickLinksIntro:
        'आवेदन स्थिति ट्रैक करें, तत्काल ई-पैन के लिए आवेदन करें, फॉर्म डाउनलोड करें और सेवा केंद्र खोजें — आधिकारिक आयकर पोर्टल के अनुरूप।',
      ekycTitle: 'ई-केवाईसी के माध्यम से आवेदन कैसे करें',
      ekycIntro:
        'आधार आधारित ई-केवाईसी आवेदन पूरा करने के लिए प्रत्येक चरण का मार्गदर्शन देखें।',
      ekycStepsAria: 'ई-केवाईसी आवेदन चरण',
      expandStep: 'चरण विस्तृत करें',
      collapseStep: 'चरण संक्षिप्त करें',
      keyInfo: [
        {
          id: 'pan-definition',
          emphasis: 'पैन',
          summary:
            ' आयकर विभाग द्वारा आयकर अधिनियम, 1961 की धारा 139A के तहत जारी दस अक्षरों का अल्फ़ान्यूमेरिक पहचानकर्ता है।',
        },
        {
          id: 'pan-mandatory',
          summary:
            'निर्दिष्ट वित्तीय लेनदेन, टीडीएस/टीसीएस और आयकर रिटर्न दाखिल करने के लिए पैन उद्धृत करना अनिवार्य है।',
        },
        {
          id: 'forms',
          summary:
            'भारतीय नागरिक फॉर्म 49A का उपयोग करते हैं; विदेशी नागरिक/संस्थाएँ पैन आवंटन के लिए फॉर्म 49AA का उपयोग करती हैं।',
        },
        {
          id: 'authorised-agencies',
          emphasis: 'अधिकृत सेवा प्रदाता',
          summary:
            ' — केवल प्रोटीन (एनएसडीएल) और यूटीआईटीएसएल — जैसा कि आधिकारिक आयकर पोर्टल पर अधिसूचित है।',
        },
        {
          id: 'ekyc',
          summary:
            'पात्र आवेदकों के लिए आधार आधारित ई-केवाईसी उपलब्ध है; ओटीपी सत्यापन के लिए आधार से जुड़ा मोबाइल नंबर तैयार रखें।',
        },
      ],
      documents: [
        {
          id: 'poi',
          category: 'पहचान का प्रमाण',
          description: 'पैन आवेदन के लिए अधिसूचित सूची से कोई एक दस्तावेज़।',
          examples: 'आधार, पासपोर्ट, मतदाता पहचान पत्र, ड्राइविंग लाइसेंस आदि।',
        },
        {
          id: 'poa',
          category: 'पते का प्रमाण',
          description: 'नियम 114(4) के तहत अधिसूचित सूची के अनुसार पता प्रमाण।',
          examples: 'आधार, पासपोर्ट, उपयोगिता बिल, बैंक विवरण, नियोक्ता प्रमाणपत्र आदि।',
        },
        {
          id: 'pob',
          category: 'जन्म तिथि का प्रमाण',
          description: 'आवेदक की जन्म तिथि प्रमाणित करने वाला दस्तावेज़।',
          examples: 'जन्म प्रमाण पत्र, मैट्रिकulation प्रमाणपत्र, पासपोर्ट, आधार आदि।',
        },
        {
          id: 'photo',
          category: 'फोटोग्राफ',
          description: 'जहाँ भौतिक जमा या गैर ई-केवाईसी मोड लागू हो।',
          examples: 'सेवा प्रदाता पोर्टल पर निर्दिष्ट विनिर्देशों के अनुसार हालिया रंगीन फोटो।',
        },
      ],
      fees: [
        {
          id: 'fee-india',
          label: 'भारत में संचार पता',
          note: 'लागू जीएसटी को छोड़कर; आवेदन के समय ऑनलाइन भुगतान।',
        },
        {
          id: 'fee-foreign',
          label: 'भारत के बाहर संचार पता',
          note: 'भारत के बाहर पते के लिए प्रेषण शुल्क शामिल।',
        },
      ],
      services: {
        'protean': {
          title: 'प्रोटीन के माध्यम से आवेदन',
          provider: 'प्रोटीन ई-गव टेक्नोलॉजीज़ लिमिटेड',
          description:
            'अधिकृत प्रोटीन पोर्टल के माध्यम से नया पैन, संशोधन या पैन कार्ड पुनर्मुद्रण के लिए आवेदन करें।',
          ariaLabel: 'इस पोर्टल पर नया पैन आवेदन शुरू करें',
        },
        uti: {
          title: 'यूटीआई के माध्यम से आवेदन',
          provider: 'यूटीआई इन्फ्रास्ट्रक्चर टेक्नोलॉजी एंड सर्विसेज लिमिटेड',
          description:
            'अधिकृत यूटीआई पोर्टल के माध्यम से नया पैन, संशोधन या पैन कार्ड पुनर्मुद्रण।',
          ariaLabel: 'यूटीआई पोर्टल पर पैन के लिए आवेदन',
        },
      },
      quickLinks: {
        'instant-epan': {
          label: 'तत्काल ई-पैन (निःशुल्क)',
          description: 'आयकर ई-फाइलिंग पोर्टल पर आधार से पैन आवंटन।',
          ariaLabel: 'ई-फाइलिंग पोर्टल पर तत्काल ई-पैन, नई विंडो में खुलता है',
        },
        'track-protean': {
          label: 'पैन स्थिति ट्रैक करें — प्रोटीन',
          description: 'पावती संख्या से आवेदन स्थिति ट्रैक करें।',
          ariaLabel: 'प्रोटीन पोर्टल पर पैन स्थिति, नई विंडो में खुलता है',
        },
        'track-uti': {
          label: 'पैन स्थिति ट्रैक करें — यूटीआई',
          description: 'पावती संख्या से आवेदन स्थिति ट्रैक करें।',
          ariaLabel: 'यूटीआई पोर्टल पर पैन स्थिति',
        },
        'track-provider-a': {
          label: 'पैन स्थिति — प्रदाता A',
          description: 'आयकर विभाग पोर्टल के माध्यम से स्थिति ट्रैकिंग।',
          ariaLabel: 'आयकर पोर्टल पर प्रोटीन पैन स्थिति, नई विंडो में खुलता है',
        },
        'track-provider-b': {
          label: 'पैन स्थिति — प्रदाता B',
          description: 'आयकर विभाग पोर्टल के माध्यम से स्थिति ट्रैकिंग।',
          ariaLabel: 'आयकर पोर्टल पर यूटीआईटीएसएल पैन स्थिति, नई विंडो में खुलता है',
        },
        'pan-form': {
          label: 'पैन आवेदन / संशोधन फॉर्म डाउनलोड',
          description: 'पैन डेटा में परिवर्तन या सुधार का फॉर्म (PDF)।',
          ariaLabel: 'आयकर पोर्टल से पैन संशोधन फॉर्म, नई विंडो में खुलता है',
        },
        'protean-centers': {
          label: 'प्रोटीन पैन आवेदन केंद्र',
          description: 'टीआईएन/पैन सुविधा केंद्र खोजें।',
          ariaLabel: 'प्रोटीन पैन केंद्र खोजें, नई विंडो में खुलता है',
        },
        'uti-centers': {
          label: 'यूटीआई शाखा खोज',
          description: 'यूटीआईटीएसएल पैन आवेदन केंद्र खोजें।',
          ariaLabel: 'यूटीआईटीएसएल शाखाएँ खोजें, नई विंडो में खुलता है',
        },
      },
      ekycSteps: [
        {
          id: 'step-1',
          title: 'चरण 1: आवेदन प्रकार चुनें',
          content:
            'अधिकृत पोर्टल पर फॉर्म 49A (भारतीय) या फॉर्म 49AA (विदेशी) और अनुरोध प्रकार (नया पैन, संशोधन या पुनर्मुद्रण) चुनें।',
        },
        {
          id: 'step-2',
          title: 'चरण 2: आवेदक विवरण भरें',
          content:
            'व्यक्तिगत या संस्था विवरण सहायक दस्तावेज़ों के अनुसार सटीक दर्ज करें। आगे बढ़ने से पहले वर्तनी और तिथि प्रारूप जाँचें।',
        },
        {
          id: 'step-3',
          title: 'चरण 3: आधार ई-केवाईसी से प्रमाणित करें',
          content:
            'जहाँ उपलब्ध हो आधार आधारित ई-केवाईसी पूरा करें। आधार से जुड़े मोबाइल पर ओटीपी भेजा जाता है।',
        },
        {
          id: 'step-4',
          title: 'चरण 4: दस्तावेज़ अपलोड करें (यदि लागू)',
          content:
            'आवश्यक होने पर निर्धारित प्रमाणों की स्कैन कॉपी अपलोड करें। फ़ाइल प्रारूप और आकार सीमा का पालन करें।',
        },
        {
          id: 'step-5',
          title: 'चरण 5: आवेदन शुल्क भुगतान',
          content:
            'संचार पते (भारत या विदेश) के अनुसार ऑनलाइन शुल्क भुगतान करें। भुगतान पावती सहेजें।',
        },
        {
          id: 'step-6',
          title: 'चरण 6: जमा करें और पावती डाउनलोड करें',
          content:
            'सभी प्रविष्टियाँ जाँचें, आवश्यकतानुसार डिजिटल हस्ताक्षर करें, आवेदन जमा करें और 15 अंकों की पावती संख्या वाली पर्ची डाउनलोड करें।',
        },
      ],
    },
    panRegister: PAN_REGISTER_TRANSLATIONS.hi,
  },
};
