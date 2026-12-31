import type { LanguageCode, ProjectStatus, RequestStatus, ServiceType } from '../types';

export interface TranslationDict {
  nav: {
    home: string;
    services: string;
    request: string;
    portal: string;
    admin: string;
    contact: string;
    startProject: string;
    installApp: string;
    signOut: string;
    signIn: string;
  };
  hero: {
    locationLine: string;
    slogan: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
  };
  trust: {
    items: { title: string; detail: string }[];
  };
  services: {
    heading: string;
    lead: string;
    requestThis: string;
    deliverablesLabel: string;
    timelineLabel: string;
    list: Record<
      ServiceType,
      {
        num: string;
        title: string;
        short: string;
        description: string;
        timeline: string;
        deliverables: string[];
      }
    >;
  };
  auth: {
    titleSignIn: string;
    titleRegister: string;
    subtitle: string;
    googleBtn: string;
    orDivider: string;
    emailLabel: string;
    passwordLabel: string;
    nameLabel: string;
    phoneLabel: string;
    submitSignIn: string;
    submitRegister: string;
    switchToRegister: string;
    switchToSignIn: string;
    forgotPassword: string;
    resetSent: string;
    verifyTitle: string;
    verifyBody: string;
    resendVerify: string;
    refreshVerify: string;
    emailDisabledNote: string;
  };
  request: {
    heading: string;
    lead: string;
    signInPromptTitle: string;
    signInPromptBody: string;
    nameLabel: string;
    phoneLabel: string;
    emailLabel: string;
    serviceLabel: string;
    budgetLabel: string;
    budgetOptional: string;
    descLabel: string;
    descPlaceholder: string;
    submitBtn: string;
    submitting: string;
    successTitle: string;
    successBody: string;
    viewRequests: string;
    submitAnother: string;
    validationError: string;
  };
  portal: {
    heading: string;
    welcome: string;
    adminButton: string;
    profileTab: string;
    projectsTab: string;
    requestsTab: string;
    noProjects: string;
    noProjectsHint: string;
    noRequests: string;
    noRequestsHint: string;
    updatesTitle: string;
    noUpdates: string;
    progressLabel: string;
    dueLabel: string;
    latestUpdateLabel: string;
    adminNoteLabel: string;
    withdrawBtn: string;
    saveProfile: string;
    savingProfile: string;
    profileSaved: string;
    companyLabel: string;
    languageLabel: string;
    closeLabel: string;
  };
  admin: {
    heading: string;
    deniedTitle: string;
    deniedBody: string;
    requestsTab: string;
    projectsTab: string;
    customersTab: string;
    accessTab: string;
    convertBtn: string;
    newProjectBtn: string;
    postUpdateBtn: string;
    saveChanges: string;
    statusLabel: string;
    noteLabel: string;
    progressLabel: string;
    milestoneLabel: string;
    messageLabel: string;
    dueDateLabel: string;
    titleLabel: string;
    summaryLabel: string;
    customerSelectLabel: string;
    addAdminTitle: string;
    addAdminBtn: string;
    adminUidLabel: string;
    adminEmailLabel: string;
    removeAdmin: string;
    filterAll: string;
  };
  contact: {
    heading: string;
    lead: string;
    whatsappTitle: string;
    whatsappAction: string;
    phoneTitle: string;
    phoneAction: string;
    emailTitle: string;
    emailAction: string;
    officeTitle: string;
    hoursTitle: string;
    apkTitle: string;
    apkBody: string;
    apkStep1: string;
    apkStep2: string;
    apkStep3: string;
  };
  statuses: {
    request: Record<RequestStatus, string>;
    project: Record<ProjectStatus, string>;
  };
  common: {
    loading: string;
    offlineBanner: string;
    cancel: string;
    close: string;
    allRights: string;
  };
}

export const LANGUAGE_OPTIONS: { code: LanguageCode; label: string; native: string }[] = [
  { code: 'en', label: 'EN', native: 'English' },
  { code: 'am', label: 'አማ', native: 'አማርኛ' },
  { code: 'om', label: 'OM', native: 'Afaan Oromo' },
];

