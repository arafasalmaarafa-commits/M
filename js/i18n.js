/* ASMS language layer — Arabic translations + RTL.
   Keys are the exact English text used in the HTML and in js/main.js.
   Edit a key here whenever you change the English wording. */
(function () {
  'use strict';

  var KEY = 'asms-lang';
  var lang = 'en';
  try {
    lang = localStorage.getItem(KEY) === 'ar' ? 'ar' : 'en';
  } catch (e) {}

  var AR = {
    /* ---- header / navigation ---- */
    Home: 'الرئيسية',
    Opportunities: 'الفرص',
    Conferences: 'المؤتمرات',
    Volunteering: 'التطوّع',
    Electives: 'الإلكتيف',
    Research: 'الأبحاث',
    Courses: 'الدورات',
    Scholarships: 'المنح',
    Support: 'الدعم',
    About: 'من نحن',
    FAQ: 'الأسئلة',
    'Admission Support for Medical Students': 'دعم القبول لطلاب الطب',
    'Search medical opportunities': 'ابحث عن فرص طبية',
    'Search this category…': 'ابحث في هذه الفئة…',
    'Search category': 'ابحث في الفئة',
    'Search research opportunities…': 'ابحث عن فرص بحثية…',
    'Search research': 'ابحث في الأبحاث',
    'Search research, conferences, scholarships…': 'ابحث في الأبحاث والمؤتمرات والمنح…',
    'Search by title, organization or location…': 'ابحث بالعنوان أو الجهة أو المكان…',
    'Search directory': 'ابحث في الدليل',
    'Main navigation': 'القائمة الرئيسية',
    'ASMS Logo': 'شعار ASMS',
    'Back to top': 'العودة إلى الأعلى',
    Language: 'اللغة',

    /* ---- footer ---- */
    'Discover opportunities. Understand requirements. Apply with confidence.':
      'اكتشف الفرص، وافهم المتطلبات، وقدّم بثقة.',
    'Human application support through WhatsApp and Telegram.':
      'دعم بشري لتقديم الطلبات عبر واتساب وتيليجرام.',
    Explore: 'تصفّح',
    Categories: 'الفئات',
    'Contact & Resources': 'التواصل والمصادر',
    'Application Support': 'دعم التقديم',
    'Guides & Tips': 'أدلة ونصائح',
    'WhatsApp: +201013385097': 'واتساب: +201013385097',
    'Telegram: +201013385097': 'تيليجرام: +201013385097',
    'Opportunity information must be verified with the official provider.':
      'يجب التحقق من معلومات الفرصة مع الجهة الرسمية.',
    'ASMS — Admission Support for Medical Students': 'ASMS — دعم القبول لطلاب الطب',
    'ASMS — Admission Support for Medical Students.': 'ASMS — دعم القبول لطلاب الطب.',
    '☏ WhatsApp Support': '☏ دعم واتساب',
    '➤ Telegram': '➤ تيليجرام',

    /* ---- home page ---- */
    'Your medical journey, better connected': 'رحلتك الطبية، أكثر ترابطًا',
    'Find Medical Opportunities': 'اعثر على فرص طبية',
    'Globally.': 'حول العالم.',
    'Discover conferences, volunteering, hospital electives, research, courses and scholarships — all organized in one place, with human application support.':
      'اكتشف المؤتمرات والتطوّع والإلكتيف في المستشفيات والأبحاث والدورات والمنح — كلها منظّمة في مكان واحد، مع دعم بشري للتقديم.',
    'Search opportunities →': 'ابحث عن الفرص ←',
    'Explore Opportunities': 'استكشف الفرص',
    'Get Application Support': 'احصل على دعم للتقديم',
    'Hospital Electives': 'الإلكتيف في المستشفيات',
    'Scientific Research': 'البحث العلمي',
    'Courses & Workshops': 'الدورات وورش العمل',
    'Scholarships & Grants': 'المنح والمساعدات',
    'Explore the directory': 'تصفّح الدليل',
    'Featured Opportunities': 'فرص مختارة',
    'Illustrative listings to demonstrate the directory experience. Always verify details with the official provider.':
      'قوائم توضيحية لعرض شكل الدليل. تحقّق دائمًا من التفاصيل مع الجهة الرسمية.',
    'View all opportunities →': 'كل الفرص ←',
    'Human support, every step': 'دعم بشري في كل خطوة',
    'How ASMS Supports You': 'كيف تدعمك ASMS',
    'We help you understand requirements and prepare stronger, more complete applications.':
      'نساعدك على فهم المتطلبات وتجهيز طلبات أقوى وأكمل.',
    'See how support works': 'اعرف كيف يعمل الدعم',
    '✓ Application review and guidance': '✓ مراجعة الطلب وإرشاد',
    '✓ Conference registration assistance': '✓ مساعدة في التسجيل بالمؤتمرات',
    '✓ Direct Q&A via WhatsApp & Telegram': '✓ أسئلة وأجوبة مباشرة عبر واتساب وتيليجرام',
    'Helpful answers': 'إجابات مفيدة',
    'Frequently Asked Questions': 'الأسئلة الشائعة',
    'View all FAQs': 'كل الأسئلة الشائعة',

    /* ---- directory / category pages ---- */
    'The ASMS directory': 'دليل ASMS',
    'All Medical Student Opportunities': 'كل الفرص المتاحة لطلاب الطب',
    'Search, filter and compare opportunities. Sample listings are illustrative and are not endorsements or confirmed open calls.':
      'ابحث وفلتر وقارن الفرص. القوائم النموذجية توضيحية وليست توصية أو إعلانات مفتوحة مؤكدة.',
    Sort: 'ترتيب',
    Newest: 'الأحدث',
    'Closing soon': 'الأقرب موعدًا',
    'No matching opportunities. Try clearing a filter or changing your search.':
      'لا توجد فرص مطابقة. جرّب إزالة أحد الفلاتر أو تغيير كلمة البحث.',
    'No matching opportunities in this category yet.': 'لا توجد فرص مطابقة في هذه الفئة حتى الآن.',
    'No matching research listings yet.': 'لا توجد نتائج بحث مطابقة حتى الآن.',
    'Browse by category': 'تصفّح حسب الفئة',
    'Browse all opportunities': 'تصفّح كل الفرص',
    'Medical congresses, academic meetings and student events.':
      'مؤتمرات طبية ولقاءات أكاديمية وفعاليات طلابية.',
    'Community health projects and volunteering pathways.': 'مشروعات صحة المجتمع ومسارات العمل التطوعي.',
    'Hospital electives and supervised clinical learning placements.':
      'إلكتيف في المستشفيات وتدريب سريري تحت إشراف.',
    'Courses, workshops and practical medical skills learning.': 'دورات وورش عمل وتعلّم مهارات طبية عملية.',
    'Scholarships, grants and funding pathways for medical students.':
      'منح ومساعدات ومسارات تمويل لطلاب الطب.',
    'Research hub': 'مركز الأبحاث',
    'Scientific Research Opportunities': 'فرص البحث العلمي',
    'Explore clinical, laboratory, remote, funded and epidemiology research pathways.':
      'استكشف مسارات البحث السريري والمخبري وعن بُعد والمموّل وبحوث الوبائيات.',

    /* ---- opportunity detail ---- */
    '← Back to opportunities': '→ العودة إلى الفرص',
    Overview: 'نظرة عامة',
    Requirements: 'المتطلبات',
    Benefits: 'المزايا',
    'How to Apply': 'خطوات التقديم',
    'Need help with this application?': 'تحتاج مساعدة في هذا الطلب؟',
    'Ask ASMS about eligibility, required documents or the application steps.':
      'اسأل ASMS عن الأهلية أو المستندات المطلوبة أو خطوات التقديم.',
    'Ask Support on WhatsApp': 'اسأل الدعم على واتساب',
    'Contact on Telegram': 'تواصل على تيليجرام',
    'Before you apply': 'قبل أن تقدّم',
    'ASMS is an independent support and discovery platform. The opportunity provider controls selection, eligibility, fees, deadlines and final decisions.':
      'ASMS منصة مستقلة للدعم واكتشاف الفرص. الجهة المقدمة للفرصة هي التي تتحكم في الاختيار والأهلية والرسوم والمواعيد النهائية والقرار النهائي.',

    /* ---- about / guides / faq / support ---- */
    'About the platform': 'عن المنصة',
    'A centralized discovery and application-support hub for medical students, interns and recent graduates.':
      'مركز موحّد لاكتشاف الفرص ودعم التقديم لطلاب الطب والأطباء المتدربين والخريجين الجدد.',
    'Our purpose': 'هدفنا',
    'Medical students often find opportunities scattered across institution websites, conference announcements and research networks. ASMS brings these pathways into one organized directory and explains each listing through four practical sections: overview, requirements, benefits and how to apply.':
      'غالبًا ما تكون الفرص مبعثرة بين مواقع المؤسسات وإعلانات المؤتمرات وشبكات البحث. تجمع ASMS هذه المسارات في دليل واحد منظّم، وتشرح كل فرصة في أربعة أقسام عملية: نظرة عامة، المتطلبات، المزايا، وخطوات التقديم.',
    'How we work': 'كيف نعمل',
    'We aim to make opportunity information easier to understand and help students navigate application steps. The official host remains responsible for its program details, selection process, fees, funding and final decisions.':
      'نهدف إلى تبسيط معلومات الفرص ومساعدة الطلاب على إتمام خطوات التقديم. تبقى الجهة المستضيفة مسؤولة عن تفاصيل برنامجها وعملية الاختيار والرسوم والتمويل والقرار النهائي.',
    'Our principles': 'مبادئنا',
    'Clear, structured information': 'معلومات واضحة ومنظمة',
    'Direct links to official application sources': 'روابط مباشرة لمصادر التقديم الرسمية',
    'Transparent distinction between examples and verified calls':
      'تمييز واضح بين الأمثلة والإعلانات المتحقَّق منها',
    'Accessible human support': 'دعم بشري سهل الوصول',
    'No invented credentials, addresses or testimonials': 'لا بيانات أو عناوين أو شهادات مُختلقة',
    'Contact ASMS': 'تواصل مع ASMS',
    'Practical resources': 'مصادر عملية',
    'Application Guides & Tips': 'أدلة ونصائح للتقديم',
    'Build a clear, complete application for medical education and research opportunities.':
      'جهّز طلبًا واضحًا وكاملًا لفرص التعليم الطبي والبحث العلمي.',
    CV: 'السيرة الذاتية',
    'Build a focused medical CV': 'ابنِ سيرة ذاتية طبية مركّزة',
    'Use concise sections for education, clinical exposure, research, volunteering, skills and relevant achievements. Tailor the order to the opportunity.':
      'استخدم أقسامًا موجزة للتعليم والخبرة السريرية والبحث والتطوّع والمهارات والإنجازات المهمة. رتّبها بما يناسب الفرصة.',
    Motivation: 'الدافع',
    'Write a strong motivation statement': 'اكتب خطاب دافع قوي',
    'Explain why this specific program fits your goals, what evidence supports your interest and how you will contribute. Avoid generic claims.':
      'اشرح لماذا يناسب هذا البرنامج أهدافك تحديدًا، وما الدليل على اهتمامك، وكيف ستساهم فيه. تجنّب العبارات العامة.',
    'Prepare for a research application': 'استعد لطلب البحث',
    'Read the project description carefully, identify the methods and skills requested, and describe your experience honestly and specifically.':
      'اقرأ وصف المشروع بعناية، وحدّد الأساليب والمهارات المطلوبة، واشرح خبرتك بصدق وبشكل محدد.',
    "Always follow the official provider's current instructions. ASMS guidance cannot replace institution-specific rules, professional advice or immigration guidance.":
      'اتبع دائمًا تعليمات الجهة الرسمية المحدّثة. إرشادات ASMS لا تُغني عن قواعد المؤسسة نفسها أو الاستشارة المهنية أو إرشادات الهجرة.',
    'Answers & guidance': 'إجابات وإرشاد',
    'Understand how the directory and ASMS application support work.':
      'اعرف كيف يعمل الدليل ودعم التقديم في ASMS.',
    "We're here to help": 'نحن هنا لمساعدتك',
    'Application Support & Community': 'دعم التقديم والمجتمع',
    'Practical one-to-one guidance to help you understand opportunities and prepare applications.':
      'إرشاد عملي فردي يساعدك على فهم الفرص وتجهيز الطلبات.',
    'Talk to the ASMS support team': 'تحدّث مع فريق دعم ASMS',
    'Message us with the opportunity name and your question. We can help you interpret requirements, organize documents and understand the next steps.':
      'راسلنا باسم الفرصة وسؤالك. نساعدك في فهم المتطلبات وتنظيم المستندات ومعرفة الخطوات التالية.',
    'WhatsApp +201013385097': 'واتساب +201013385097',
    'Telegram +201013385097': 'تيليجرام +201013385097',
    'What we can help with': 'فيما يمكننا مساعدتك',
    'Support is guidance, not a guarantee of admission, funding or selection.':
      'الدعم إرشاد، وليس ضمانًا للقبول أو التمويل أو الاختيار.',
    'Application review': 'مراجعة الطلب',
    'Check your application against the published instructions and identify missing items.':
      'راجع طلبك مقابل التعليمات المنشورة وحدّد الناقص فيه.',
    'Conference registration': 'التسجيل في المؤتمرات',
    'Understand registration steps, categories, deadlines and organizer communication.':
      'افهم خطوات التسجيل والفئات والمواعيد النهائية والتواصل مع المنظمين.',
    'Document preparation': 'تجهيز المستندات',
    'Get practical guidance on CV structure, motivation statements and document organization.':
      'احصل على إرشاد عملي لبنية السيرة الذاتية وخطاب الدافع وتنظيم المستندات.',
    'Send an inquiry': 'أرسل استفسارًا',
    'This front-end form validates your message locally. It does not submit to a server; use WhatsApp or Telegram for a delivered inquiry.':
      'هذا النموذج يتحقق من رسالتك داخل المتصفح فقط ولا يرسلها إلى سيرفر؛ استخدم واتساب أو تيليجرام لإرسال استفسار فعلي.',
    'Your name': 'اسمك',
    'Email address': 'البريد الإلكتروني',
    'What do you need help with?': 'بماذا تحتاج المساعدة؟',
    'Choose a topic': 'اختر موضوعًا',
    'Opportunity eligibility': 'أهلية الفرصة',
    'CV / motivation letter': 'السيرة الذاتية / خطاب الدافع',
    'Research application': 'طلب بحث',
    Other: 'أخرى',
    Message: 'الرسالة',
    'Validate inquiry': 'تحقّق من الاستفسار',

    /* ---- labels rendered by js/main.js ---- */
    All: 'الكل',
    Clinical: 'سريري',
    'Lab Research': 'بحث مخبري',
    Remote: 'عن بُعد',
    Hybrid: 'هجين',
    'Fully Funded': 'ممول بالكامل',
    Paid: 'مدفوع',
    Free: 'مجاني',
    Epidemiology: 'الوبائيات',
    'View details →': 'عرض التفاصيل ←',
    'Save opportunity': 'حفظ الفرصة',
    'Remove saved opportunity': 'إزالة الفرصة المحفوظة',
    'Deadline:': 'آخر موعد:',
    'Duration:': 'المدة:',
    'Organization:': 'الجهة:',
    'Location:': 'المكان:',
    'opportunity visual': 'صورة توضيحية للفرصة',
    'About the Opportunity': 'عن الفرصة',
    'Eligibility & Requirements': 'الأهلية والمتطلبات',
    'What You May Gain': 'ما قد تكسبه',
    'Application Guide': 'دليل التقديم',
    'Apply on official website ↗': 'قدّم على الموقع الرسمي ↖',
    'Open official application portal ↗': 'افتح بوابة التقديم الرسمية ↖',
    'Check all details with the official provider before applying. Sample listings may not represent a live call.':
      'تحقّق من كل التفاصيل مع الجهة الرسمية قبل التقديم. القوائم النموذجية قد لا تمثّل إعلانًا مفتوحًا فعليًا.',
    'Opportunity not found': 'الفرصة غير موجودة',
    'Return to directory': 'العودة إلى الدليل',
    'Your message is valid in this browser, but has not been sent. Please continue through WhatsApp or Telegram for a delivered inquiry.':
      'رسالتك صحيحة في المتصفح، لكنها لم تُرسل. تابع عبر واتساب أو تيليجرام لإرسال استفسار فعلي.',

    /* ---- image alt text ---- */
    'Medical students collaborating in a modern academic environment':
      'طلاب طب يتعاونون في بيئة أكاديمية حديثة',
    'Medical students working together in a clinical education setting':
      'طلاب طب يعملون معًا في بيئة تعليم سريري',
    'Medical students collaborating': 'طلاب طب يتعاونون',
    'Academic medical conference audience': 'جمهور مؤتمر طبي أكاديمي',
    'Laboratory research close-up': 'صورة مقرّبة لبحث مخبري',
    'Medical research opportunity': 'فرصة بحث طبي',

    /* ---- page titles & descriptions ---- */
    'ASMS | Medical Student Opportunities Worldwide': 'ASMS | فرص طبية لطلاب الطب حول العالم',
    'About ASMS | Admission Support for Medical Students': 'عن ASMS | دعم القبول لطلاب الطب',
    'Medical Student Opportunities Directory | ASMS': 'دليل الفرص لطلاب الطب | ASMS',
    'Opportunity Details | ASMS': 'تفاصيل الفرصة | ASMS',
    'Frequently Asked Questions | ASMS': 'الأسئلة الشائعة | ASMS',
    'Application Support & Community | ASMS': 'دعم التقديم والمجتمع | ASMS',
    'Medical Conferences for Students | ASMS': 'مؤتمرات طبية للطلاب | ASMS',
    'Medical Courses & Workshops | ASMS': 'دورات وورش عمل طبية | ASMS',
    'Hospital Electives & Clinical Training | ASMS': 'الإلكتيف في المستشفيات والتدريب السريري | ASMS',
    'Medical Student Application Guides | ASMS': 'أدلة التقديم لطلاب الطب | ASMS',
    'Clinical & Scientific Research Opportunities | ASMS': 'فرص البحث السريري والعلمي | ASMS',
    'Medical Scholarships & Grants | ASMS': 'منح ومساعدات طبية | ASMS',
    'Medical Volunteering Opportunities | ASMS': 'فرص التطوّع الطبي | ASMS',
    'Explore medical conferences, volunteering, hospital electives, research, courses and scholarships with ASMS application support.':
      'استكشف المؤتمرات الطبية والتطوّع والإلكتيف في المستشفيات والأبحاث والدورات والمنح مع دعم التقديم من ASMS.',
    'Learn about ASMS, a centralized medical opportunities discovery and application support platform.':
      'تعرّف على ASMS، منصة موحّدة لاكتشاف الفرص الطبية ودعم التقديم.',
    'Search and filter medical student opportunities across conferences, volunteering, electives, research, courses and scholarships.':
      'ابحث وفلتر الفرص الطبية بين المؤتمرات والتطوّع والإلكتيف والأبحاث والدورات والمنح.',
    'Review opportunity overview, eligibility, benefits and application steps with ASMS support.':
      'راجع نظرة عامة على الفرصة والأهلية والمزايا وخطوات التقديم مع دعم ASMS.',
    'Answers about finding opportunities, eligibility, application support and official providers.':
      'إجابات عن إيجاد الفرص والأهلية ودعم التقديم والجهات الرسمية.',
    'Get one-to-one guidance for medical opportunity applications through WhatsApp and Telegram.':
      'احصل على إرشاد فردي لتقديم الطلبات الطبية عبر واتساب وتيليجرام.',
    'Discover medical conferences, student congresses and academic events with ASMS application support.':
      'اكتشف المؤتمرات الطبية ومؤتمرات الطلاب والفعاليات الأكاديمية مع دعم التقديم من ASMS.',
    'Browse medical courses, workshops and skills development opportunities.':
      'تصفّح الدورات الطبية وورش العمل وفرص تطوير المهارات.',
    'Explore hospital electives and supervised clinical learning opportunities for medical students.':
      'استكشف الإلكتيف في المستشفيات وفرص التعلّم السريري تحت الإشراف لطلاب الطب.',
    'Practical guides for preparing applications, CVs, motivation letters and research submissions.':
      'أدلة عملية لتجهيز الطلبات والسير الذاتية وخطابات الدافع ومقترحات البحث.',
    'Find clinical, laboratory, remote, funded and epidemiology research opportunities for medical students.':
      'اعثر على فرص بحث سريرية ومخبرية وعن بُعد وممولة ووبائيات لطلاب الطب.',
    'Explore medical student scholarships, grants and funding opportunities.':
      'استكشف منح ومساعدات وفرص تمويل لطلاب الطب.',
    'Explore community health and medical volunteering pathways for students and graduates.':
      'استكشف مسارات التطوّع في صحة المجتمع والتطوّع الطبي للطلاب والخريجين.',
  };

  /* ------------------------------------------------------------------ */

  var MONTHS = [
    'يناير',
    'فبراير',
    'مارس',
    'أبريل',
    'مايو',
    'يونيو',
    'يوليو',
    'أغسطس',
    'سبتمبر',
    'أكتوبر',
    'نوفمبر',
    'ديسمبر',
  ];

  function t(en) {
    if (lang === 'ar' && Object.prototype.hasOwnProperty.call(AR, en)) return AR[en];
    return en;
  }

  /* ISO dates read better in Arabic as "15 فبراير 2027". */
  function date(value) {
    var v = String(value == null ? '' : value);
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v);
    if (lang !== 'ar' || !m) return t(v);
    var month = MONTHS[parseInt(m[2], 10) - 1];
    return parseInt(m[3], 10) + ' ' + month + ' ' + m[1];
  }

  /* Localised copy of one opportunity record. Filtering still uses the
     English values in js/data.js; only what is displayed changes. */
  function opp(o) {
    if (!o || lang !== 'ar') return o;
    var a = o.ar || {};
    var out = {};
    for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) out[k] = o[k];
    out.title = a.title || o.title;
    out.organization = a.organization || o.organization;
    out.location = a.location || o.location;
    out.category = a.category || t(o.category);
    out.duration = a.duration || t(o.duration);
    out.funding = a.funding || t(o.funding);
    out.deadline = a.deadline || date(o.deadline);
    out.tags = a.tags || o.tags;
    out.overview = a.overview || o.overview;
    out.requirements = a.requirements || o.requirements;
    out.benefits = a.benefits || o.benefits;
    out.steps = a.steps || o.steps;
    return out;
  }

  /* ---- static markup ---- */

  var ATTRS = ['placeholder', 'aria-label', 'title', 'alt'];
  var SKIP = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, TEXTAREA: 1 };
  var registry = null;

  function norm(s) {
    return s.replace(/\s+/g, ' ').trim();
  }

  function collect(node) {
    var kids = node.childNodes;
    for (var i = 0; i < kids.length; i++) {
      var n = kids[i];
      if (n.nodeType === 3) {
        var raw = n.nodeValue;
        var key = norm(raw);
        if (key && Object.prototype.hasOwnProperty.call(AR, key)) {
          var lead = raw.match(/^\s*/)[0];
          var trail = raw.match(/\s*$/)[0];
          registry.push({ node: n, lead: lead, trail: trail, key: key });
        }
      } else if (n.nodeType === 1) {
        if (SKIP[n.tagName] || n.hasAttribute('data-i18n-skip')) continue;
        for (var a = 0; a < ATTRS.length; a++) {
          var at = ATTRS[a];
          if (!n.hasAttribute(at)) continue;
          var val = n.getAttribute(at);
          var k2 = norm(val);
          if (k2 && Object.prototype.hasOwnProperty.call(AR, k2)) {
            registry.push({ el: n, attr: at, key: k2, en: val });
          }
        }
        collect(n);
      }
    }
  }

  function applyStatic() {
    if (!registry) {
      registry = [];
      collect(document.documentElement);
    }
    for (var i = 0; i < registry.length; i++) {
      var r = registry[i];
      if (r.node) {
        r.node.nodeValue = r.lead + (lang === 'ar' ? AR[r.key] : r.key) + r.trail;
      } else {
        r.el.setAttribute(r.attr, lang === 'ar' ? AR[r.key] : r.en);
      }
    }
    applyMeta();
  }

  var META = [
    ['meta[name="description"]'],
    ['meta[property="og:title"]'],
    ['meta[property="og:description"]'],
    ['meta[name="twitter:description"]'],
  ];

  function applyMeta() {
    for (var i = 0; i < META.length; i++) {
      var el = document.querySelector(META[i][0]);
      if (!el) continue;
      if (el.getAttribute('data-en') === null) el.setAttribute('data-en', el.getAttribute('content') || '');
      var en = el.getAttribute('data-en');
      el.setAttribute('content', lang === 'ar' ? t(en) : en);
    }
  }

  /* Arabic needs an Arabic-capable face; Inter has no Arabic glyphs. */
  var fontAdded = false;
  function ensureFont() {
    if (fontAdded || lang !== 'ar') return;
    fontAdded = true;
    var l = document.createElement('link');
    l.rel = 'stylesheet';
    l.href =
      'https://fonts.googleapis.com/css2?family=Noto+Sans+Arabic:wght@400;500;600;700;800&display=swap';
    document.head.appendChild(l);
  }

  function syncButtons() {
    var btns = document.querySelectorAll('.lang-btn');
    for (var i = 0; i < btns.length; i++) {
      btns[i].setAttribute('aria-pressed', btns[i].getAttribute('data-lang') === lang ? 'true' : 'false');
    }
  }

  function applyDirection() {
    var html = document.documentElement;
    html.setAttribute('lang', lang === 'ar' ? 'ar' : 'en');
    html.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
  }

  function set(next) {
    lang = next === 'ar' ? 'ar' : 'en';
    try {
      localStorage.setItem(KEY, lang);
    } catch (e) {}
    applyDirection();
    ensureFont();
    applyStatic();
    syncButtons();
    if (typeof window.ASMS_RERENDER === 'function') window.ASMS_RERENDER();
  }

  function init() {
    applyDirection();
    ensureFont();
    applyStatic();
    syncButtons();
    document.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('.lang-btn') : null;
      if (!b) return;
      e.preventDefault();
      if (b.getAttribute('data-lang') !== lang) set(b.getAttribute('data-lang'));
    });
  }

  window.ASMS_I18N = {
    t: t,
    opp: opp,
    date: date,
    get lang() {
      return lang;
    },
    set: set,
    apply: applyStatic,
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
