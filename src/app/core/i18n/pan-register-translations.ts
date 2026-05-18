import type { PortalLanguage } from '../services/language.service';

export interface PanRegisterTranslations {
  title: string;
  subtitle: string;
  stepsHint: string;
  applicationTypeLabel: string;
  applicationTypeHint: string;
  applicationTypePlaceholder: string;
  applicantCategoryLabel: string;
  applicantCategoryHint: string;
  applicantCategoryPlaceholder: string;
  applicantInfoTitle: string;
  firstName: string;
  firstNameHint: string;
  middleName: string;
  middleNameHint: string;
  lastName: string;
  lastNameHint: string;
  dateOfBirth: string;
  dateOfBirthHint: string;
  email: string;
  emailHint: string;
  mobile: string;
  mobileHint: string;
  citizenLabel: string;
  citizenYes: string;
  citizenNo: string;
  consentLabel: string;
  submit: string;
  reset: string;
  cancel: string;
  successTitle: string;
  successIntro: string;
  printCard: string;
  applyAnother: string;
  backHome: string;
  errors: { required: string; email: string; mobile: string };
  applicationTypes: Record<string, string>;
  categories: Record<string, string>;
  card: {
    title: string;
    department: string;
    pan: string;
    name: string;
    dob: string;
    email: string;
    mobile: string;
    acknowledgement: string;
    issued: string;
    demoNote: string;
  };
}