export const TRANSLATIONS: Record<LanguageCode, TranslationDict> = {
  en: {
    nav: {
      home: 'Home',
      services: 'Services',
      request: 'Request',
      portal: 'Dashboard',
      admin: 'Admin',
      contact: 'Contact',
      startProject: 'Request Project',
      installApp: 'Install App',
      signOut: 'Sign Out',
      signIn: 'Sign In',
    },
    hero: {
      locationLine: 'Addis Ababa, Ethiopia · Digital Product Studio',
      slogan: 'Building the Digital Future.',
      subtitle:
        'Websites, Android applications, brand identity, AI automation, and digital growth engineered for ambitious Ethiopian businesses.',
      primaryCta: 'Request a Project',
      secondaryCta: 'Explore Services',
    },
    trust: {
      items: [
        { title: 'Ethiopian Market Focus', detail: 'Built for local payments, networks, and trilingual users.' },
        { title: 'Trilingual Experience', detail: 'English, Amharic, and Afaan Oromo support across platforms.' },
        { title: 'Verified Security', detail: 'Protected cloud database keeping every client record private.' },
        { title: 'Direct Studio Line', detail: 'Fast communication over WhatsApp, phone, and project portal.' },
      ],
    },
    services: {
      heading: 'Core Digital Services',
      lead: 'End-to-end engineering, design, and growth tailored to launch and scale modern companies in Ethiopia.',
      requestThis: 'Request this service',
      deliverablesLabel: 'Included Deliverables',
      timelineLabel: 'Typical Timeline',
      list: {
        website: {
          num: '01',
          title: 'Website Development',
          short: 'Fast, mobile-first business websites, e-commerce platforms, and custom web portals.',
          description:
            'Responsive company websites, booking platforms, and secure customer portals built for speed on Ethiopian mobile networks.',
          timeline: '2 – 6 weeks',
          deliverables: [
            'Responsive mobile & desktop UI',
            'Multilingual content setup (EN / አማ / OM)',
            'SEO structure & fast hosting setup',
            'Admin content controls & SSL security',
          ],
        },
        mobile: {
          num: '02',
          title: 'Mobile App Development',
          short: 'Reliable Android applications with clean offline handling and secure cloud sync.',
          description:
            'Production-ready Android apps designed for one-handed use, push updates, customer accounts, and real-time backend workflows.',
          timeline: '4 – 10 weeks',
          deliverables: [
            'Android APK & Play Store release bundle',
            'User login & role-based dashboards',
            'Real-time cloud database integration',
            'UI testing across Android screen sizes',
          ],
        },
        design: {
          num: '03',
          title: 'Graphic Design',
          short: 'Sharp brand logos, visual identities, packaging, and campaign graphics.',
          description:
            'Distinctive brand systems that stand out clearly across print, signage, mobile apps, and Ethiopian social channels.',
          timeline: '1 – 3 weeks',
          deliverables: [
            'Primary logo & monochrome marks',
            'Color, typography & brand guideline book',
            'Business cards, flyers & packaging assets',
            'Social media launch template kit',
          ],
        },
        ai: {
          num: '04',
          title: 'AI Automation',
          short: 'Smart workflow automation, lead capture pipelines, and operational assistants.',
          description:
            'Eliminate repetitive manual tasks by connecting messaging channels, CRM sheets, invoices, and automated customer follow-ups.',
          timeline: '2 – 5 weeks',
          deliverables: [
            'Workflow audit & automation architecture',
            'Telegram, WhatsApp & email lead routing',
            'Automated reporting & document processing',
            'Team handover training & monitoring',
          ],
        },
        marketing: {
          num: '05',
          title: 'Digital Marketing',
          short: 'Targeted campaigns, social growth strategy, and measurable local lead generation.',
          description:
            'Structured ad campaigns and content strategies crafted for Addis Ababa and regional audiences to turn attention into inquiries.',
          timeline: 'Monthly retainer',
          deliverables: [
            'Audience strategy & campaign calendar',
            'Meta, Google & Telegram ad execution',
            'Creative copy in EN, Amharic & Oromo',
            'Clear monthly lead & ROI reporting',
          ],
        },
      },
    },
    auth: {
      titleSignIn: 'Sign in to DNS Creative',
      titleRegister: 'Create Customer Account',
      subtitle: 'Access your private projects, request status, and milestone updates securely.',
      googleBtn: 'Continue with Google',
      orDivider: 'or use email',
      emailLabel: 'Email address',
      passwordLabel: 'Password',
      nameLabel: 'Full name',
      phoneLabel: 'Phone number',
      submitSignIn: 'Sign In',
      submitRegister: 'Create Account',
      switchToRegister: 'New client? Create an account',
      switchToSignIn: 'Already registered? Sign in',
      forgotPassword: 'Forgot password?',
      resetSent: 'Password reset link sent to your email.',
      verifyTitle: 'Verify your email address',
      verifyBody: 'To keep customer records secure, verify your email before submitting requests or updating your profile.',
      resendVerify: 'Resend Verification Email',
      refreshVerify: 'I Have Verified',
      emailDisabledNote:
        'Email/Password login is not enabled in this Firebase project yet. Continue with Google now, or enable Email/Password inside Firebase Console → Authentication → Sign-in method.',
    },
    request: {
      heading: 'Start a Project Request',
      lead: 'Share your goals and preferred service. Our studio reviews every request and updates its status inside your dashboard.',
      signInPromptTitle: 'Sign in to submit your request',
      signInPromptBody: 'Requests are linked securely to your verified customer account so only you and the DNS Creative team can view them.',
      nameLabel: 'Customer Name',
      phoneLabel: 'Phone Number',
      emailLabel: 'Email Address',
      serviceLabel: 'Service Required',
      budgetLabel: 'Estimated Budget (ETB or USD)',
      budgetOptional: 'Optional',
      descLabel: 'Project Description',
      descPlaceholder: 'Describe what you want to build, your target users, and ideal timeline...',
      submitBtn: 'Submit Project Request',
      submitting: 'Submitting...',
      successTitle: 'Request Received',
      successBody: 'Your request is now stored securely and pending review by DNS Creative.',
      viewRequests: 'View in Dashboard',
      submitAnother: 'Submit Another Request',
      validationError: 'Please fill in your name, a valid phone number, and a project description (at least 10 characters).',
    },
    portal: {
      heading: 'Customer Dashboard',
      welcome: 'Welcome back',
      adminButton: 'Open Admin Console',
      projectsTab: 'My Projects',
      requestsTab: 'My Requests',
      profileTab: 'Account Profile',
      noProjects: 'No active projects yet',
      noProjectsHint: 'Once a request is approved and converted by DNS Creative, your live project progress will appear here.',
      noRequests: 'No project requests submitted yet',
      noRequestsHint: 'Use the Request page to describe your website, app, design, AI, or marketing project.',
      updatesTitle: 'Project Updates',
      noUpdates: 'No milestone updates posted yet.',
      progressLabel: 'Progress',
      dueLabel: 'Target Delivery',
      latestUpdateLabel: 'Latest Update',
      adminNoteLabel: 'Studio Note',
      withdrawBtn: 'Withdraw Request',
      saveProfile: 'Save Profile',
      savingProfile: 'Saving...',
      profileSaved: 'Profile saved securely.',
      companyLabel: 'Company / Organization',
      languageLabel: 'Preferred Language',
      closeLabel: 'Close',
    },
    admin: {
      heading: 'Admin Console',
      deniedTitle: 'Administrator Access Required',
      deniedBody: 'This console is strictly protected by server-side Firestore security rules and accessible only to verified DNS Creative administrators.',
      requestsTab: 'Requests',
      projectsTab: 'Projects',
      customersTab: 'Customers',
      accessTab: 'Admins & Setup',
      convertBtn: 'Convert to Project',
      newProjectBtn: 'New Project',
      postUpdateBtn: 'Post Update',
      saveChanges: 'Save Changes',
      statusLabel: 'Status',
      noteLabel: 'Note to Customer',
      progressLabel: 'Completion (%)',
      milestoneLabel: 'Milestone Label',
      messageLabel: 'Update Message',
      dueDateLabel: 'Target Date',
      titleLabel: 'Project Title',
      summaryLabel: 'Project Summary',
      customerSelectLabel: 'Customer',
      addAdminTitle: 'Grant Administrator Access',
      addAdminBtn: 'Add Admin UID',
      adminUidLabel: 'Firebase Auth UID',
      adminEmailLabel: 'Verified Email',
      removeAdmin: 'Remove',
      filterAll: 'All',
    },
    contact: {
      heading: 'Contact DNS Creative',
      lead: 'Reach our Addis Ababa studio directly for quotes, partnerships, or ongoing project support.',
      whatsappTitle: 'WhatsApp',
      whatsappAction: 'Open WhatsApp Chat',
      phoneTitle: 'Phone',
      phoneAction: 'Call Studio',
      emailTitle: 'Email',
      emailAction: 'Send Email',
      officeTitle: 'Office Location',
      hoursTitle: 'Working Hours',
      apkTitle: 'Android APK & Install Guide',
      apkBody: 'Install the web app right away on Android Chrome, or compile the signed release APK from the included Capacitor Android project.',
      apkStep1: '1. Configure Firebase keys and replace sample contact info in src/config/company.ts.',
      apkStep2: '2. Run npm run build && npx cap sync android to copy the compiled app into android/.',
      apkStep3: '3. Open android/ in Android Studio (or run ./gradlew assembleRelease) with your release keystore to generate the signed APK.',
    },
    statuses: {
      request: {
        pending: 'Pending Review',
        reviewing: 'Under Review',
        approved: 'Approved',
        converted: 'Active Project',
        declined: 'Declined',
      },
      project: {
        discovery: 'Discovery',
        design: 'Design',
        development: 'Development',
        review: 'Client Review',
        completed: 'Completed',
        on_hold: 'On Hold',
      },
    },
    common: {
      loading: 'Loading...',
      offlineBanner: 'Offline mode — showing cached content. Reconnect to sync changes.',
      cancel: 'Cancel',
      close: 'Close',
      allRights: 'DNS Creative · Addis Ababa, Ethiopia',
    },
  },
  am: {
    nav: {
      home: 'መነሻ',
      services: 'አገልግሎቶች',
      request: 'ጥያቄ',
      portal: 'ዳሽቦርድ',
      admin: 'አስተዳዳሪ',
      contact: 'አድራሻ',
      startProject: 'ፕሮጀክት ይጠይቁ',
      installApp: 'መተግበሪያ ጫን',
      signOut: 'ውጣ',
      signIn: 'ግባ',
    },
    hero: {
      locationLine: 'አዲስ አበባ፣ ኢትዮጵያ · ዲጂታል ፕሮዳክት ስቱዲዮ',
      slogan: 'ዲጂታል የወደፊትን መገንባት።',
      subtitle:
        'ለኢትዮጵያ ንግዶች የተዘጋጁ ዘመናዊ ድረ-ገጾች፣ አንድሮይድ መተግበሪያዎች፣ ግራፊክ ዲዛይን፣ AI አውቶሜሽን እና ዲጂታል ማርኬቲንግ።',
      primaryCta: 'ፕሮጀክት ይጠይቁ',
      secondaryCta: 'አገልግሎቶችን ይመልከቱ',
    },
    trust: {
      items: [
        { title: 'ለኢትዮጵያ ገበያ የተመቻቸ', detail: 'ለአካባቢያዊ ክፍያዎች፣ ኔትወርኮች እና ቋንቋዎች የተገነባ።' },
        { title: 'ባለ ሶስት ቋንቋ ድጋፍ', detail: 'እንግሊዝኛ፣ አማርኛ እና አፋን ኦሮሞ ድጋፍ።' },
        { title: 'የተጠበቀ ደህንነት', detail: 'እያንዳንዱ ደንበኛ የራሱን መረጃ ብቻ እንዲያይ በሰርቨር የተጠበቀ።' },
        { title: 'ቀጥተኛ ግንኙነት', detail: 'በዋትስአፕ፣ በስልክ እና በዳሽቦርድ ፈጣን ድጋፍ።' },
      ],
    },
    services: {
      heading: 'ዋና ዲጂታል አገልግሎቶች',
      lead: 'ዘመናዊ ኩባንያዎችን በኢትዮጵያ ለመጀመር እና ለማሳደግ የተዘጋጀ ሙሉ የዲዛይን እና ቴክኖሎጂ አገልግሎት።',
      requestThis: 'ይህን አገልግሎት ይጠይቁ',
      deliverablesLabel: 'የሚካተቱ ውጤቶች',
      timelineLabel: 'አማካይ ጊዜ',
      list: {
        website: {
          num: '01',
          title: 'ድረ-ገጽ ልማት',
          short: 'ፈጣን፣ ለስልክ የተመቻቹ የንግድ ድረ-ገጾች፣ ኢ-ኮሜርስ እና የደንበኛ ፖርታሎች።',
          description: 'በኢትዮጵያ የሞባይል ኔትወርክ ላይ በፍጥነት የሚሰሩ ዘመናዊ ድረ-ገጾች እና አስተዳደር ስርዓቶች።',
          timeline: '2 – 6 ሳምንታት',
          deliverables: [
            'ለስልክ እና ኮምፒውተር የተመቻቸ ዲዛይን',
            'ባለ ሶስት ቋንቋ (EN / አማ / OM)',
            'SEO እና ፈጣን ሆስቲንግ ማስተካከያ',
            'SSL ደህንነት እና አስተዳደር ፓነል',
          ],
        },
        mobile: {
          num: '02',
          title: 'ሞባይል መተግበሪያ ልማት',
          short: 'አስተማማኝ አንድሮይድ መተግበሪያዎች ከደህንነቱ የተጠበቀ ክላውድ ጋር።',
          description: 'ለደንበኞች ቀላል አጠቃቀም፣ የመለያ ደህንነት እና የቀጥታ መረጃ ማሻሻያ የተሰሩ አንድሮይድ መተግበሪያዎች።',
          timeline: '4 – 10 ሳምንታት',
          deliverables: [
            'አንድሮይድ APK እና Play Store ጥቅል',
            'የተጠቃሚ መግቢያ እና ዳሽቦርድ',
            'የቀጥታ ዳታቤዝ ግንኙነት',
            'በተለያዩ ስልኮች የተፈተነ UI',
          ],
        },
        design: {
          num: '03',
          title: 'ግራፊክ ዲዛይን',
          short: 'ልዩ ሎጎዎች፣ የብራንድ ማንነት፣ ፓኬጂንግ እና የማስታወቂያ ዲዛይኖች።',
          description: 'በህትመት፣ በመተግበሪያ እና በማህበራዊ ሚዲያ ላይ በግልጽ የሚታይ ዘመናዊ የብራንድ ዲዛይን።',
          timeline: '1 – 3 ሳምንታት',
          deliverables: [
            'ዋና ሎጎ እና ቀለል ያሉ ምልክቶች',
            'ቀለም እና የፊደል አጠቃቀም መመሪያ',
            'ቢዝነስ ካርድ እና ፍላየር ዲዛይኖች',
            'የማህበራዊ ሚዲያ ቴምፕሌቶች',
          ],
        },
        ai: {
          num: '04',
          title: 'AI አውቶሜሽን',
          short: 'ተደጋጋሚ ስራዎችን በራስ-ሰር የሚያከናውኑ ዘመናዊ ስርዓቶች።',
          description: 'የደንበኛ መልእክቶችን፣ ሪፖርቶችን እና የንግድ ሂደቶችን በአንድ ቦታ በፍጥነት ያቀናጁ።',
          timeline: '2 – 5 ሳምንታት',
          deliverables: [
            'የስራ ሂደት ትንታኔ እና ንድፍ',
            'ቴሌግራም፣ ዋትስአፕ እና ኢሜይል ግንኙነት',
            'ራስ-ሰር ሪፖርት እና ሰነድ አያያዝ',
            'የቡድን ስልጠና እና ክትትል',
          ],
        },
        marketing: {
          num: '05',
          title: 'ዲጂታል ማርኬቲንግ',
          short: 'የተመጣጠነ የማስታወቂያ ዘመቻ እና የአካባቢ ደንበኞችን ማግኘት።',
          description: 'ለአዲስ አበባ እና ክልላዊ ገበያዎች የተዘጋጀ ውጤታማ የማህበራዊ ሚዲያ እና ማስታወቂያ ስትራቴጂ።',
          timeline: 'ወርሃዊ ኮንትራት',
          deliverables: [
            'የይዘት እና ዘመቻ እቅድ',
            'Meta፣ Google እና Telegram ማስታወቂያዎች',
            'በአማርኛ፣ ኦሮምኛ እና እንግሊዝኛ ጽሁፎች',
            'ግልጽ ወርሃዊ የውጤት ሪፖርት',
          ],
        },
      },
    },
    auth: {
      titleSignIn: 'ወደ DNS Creative ይግቡ',
      titleRegister: 'የደንበኛ መለያ ይፍጠሩ',
      subtitle: 'ፕሮጀክቶችዎን፣ የጥያቄ ሁኔታን እና ዝማኔዎችን በደህንነት ይመልከቱ።',
      googleBtn: 'በGoogle ይቀጥሉ',
      orDivider: 'ወይም በኢሜይል',
      emailLabel: 'ኢሜይል',
      passwordLabel: 'የይለፍ ቃል',
      nameLabel: 'ሙሉ ስም',
      phoneLabel: 'ስልክ ቁጥር',
      submitSignIn: 'ግባ',
      submitRegister: 'መለያ ፍጠር',
      switchToRegister: 'አዲስ ደንበኛ ነዎት? መለያ ይፍጠሩ',
      switchToSignIn: 'መለያ አለዎት? ይግቡ',
      forgotPassword: 'የይለፍ ቃል ረስተዋል?',
      resetSent: 'የይለፍ ቃል ማስተካከያ ሊንክ ወደ ኢሜይልዎ ተልኳል።',
      verifyTitle: 'ኢሜይልዎን ያረጋግጡ',
      verifyBody: 'ጥያቄ ለመላክ ወይም መረጃ ለማስተካከል እባክዎ ኢሜይልዎን ያረጋግጡ።',
      resendVerify: 'ማረጋገጫ ኢሜይል እንደገና ላክ',
      refreshVerify: 'አረጋግጫለሁ',
      emailDisabledNote:
        'የኢሜይል/ፓስወርድ መግቢያ ገና በFirebase Console ውስጥ አልነቃም። አሁን በGoogle ይቀጥሉ ወይም በFirebase Console ያንቁት።',
    },
    request: {
      heading: 'አዲስ ፕሮጀክት ይጠይቁ',
      lead: 'ፍላጎትዎን እና የሚፈልጉትን አገልግሎት ይግለጹ። ቡድናችን ገምግሞ በዳሽቦርድዎ ላይ ሁኔታውን ያሳውቅዎታል።',
      signInPromptTitle: 'ጥያቄ ለመላክ መጀመሪያ ይግቡ',
      signInPromptBody: 'መረጃዎ ደህንነቱ በተጠበቀ መልኩ ከመለያዎ ጋር ይያያዛል።',
      nameLabel: 'የደንበኛ ስም',
      phoneLabel: 'ስልክ ቁጥር',
      emailLabel: 'ኢሜይል',
      serviceLabel: 'የሚፈለገው አገልግሎት',
      budgetLabel: 'ግምታዊ በጀት (ETB / USD)',
      budgetOptional: 'አማራጭ',
      descLabel: 'የፕሮጀክት መግለጫ',
      descPlaceholder: 'መስራት የሚፈልጉትን ስራ፣ ዓላማ እና የሚፈልጉትን ጊዜ ይግለጹ...',
      submitBtn: 'ጥያቄውን ላክ',
      submitting: 'በመላክ ላይ...',
      successTitle: 'ጥያቄዎ ደርሶናል',
      successBody: 'ጥያቄዎ በደህንነት ተቀምጧል እና በDNS Creative ቡድን እየተገመገመ ነው።',
      viewRequests: 'በዳሽቦርድ ይመልከቱ',
      submitAnother: 'ሌላ ጥያቄ ይላኩ',
      validationError: 'እባክዎ ስም፣ ትክክለኛ ስልክ ቁጥር እና ቢያንስ 10 ፊደላት ያለው መግለጫ ያስገቡ።',
    },
    portal: {
      heading: 'የደንበኛ ዳሽቦርድ',
      welcome: 'እንኳን በደህና ተመለሱ',
      adminButton: 'የአስተዳዳሪ ፓነል ክፈት',
      projectsTab: 'ፕሮጀክቶቼ',
      requestsTab: 'ጥያቄዎቼ',
      profileTab: 'መለያዬ',
      noProjects: 'እስካሁን ንቁ ፕሮጀክት የለም',
      noProjectsHint: 'ጥያቄዎ ሲጸድቅ እና ወደ ፕሮጀክት ሲቀየር እዚህ ይታያል።',
      noRequests: 'እስካሁን የላኩት ጥያቄ የለም',
      noRequestsHint: 'አዲስ ፕሮጀክት ለመጀመር የጥያቄ ገጹን ይጠቀሙ።',
      updatesTitle: 'የፕሮጀክት ዝማኔዎች',
      noUpdates: 'እስካሁን ዝማኔ አልተለጠፈም።',
      progressLabel: 'እድገት',
      dueLabel: 'የሚጠናቀቅበት ቀን',
      latestUpdateLabel: 'የቅርብ ጊዜ ዝማኔ',
      adminNoteLabel: 'የስቱዲዮ ማስታወሻ',
      withdrawBtn: 'ጥያቄ ሰርዝ',
      saveProfile: 'መረጃ አስቀምጥ',
      savingProfile: 'በማስቀመጥ ላይ...',
      profileSaved: 'መረጃዎ በደህንነት ተቀምጧል።',
      companyLabel: 'ኩባንያ / ድርጅት',
      languageLabel: 'ተመራጭ ቋንቋ',
      closeLabel: 'ዝጋ',
    },
    admin: {
      heading: 'የአስተዳዳሪ ፓነል',
      deniedTitle: 'የአስተዳዳሪ ፈቃድ ያስፈልጋል',
      deniedBody: 'ይህ ገጽ በFirestore የደህንነት ህጎች የተጠበቀ ሲሆን ለተረጋገጡ የDNS Creative አስተዳዳሪዎች ብቻ ክፍት ነው።',
      requestsTab: 'ጥያቄዎች',
      projectsTab: 'ፕሮጀክቶች',
      customersTab: 'ደንበኞች',
      accessTab: 'አስተዳዳሪዎች',
      convertBtn: 'ወደ ፕሮጀክት ቀይር',
      newProjectBtn: 'አዲስ ፕሮጀክት',
      postUpdateBtn: 'ዝማኔ ጨምር',
      saveChanges: 'ለውጦችን አስቀምጥ',
      statusLabel: 'ሁኔታ',
      noteLabel: 'ለደንበኛ ማስታወሻ',
      progressLabel: 'እድገት (%)',
      milestoneLabel: 'የምዕራፍ ስም',
      messageLabel: 'ዝማኔ መልእክት',
      dueDateLabel: 'የማጠናቀቂያ ቀን',
      titleLabel: 'የፕሮጀክት ርዕስ',
      summaryLabel: 'ማጠቃለያ',
      customerSelectLabel: 'ደንበኛ',
      addAdminTitle: 'አዲስ አስተዳዳሪ ጨምር',
      addAdminBtn: 'አስተዳዳሪ አክል',
      adminUidLabel: 'Firebase Auth UID',
      adminEmailLabel: 'የተረጋገጠ ኢሜይል',
      removeAdmin: 'አስወግድ',
      filterAll: 'ሁሉም',
    },
    contact: {
      heading: 'DNS Creative ያግኙን',
      lead: 'ለዋጋ ግምት፣ ለትብብር ወይም ለፕሮጀክት ድጋፍ በቀጥታ ያነጋግሩን።',
      whatsappTitle: 'ዋትስአፕ',
      whatsappAction: 'በዋትስአፕ ይጻፉልን',
      phoneTitle: 'ስልክ',
      phoneAction: 'ይደውሉልን',
      emailTitle: 'ኢሜይል',
      emailAction: 'ኢሜይል ይላኩ',
      officeTitle: 'የቢሮ አድራሻ',
      hoursTitle: 'የስራ ሰዓት',
      apkTitle: 'አንድሮይድ APK መመሪያ',
      apkBody: 'መተግበሪያውን በAndroid Chrome ላይ ወዲያውኑ መጫን ወይም ከተካተቱት የCapacitor ፋይሎች signed APK መገንባት ይችላሉ።',
      apkStep1: '1. የFirebase ቁልፎችን እና የኩባንያ አድራሻን በ src/config/company.ts ያስተካክሉ።',
      apkStep2: '2. npm run build && npx cap sync android ያሂዱ።',
      apkStep3: '3. android/ አቃፊን በAndroid Studio ከፍተው signed release APK ይገንቡ።',
    },
    statuses: {
      request: {
        pending: 'በመጠባበቅ ላይ',
        reviewing: 'በግምገማ ላይ',
        approved: 'ጸድቋል',
        converted: 'ንቁ ፕሮጀክት',
        declined: 'ውድቅ ተደርጓል',
      },
      project: {
        discovery: 'ጥናት',
        design: 'ዲዛይን',
        development: 'ልማት',
        review: 'የደንበኛ ግምገማ',
        completed: 'ተጠናቅቋል',
        on_hold: 'ቆሟል',
      },
    },
    common: {
      loading: 'በመጫን ላይ...',
      offlineBanner: 'ከመስመር ውጭ ነዎት — የተቀመጠ መረጃ እየታየ ነው።',
      cancel: 'ሰርዝ',
      close: 'ዝጋ',
      allRights: 'DNS Creative · አዲስ አበባ፣ ኢትዮጵያ',
    },
  },
  om: {
    nav: {
      home: 'Mana',
      services: 'Tajaajila',
      request: 'Gaaffii',
      portal: 'Daashboordii',
      admin: 'Bulchaa',
      contact: 'Quunnamtii',
      startProject: 'Pirojektii Gaafadhu',
      installApp: 'App Fe’i',
      signOut: 'Ba’i',
      signIn: 'Seeni',
    },
    hero: {
      locationLine: 'Finfinnee, Itoophiyaa · Istuudiyoo Dijitaalaa',
      slogan: 'Egeree Dijitaalaa Ijaaruu.',
      subtitle:
        'Marsariitiiwwan, appiiwwan Android, dizaayinii giraafikii, AI Automation fi Maarketiingii Dijitaalaa daldaloota Itoophiyaaf qophaa’an.',
      primaryCta: 'Pirojektii Gaafadhu',
      secondaryCta: 'Tajaajilawwan Ilaali',
    },
    trust: {
      items: [
        { title: 'Gabaa Itoophiyaaf Kan Qophaa’e', detail: 'Kaffaltii naannoo, neetworkii fi afaanotaaf mijaa’aa.' },
        { title: 'Deeggarsa Afaan Sadii', detail: 'Ingliffa, Amaariffa fi Afaan Oromootiin tajaajila.' },
        { title: 'Nageenya Mirkanaa’e', detail: 'Maamiltoonni hundi odeeffannoo ofii qofa argu.' },
        { title: 'Quunnamtii Kallattii', detail: 'WhatsApp, bilbila fi daashboordii irratti deebii saffisaa.' },
      ],
    },
    services: {
      heading: 'Tajaajilawwan Dijitaalaa Ijoo',
      lead: 'Dhaabbilee ammayyaa Itoophiyaa keessatti eegaluu fi guddisuuf tajaajila teeknooloojii guutuu.',
      requestThis: 'Tajaajila kana gaafadhu',
      deliverablesLabel: 'Bu’aawwan Dabalataman',
      timelineLabel: 'Yeroo Tilmaamame',
      list: {
        website: {
          num: '01',
          title: 'Misooma Marsariitii',
          short: 'Marsariitii daldalaa saffisaa, e-commerce fi poortaala maamiltootaa.',
          description: 'Marsariitiiwwan moobaayilaaf mijatanii fi neetworkii Itoophiyaa irratti saffisaan hojjetan.',
          timeline: 'Torban 2 – 6',
          deliverables: [
            'Dizaayinii bilbilaa fi kompiitaraaf mijaa’aa',
            'Afaan sadii (EN / አማ / OM)',
            'SEO fi hoostiingii saffisaa',
            'Nageenya SSL fi to’annoo adminii',
          ],
        },
        mobile: {
          num: '02',
          title: 'Misooma Appii Moobaayilaa',
          short: 'Appiiwwan Android amanamoo ta’an nageenya cloud waliin.',
          description: 'Appiiwwan Android salphaatti itti fayyadaman, seenaa maamiltootaa fi odeeffannoo yeroo qabatamaa qaban.',
          timeline: 'Torban 4 – 10',
          deliverables: [
            'Android APK fi Play Store bundle',
            'Seensa fayyadamaa fi daashboordii',
            'Walitti hidhiinsa database qabatamaa',
            'Qorannoo UI bilbila garaagaraa irratti',
          ],
        },
        design: {
          num: '03',
          title: 'Dizaayinii Giraafikii',
          short: 'Loogoo addaa, eenyummaa maqaa, paakeejingii fi giraafikii beeksisaa.',
          description: 'Bifa ammayyaa maxxansa, appii fi miidiyaa hawaasaa irratti adda ta’ee mul’atu.',
          timeline: 'Torban 1 – 3',
          deliverables: [
            'Loogoo ijoo fi bifa salphaa',
            'Qajeelfama halluu fi qubee',
            'Kaardii daldalaa fi flayerii',
            'Teempileetii miidiyaa hawaasaa',
          ],
        },
        ai: {
          num: '04',
          title: 'AI Automation',
          short: 'Adeemsa hojii irra deddeebi’amu ofumaan raawwachuu.',
          description: 'Ergaa maamiltootaa, gabaasaa fi hojiiwwan daldalaa qindoominaan saffisiisaa.',
          timeline: 'Torban 2 – 5',
          deliverables: [
            'Sakatta’a adeemsa hojii fi karoora',
            'Walitti hidhiinsa Telegram, WhatsApp fi imeelii',
            'Gabaasa ofumaan qophaa’u',
            'Leenjii garee fi hordoffii',
          ],
        },
        marketing: {
          num: '05',
          title: 'Maarketiingii Dijitaalaa',
          short: 'Duula beeksisaa xiyyeeffannoo qabu fi argama maamiltoota naannoo.',
          description: 'Tarsiimoo beeksisaa Finfinnee fi naannolee biroof qophaa’ee maamiltoota dhugaa fidu.',
          timeline: 'Kontiraata ji’aa',
          deliverables: [
            'Tarsiimoo qabiyyee fi karoora duulaa',
            'Beeksisa Meta, Google fi Telegram',
            'Barreeffama EN, Amaariffa fi Afaan Oromoo',
            'Gabaasa bu’aa ji’aa ifa ta’e',
          ],
        },
      },
    },
    auth: {
      titleSignIn: 'Gara DNS Creative Seeni',
      titleRegister: 'Herrega Maamilaa Uumi',
      subtitle: 'Pirojektii kee, haala gaaffii fi haaromsa nageenyaan ilaali.',
      googleBtn: 'Google waliin itti fufi',
      orDivider: 'yookiin imeeliin',
      emailLabel: 'Imeelii',
      passwordLabel: 'Jecha darbii',
      nameLabel: 'Maqaa guutuu',
      phoneLabel: 'Lakkoofsa bilbilaa',
      submitSignIn: 'Seeni',
      submitRegister: 'Herrega Uumi',
      switchToRegister: 'Maamila haaraa? Herrega uumi',
      switchToSignIn: 'Herrega qabdaa? Seeni',
      forgotPassword: 'Jecha darbii dagattee?',
      resetSent: 'Geessituun jecha darbii haaromsuu ergameera.',
      verifyTitle: 'Imeelii kee mirkaneessi',
      verifyBody: 'Gaaffii erguuf yookiin odeeffannoo fooyyessuuf imeelii kee mirkaneessi.',
      resendVerify: 'Ergaa mirkaneessaa irra deebi’ii ergi',
      refreshVerify: 'Mirkaneesseera',
      emailDisabledNote:
        'Seensi Email/Password ammaaf Firebase keessatti hin banamne. Google waliin itti fufi yookiin Firebase Console keessatti bani.',
    },
    request: {
      heading: 'Gaaffii Pirojektii Eegali',
      lead: 'Kaayyoo kee fi tajaajila barbaaddu ibsi. Gareen keenya ilaalee daashboordii kee irratti si beeksisa.',
      signInPromptTitle: 'Gaaffii erguuf dura seeni',
      signInPromptBody: 'Gaaffiin kee herrega kee mirkanaa’e waliin nageenyaan walitti hidhama.',
      nameLabel: 'Maqaa Maamilaa',
      phoneLabel: 'Lakkoofsa Bilbilaa',
      emailLabel: 'Imeelii',
      serviceLabel: 'Tajaajila Barbaadamu',
      budgetLabel: 'Baajata Tilmaamame (ETB / USD)',
      budgetOptional: 'Filannoo',
      descLabel: 'Ibsa Pirojektii',
      descPlaceholder: 'Waan ijaaruu barbaaddu, fayyadamtoota kee fi yeroo itti xumuramu ibsi...',
      submitBtn: 'Gaaffii Ergi',
      submitting: 'Ergaa jira...',
      successTitle: 'Gaaffiin Kee Nu Ga’eera',
      successBody: 'Gaaffiin kee nageenyaan olkaa’ameera; gareen DNS Creative ilaalaa jira.',
      viewRequests: 'Daashboordii Irratti Ilaali',
      submitAnother: 'Gaaffii Biraa Ergi',
      validationError: 'Maaloo maqaa, bilbila sirrii fi ibsa yoo xiqqaate qubee 10 qabu galchi.',
    },
    portal: {
      heading: 'Daashboordii Maamilaa',
      welcome: 'Baga nagaan deebite',
      adminButton: 'Konsolii Bulchaa Bani',
      projectsTab: 'Pirojektiiwwan Koo',
      requestsTab: 'Gaaffiiwwan Koo',
      profileTab: 'Eenyummaa Koo',
      noProjects: 'Pirojektiin hojii irra jiru amma hin jiru',
      noProjectsHint: 'Gaaffiin kee yeroo mirkanaa’ee gara pirojektiitti jijjiiramu asitti mul’ata.',
      noRequests: 'Gaaffiin ergame hin jiru',
      noRequestsHint: 'Pirojektii haaraa eegaluuf fuula Gaaffii fayyadami.',
      updatesTitle: 'Haaromsa Pirojektii',
      noUpdates: 'Haaromsi ammaaf hin maxxanfamne.',
      progressLabel: 'Adeemsa',
      dueLabel: 'Guyyaa Xumuraa',
      latestUpdateLabel: 'Haaromsa Dhihoo',
      adminNoteLabel: 'Yaada Istuudiyoo',
      withdrawBtn: 'Gaaffii Haqii',
      saveProfile: 'Olkaa’i',
      savingProfile: 'Olkaa’aa jira...',
      profileSaved: 'Odeeffannoon nageenyaan olkaa’ameera.',
      companyLabel: 'Dhaabbata',
      languageLabel: 'Afaan Filatame',
      closeLabel: 'Cufi',
    },
    admin: {
      heading: 'Konsolii Bulchaa',
      deniedTitle: 'Hayyamni Bulchaa Barbaachisa',
      deniedBody: 'Fuulli kun seera nageenyaa Firestore tiin eegamee bulchitoota mirkanaa’an qofaaf banama.',
      requestsTab: 'Gaaffiiwwan',
      projectsTab: 'Pirojektiiwwan',
      customersTab: 'Maamiltoota',
      accessTab: 'Bulchitoota',
      convertBtn: 'Gara Pirojektiitti Jijjiiri',
      newProjectBtn: 'Pirojektii Haaraa',
      postUpdateBtn: 'Haaromsa Dabali',
      saveChanges: 'Jijjiirama Olkaa’i',
      statusLabel: 'Haala',
      noteLabel: 'Yaada Maamilaa',
      progressLabel: 'Xumura (%)',
      milestoneLabel: 'Sadarkaa',
      messageLabel: 'Ergaa Haaromsaa',
      dueDateLabel: 'Guyyaa Xumuraa',
      titleLabel: 'Mata duree Pirojektii',
      summaryLabel: 'Cuunfaa',
      customerSelectLabel: 'Maamila',
      addAdminTitle: 'Bulchaa Haaraa Dabali',
      addAdminBtn: 'UID Bulchaa Dabali',
      adminUidLabel: 'Firebase Auth UID',
      adminEmailLabel: 'Imeelii Mirkanaa’e',
      removeAdmin: 'Haquu',
      filterAll: 'Hunda',
    },
    contact: {
      heading: 'DNS Creative Quunnamaa',
      lead: 'Gatii, tumsa yookiin deeggarsa pirojektiif kallattiin nu quunnamaa.',
      whatsappTitle: 'WhatsApp',
      whatsappAction: 'WhatsApp Irratti Barreessi',
      phoneTitle: 'Bilbila',
      phoneAction: 'Nuuf Bilbili',
      emailTitle: 'Imeelii',
      emailAction: 'Imeelii Ergi',
      officeTitle: 'Teessoo Waajjiraa',
      hoursTitle: 'Yeroo Hojii',
      apkTitle: 'Qajeelfama Android APK',
      apkBody: 'Android Chrome irratti battalumatti fe’uu yookiin faayiloota Capacitor irraa signed APK ijaaruu dandeessu.',
      apkStep1: '1. Furtuu Firebase fi teessoo dhugaa src/config/company.ts keessatti sirreessi.',
      apkStep2: '2. npm run build && npx cap sync android ajaji.',
      apkStep3: '3. android/ Android Studio keessatti banuun signed APK ijaari.',
    },
    statuses: {
      request: {
        pending: 'Eegamaa Jira',
        reviewing: 'Ilaalamaa Jira',
        approved: 'Mirkanaa’eera',
        converted: 'Pirojektii Hojirra Jiru',
        declined: 'Didameera',
      },
      project: {
        discovery: 'Qo’annoo',
        design: 'Dizaayinii',
        development: 'Ijaarsa',
        review: 'Ilaalcha Maamilaa',
        completed: 'Xumurameera',
        on_hold: 'Dhaabbatee Jira',
      },
    },
    common: {
      loading: 'Fe’aa jira...',
      offlineBanner: 'Interneetii malee jirta — odeeffannoon kuufame mul’ata.',
      cancel: 'Haqii',
      close: 'Cufi',
      allRights: 'DNS Creative · Finfinnee, Itoophiyaa',
    },
  },
};
