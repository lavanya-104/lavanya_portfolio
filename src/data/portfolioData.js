export const portfolioData = {
  siteMeta: {
    name: 'Lavanya Jain',
    tagline: 'Final-Year B.Tech CSE Student | AI/ML & Data Science | Applied Software',
    location: 'Vadodara, Gujarat',
    year: '2026',
  },

  contact: {
    eyebrow: "CONTACT · LET'S CONNECT",
    heading: 'Good things start with a hello.',
    subcopy: "Have an opportunity, an idea or an interesting challenge? I'd love to connect and explore what we could create together.",
    availabilityLabel: 'OPEN TO',
    availabilityLine: 'AI/ML Roles · GenAI · Software Development · Collaborations',
    closingQuote: "“In a world of billions, somehow, you ended up here. Maybe that's a little sign.”",
    closingThanks: 'Thanks for exploring my little corner of the internet.',
    email: 'lavanyajain.work@gmail.com',
    mailto: 'mailto:lavanyajain.work@gmail.com',
    github: 'https://github.com/lavanya-104',
    linkedin: 'https://www.linkedin.com/in/lavanya-jain-160b53293',
  },

  navigation: [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'skills', label: 'Skills' },
    { id: 'certifications', label: 'Certifications' },
  ],

  hero: {
    greeting: "Hello, I'm",
    identity: 'Final-Year B.Tech CSE Student | AI/ML & Data Science',
    headlineTop: 'Building practical AI.',
    headlineEmphasis: 'Solving real-world problems.',
    intro:
      'I’m a final-year B.Tech Computer Science and Engineering student specializing in AI/ML and Data Science. I build across applied AI, data analysis, and full-stack software.',
    primaryCta: { label: 'View Projects', href: '#projects' },
    secondaryCta: { label: 'Contact Me', href: '#contact' },
  },

  about: {
    eyebrow: 'About & My Journey',
    heading: 'Curiosity meets practical engineering',
    lead:
      'I’m a 7th-semester B.Tech Computer Science and Engineering student at GSFC University, specializing in AI/ML and Data Science. I enjoy turning ideas in AI, geospatial analysis, and software engineering into practical tools.',
    paragraphs: [
      'My work spans AI, Generative AI, NLP, and Data Science. I’ve fine-tuned GPT-2, explored Transformer and LoRA approaches, and built full-stack web and mobile applications.',
      'At Redspark Technologies, Indian Oil Corporation Limited (IOCL), and GUIITAR Council, I’ve worked on HazardEye’s offline-first safety workflows, UrbanCool AI’s geospatial heat analysis, and student PoC and SSIP prototypes.',
      'Outside engineering, Bharatanatyam, art, and visual design shape my eye for rhythm, proportion, and clear interfaces.',
    ],
    highlights: [
      {
        title: 'AI/ML, LLMs & Data Science',
        text: 'My experience includes GPT-2 fine-tuning, computer vision, and geospatial analysis, supported by learning through NPTEL, Microsoft Azure AI Fundamentals, and IBM SkillsBuild.',
      },
      {
        title: 'Full-Stack & Embedded Systems',
        text: 'I’ve worked with React.js, React Native (Expo), ASP.NET Core Web API, PostgreSQL, and SQLite, as well as Arduino and NodeMCU prototypes and an SSIP-funded UGV.',
      },
      {
        title: 'Bharatanatyam, Art & Design',
        text: 'Classical dance and sketching shape how I think about timing, proportion, and clarity in visual design.',
      },
    ],
    academics: {
      degree: 'B.Tech Computer Science & Engineering',
      university: 'GSFC University, Vadodara, Gujarat · AI/ML & Data Science',
      timeline: 'Jul 2023 – May 2027 · Semester 7',
      overallCgpa: '7.32',
      latestSgpaLabel: 'Semester 6 SGPA',
      latestSgpa: '8.48',
      note: 'Consistent progression to 7.32 overall CGPA with 8.48 SGPA in Semester 6',
    },
  },

  experiences: [
    {
      year: 'May 2025 – Present',
      title: 'Technical Associate (Ad-hoc)',
      company: 'GUIITAR Council, GSFC University, Vadodara',
      type: 'Role',
      tech: ['IIC Portal', 'SSIP Coordination', 'PoC Mentoring', 'Documentation'],
      points: [
        'Supporting students and startups on Proof-of-Concept (PoC) projects and prototypes; mentoring teams on SSIP and IIC submissions.',
        'Managing IIC and SSIP portals, maintaining project records, structured reports, and institutional documentation.',
        'Coordinating workshops, technical evaluations, and innovation activities across student teams, faculty, and mentors.',
      ],
    },
    {
      year: '15 Jun 2026 – 15 Jul 2026',
      title: 'AI Intern',
      company: 'Redspark Technologies LLP',
      type: 'Industry Internship',
      tech: ['Python', 'PyTorch', 'Hugging Face Transformers', 'LoRA', 'NLP'],
      points: [
        'Fine-tuned a GPT-2 model on a mental health conversational dataset using Python, PyTorch, Hugging Face Transformers, and Datasets.',
        'Studied Transformer architecture ("Attention Is All You Need"), LoRA fine-tuning, and AI video and image compliance workflows.',
        'Contributed to the UrbanCool AI geospatial heat-mitigation project using location-based data and spatial mapping.',
      ],
    },
    {
      year: 'Dec 2025 – Jan 2026',
      title: 'Full Stack Web Developer Intern',
      company: 'Indian Oil Corporation Limited (IOCL), Vadodara',
      type: 'Industrial Training',
      tech: ['React.js', 'React Native (Expo)', 'ASP.NET Core Web API', 'PostgreSQL', 'SQLite', 'Tailwind CSS'],
      points: [
        'Developed HazardEye, an enterprise offline-first incident and hazard management system (mobile app + web portal) for refinery operations.',
        'Built full-stack workflows across React.js, React Native (Expo), ASP.NET Core Web API, PostgreSQL, SQLite, and Tailwind CSS.',
        'Implemented reliable local data storage with automatic synchronization for connectivity-constrained industrial environments.',
      ],
    },
    {
      year: 'December 2024 (1 Month)',
      title: 'Intern – Unmanned Ground Vehicle (UGV)',
      company: 'GUIITAR Council, GSFC University, Vadodara',
      type: 'Hardware & Systems',
      tech: ['ROS', 'C++', 'Automation'],
      points: [
        'Contributed to the development of an Unmanned Ground Vehicle (UGV).',
        'Focused on automation, obstacle detection, and system integration.',
        'Worked on solutions for surveillance in hazardous environments.',
        'Emphasized safety, efficiency, and practical implementation.',
      ],
    },
  ],

  caseStudies: [
    {
      id: 'vividyou',
      number: '01',
      tier: 'Featured',
      title: 'VividYou',
      subtitle: 'AI Fashion & Beauty',
      category: 'Computer Vision · Color Theory',
      highlight: 'Personalized user & garment color analysis based on color theory',
      tech: ['Python', 'Computer Vision', 'Generative AI', 'Recommendation Systems', 'Color Theory'],
      linkedSkills: ['python', 'computer-vision', 'generative-ai', 'recommendation-systems'],
      summary:
        'Personalized AI-powered fashion and beauty recommendation system analyzing user skin undertones and garment colors using foundational color theory (warm, cool, neutral) for tailored shade and style matching.',
      problem:
        'Choosing foundation, lip shades, or garment colors without consistent lighting and undertone analysis leads to mismatched shades and guesswork.',
      features: [
        'User skin tone, undertone, and garment color analysis prototype',
        'Matches warm, cool, and neutral color-theory harmony rules',
        'Suggests coordinated beauty shades and fashion choices',
        'Structured around responsive real-time visual interaction',
      ],
      contribution:
        'Combined skin-tone classification with warm/cool/neutral color theory rules to recommend paired fashion and beauty palettes.',
      repoUrl: null,
      liveUrl: null,
      featured: true,
    },
    {
      id: 'hazardeye',
      number: '02',
      tier: 'Featured',
      title: 'HazardEye',
      category: 'Industrial Safety · Mobile & Web',
      highlight: 'Enterprise offline-first incident reporting & auto-sync (IOCL)',
      tech: ['React.js', 'React Native (Expo)', 'ASP.NET Core Web API', 'PostgreSQL', 'SQLite', 'Tailwind CSS'],
      linkedSkills: ['react', 'react-native', 'aspnet-core', 'postgresql', 'sqlite', 'tailwind', 'javascript'],
      summary:
        'Enterprise offline-first industrial hazard and safety incident management system (mobile app and web portal) developed during industrial training at IOCL refinery operations.',
      problem:
        'Field safety teams operate in industrial zones with unreliable network availability, making continuous cloud-only incident reporting impractical.',
      features: [
        'Cross-platform field reporting mobile app built with React Native (Expo)',
        'Refinery management web portal built with React.js and Tailwind CSS',
        'Local SQLite persistence with automatic synchronization to ASP.NET Core & PostgreSQL',
      ],
      contribution:
        'Built end-to-end offline-first incident capture, SQLite local persistence, automated sync workflows, and full-stack portal views at IOCL.',
      repoUrl: null,
      liveUrl: null,
      featured: true,
    },
    {
      id: 'modular-ugv',
      number: '03',
      tier: 'Selected',
      title: 'Modular UGV',
      subtitle: 'Saathi · SSIP-Funded UGV',
      category: 'Robotics · ₹1.5L SSIP Grant',
      highlight: 'INR 1.5 lakh SSIP grant · Arduino, ROS & C++ surveillance platform',
      tech: ['ROS', 'C++', 'Arduino', 'Sensors', 'Motor Drivers', 'Computer Vision'],
      linkedSkills: ['cpp', 'arduino', 'computer-vision'],
      summary:
        'Unmanned Ground Vehicle (Saathi) designed and developed for remote surveillance, obstacle detection, and automation in hazardous industrial environments, backed by an INR 1.5 lakh SSIP grant.',
      problem:
        'Inspecting hazardous areas manually exposes personnel to avoidable safety risks before situational awareness is established.',
      features: [
        'Arduino-based actuation, sensor integration, and motor-driver control',
        'ROS & C++ modules for automation and obstacle detection',
        'Awarded ₹1.5 lakh SSIP grant as a cost-effective industrial surveillance solution',
      ],
      contribution:
        'Contributed to UGV design, Arduino/sensor/motor control, ROS + C++ automation modules, and securing the ₹1.5 lakh SSIP grant.',
      repoUrl: null,
      liveUrl: null,
    },
    {
      id: 'urbancool-ai',
      number: '04',
      tier: 'Selected',
      title: 'UrbanCool AI',
      category: 'Geospatial · Data Science',
      highlight: 'Geospatial thermal mapping & heat-mitigation planning',
      tech: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Leaflet', 'Recharts', 'Python'],
      linkedSkills: ['react', 'tailwind', 'python', 'data-analysis', 'machine-learning'],
      summary:
        'Geospatial analysis and urban heat mapping application examining location-based thermal distribution to identify urban heat patterns and support data-informed mitigation planning.',
      problem:
        'Pinpointing localized urban heat clusters across neighborhoods requires structured spatial mapping rather than coarse citywide averages.',
      contribution:
        'Built geospatial exploration, thermal pattern analysis, and interactive mapping views during applied AI work.',
      repoUrl: null,
      liveUrl: null,
    },
    {
      id: 'customer-complaint-ai',
      number: '05',
      tier: 'Selected',
      title: 'Customer Complaint AI',
      subtitle: 'Management System · Jul–Nov 2026',
      category: 'Applied AI · NLP & Analysis',
      highlight: 'Automated complaint analysis, pattern detection & solution suggestions',
      tech: ['Python', 'NLP', 'Recommendation Systems', 'Data Analysis'],
      linkedSkills: ['python', 'nlp', 'recommendation-systems', 'data-analysis'],
      summary:
        'AI-powered customer complaint management system built to analyze incoming customer complaints, identify recurring patterns, and recommend relevant resolution paths.',
      problem:
        'Manual review of unstructured customer complaints slows issue pattern identification and consistent response routing.',
      contribution:
        'Developing structured complaint analysis, recurring theme detection, and resolution recommendation workflows.',
      repoUrl: null,
      liveUrl: null,
    },
    {
      id: 'smart-pill-box',
      number: '08',
      tier: 'Technical Experiment',
      title: 'Smart Pill Box',
      subtitle: 'Medimate · IoT Health',
      category: 'IoT · NodeMCU ESP8266',
      highlight: 'NodeMCU ESP8266, IR sensor, RTC module & caregiver alerts',
      tech: ['NodeMCU ESP8266', 'Arduino', 'Python', 'IR Sensor', 'RTC Module'],
      linkedSkills: ['arduino', 'python'],
      summary:
        'IoT-based medication reminder prototype (Medimate) combining automated scheduling, IR pill consumption detection, LED alerts, RTC timing, and caregiver monitoring.',
      problem:
        'Complex daily medication schedules are easy to miss without synchronized physical hardware cues and intake tracking.',
      contribution:
        'Integrated NodeMCU ESP8266, IR sensor, RTC module, and LED alert triggers with automated scheduling and caregiver monitoring.',
      repoUrl: null,
      liveUrl: null,
    },
    {
      id: 'caloriecraft',
      number: '09',
      tier: 'Technical Experiment',
      title: 'CalorieCraft',
      category: 'Web Application · Wellness',
      highlight: 'Structured daily meal planning & nutrition',
      tech: ['JavaScript', 'HTML', 'CSS'],
      linkedSkills: ['javascript', 'html', 'css'],
      summary:
        'Healthy meal planning application built to organize daily nutrition and balanced meal choices cleanly.',
      problem:
        'Planning balanced meals throughout a busy week becomes tedious when nutritional context and meal structure live in separate tools.',
      contribution:
        'Created a clean, approachable web interface focused on structured meal planning and straightforward daily usability.',
      repoUrl: null,
      liveUrl: null,
    },
  ],

  otherProjects: [
    {
      id: 'tourism-platform',
      number: '06',
      tier: 'Selected',
      title: 'Tourism Platform',
      cat: 'Full Stack Web',
      highlight: 'Regional route organization & curated listings',
      tech: ['JavaScript', 'Node.js'],
      linkedSkills: ['javascript', 'nodejs'],
      desc: 'Destination discovery platform organizing regional routes and curated travel listings.',
    },
    {
      id: 'e-commerce',
      number: '07',
      tier: 'Selected',
      title: 'E-Commerce Storefront',
      cat: 'Backend & SQL',
      highlight: 'Relational SQL catalog, cart & order records',
      tech: ['Flask', 'SQL'],
      linkedSkills: ['python', 'sql'],
      desc: 'Relational SQL and Flask storefront handling product catalogs, carts, and order records.',
    },
    {
      id: 'event-countdown',
      number: '10',
      tier: 'Technical Experiment',
      title: 'Event Countdown',
      cat: 'Web Utility',
      highlight: 'Responsive real-time date-tracking timers',
      tech: ['React', 'CSS'],
      linkedSkills: ['react', 'css'],
      desc: 'Clean date-tracking application with responsive layouts and real-time countdown timers.',
    },
  ],

  certifications: [
    { title: 'Azure: AI Fundamentals', issuer: 'Microsoft', tag: 'Cloud & AI' },
    { title: 'Safe and Responsible AI', issuer: 'NPTEL (IIT Madras)', tag: 'AI Ethics', date: 'Nov 2025' },
    { title: 'TIDES Ignition Program', issuer: 'IIT Roorkee', tag: 'Entrepreneurship', date: 'Jul 2025' },
    { title: 'Technology Consulting Virtual Internship', issuer: 'Deloitte', tag: 'Consulting' },
    { title: 'Data Analytics Virtual Internship', issuer: 'Deloitte', tag: 'Data Analytics' },
    { title: 'Software Engineering Virtual Experience', issuer: 'Accenture', tag: 'Software Engineering' },
    { title: 'Drone Development Bootcamp', issuer: 'CDAC', tag: 'UAV & Hardware', date: 'Oct 2024' },
    { title: 'Getting Started with Artificial Intelligence', issuer: 'IBM SkillsBuild', tag: 'AI Foundations', date: 'Aug 2026' },
  ],

  recognitions: [
    {
      category: 'SSIP Grant & Hardware',
      period: 'Feb 2024 – Jan 2025',
      title: 'Saathi — SSIP-Funded UGV Initiative (₹1.5 Lakh Grant)',
      desc: 'Secured an INR 1.5 lakh SSIP grant by pitching and building a modular Unmanned Ground Vehicle for remote surveillance and obstacle detection in hazardous environments.',
    },
    {
      category: 'Innovation & IPR',
      period: 'May 2025 – Present',
      title: 'IIC, SSIP & PoC Mentoring — GUIITAR Council',
      desc: 'Mentoring student teams and startups on Proof-of-Concept prototypes while managing GSFC University IIC/SSIP portal workflows, IPR records, and institutional reporting.',
    },
    {
      category: 'Applied Systems & AI',
      period: '2024 – 2026',
      title: 'Cross-Domain Engineering Prototypes',
      desc: 'Developed end-to-end systems spanning enterprise refinery safety (HazardEye at IOCL), GPT-2 fine-tuning & spatial climate work (Redspark), VividYou, Medimate, and Customer Complaint AI.',
    },
  ],
};