export const PAN_REGISTER_TRANSLATIONS: Record<PortalLanguage, PanRegisterTranslations> = {
  en: {
    title: 'New PAN application',
    subtitle:
      'Complete the form below to apply for a new Permanent Account Number. This is a demonstration portal — no data is sent to external services.',
    stepsHint:
      'You are 4 steps away from completing your online PAN application: select type, choose category, enter details, and submit.',
    applicationTypeLabel: 'Select PAN application type',
    applicationTypeHint: '(New or change request)',
    applicationTypePlaceholder: '— Please select —',
    applicantCategoryLabel: 'Select applicant category',
    applicantCategoryHint: '(Individual, trust, HUF, company, …)',
    applicantCategoryPlaceholder: '— Please select —',
    applicantInfoTitle: 'Applicant information',
    firstName: 'First name',
    firstNameHint: 'Enter your first name as on identity proof.',
    middleName: 'Middle name',
    middleNameHint: 'Optional.',
    lastName: 'Last name / surname',
    lastNameHint: 'Enter your surname as on identity proof.',
    dateOfBirth: 'Date of birth / incorporation',
    dateOfBirthHint: 'For individuals, use date of birth (DD/MM/YYYY).',
    email: 'Email ID',
    emailHint: 'Your e-PAN confirmation will be sent to this email.',
    mobile: 'Mobile number',
    mobileHint: '10-digit Indian mobile number for status updates.',
    citizenLabel: 'Citizen of India',
    citizenYes: 'Yes',
    citizenNo: 'No',
    consentLabel:
      'I consent to processing of the information submitted on this portal for PAN allotment demonstration purposes, in line with the portal privacy notice.',
    submit: 'Submit application',
    reset: 'Reset',
    cancel: 'Cancel',
    successTitle: 'PAN allotted successfully',
    successIntro:
      'Your application has been processed. Save or print your PAN card below. This is a demo allotment for training purposes only.',
    printCard: 'Print PAN card',
    applyAnother: 'Apply for another PAN',
    backHome: 'Back to home',
    errors: {
      required: 'This field is required.',
      email: 'Enter a valid email address.',
      mobile: 'Enter a valid 10-digit mobile number starting with 6–9.',
    },
    applicationTypes: {
      'new-indian-citizen': 'New PAN — Indian citizen',
      'new-indian-entity': 'New PAN — Indian entity',
      'new-foreign-citizen': 'New PAN — foreign citizen',
      'new-foreign-entity': 'New PAN — foreign entity',
      'change-reprint': 'Changes / correction or reprint of PAN card',
    },
    categories: {
      individual: 'Individual',
      aop: 'Association of persons',
      boi: 'Body of individuals',
      company: 'Company',
      trust: 'Trust',
      llp: 'Limited liability partnership',
      firm: 'Firm',
      government: 'Government',
      huf: 'Hindu undivided family',
      ajp: 'Artificial juridical person',
      'local-authority': 'Local authority',
    },
    card: {
      title: 'Permanent Account Number',
      department: 'PAN Portal',
      pan: 'PAN',
      name: 'Name',
      dob: 'Date of birth',
      email: 'Email',
      mobile: 'Mobile',
      acknowledgement: 'Acknowledgement no.',
      issued: 'Issued on',
      demoNote: 'Demo e-PAN for illustration only. Not valid for official use.',
    },
  },
  hi: {
    title: 'नया पैन आवेदन',
    subtitle:
      'नई स्थायी खाता संख्या के लिए नीचे का फॉर्म भरें। यह प्रदर्शन पोर्टल है — कोई डेटा बाहरी सेवाओं को नहीं भेजा जाता।',
    stepsHint:
      'ऑनलाइन पैन आवेदन पूरा करने के 4 चरण: प्रकार चुनें, श्रेणी चुनें, विवरण दर्ज करें, जमा करें।',
    applicationTypeLabel: 'पैन आवेदन प्रकार चुनें',
    applicationTypeHint: '(नया या परिवर्तन अनुरोध)',
    applicationTypePlaceholder: '— कृपया चुनें —',
    applicantCategoryLabel: 'आवेदक श्रेणी चुनें',
    applicantCategoryHint: '(व्यक्ति, ट्रस्ट, एचयूएफ, कंपनी, …)',
    applicantCategoryPlaceholder: '— कृपया चुनें —',
    applicantInfoTitle: 'आवेदक की जानकारी',
    firstName: 'पहला नाम',
    firstNameHint: 'पहचान प्रमाण के अनुसार पहला नाम दर्ज करें।',
    middleName: 'मध्य नाम',
    middleNameHint: 'वैकल्पिक।',
    lastName: 'अंतिम नाम / उपनाम',
    lastNameHint: 'पहचान प्रमाण के अनुसार उपनाम दर्ज करें।',
    dateOfBirth: 'जन्म / निगमन तिथि',
    dateOfBirthHint: 'व्यक्तियों के लिए जन्म तिथि (DD/MM/YYYY)।',
    email: 'ईमेल आईडी',
    emailHint: 'ई-पैन पुष्टि इस ईमेल पर भेजी जाएगी।',
    mobile: 'मोबाइल नंबर',
    mobileHint: 'स्थिति अपडेट के लिए 10 अंकों का भारतीय मोबाइल।',
    citizenLabel: 'भारत का नागरिक',
    citizenYes: 'हाँ',
    citizenNo: 'नहीं',
    consentLabel:
      'मैं इस पोर्टल पर पैन आवंटन प्रदर्शन हेतु जमा की गई जानकारी के प्रसंस्करण के लिए सहमति देता/देती हूँ।',
    submit: 'आवेदन जमा करें',
    reset: 'रीसेट',
    cancel: 'रद्द करें',
    successTitle: 'पैन सफलतापूर्वक आवंटित',
    successIntro:
      'आपका आवेदन संसाधित हो गया। नीचे अपना पैन कार्ड सहेजें या प्रिंट करें। यह केवल प्रशिक्षण हेतु डेमो है।',
    printCard: 'पैन कार्ड प्रिंट करें',
    applyAnother: 'दूसरे पैन के लिए आवेदन',
    backHome: 'मुख्य पृष्ठ',
    errors: {
      required: 'यह फ़ील्ड आवश्यक है।',
      email: 'मान्य ईमेल दर्ज करें।',
      mobile: '6–9 से शुरू होने वाला मान्य 10 अंकों का मोबाइल दर्ज करें।',
    },
    applicationTypes: {
      'new-indian-citizen': 'नया पैन — भारतीय नागरिक',
      'new-indian-entity': 'नया पैन — भारतीय संस्था',
      'new-foreign-citizen': 'नया पैन — विदेशी नागरिक',
      'new-foreign-entity': 'नया पैन — विदेशी संस्था',
      'change-reprint': 'परिवर्तन / सुधार या पैन कार्ड पुनर्मुद्रण',
    },
    categories: {
      individual: 'व्यक्ति',
      aop: 'व्यक्तियों का संघ',
      boi: 'व्यक्तियों का निकाय',
      company: 'कंपनी',
      trust: 'ट्रस्ट',
      llp: 'सीमित देयता भागीदारी',
      firm: 'फर्म',
      government: 'सरकार',
      huf: 'हिंदू अविभाजित परिवार',
      ajp: 'कृत्रिम न्यायिक व्यक्ति',
      'local-authority': 'स्थानीय प्राधिकरण',
    },
    card: {
      title: 'स्थायी खाता संख्या',
      department: 'पैन पोर्टल',
      pan: 'पैन',
      name: 'नाम',
      dob: 'जन्म तिथि',
      email: 'ईमेल',
      mobile: 'मोबाइल',
      acknowledgement: 'पावती संख्या',
      issued: 'जारी तिथि',
      demoNote: 'केवल प्रदर्शन हेतु डेमो ई-पैन। आधिकारिक उपयोग हेतु मान्य नहीं।',
    },
  },
};
