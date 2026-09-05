import { PortfolioData } from '../types/portfolio';
import kawsarAvatar from '../assets/images/kawsar_sordar_hd_avatar_1788629619246.jpg';

/**
 * ==============================================================================
 * কাউসার সরদার (KAWSAR SORDAR) - পোর্টফোলিও ডাটা কনফিগারেশন ফাইল
 * ==============================================================================
 */

export const initialPortfolioData: PortfolioData = {
  // ==========================================
  // ১. ব্যক্তিগত তথ্য (PERSONAL INFORMATION)
  // ==========================================
  personalInfo: {
    name: {
      bn: 'কাউসার সরদার',
      en: 'Kawsar Sordar',
    },
    title: {
      bn: 'এআই অটোমেশন স্পেশালিস্ট, ওয়েব ডেভেলপার ও আমাজন মেন্টর | প্রফেশনাল বারিস্তা ট্রেইনার ও মেন্টর',
      en: 'AI Automation Specialist, Web Developer & Amazon Mentor | Professional Barista Trainer & Physical Mentor',
    },
    tagline: {
      bn: 'এআই অটোমেশন ও স্মার্ট ওয়ার্কফ্লো, আধুনিক ফুল-স্ট্যাক ওয়েব সলিউশন, আমাজন এফবিএ ব্যবসা মেন্টরিং এবং প্রফেশনাল বারিস্তা ট্রেইনিং ও ফিজিক্যাল ক্রাফট মেন্টরশিপ।',
      en: 'Specializing in AI Workflow Automation, Full-Stack Web Development, Amazon FBA Mentorship, and Professional Barista Training & Physical Craft Mentorship.',
    },
    // ক্লায়েন্টদের জন্য দুই লাইনের সুন্দর ওয়েলকামিং প্রম্পট (2-Line Welcoming Greeting for Visiting Clients)
    welcomeMessage: {
      line1: {
        bn: '👋 হাই, হ্যালো এবং সুস্বাগতম! আমার প্রোফাইলে আপনাকে পেয়ে আমি অত্যন্ত আনন্দিত ও সম্মানিত।',
        en: "👋 Hi, Hello & Warm Welcome! I'm genuinely thrilled and honored to have you visit my profile.",
      },
      line2: {
        bn: '✨ আপনার যেকোনো প্রজেক্ট, এআই অটোমেশন, বিজনেস গ্রোথ কিংবা স্পেশালিটি কফি ও বারিস্তা ট্রেইনিংয়ের প্রয়োজনে আমি সর্বদা প্রস্তুত—চলুন দারুণ কিছু গড়ে তুলি!',
        en: "✨ Whether you need AI automation, modern web development, Amazon business scaling, or professional barista training & mentorship, I'm ready to bring your vision to life!",
      },
    },
    location: {
      bn: 'কিং খালিদ রোড, ইয়ানবু, সৌদি আরব (বর্তমান)',
      en: 'King Khalid Road, Yanbu, Saudi Arabia (Current)',
    },
    permanentLocation: {
      bn: 'মুলাদী, বরিশাল, বাংলাদেশ (স্থায়ী ঠিকানা)',
      en: 'Muladi, Barishal, Bangladesh (Permanent Address)',
    },
    email: 'kawsarsordar35@gmail.com',
    phone: '+966540440531',
    avatarUrl: kawsarAvatar,
    resumeUrl: '#cv-modal',
    yearsOfExperience: '৪+ বছর',
    projectsCompleted: '৩৫+ টি',
    satisfiedClients: '৩০+ জন',
    availableForHire: true,

    // আমার সম্পর্কে (About Me)
    aboutBio: {
      bn: [
        'আমি কাউসার সরদার—মুলাদী, বরিশাল, বাংলাদেশের সন্তান এবং বর্তমানে সৌদি আরবের ইয়ানবুতে (কিং খালিদ রোড) কর্মরত একজন বহুমুখী দক্ষ পেশাদার। আমি একই সাথে এআই অটোমেশন (AI Automation), আধুনিক ওয়েব ডেভেলপমেন্ট (Web Development), আমাজন ই-কমার্স মেন্টরশিপ (Amazon Mentor) এবং স্পেশালিটি কফি ও প্রফেশনাল বারিস্তা ট্রেইনার ও মেন্টর (Professional Barista Trainer & Mentor)।',
        'প্রযুক্তিজগতে আমি Make.com, n8n, Zapier এবং OpenAI / LLM ইন্টিগ্রেশন ব্যবহার করে জটিল ম্যানুয়াল বিজনেস প্রসেসকে সম্পূর্ণ অটোমেশন করি। পাশাপাশি React, JavaScript, HTML5, CSS3, Tailwind CSS এবং Node.js দিয়ে আধুনিক, দ্রুতগতির রেসপনসিভ ওয়েবসাইট ও ওয়েব অ্যাপ্লিকেশন তৈরি করি।',
        'ই-কমার্স সেক্টরে আমি নতুন ও অভিজ্ঞ সেলারদের আমাজন এফবিএ (FBA Private Label & Wholesale), লাভজনক প্রোডাক্ট রিসার্চ (Helium 10, Jungle Scout), লিস্টিং অপ্টিমাইজেশন ও পিপিসি বিজ্ঞাপনে সফল হতে গাইড করি।',
        'শারীরিক ও প্র্যাকটিক্যাল দক্ষতায় (Physical Experience & Hands-on Craft) আমি একজন সার্টিফাইড প্রফেশনাল বারিস্তা ও ট্রেইনার (Barista Trainer & Physical Mentor)। সৌদি আরবের ইয়ানবুতে দ্য কফি ফ্যাক্টরি (THE COFFEE FACTORY)-তে স্পেশালিটি এসপ্রেসো ক্যালিগ্রেশন, পারফেক্ট মিল্ক ফোমিং ও ল্যাটে আর্ট, ম্যানুয়াল ব্রুইং (V60, Chemex) এবং কাস্টমার হসপিটালিটির পাশাপাশি নতুন বারিস্তাদের হাতে-কলমে ট্রেইনিং, ওয়ার্কশপ পরিচালনা এবং ক্যাফে স্টাফ মেন্টরিংয়ে আমার দীর্ঘদিনের বাস্তব অভিজ্ঞতা রয়েছে।'
      ],
      en: [
        'I am Kawsar Sordar, hailing permanently from Muladi, Barishal, Bangladesh and currently based on King Khalid Road, Yanbu, Saudi Arabia. I am a versatile professional with proven expertise across AI Automation, Modern Web Development, Amazon E-Commerce Mentorship, and high-standard Professional Barista Training & Physical Mentorship.',
        'In the tech space, I build end-to-end automated workflows using Make.com, n8n, Zapier, and OpenAI/Claude APIs to eliminate manual overhead and streamline business operations. As a web developer, I engineer fast, intuitive, and responsive web platforms with React, JavaScript, TypeScript, Tailwind CSS, and RESTful APIs.',
        'As an Amazon Mentor, I guide e-commerce entrepreneurs through Amazon FBA private labeling, winning product research (Helium 10, Jungle Scout), SEO listing copywriting, and high-ROI PPC advertising.',
        'On the physical & hospitality front, I serve as a Professional Barista Trainer & Hands-on Mentor at THE COFFEE FACTORY on King Khalid Road, Yanbu. Beyond mastering precision espresso extraction, microfoam texturing & intricate latte art, and manual brewing (V60, Chemex, AeroPress), I specialize in hands-on staff training, coaching aspiring baristas, commercial machine calibration, and cafe workflow optimization.'
      ],
    },

    careerGoals: {
      bn: 'আন্তর্জাতিক অঙ্গনে উদ্ভাবনী প্রযুক্তি ও অটোমেশনের মাধ্যমে গ্রাহকদের ব্যবসা সম্প্রসারণ করা এবং একই সাথে স্পেশালিটি কফি ও বারিস্তা ট্রেইনিংয়ের মাধ্যমে শারীরিক দক্ষতা ও আধুনিক ডিজিটাল প্রযুক্তির অপূর্ব সমন্বয় বজায় রাখা।',
      en: 'To scale global businesses through innovative AI automation and robust digital software while excelling as a premier Barista Trainer and physical skills mentor.',
    },

    interests: {
      bn: [
        'এআই অটোমেশন ও বট নির্মাণ',
        'ওয়েব ডেভেলপমেন্ট ও সফটওয়্যার',
        'আমাজন এফবিএ ও গ্লোবাল ই-কমার্স',
        'স্পেশালিটি কফি ব্রুইং, ল্যাটে আর্ট ও বারিস্তা ট্রেইনিং',
        'আন্তর্জাতিক বিজনেস, ক্যাফে কনসালটেন্সি ও মেন্টরিং'
      ],
      en: [
        'AI Workflow Automation & Bots',
        'Modern Web Development & SaaS',
        'Amazon FBA & Global E-Commerce',
        'Specialty Coffee Brewing, Latte Art & Barista Training',
        'International Business, Cafe Consulting & Mentorship'
      ],
    },

    // ভাষাগত দক্ষতা (Spoken Languages)
    spokenLanguages: [
      {
        name: { bn: 'বাংলা (Bengali)', en: 'Bengali' },
        level: { bn: 'মাতৃভাষা (Native)', en: 'Native Language' },
      },
      {
        name: { bn: 'ইংরেজি (English)', en: 'English' },
        level: { bn: 'প্রফেশনাল ফ্লুয়েন্ট (Professional Fluent)', en: 'Professional Working Proficiency' },
      },
      {
        name: { bn: 'হিন্দি (Hindi)', en: 'Hindi' },
        level: { bn: 'কথোপকথন ও বাচনিক দক্ষতা (Spoken / Conversational)', en: 'Spoken / Conversational' },
      },
      {
        name: { bn: 'আরবি (Arabic)', en: 'Arabic' },
        level: { bn: 'দৈনন্দিন কর্মক্ষেত্র যোগাযোগ (KSA Workplace)', en: 'Workplace Conversation in KSA' },
      },
    ],
  },

  // ==========================================
  // ২. সোশ্যাল মিডিয়া ও যোগাযোগ লিঙ্ক
  // ==========================================
  socialLinks: {
    facebook: 'https://www.facebook.com/share/19DNhQv1Vb/',
    linkedin: 'https://linkedin.com/in/kawsarsordar',
    github: 'https://github.com/kawsarsordar',
    whatsapp: 'https://wa.me/966540440531',
    twitter: '',
    youtube: '',
    email: 'kawsarsordar35@gmail.com',
  },

  // ==========================================
  // ৩. কাজের অভিজ্ঞতা (WORK EXPERIENCE)
  // ==========================================
  experiences: [
    {
      id: 'exp-ai-auto',
      company: 'গ্লোবাল ক্লায়েন্টস ও অটোমেশন এজেন্সি (Global Clients / Remote)',
      role: {
        bn: 'এআই অটোমেশন ইঞ্জিনিয়ার ও ওয়ার্কফ্লো কনসালট্যান্ট',
        en: 'AI Automation Specialist & Workflow Consultant',
      },
      period: {
        bn: '২০২৩ - বর্তমান',
        en: '2023 - Present',
      },
      location: {
        bn: 'ইয়ানবু, সৌদি আরব / রিমোট',
        en: 'Yanbu, Saudi Arabia / Remote',
      },
      description: {
        bn: 'Make.com, n8n, Zapier এবং ওপেনএআই (OpenAI GPT) এপিআই ইন্টিগ্রেশন করে ক্লায়েন্টদের দৈনন্দিন বিজনেস ও কাস্টমার সার্ভিস স্বয়ংক্রিয় করা।',
        en: 'Architecting end-to-end intelligent automation pipelines connecting CRMs, email leads, and OpenAI APIs to streamline operational overhead.',
      },
      responsibilities: {
        bn: [
          'n8n ও Make.com ব্যবহার করে লিড ক্যাপচার, কাস্টমার অনবোর্ডিং এবং অটোমেটেড মেসেজিং সিস্টেম স্থাপন।',
          'কাস্টম জিপিটি ও এআই অ্যাসিস্ট্যান্ট তৈরি করে রিয়েল-টাইম কাস্টমার সাপোর্ট সমাধান।',
          'ব্যবসার ম্যানুয়াল কাজের সময় ৭০% কমিয়ে দিয়ে নির্ভুল ডাটা প্রসেসিং নিশ্চিতকরণ।',
          'ওয়েবহুক (Webhooks) ও এপিআই কানেক্টরের মাধ্যমে একাধিক প্ল্যাটফর্মের ডাটা সিঙ্ক।'
        ],
        en: [
          'Engineered resilient multi-step workflows in n8n and Make.com for lead routing, invoicing, and CRM updates.',
          'Built specialized AI assistants using OpenAI API for 24/7 intelligent inquiry triage.',
          'Reduced manual repetitive tasks for enterprise clients by up to 70% with zero data loss.',
          'Integrated custom Webhooks, REST endpoints, and automated spreadsheet reporting.'
        ],
      },
      technologies: ['Make.com', 'n8n', 'Zapier', 'OpenAI API', 'Python Scripting', 'Webhooks', 'Google Workspace Automation'],
    },
    {
      id: 'exp-web-dev',
      company: 'ফ্রিল্যান্স ও ক্লায়েন্ট সলিউশনস (Tech Freelance & Web Agency)',
      role: {
        bn: 'ফুল-স্ট্যাক ও ফ্রন্টএন্ড ওয়েব ডেভেলপার',
        en: 'Full-Stack & Frontend Web Developer',
      },
      period: {
        bn: '২০২২ - বর্তমান',
        en: '2022 - Present',
      },
      location: {
        bn: 'রিমোট / বাংলাদেশ ও সৌদি আরব',
        en: 'Remote / Bangladesh & Saudi Arabia',
      },
      description: {
        bn: 'আধুনিক রিঅ্যাক্ট, জাভাস্ক্রিপ্ট এবং ক্লাউড এপিআই দিয়ে রেসপনসিভ ওয়েব অ্যাপ্লিকেশন ও পোর্টাল ডেভেলপমেন্ট।',
        en: 'Building high-converting, blazing fast web apps and business landing pages with React, TypeScript, and modern CSS frameworks.',
      },
      responsibilities: {
        bn: [
          'React.js, Tailwind CSS এবং আধুনিক জাভাস্ক্রিপ্ট দিয়ে দৃষ্টিনন্দন ও মোবাইল-রেসপনসিভ ইউজার ইন্টারফেস নির্মাণ।',
          'ব্যাকএন্ড এপিআই কানেকশন, ফর্ম হ্যান্ডলিং ও ডাটা ভ্যালিডেশন সিস্টেম পরিচালনা।',
          'ওয়েবসাইটের এসইও (SEO) এবং স্পিড অপটিমাইজেশন করে সার্চ র‍্যাঙ্কিং বৃদ্ধি।',
          'ইন্টারঅ্যাকটিভ ড্যাশবোর্ড ও ই-কমার্স সাইটের ফ্রন্টএন্ড আর্কিটেকচার তৈরি।'
        ],
        en: [
          'Crafted modern, accessible, and responsive user interfaces with React, TypeScript, and Tailwind CSS.',
          'Implemented robust REST API consumption, client-side validation, and state caching.',
          'Optimized Core Web Vitals and SEO structure, ensuring lightning-fast load times on mobile.',
          'Integrated payment gateways and dynamic e-commerce shopping workflows.'
        ],
      },
      technologies: ['React', 'JavaScript', 'TypeScript', 'Tailwind CSS', 'Node.js', 'REST APIs', 'Git/GitHub'],
    },
    {
      id: 'exp-amazon-mentor',
      company: 'ই-কমার্স কনসালটেন্সি (E-Commerce & Amazon Mentor)',
      role: {
        bn: 'আমাজন এফবিএ মেন্টর ও ই-কমার্স স্পেশালিস্ট',
        en: 'Amazon FBA Mentor & E-Commerce Consultant',
      },
      period: {
        bn: '২০২১ - বর্তমান',
        en: '2021 - Present',
      },
      location: {
        bn: 'গ্লোবাল / অনলাইন মেন্টরশিপ',
        en: 'Global / Online Mentorship',
      },
      description: {
        bn: 'আমাজন সেলারদের লাভজনক পণ্য নির্বাচন, লিস্টিং অপ্টিমাইজেশন, সাপ্লায়ার সোর্সিং এবং সফল এফবিএ বিজনেসের প্রশিক্ষণ ও মেন্টরিং।',
        en: 'Empowering new and growing Amazon entrepreneurs in private labeling, high-converting listing copywriting, and profitable PPC campaign setup.',
      },
      responsibilities: {
        bn: [
          'Helium 10 এবং Jungle Scout ব্যবহার করে হাই-ডিমান্ড এবং লো-কম্পিটিশন প্রোডাক্ট রিসার্চ।',
          'আমাজন এসইও (SEO) অ্যালগরিদম অনুযায়ী কিওয়ার্ড রিসার্চ এবং প্রোডাক্ট লিস্টিং কপিরাইটিং।',
          'অ্যাক্টিভ স্পন্সরড প্রোডাক্টস ও পিপিসি (PPC) বিজ্ঞাপনের মাধ্যমে আরও বেশি বিক্রয় বৃদ্ধি।',
          'সাপ্লায়ার নেগোসিয়েশন, শিপমেন্ট প্ল্যান ও ইনভেন্টরি ম্যানেজমেন্টের কার্যকর কৌশল শেখানো।'
        ],
        en: [
          'Executed in-depth product research and competitive analysis utilizing Helium 10 and Jungle Scout.',
          'Crafted optimized Amazon product titles, bullet points, and backend search terms for maximum algorithm ranking.',
          'Structured and managed high-ROI Amazon PPC campaigns with tight ACoS management.',
          'Trained students and business owners on international supplier sourcing and FBA shipping logistics.'
        ],
      },
      technologies: ['Amazon Seller Central', 'Helium 10', 'Jungle Scout', 'Amazon PPC', 'FBA Logistics', 'Listing SEO'],
    },
    {
      id: 'exp-barista',
      company: 'THE COFFEE FACTORY (King Khalid Road, Yanbu, Saudi Arabia)',
      role: {
        bn: 'সিনিয়র স্পেশালিটি বারিস্তা ও হেড ট্রেইনার / মেন্টর (Barista Trainer & Physical Mentor)',
        en: 'Senior Specialty Barista, Lead Trainer & Mentor (Physical Craft)',
      },
      period: {
        bn: '২০২০ - বর্তমান',
        en: '2020 - Present',
      },
      location: {
        bn: 'কিং খালিদ রোড, ইয়ানবু, সৌদি আরব',
        en: 'King Khalid Road, Yanbu, Saudi Arabia',
      },
      description: {
        bn: 'সৌদি আরবের ইয়ানবুতে দ্য কফি ফ্যাক্টরি (THE COFFEE FACTORY)-তে স্পেশালিটি কফি ব্রিউইং, জুনিয়র বারিস্তা ও ক্যাফে কর্মীদের প্র্যাকটিক্যাল ট্রেইনিং ও মেন্টরিং, এসপ্রেসো এক্সট্রাকশন ক্যালিগ্রেশন এবং প্রিমিয়াম কাস্টমার সার্ভিস পরিচালনা।',
        en: 'Leading specialty coffee operations at THE COFFEE FACTORY in Yanbu—mentoring aspiring baristas, training cafe teams in espresso dialing, latte art mastery, manual brew science, and world-class hospitality.',
      },
      responsibilities: {
        bn: [
          'নতুন ও জুনিয়র বারিস্তাদের এসপ্রেসো এক্সট্রাকশন রেসিপি, ডোজ, ইল্ড এবং গ্রাইন্ড সাইজ ডায়াল-ইনের হাতে-কলমে প্রশিক্ষণ (Barista Mentorship & Staff Training) প্রদান।',
          'সিল্কি মাইক্রোফোম তৈরি এবং ল্যাটে আর্ট মাস্টারক্লাস (Heart, Tulip, Rosetta, Swan) এর অ্যাডভান্সড টেকনিক প্রশিক্ষণ।',
          'ম্যানুয়াল ফিল্টার কফি মেথড (V60, Chemex, Aeropress, Cold Brew) এর সাইন্টিফিক ব্রিউইং ওয়ার্কশপ পরিচালনা।',
          'ক্যাফে বার হাইজিন, কমার্শিয়াল এসপ্রেসো মেশিন ও গ্রাইন্ডার ডায়াগনস্টিকস/মেইনটেইন্যান্স এবং কাস্টমার হসপিটালিটি নিশ্চিতকরণ।'
        ],
        en: [
          'Trained and mentored upcoming baristas and cafe crew on precision espresso dialing, brew ratios, and grind size calibration.',
          'Conducted hands-on latte art masterclasses coaching staff in free-pour hearts, layered tulips, rosettas, and swans.',
          'Delivered manual brewing workshops focusing on extraction science, water TDS, and tasting notes for V60, Chemex, and Aeropress.',
          'Oversaw daily bar operations, preventive maintenance for commercial espresso machinery, and superior customer hospitality.'
        ],
      },
      technologies: ['Barista Training', 'Latte Art Coaching', 'Espresso Machines', 'V60 / Chemex Pourovers', 'Grinder Calibration', 'Staff Mentorship', 'Hospitality'],
    },
  ],

  // ==========================================
  // ৪. শিক্ষাগত যোগ্যতা (EDUCATION)
  // ==========================================
  education: [
    {
      id: 'edu-1',
      institution: {
        bn: 'মুলাদী ও বরিশাল অঞ্চলের স্বনামধন্য শিক্ষা প্রতিষ্ঠান',
        en: 'Academic Institution (Barishal / Bangladesh)',
      },
      degree: {
        bn: 'উচ্চ মাধ্যমিক ও কম্পিউটার তথ্যপ্রযুক্তি ডিপ্লোমা / স্টাডিজ',
        en: 'Higher Secondary & Computer Information Technology Studies',
      },
      department: {
        bn: 'বিজ্ঞান ও তথ্যপ্রযুক্তি বিভাগ',
        en: 'Science & Information Technology',
      },
      period: {
        bn: '২০১৬ - ২০২০',
        en: '2016 - 2020',
      },
      result: {
        bn: 'প্রথম বিভাগ ও সফলভাবে সমাপ্ত',
        en: 'First Division / Successfully Graduated',
      },
      details: {
        bn: 'কম্পিউটার অ্যাপ্লিকেশন, ওয়েব কনসেপ্ট এবং ডিজিটাল কমিউনিকেশনে বাস্তবমুখী মৌলিক জ্ঞান অর্জন।',
        en: 'Comprehensive foundation in computational principles, web technologies, and practical digital communications.',
      },
    },
    {
      id: 'edu-2',
      institution: {
        bn: 'মুলাদী সরকারি / স্বনামধন্য মাধ্যমিক বিদ্যালয়, বরিশাল',
        en: 'Secondary Education, Muladi, Barishal',
      },
      degree: {
        bn: 'মাধ্যমিক স্কুল সার্টিফিকেট (SSC)',
        en: 'Secondary School Certificate (SSC)',
      },
      department: {
        bn: 'বিজ্ঞান বিভাগ',
        en: 'Science Division',
      },
      period: {
        bn: '২০১৪ - ২০১৬',
        en: '2014 - 2016',
      },
      result: {
        bn: 'জিপিএ ৪.৫০ / ৫.০০',
        en: 'GPA 4.50 / 5.00',
      },
      details: {
        bn: 'গণিত, বিজ্ঞান ও কম্পিউটার স্টাডিজে চমৎকার ফলাফল ও নিষ্ঠার সাথে একাডেমিক শিক্ষা সমাপন।',
        en: 'Strong academic record in Mathematics, General Science, and basic computing.',
      },
    },
  ],

  // ==========================================
  // ৫. দক্ষতা ও স্কিল (SKILLS)
  // ==========================================
  skills: [
    {
      id: 'ai-automation',
      title: {
        bn: 'এআই ও অটোমেশন (AI & Automation)',
        en: 'AI & Workflow Automation',
      },
      items: [
        { name: 'Make.com & Inegromat', level: 94 },
        { name: 'n8n Workflow Automation', level: 90 },
        { name: 'Zapier Business Integrations', level: 92 },
        { name: 'OpenAI / Claude API & Custom GPTs', level: 88 },
        { name: 'Webhooks & REST Automation', level: 90 },
        { name: 'CRM & Google Sheets Automation', level: 95 },
      ],
    },
    {
      id: 'web-dev',
      title: {
        bn: 'ওয়েব ডেভেলপমেন্ট (Web Development)',
        en: 'Web Development',
      },
      items: [
        { name: 'React.js & Modern UI', level: 90 },
        { name: 'JavaScript (ES6+) & TypeScript', level: 88 },
        { name: 'HTML5, CSS3 & Tailwind CSS', level: 95 },
        { name: 'Node.js & Express APIs', level: 82 },
        { name: 'Git & GitHub Version Control', level: 90 },
        { name: 'Responsive Web Design', level: 96 },
      ],
    },
    {
      id: 'amazon-ecommerce',
      title: {
        bn: 'আমাজন মেন্টরশিপ ও ই-কমার্স (Amazon & E-Commerce)',
        en: 'Amazon Mentorship & E-Commerce',
      },
      items: [
        { name: 'Amazon FBA Private Label', level: 94 },
        { name: 'Helium 10 & Product Research', level: 95 },
        { name: 'Amazon PPC Advertising', level: 88 },
        { name: 'Listing SEO & Copywriting', level: 92 },
        { name: 'Supplier Sourcing & Shipping', level: 86 },
        { name: 'E-Commerce Mentoring & Coaching', level: 92 },
      ],
    },
    {
      id: 'barista-physical',
      title: {
        bn: 'বারিস্তা ট্রেইনিং ও ফিজিক্যাল ক্রাফট (Barista Trainer & Mentor)',
        en: 'Barista Trainer & Physical Craft Mentorship',
      },
      items: [
        { name: 'Barista Training & Staff Mentorship (হাতে-কলমে প্রশিক্ষণ)', level: 98 },
        { name: 'Latte Art Coaching & Mastery (Tulip, Rosetta, Swan)', level: 96 },
        { name: 'Espresso Calibration & Recipe Dialing-In', level: 98 },
        { name: 'Milk Steaming & Microfoam Perfection', level: 98 },
        { name: 'Manual Brewing Workshops (V60, Chemex, Aeropress)', level: 95 },
        { name: 'Cafe Workflow & Bar Operations Management', level: 94 },
        { name: 'Commercial Machine Diagnostics & Maintenance', level: 92 },
        { name: 'Coffee Sensory Tasting & Bean Profiling', level: 92 },
      ],
    },
    {
      id: 'languages-soft',
      title: {
        bn: 'ভাষা ও যোগাযোগ (Languages & Communication)',
        en: 'Languages & Professional Skills',
      },
      items: [
        { name: 'বাংলা (Bengali) - মাতৃভাষা (Native)', level: 100 },
        { name: 'ইংরেজি (English) - প্রফেশনাল সাবলীল (Fluent)', level: 88 },
        { name: 'হিন্দি (Hindi) - স্পোকেন / সাবলীল কথোপকথন (Spoken)', level: 86 },
        { name: 'আরবি (Arabic) - দৈনন্দিন কর্মক্ষেত্র যোগাযোগ (KSA Workplace)', level: 75 },
        { name: 'ক্লায়েন্ট কমিউনিকেশন ও বিজনেস মেন্টরিং', level: 94 },
        { name: 'দ্রুত সমস্যা সমাধান (Problem Solving)', level: 95 },
      ],
    },
  ],

  // ==========================================
  // ৬. প্রজেক্টসমূহ (PROJECTS)
  // ==========================================
  projects: [
    {
      id: 'proj-1',
      title: {
        bn: 'এআই স্মার্ট অটোমেশন ও লিড ট্র্যাকার সিস্টেম',
        en: 'AI Lead Generation & Automated Workflow Engine',
      },
      description: {
        bn: 'Make.com এবং OpenAI API দিয়ে স্বয়ংক্রিয় লিড সংগ্রহ, মেসেজিং, কোয়ালিফিকেশন এবং গুগল শিটে রিয়েলটাইম আপডেট করার ফুল-স্ট্যাক অটোমেশন।',
        en: 'An intelligent automation engine synchronizing ad leads, qualifying prospects via OpenAI API, and triggering automated WhatsApp/Email responses.',
      },
      category: 'tools',
      technologies: ['Make.com', 'OpenAI API', 'n8n', 'Webhooks', 'Google Sheets'],
      thumbnail: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop',
      liveDemoUrl: 'https://wa.me/966540440531',
      githubUrl: 'https://github.com/kawsarsordar',
      featured: true,
    },
    {
      id: 'proj-2',
      title: {
        bn: 'আমাজন এফবিএ প্রোডাক্ট রিসার্চ অ্যানালাইজার',
        en: 'Amazon FBA Product Research & Profit Analyzer',
      },
      description: {
        bn: 'আমাজন সেলারদের জন্য লাভজনক নিচ, রয়্যালটি প্রফিট মার্জিন এবং কিওয়ার্ড সার্চ ভলিউম অ্যানালিসিসের ওয়েব টুল।',
        en: 'A dynamic profit calculation and market viability analyzer tool built for Amazon FBA entrepreneurs and mentees.',
      },
      category: 'fullstack',
      technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Amazon APIs'],
      thumbnail: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop',
      liveDemoUrl: 'https://github.com/kawsarsordar',
      githubUrl: 'https://github.com/kawsarsordar',
      featured: true,
    },
    {
      id: 'proj-3',
      title: {
        bn: 'মডার্ন রেসপনসিভ ই-কমার্স ও স্টোরফ্রন্ট',
        en: 'NextGen Responsive E-Commerce Platform',
      },
      description: {
        bn: 'ফাস্ট পেজ লোড, কার্ট ম্যানেজমেন্ট, পেমেন্ট গেটওয়ে এবং মোবাইল-ফ্রেন্ডলি অপ্টিমাইজড অনলাইন শপ প্ল্যাটফর্ম।',
        en: 'Modern e-commerce showcase application with snappy cart state, product catalog filtering, and instant checkout flow.',
      },
      category: 'fullstack',
      technologies: ['React', 'Node.js', 'Tailwind CSS', 'REST API'],
      thumbnail: 'https://images.unsplash.com/photo-1557821552-17105176677c?q=80&w=800&auto=format&fit=crop',
      liveDemoUrl: 'https://github.com/kawsarsordar',
      githubUrl: 'https://github.com/kawsarsordar',
      featured: true,
    },
    {
      id: 'proj-4',
      title: {
        bn: 'প্রফেশনাল বারিস্তা ট্রেইনিং ও ব্রিউ রেসিপি গাইড',
        en: 'Professional Barista Training & Specialty Brew Guide',
      },
      description: {
        bn: 'ক্যাফে কর্মী ও বারিস্তাদের জন্য এসপ্রেসো রেসিপি ডায়াল-ইন, V60 ও Chemex অনুপাত (Brew Ratio), ল্যাটে আর্ট টেকনিক এবং প্র্যাকটিক্যাল ওয়ার্কশপ গাইড।',
        en: 'Practical coaching and brew utility for baristas covering espresso dialing ratios, pour-over timer guides, latte art techniques, and cafe bar mastery.',
      },
      category: 'frontend',
      technologies: ['Barista Mentoring', 'Espresso Calibration', 'Latte Art Coaching', 'React', 'Tailwind CSS'],
      thumbnail: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=800&auto=format&fit=crop',
      liveDemoUrl: 'https://wa.me/966540440531',
      githubUrl: 'https://github.com/kawsarsordar',
      featured: true,
    },
  ],

  // ==========================================
  // ৭. সার্টিফিকেটসমূহ (CERTIFICATES)
  // কাউসার সরদারের অর্জিত সার্টিফিকেট
  // ==========================================
  certificates: [
    {
      id: 'cert-ai',
      title: {
        bn: 'এআই অটোমেশন ও ইন্টেলিজেন্ট ওয়ার্কফ্লো স্পেশালিস্ট সনদপত্র',
        en: 'AI Automation & Intelligent Workflow Engineering Certification',
      },
      issuer: {
        bn: 'মেক ও এআই একাডেমি (Make.com & AI Automation Institute)',
        en: 'Make.com & Global AI Automation Academy',
      },
      issueDate: {
        bn: '২০২৩',
        en: '2023',
      },
      credentialId: 'AI-AUTO-KS-90421',
      verifyUrl: 'https://make.com/en/community',
      imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1000&auto=format&fit=crop',
      skills: ['Make.com', 'n8n', 'Zapier', 'OpenAI API Integration', 'Workflow Architecture'],
    },
    {
      id: 'cert-web',
      title: {
        bn: 'ফুল-স্ট্যাক ওয়েব ডেভেলপমেন্ট ও জাভাস্ক্রিপ্ট মাস্টারক্লাস',
        en: 'Full-Stack Web Development & Modern JavaScript Credential',
      },
      issuer: {
        bn: 'গ্লোবাল টেক লার্নিং ও প্রফেশনাল প্রোগ্রাম',
        en: 'Global Tech Learning & Professional Institute',
      },
      issueDate: {
        bn: '২০২২',
        en: '2022',
      },
      credentialId: 'WEB-DEV-KS-77412',
      verifyUrl: 'https://github.com/kawsarsordar',
      imageUrl: 'https://images.unsplash.com/photo-1517842645767-c639042777db?q=80&w=1000&auto=format&fit=crop',
      skills: ['React', 'JavaScript', 'HTML5 & CSS3', 'Tailwind CSS', 'RESTful APIs'],
    },
    {
      id: 'cert-amazon',
      title: {
        bn: 'আমাজন এফবিএ মাস্টারক্লাস ও ই-কমার্স মেন্টরশিপ সনদ',
        en: 'Amazon FBA Mastery & Global E-Commerce Mentorship Certificate',
      },
      issuer: {
        bn: 'ই-কমার্স এক্সিলেন্স ইনস্টিটিউট ও সেলার হাব',
        en: 'E-Commerce Excellence Institute & Seller Hub',
      },
      issueDate: {
        bn: '২০২১',
        en: '2021',
      },
      credentialId: 'AMZ-FBA-KS-55109',
      verifyUrl: 'https://sellercentral.amazon.com',
      imageUrl: 'https://images.unsplash.com/photo-1553729459-efe14ef6055d?q=80&w=1000&auto=format&fit=crop',
      skills: ['Amazon FBA', 'Helium 10', 'Product Research', 'Amazon PPC', 'Listing Optimization'],
    },
    {
      id: 'cert-barista',
      title: {
        bn: 'প্রফেশনাল স্পেশালিটি বারিস্তা ও ব্রুইং স্কিলস সনদপত্র',
        en: 'Professional Specialty Barista & Sensory Brewing Certification',
      },
      issuer: {
        bn: 'দ্য কফি ফ্যাক্টরি ও স্পেশালিটি একাডেমি (THE COFFEE FACTORY)',
        en: 'THE COFFEE FACTORY & Specialty Coffee Academy (Yanbu)',
      },
      issueDate: {
        bn: '২০২০',
        en: '2020',
      },
      credentialId: 'BARISTA-PRO-KS-3381',
      verifyUrl: 'https://wa.me/966540440531',
      imageUrl: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=1000&auto=format&fit=crop',
      skills: ['Espresso Calibration', 'Latte Art', 'Manual Pourover (V60/Chemex)', 'Sensory & Cupping', 'Hospitality'],
    },
    {
      id: 'cert-barista-trainer',
      title: {
        bn: 'সার্টিফাইড স্পেশালিটি বারিস্তা ট্রেইনার ও ফিজিক্যাল মেন্টরশিপ সনদপত্র',
        en: 'Certified Specialty Barista Trainer & Physical Craft Mentorship',
      },
      issuer: {
        bn: 'স্পেশালিটি কফি ট্রেনিং ইনস্টিটিউট ও দ্য কফি ফ্যাক্টরি',
        en: 'Specialty Coffee Training Institute & THE COFFEE FACTORY (Yanbu)',
      },
      issueDate: {
        bn: '২০২৪',
        en: '2024',
      },
      credentialId: 'BARISTA-TRAINER-MENTOR-KS-8821',
      verifyUrl: 'https://wa.me/966540440531',
      imageUrl: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=1000&auto=format&fit=crop',
      skills: ['Barista Mentoring', 'Staff Training', 'Latte Art Coaching', 'Espresso Dialing-in', 'Cafe Workflow', 'Machine Care'],
    },
  ],
};
