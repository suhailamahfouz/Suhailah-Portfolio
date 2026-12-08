(function () {
  'use strict';

  var STORAGE_KEY = 'suhaila-portfolio-assistant-v2';
  var CV_URL = 'assets/cv/Suhaila_ElGohry_CV.pdf';
  var CONTACT = {
    email: 'sohaailamahfouz@gmail.com',
    linkedin: 'https://www.linkedin.com/in/suhaila-elgohry/',
    github: 'https://github.com/suhailamahfouz',
    instagram: 'https://www.instagram.com/el_gohory/',
    facebook: 'https://www.facebook.com/share/1FfTXeUfTL/',
    whatsapp: 'https://wa.me/201019657755'
  };
  var PROJECTS = window.PORTFOLIO_PROJECTS || [];

  var COPY = {
    en: {
      title: 'Suhaila’s Portfolio Assistant',
      subtitle: 'Verified portfolio guide',
      open: 'Open portfolio assistant',
      close: 'Close assistant',
      clear: 'Clear conversation',
      language: 'العربية',
      input: 'Ask about skills, projects, education, or contact…',
      send: 'Send message',
      typing: 'Assistant is typing',
      cleared: 'Conversation cleared. How can I help?',
      welcome: 'Hi! I’m Suhaila ElGohry’s portfolio assistant. I can help with verified details about her work, skills, education, training, and contact information.',
      fallback: 'I only share information documented in Suhaila’s portfolio. Try asking about her projects, technical skills, education, training, experience, services, CV, or contact details.',
      quick: {
        about: 'About Me', projects: 'My Projects', skills: 'Technical Skills', cv: 'Download CV', hire: 'Hire Me', contact: 'Contact Me'
      },
      actions: { cv: 'Download CV', projects: 'View projects', contact: 'Contact Suhaila', linkedin: 'LinkedIn', github: 'GitHub', instagram: 'Instagram', facebook: 'Facebook', demo: 'Live demo' },
      replies: {
        about: 'Suhaila ElGohry is an emerging full-stack developer and a Computer Science & Artificial Intelligence student specializing in cybersecurity. Her project work focuses on practical, secure-minded web applications and end-to-end product workflows.',
        projects: 'Selected portfolio projects include RABAH Store (Arabic e-commerce), Team El-Tanazoly (telecom renewal management), Taxi Daily (driver finance tracking), Drive Up (driving-lesson management, in development), Smart Glass (assistive computer vision), and the Lecture Timetable Scheduler.',
        skills: 'Hands-on project skills include Angular, TypeScript, JavaScript, Node.js, Express.js, REST APIs, MongoDB Atlas, PostgreSQL, Prisma, HTML5, CSS3, responsive web design, authentication, authorization, and role-based access control. Her academic foundation also includes Python, Java, C++, networking, cybersecurity, and computer vision.',
        education: 'Suhaila is pursuing a BSc in Computer Science at Al Ryada University for Science and Technology, Faculty of Computers and Artificial Intelligence, with a cybersecurity specialization. The portfolio lists Sep 2024–Jun 2028 (expected).',
        training: 'The portfolio lists MEAN Stack Development Training at NTI (2026) and the NTI Front-End Web Development Summer Program (Jul–Aug 2025), which covered HTML5, CSS3, Bootstrap 5, and JavaScript. It does not present unverified training as formal certification: Fortinet is described as training, not a professional certification.',
        experience: 'Suhaila’s documented experience includes independent full-stack project work since 2025, building responsive interfaces, REST APIs, authentication and authorization flows, database integrations, dashboards, and deployment configurations. She also led the Smart Glass academic project team, coordinating planning, integration, and presentation.',
        services: 'Her portfolio focuses on business web applications, REST APIs and data workflows, responsive front-end implementation, database-backed systems, and secure authentication and access-control patterns. For a specific collaboration, use the contact options below to discuss requirements directly.',
        cv: 'You can download the portfolio CV here.',
        hire: 'For a role, internship, or project conversation, the best next step is to contact Suhaila directly with the opportunity or requirements. The portfolio documents interest in junior full-stack, MEAN-stack, Angular, Node.js, software-engineering, and cybersecurity internship opportunities.',
        contact: 'You can reach Suhaila by email, LinkedIn, or GitHub. The portfolio lists her location as Sadat City, Menoufia, Egypt.',
        rabah: 'RABAH Store is a deployed Arabic full-stack e-commerce platform built with Angular, TypeScript, Node.js, Express.js, and MongoDB Atlas. Its documented features include product variants, atomic stock reservation, order cancellation workflows, authentication, authorization, REST APIs, and an admin dashboard.',
        tanazoly: 'Team El-Tanazoly is a telecom renewal-management platform. The portfolio describes customer and request management, payment-transfer review, receipt handling, notifications, MongoDB Atlas integration, and deployed front-end and back-end components.',
        taxi: 'Taxi Daily is a mobile-first application for tracking driver income, expenses, vehicle-rental costs, and net profit. Its documented stack includes JavaScript, Node.js, Express.js, and MongoDB Atlas.',
        driveup: 'Drive Up is a driving-lesson management system in development. Its planned scope includes customer and instructor management, scheduling, packages, waiting lists, role-based access control, WhatsApp workflows, and requirements analysis. The documented stack is Next.js, Node.js, Express.js, PostgreSQL, and Prisma.',
        smartglass: 'Smart Glass is an academic assistive-technology project for visually impaired users. Suhaila led the student team; the project used Python, YOLOv8, MediaPipe, EasyOCR, and computer-vision concepts for capabilities such as object detection and Arabic/English OCR.',
        scheduler: 'The Lecture Timetable Scheduler was co-developed with C++, Python, and Flask. It applied constraint-based scheduling to reduce room, instructor, and student-group conflicts, and received Best Team, Best Idea, and Best Presentation awards.'
      }
    },
    ar: {
      title: 'مساعد محفظة سهيلة',
      subtitle: 'دليل يعتمد على بيانات المحفظة',
      open: 'فتح مساعد المحفظة',
      close: 'إغلاق المساعد',
      clear: 'مسح المحادثة',
      language: 'EN',
      input: 'اسأل عن المهارات أو المشاريع أو الدراسة أو التواصل…',
      send: 'إرسال الرسالة',
      typing: 'المساعد يكتب الآن',
      cleared: 'تم مسح المحادثة. كيف يمكنني المساعدة؟',
      welcome: 'أهلًا! أنا مساعد محفظة سهيلة الجوهري. أشارك معلومات موثقة من المحفظة عن أعمالها ومهاراتها ودراستها وتدريبها ووسائل التواصل.',
      fallback: 'أشارك فقط المعلومات الموثقة في محفظة سهيلة. يمكنك السؤال عن المشاريع أو المهارات التقنية أو الدراسة أو التدريب أو الخبرة أو الخدمات أو السيرة الذاتية أو التواصل.',
      quick: {
        about: 'نبذة عني', projects: 'مشاريعي', skills: 'المهارات التقنية', cv: 'تحميل السيرة', hire: 'توظيفي', contact: 'تواصل معي'
      },
      actions: { cv: 'تحميل السيرة الذاتية', projects: 'عرض المشاريع', contact: 'التواصل مع سهيلة', linkedin: 'لينكدإن', github: 'جيت هب', instagram: 'إنستغرام', facebook: 'فيسبوك', demo: 'العرض المباشر' },
      replies: {
        about: 'سهيلة الجوهري مطوّرة Full-Stack في بداية مسيرتها وطالبة علوم حاسب وذكاء اصطناعي متخصصة في الأمن السيبراني. يركّز عملها على تطبيقات ويب عملية تراعي الأمان وتغطي سير العمل من الواجهة إلى الخادم وقاعدة البيانات.',
        projects: 'تشمل مشاريع المحفظة المختارة: RABAH Store للتجارة الإلكترونية العربية، وTeam El-Tanazoly لإدارة تجديد خدمات الاتصالات، وTaxi Daily لتتبع مالية السائقين، وDrive Up لإدارة دروس القيادة (قيد التطوير)، وSmart Glass للمساعدة البصرية، وLecture Timetable Scheduler.',
        skills: 'تشمل المهارات العملية: Angular وTypeScript وJavaScript وNode.js وExpress.js وREST APIs وMongoDB Atlas وPostgreSQL وPrisma وHTML5 وCSS3 والتصميم المتجاوب والمصادقة والصلاحيات والتحكم في الوصول بحسب الدور. كما تشمل خلفيتها الأكاديمية Python وJava وC++ والشبكات والأمن السيبراني والرؤية الحاسوبية.',
        education: 'تدرس سهيلة بكالوريوس علوم الحاسب في جامعة الريادة للعلوم والتكنولوجيا، كلية الحاسبات والذكاء الاصطناعي، بتخصص الأمن السيبراني. وتعرض المحفظة الفترة من سبتمبر 2024 إلى يونيو 2028 (متوقع).',
        training: 'تعرض المحفظة تدريب MEAN Stack في NTI لعام 2026، وبرنامج تدريب Front-End الصيفي في NTI من يوليو إلى أغسطس 2025، ويشمل HTML5 وCSS3 وBootstrap 5 وJavaScript. ولا تصف المحفظة أي تدريب غير موثق على أنه شهادة رسمية؛ فتدريب Fortinet معروض كتدريب وليس كشهادة احترافية.',
        experience: 'تشمل الخبرة الموثقة عملًا مستقلًا قائمًا على مشاريع Full-Stack منذ 2025: واجهات متجاوبة وREST APIs ومسارات مصادقة وصلاحيات وتكامل قواعد البيانات ولوحات التحكم وإعدادات النشر. كما قادت سهيلة فريق مشروع Smart Glass الأكاديمي في التخطيط والتكامل والعرض.',
        services: 'يركز محتوى المحفظة على تطبيقات الويب للأعمال، وREST APIs وتدفقات البيانات، والواجهات المتجاوبة، والأنظمة المرتبطة بقواعد البيانات، وأنماط المصادقة والتحكم الآمن في الوصول. لمناقشة تعاون محدد، استخدم خيارات التواصل أدناه لعرض المتطلبات مباشرة.',
        cv: 'يمكنك تحميل السيرة الذاتية الموجودة في المحفظة من هنا.',
        hire: 'للتواصل حول وظيفة أو تدريب أو مشروع، أرسل لسهيلة تفاصيل الفرصة أو المتطلبات مباشرة. توثق المحفظة اهتمامها بفرص Junior Full-Stack وMEAN وAngular وNode.js وهندسة البرمجيات وتدريب الأمن السيبراني.',
        contact: 'يمكنك التواصل مع سهيلة عبر البريد الإلكتروني أو LinkedIn أو GitHub. وتعرض المحفظة موقعها: مدينة السادات، المنوفية، مصر.',
        rabah: 'RABAH Store منصة تجارة إلكترونية عربية Full-Stack منشورة، بُنيت باستخدام Angular وTypeScript وNode.js وExpress.js وMongoDB Atlas. تشمل الميزات الموثقة تنويعات المنتجات والحجز الذري للمخزون وإلغاء الطلبات والمصادقة والصلاحيات وREST APIs ولوحة تحكم.',
        tanazoly: 'Team El-Tanazoly منصة لإدارة تجديد خدمات الاتصالات. تصفها المحفظة بإدارة العملاء والطلبات ومراجعة تحويلات الدفع والتعامل مع الإيصالات والإشعارات وتكامل MongoDB Atlas ونشر الواجهة والخادم.',
        taxi: 'Taxi Daily تطبيق mobile-first لتتبع دخل السائق والمصروفات وتكلفة إيجار السيارة وصافي الربح. تشمل التقنيات الموثقة JavaScript وNode.js وExpress.js وMongoDB Atlas.',
        driveup: 'Drive Up نظام لإدارة دروس القيادة قيد التطوير. يشمل نطاقه المخطط إدارة العملاء والمدربين والجدولة والباقات وقوائم الانتظار والتحكم في الوصول حسب الدور وتدفقات WhatsApp وتحليل المتطلبات. وتقنياته الموثقة Next.js وNode.js وExpress.js وPostgreSQL وPrisma.',
        smartglass: 'Smart Glass مشروع أكاديمي لتقنية مساعدة للمكفوفين وضعاف البصر. قادت سهيلة فريق الطلاب، واستخدم المشروع Python وYOLOv8 وMediaPipe وEasyOCR ومفاهيم الرؤية الحاسوبية في إمكانات مثل اكتشاف الأجسام وOCR بالعربية والإنجليزية.',
        scheduler: 'Lecture Timetable Scheduler مشروع تم تطويره بصورة مشتركة باستخدام C++ وPython وFlask. طبّق جدولة تعتمد على القيود لتقليل تعارضات القاعات والمدرسين ومجموعات الطلاب، وحصل على جوائز أفضل فريق وأفضل فكرة وأفضل عرض.'
      }
    }
  };

  var RULES = [
    { key: 'rabah', terms: ['rabah', 'رابح', 'store'] },
    { key: 'tanazoly', terms: ['tanazoly', 'التنازلي', 'telecom', 'renewal'] },
    { key: 'taxi', terms: ['taxi', 'تاكسي', 'daily', 'driver finance'] },
    { key: 'driveup', terms: ['drive up', 'driveup', 'driving lesson', 'درايف', 'دروس القيادة', 'قيادة'] },
    { key: 'smartglass', terms: ['smart glass', 'smartglass', 'نظارة', 'رؤية حاسوبية', 'yolov8', 'easyocr'] },
    { key: 'scheduler', terms: ['scheduler', 'timetable', 'lecture', 'جدول', 'محاضرات', 'جدولة'] },
    { key: 'cv', terms: ['cv', 'resume', 'سيرة', 'السيره', 'تحميل'] },
    { key: 'education', terms: ['education', 'university', 'degree', 'study', 'studies', 'تعليم', 'دراسة', 'دراست', 'جامعة', 'جامعي', 'بكالوريوس', 'كلية'] },
    { key: 'training', terms: ['certificate', 'certification', 'certifications', 'training', 'nti', 'fortinet', 'شهادة', 'شهادات', 'تدريب', 'كورسات'] },
    { key: 'experience', terms: ['experience', 'internship', 'work history', 'career', 'خبرة', 'تجربة', 'تدريب عملي', 'انترن'] },
    { key: 'skills', terms: ['skill', 'skills', 'stack', 'technology', 'technologies', 'angular', 'node', 'express', 'mongodb', 'postgresql', 'prisma', 'typescript', 'javascript', 'مهارات', 'تقنيات', 'ستاك', 'تكنولوجيا'] },
    { key: 'projects', terms: ['project', 'projects', 'portfolio', 'work', 'works', 'مشروع', 'مشاريع', 'أعمال', 'اعمال', 'محفظة'] },
    { key: 'services', terms: ['service', 'services', 'offer', 'build', 'خدمة', 'خدمات', 'تقدم', 'تبني'] },
    { key: 'hire', terms: ['hire', 'hiring', 'job', 'role', 'opportunity', 'available', 'وظيفة', 'توظيف', 'فرصة', 'متاحة'] },
    { key: 'contact', terms: ['contact', 'email', 'linkedin', 'github', 'reach', 'location', 'تواصل', 'ايميل', 'بريد', 'لينكد', 'جيت هب', 'موقع'] },
    { key: 'about', terms: ['about', 'who', 'bio', 'نبذة', 'من هي', 'مين هي', 'سهيلة', 'سهيلا'] }
  ];

  var state = { locale: getInitialLocale(), messages: [], open: false, typing: false };
  var els = {};

  function getInitialLocale() {
    return document.documentElement.lang && document.documentElement.lang.toLowerCase().indexOf('ar') === 0 ? 'ar' : 'en';
  }

  function isArabic(value) { return /[\u0600-\u06FF]/.test(value || ''); }

  function normalize(value) {
    return (value || '').toLowerCase().replace(/[\u064B-\u065F\u0670]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/\s+/g, ' ').trim();
  }

  function now() { return Date.now(); }

  // The original portfolio assistant used this friendly mascot. Keep it in the
  // active widget instead of relying on the retired chat markup in index.html.
  function mascotSvg(className) {
    return [
      '<svg class="' + className + '" aria-hidden="true" viewBox="0 0 120 120" focusable="false">',
      '  <ellipse cx="46" cy="110" rx="13" ry="7" fill="#ffd7cb"></ellipse><ellipse cx="74" cy="110" rx="13" ry="7" fill="#ffd7cb"></ellipse>',
      '  <circle cx="31" cy="68" r="20" fill="#ffc8b8"></circle><circle cx="89" cy="68" r="20" fill="#ffc8b8"></circle>',
      '  <circle cx="39" cy="36" r="20" fill="#ffc8b8"></circle><circle cx="81" cy="36" r="20" fill="#ffc8b8"></circle>',
      '  <circle cx="60" cy="27" r="20" fill="#ffc8b8"></circle><circle cx="60" cy="60" r="38" fill="#ffe3d9"></circle>',
      '  <ellipse cx="38" cy="27" rx="14" ry="6.5" fill="#fff" opacity=".75" transform="rotate(-28 38 27)"></ellipse><ellipse cx="84" cy="24" rx="6" ry="3" fill="#fff" opacity=".55" transform="rotate(25 84 24)"></ellipse>',
      '  <circle cx="13" cy="82" r="9" fill="#ffd7cb"></circle><circle cx="107" cy="82" r="9" fill="#ffd7cb"></circle>',
      '  <ellipse cx="10" cy="78" rx="3" ry="2" fill="#fff" opacity=".75"></ellipse><ellipse cx="104" cy="78" rx="3" ry="2" fill="#fff" opacity=".75"></ellipse>',
      '  <ellipse cx="28" cy="82" rx="7" ry="4.5" fill="#ff8d7b" opacity=".42"></ellipse><ellipse cx="92" cy="82" rx="7" ry="4.5" fill="#ff8d7b" opacity=".42"></ellipse>',
      '  <g class="pa-mascot-eyes"><circle cx="44" cy="67" r="13.5" fill="#3a1410"></circle><circle cx="76" cy="67" r="13.5" fill="#3a1410"></circle><circle cx="44" cy="68" r="11" fill="#7d241b"></circle><circle cx="76" cy="68" r="11" fill="#7d241b"></circle><circle cx="40" cy="63" r="4.2" fill="#fff"></circle><circle cx="72" cy="63" r="4.2" fill="#fff"></circle><circle cx="49" cy="72" r="2" fill="#fff"></circle><circle cx="81" cy="72" r="2" fill="#fff"></circle><circle cx="47" cy="61" r="1.2" fill="#fff" opacity=".8"></circle><circle cx="79" cy="61" r="1.2" fill="#fff" opacity=".8"></circle></g>',
      '  <path d="M52 86q8 8 16 0" fill="none" stroke="#3a1410" stroke-linecap="round" stroke-width="2.8"></path>',
      '</svg>'
    ].join('');
  }

  function buildWidget() {
    var root = document.createElement('aside');
    root.id = 'portfolioAssistant';
    root.setAttribute('dir', state.locale === 'ar' ? 'rtl' : 'ltr');
    root.setAttribute('lang', state.locale);
    root.innerHTML = [
      '<section class="pa-dialog" id="paDialog" aria-hidden="true" aria-labelledby="paTitle" role="dialog">',
      '  <header class="pa-header">',
      '    <span class="pa-mark pa-brand-mark" aria-hidden="true"><img class="pa-brand-logo" src="assets/images/se-logo.svg" alt=""></span>',
      '    <div class="pa-title"><strong id="paTitle"></strong><span id="paSubtitle"></span></div>',
      '    <div class="pa-controls">',
      '      <button class="pa-control pa-language" id="paLanguage" type="button"></button>',
      '      <button class="pa-control" id="paClear" type="button"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M8 6V4h8v2M19 6l-1 15H6L5 6M10 11v5M14 11v5"></path></svg></button>',
      '      <button class="pa-control" id="paClose" type="button"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="m6 6 12 12M18 6 6 18"></path></svg></button>',
      '    </div>',
      '  </header>',
      '  <div class="pa-messages" id="paMessages" aria-live="polite" aria-relevant="additions" role="log"></div>',
      '  <div class="pa-typing" id="paTyping" aria-live="polite" hidden><span></span><span></span><span></span><b class="pa-sr-only"></b></div>',
      '  <div class="pa-quick-actions" id="paQuickActions"></div>',
      '  <form class="pa-form" id="paForm" novalidate>',
      '    <label class="pa-sr-only" for="paInput">Message</label><input id="paInput" autocomplete="off" maxlength="360" type="text">',
      '    <button class="pa-send" id="paSend" type="submit"><span class="pa-sr-only"></span><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m22 2-7 20-4-9-9-4Z"></path><path d="M22 2 11 13"></path></svg></button>',
      '  </form>',
      '</section>',
      '<button class="pa-launcher" id="paLauncher" aria-controls="paDialog" aria-expanded="false" type="button">',
      '  <span class="pa-launcher-pulse" aria-hidden="true"></span>',
      '  <span class="pa-online-dot" aria-hidden="true"></span>',
      '  ' + mascotSvg('pa-mascot pa-mascot--launcher'),
      '  <svg class="pa-close-icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="m6 6 12 12M18 6 6 18"></path></svg>',
      '</button>'
    ].join('');
    document.body.appendChild(root);

    els.root = root;
    els.dialog = root.querySelector('.pa-dialog');
    els.launcher = root.querySelector('#paLauncher');
    els.close = root.querySelector('#paClose');
    els.clear = root.querySelector('#paClear');
    els.language = root.querySelector('#paLanguage');
    els.messages = root.querySelector('#paMessages');
    els.typing = root.querySelector('#paTyping');
    els.typingLabel = root.querySelector('.pa-typing b');
    els.quick = root.querySelector('#paQuickActions');
    els.form = root.querySelector('#paForm');
    els.input = root.querySelector('#paInput');
    els.sendText = root.querySelector('#paSend .pa-sr-only');
    els.title = root.querySelector('#paTitle');
    els.subtitle = root.querySelector('#paSubtitle');
  }

  function translateChrome() {
    var copy = COPY[state.locale];
    els.root.dir = state.locale === 'ar' ? 'rtl' : 'ltr';
    els.root.lang = state.locale;
    els.title.textContent = copy.title;
    els.subtitle.textContent = copy.subtitle;
    els.launcher.setAttribute('aria-label', state.open ? copy.close : copy.open);
    els.close.setAttribute('aria-label', copy.close);
    els.clear.setAttribute('aria-label', copy.clear);
    els.language.textContent = copy.language;
    els.language.setAttribute('aria-label', copy.language);
    els.input.placeholder = copy.input;
    els.sendText.textContent = copy.send;
    els.typingLabel.textContent = copy.typing;
    els.quick.innerHTML = '';
    ['about', 'projects', 'skills', 'cv', 'hire', 'contact'].forEach(function (action) {
      var button = document.createElement('button');
      button.className = 'pa-quick';
      button.type = 'button';
      button.dataset.action = action;
      button.textContent = copy.quick[action];
      els.quick.appendChild(button);
    });
  }

  function restoreHistory() {
    try {
      var stored = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (Array.isArray(stored)) {
        state.messages = stored.filter(function (message) {
          return message && (message.role === 'user' || message.role === 'assistant') && typeof message.text === 'string' && typeof message.time === 'number';
        }).slice(-50);
      }
    } catch (error) {
      state.messages = [];
    }
    if (!state.messages.length) {
      state.messages = [{ role: 'assistant', text: COPY[state.locale].welcome, time: now(), locale: state.locale }];
      saveHistory();
    }
  }

  function saveHistory() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state.messages.slice(-50))); } catch (error) { /* Storage is optional. */ }
  }

  function formatTime(time, locale) {
    try {
      return new Intl.DateTimeFormat(locale === 'ar' ? 'ar-EG' : 'en', { hour: 'numeric', minute: '2-digit' }).format(new Date(time));
    } catch (error) {
      return new Date(time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }
  }

  function replyActions(key, locale) {
    var labels = COPY[locale].actions;
    var projectId = typeof key === 'string' && key.indexOf('project:') === 0 ? key.slice(8) : '';
    var project = null;
    var projectIndex;
    for (projectIndex = 0; projectIndex < PROJECTS.length; projectIndex += 1) {
      if (PROJECTS[projectIndex].id === projectId) {
        project = PROJECTS[projectIndex];
        break;
      }
    }
    if (project) {
      var projectActions = [{ label: labels.projects, href: '#projects' }];
      if (project.demo) projectActions.push({ label: labels.demo, href: project.demo, external: true });
      if (project.github) projectActions.push({ label: labels.github, href: project.github, external: true });
      return projectActions;
    }
    if (key === 'cv') return [{ label: labels.cv, href: CV_URL, download: 'Suhaila_ElGohry_CV.pdf' }];
    if (key === 'projects' || key === 'rabah' || key === 'tanazoly' || key === 'taxi' || key === 'driveup' || key === 'smartglass' || key === 'scheduler') return [{ label: labels.projects, href: '#projects' }];
    if (key === 'hire') return [{ label: labels.contact, href: '#contact' }, { label: labels.linkedin, href: CONTACT.linkedin, external: true }];
    if (key === 'contact') return [{ label: labels.contact, href: 'mailto:' + CONTACT.email }, { label: 'WhatsApp', href: CONTACT.whatsapp, external: true }, { label: labels.linkedin, href: CONTACT.linkedin, external: true }, { label: labels.instagram, href: CONTACT.instagram, external: true }, { label: labels.facebook, href: CONTACT.facebook, external: true }, { label: labels.github, href: CONTACT.github, external: true }];
    if (key === 'services') return [{ label: labels.contact, href: '#contact' }];
    return [];
  }

  function appendMessage(message, options) {
    options = options || {};
    var row = document.createElement('article');
    row.className = 'pa-row pa-row--' + (message.role === 'user' ? 'user' : 'assistant');
    var content = document.createElement('div');
    var bubble = document.createElement('div');
    bubble.className = 'pa-bubble';
    message.text.split('\n\n').forEach(function (paragraph) {
      var p = document.createElement('p');
      p.textContent = paragraph;
      bubble.appendChild(p);
    });
    content.appendChild(bubble);
    var actions = options.actions || [];
    if (actions.length) {
      var actionList = document.createElement('div');
      actionList.className = 'pa-message-actions';
      actions.forEach(function (action) {
        var link = document.createElement('a');
        link.className = 'pa-message-link';
        link.href = action.href;
        link.textContent = action.label;
        if (action.download) link.download = action.download;
        if (action.external) { link.target = '_blank'; link.rel = 'noopener noreferrer'; }
        actionList.appendChild(link);
      });
      bubble.appendChild(actionList);
    }
    var timestamp = document.createElement('time');
    timestamp.className = 'pa-time';
    timestamp.dateTime = new Date(message.time).toISOString();
    timestamp.textContent = formatTime(message.time, message.locale || state.locale);
    content.appendChild(timestamp);
    row.appendChild(content);
    els.messages.appendChild(row);
  }

  function renderMessages() {
    els.messages.innerHTML = '';
    state.messages.forEach(function (message) {
      appendMessage(message, message.role === 'assistant' ? { actions: replyActions(message.topic, message.locale || state.locale) } : {});
    });
    scrollMessages();
  }

  function scrollMessages() {
    requestAnimationFrame(function () { els.messages.scrollTop = els.messages.scrollHeight; });
  }

  function setTyping(isTyping) {
    state.typing = isTyping;
    els.typing.hidden = !isTyping;
    if (isTyping) scrollMessages();
  }

  function findTopic(question) {
    var normalized = normalize(question);
    var best = null;
    PROJECTS.forEach(function (project) {
      (project.keywords || []).forEach(function (term) {
        var normalizedTerm = normalize(term);
        if (normalizedTerm && normalized.indexOf(normalizedTerm) > -1) {
          var score = normalizedTerm.length;
          if (!best || score > best.score) best = { key: 'project:' + project.id, score: score };
        }
      });
    });
    RULES.forEach(function (rule) {
      rule.terms.forEach(function (term) {
        if (normalized.indexOf(normalize(term)) > -1) {
          var score = normalize(term).length;
          if (!best || score > best.score) best = { key: rule.key, score: score };
        }
      });
    });
    return best ? best.key : null;
  }

  function getReply(topic, locale) {
    if (topic && topic.indexOf('project:') === 0) {
      var projectId = topic.slice(8);
      for (var index = 0; index < PROJECTS.length; index += 1) {
        if (PROJECTS[index].id === projectId) {
          return { text: PROJECTS[index].summary[locale], topic: topic };
        }
      }
    }
    var replies = COPY[locale].replies;
    return { text: replies[topic] || COPY[locale].fallback, topic: topic || 'fallback' };
  }

  function sendQuestion(question, forcedTopic) {
    var value = (question || '').trim();
    if (!value || state.typing) return;
    if (isArabic(value) && state.locale !== 'ar') { state.locale = 'ar'; translateChrome(); }
    var userMessage = { role: 'user', text: value, time: now(), locale: state.locale };
    state.messages.push(userMessage);
    appendMessage(userMessage);
    saveHistory();
    els.input.value = '';
    setTyping(true);

    var topic = forcedTopic || findTopic(value);
    window.setTimeout(function () {
      var reply = getReply(topic, state.locale);
      var assistantMessage = { role: 'assistant', text: reply.text, time: now(), locale: state.locale, topic: reply.topic };
      state.messages.push(assistantMessage);
      setTyping(false);
      appendMessage(assistantMessage, { actions: replyActions(reply.topic, state.locale) });
      saveHistory();
      scrollMessages();
    }, Math.min(850, 420 + value.length * 7));
  }

  function sendQuick(action) {
    var copy = COPY[state.locale];
    sendQuestion(copy.quick[action], action);
  }

  function openAssistant() {
    state.open = true;
    els.root.classList.add('is-open');
    els.dialog.setAttribute('aria-hidden', 'false');
    els.launcher.setAttribute('aria-expanded', 'true');
    els.launcher.setAttribute('aria-label', COPY[state.locale].close);
    window.setTimeout(function () { els.input.focus(); }, 140);
  }

  function closeAssistant(returnFocus) {
    state.open = false;
    els.root.classList.remove('is-open');
    els.dialog.setAttribute('aria-hidden', 'true');
    els.launcher.setAttribute('aria-expanded', 'false');
    els.launcher.setAttribute('aria-label', COPY[state.locale].open);
    if (returnFocus) els.launcher.focus();
  }

  function clearConversation() {
    state.messages = [{ role: 'assistant', text: COPY[state.locale].cleared, time: now(), locale: state.locale }];
    saveHistory();
    renderMessages();
  }

  function focusTrap(event) {
    if (!state.open || event.key !== 'Tab') return;
    var focusable = Array.prototype.slice.call(els.dialog.querySelectorAll('button:not([disabled]), input:not([disabled]), a[href]'));
    if (!focusable.length) return;
    var first = focusable[0];
    var last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  }

  function bindEvents() {
    els.launcher.addEventListener('click', function () { state.open ? closeAssistant(false) : openAssistant(); });
    els.close.addEventListener('click', function () { closeAssistant(true); });
    els.clear.addEventListener('click', clearConversation);
    els.language.addEventListener('click', function () {
      if (window.setPortfolioLanguage) {
        window.setPortfolioLanguage(state.locale === 'ar' ? 'en' : 'ar');
      } else {
        state.locale = state.locale === 'ar' ? 'en' : 'ar';
        translateChrome();
        renderMessages();
      }
    });
    els.quick.addEventListener('click', function (event) {
      var button = event.target.closest('[data-action]');
      if (button) sendQuick(button.dataset.action);
    });
    els.form.addEventListener('submit', function (event) {
      event.preventDefault();
      sendQuestion(els.input.value);
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && state.open) { event.preventDefault(); closeAssistant(true); return; }
      focusTrap(event);
    });
    document.addEventListener('pointerdown', function (event) {
      if (state.open && !els.root.contains(event.target)) closeAssistant(false);
    });
  }

  function init() {
    if (document.getElementById('portfolioAssistant')) return;
    buildWidget();
    restoreHistory();
    translateChrome();
    renderMessages();
    bindEvents();
  }

  document.addEventListener('portfolio-language-change', function (event) {
    var nextLocale = event.detail && event.detail.language === 'ar' ? 'ar' : 'en';
    if (state.locale !== nextLocale) {
      state.locale = nextLocale;
      translateChrome();
      renderMessages();
    }
  });

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
}());
