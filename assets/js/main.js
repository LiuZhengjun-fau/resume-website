/* ============================================================
   Resume Website — Language Toggle & Interactions
   ============================================================ */

(function () {
  'use strict';

  // ----- i18n Translations -----
  const i18n = {
    zh: {
      // Hero
      'hero.name': '刘正俊',
      'hero.tagline': '物流 × 商业信息学 | 数据驱动的流程分析与商业决策',
      'hero.download': '下载中文简历 PDF',

      // About Me
      'about.title': '关于我',
      'about.education.title': '学历与研究',
      'about.education.body': '本科就读于南京邮电大学物流管理（信息物流方向），目前在德国攻读商业信息学硕士。本科毕业论文研究方向为绿色物流，硕士毕业论文选题为预测性业务流程监控（Predictive Business Process Monitoring）。',
      'about.style.title': '做事风格',
      'about.style.body': '长期主义者，擅长目标拆解、系统化规划与抗压执行，注重逻辑与结果导向。',
      'about.hobbies.title': '长期爱好',
      'about.hobbies.running': '长跑：5 年跑龄，总里程 13,000 公里以上，全程马拉松首马成绩 2 小时 51 分。',
      'about.hobbies.reading': '阅读：长期自主阅读，方向涵盖认知心理学、精神分析、商业投资与商业思维类书籍，保持持续自我迭代的学习习惯。',
      'about.hobbies.investing': '投资交易：美股交易与指数基金定投，2 年经验，注重长期价值与风险控制。',
      'about.photo.caption': '法兰克福马拉松',

      // Education
      'education.title': '教育背景',
      'education.fau.degree': '商业信息系统 | 理学硕士',
      'education.fau.school': '埃尔朗根-纽伦堡大学',
      'education.fau.gpaNote': '（德制1.0满分）',
      'education.fau.courses': '流程分析、业务流程管理、数据工程、数据可视化、深度学习',
      'education.labels.coreModules': '相关课程',
      'education.labels.avgScore': '均分',
      'education.njupt.degree': '物流管理（信息物流）| 管理学学士',
      'education.njupt.school': '南京邮电大学',
      'education.njupt.courses': '数据库系统、数据结构与算法、Python & Java 编程、供应链优化',

      // Experience
      'experience.title': '实习与项目经历',
      'experience.labels.content': '核心成果',
      'experience.labels.skills': '工具方法',

      'experience.o2c.time': '2025.10–2026.01',
      'experience.o2c.org': '订单到回款（O2C）业务流程分析项目',
      'experience.o2c.role': '组长',
      'experience.o2c.content': '统筹小组拆分为数据分析、商业诊断、流程优化、成果交付 4 个阶段，制定节点计划推进落地。基于 Celonis 完成全流程挖掘、定位核心卡点，输出优化方案后，流程周转时间缩短 10%，订单准时交付率提升 15%。',
      'experience.o2c.skills': 'Celonis、流程挖掘、商业诊断、项目管理',

      'experience.marathon.time': '2025.05–2025.10',
      'experience.marathon.org': '法兰克福马拉松首马备赛项目',
      'experience.marathon.role': '个人主导',
      'experience.marathon.content': '独立制定 16 周系统化训练计划，拆解周度跑量与配速目标，累计训练跑量超 10,000 公里。严格执行训练节奏，首马即突破 3 小时大关，最终完赛成绩 2 小时 51 分 52 秒。',
      'experience.marathon.skills': '目标拆解、计划制定与执行、长周期自我管理',

      'experience.dl.time': '2024.11–2025.02',
      'experience.dl.org': '商业深度学习实训项目',
      'experience.dl.role': '组长',
      'experience.dl.content': '牵头百万级业务数据集的清洗整合与特征构建，基于 Python 搭建业务指标深度学习预测模型。迭代优化特征工程与模型参数，对比多组算法效果，最终模型预测准确率提升 9%。',
      'experience.dl.skills': 'Python、特征工程、机器学习、数据清洗',

      'experience.melbourne.time': '短期访学项目',
      'experience.melbourne.org': '墨尔本大学',
      'experience.melbourne.role': '数字营销访学',
      'experience.melbourne.content': '跨文化数字营销学术项目，成绩 AB（90–94）。参与市场数据分析、海外团队协作与项目汇报，锻炼在英语环境中的数据分析与商业沟通能力。',
      'experience.melbourne.skills': '数据分析、跨文化协作、学术英语表达、项目管理',

      'experience.cm.time': '2021.06–2021.09',
      'experience.cm.org': '中国移动江苏分公司',
      'experience.cm.role': '数据分析实习生',
      'experience.cm.content': '运用 Python、Excel 数据透视表完成 10 万+ 区域用户分层，识别 3 类高潜力客群的未满足需求。输出定制化运营方案并落地，推动目标客群用户留存率提升 8%。整合运营数据与用户反馈，输出分析报告，支撑跨部门新业务上线。',
      'experience.cm.skills': 'Python、Excel 数据透视表、用户分层、运营分析',

      // Skills
      'skills.title': '专业技能',
      'skills.cat1.title': '流程挖掘与商业分析',
      'skills.cat1.excel': '高级 Excel（Power Query、数据透视表）',
      'skills.cat2.title': '数据技术与编程工具',
      'skills.cat2.python': 'Python（Pandas、NumPy、PyTorch）',
      'skills.cat3.title': '语言 & 官方证书',
      'skills.cat4.title': '软技能',
      'skills.cat4.tag1': '目标管理',
      'skills.cat4.tag2': '跨文化沟通',
      'skills.cat4.tag3': '项目规划',
      'skills.cat4.tag4': '逻辑数据分析',
      'skills.cat4.tag5': '抗压执行',

      // Navigation
      'nav.about': '关于我',
      'nav.education': '教育背景',
      'nav.experience': '项目经历',
      'nav.skills': '技能',
      'nav.contact': '联系方式',

      // Contact
      'contact.title': '联系我',
      'contact.intro': '欢迎通过以下方式与我联系，期待与您交流。',
      'contact.email.label': '邮箱',
      'contact.linkedin.label': 'LinkedIn',
      'contact.linkedin.value': '查看个人主页',
      'contact.cta': '如有供应链分析、商业战略或数字化落地相关机会，欢迎留言或邮件联系。'
    },

    en: {
      // Hero
      'hero.name': 'Zhengjun Liu',
      'hero.tagline': 'Logistics × Business Informatics | Data-Driven Process Analytics & Business Decisions',
      'hero.download': 'Download CV (PDF)',

      // About Me
      'about.title': 'About Me',
      'about.education.title': 'Education & Research',
      'about.education.body': 'I earned my Bachelor\'s degree in Logistics Management (Information Logistics track) from Nanjing University of Posts and Telecommunications, and I am currently pursuing a Master\'s in Business Informatics in Germany. My undergraduate thesis focused on Green Logistics, while my Master\'s thesis explores Predictive Business Process Monitoring.',
      'about.style.title': 'Work Style',
      'about.style.body': 'A long-term thinker who excels at goal decomposition, systematic planning, and execution under pressure — guided by logic and results.',
      'about.hobbies.title': 'Long-Term Pursuits',
      'about.hobbies.running': 'Distance Running: 5 years of experience with over 13,000 km total mileage. First marathon finished in 2 hours 51 minutes.',
      'about.hobbies.reading': 'Reading: A committed self-directed learner, I regularly read across cognitive psychology, psychoanalysis, business investment, and business thinking — maintaining a habit of continuous self-improvement.',
      'about.hobbies.investing': 'Investing: US equity trading and S&P 500 ETF dollar-cost averaging, 2 years of experience, focused on long-term value and risk management.',
      'about.photo.caption': 'Frankfurt Marathon',

      // Education
      'education.title': 'Education',
      'education.fau.degree': 'M.Sc. International Information Systems',
      'education.fau.school': 'FAU Erlangen-Nürnberg',
      'education.fau.gpaNote': '(German grading scale, 1.0 = maximum)',
      'education.fau.courses': 'Process Analytics, Business Process Management, Data Engineering, Data Visualization, Deep Learning',
      'education.labels.coreModules': 'Core Modules',
      'education.labels.avgScore': 'Average Score',
      'education.njupt.degree': 'B.Sc. Logistics Management',
      'education.njupt.school': 'Nanjing University of Posts and Telecommunications',
      'education.njupt.courses': 'Database Systems, Data Structures & Algorithms, Python & Java Programming, Supply Chain Optimization',

      // Experience
      'experience.title': 'Experience & Projects',
      'experience.labels.content': 'Key Achievements',
      'experience.labels.skills': 'Tools & Methods',

      'experience.o2c.time': '2025.10–2026.01',
      'experience.o2c.org': 'Order-to-Cash (O2C) Process Analysis Project',
      'experience.o2c.role': 'Team Lead',
      'experience.o2c.content': 'Led the team through 4 phases — data analysis, business diagnosis, process optimisation, and deliverable presentation — with milestone planning to drive execution. Conducted end-to-end process mining with Celonis to identify critical bottlenecks; proposed optimisations reduced process cycle time by 10% and improved on-time delivery rate by 15%.',
      'experience.o2c.skills': 'Celonis, Process Mining, Business Diagnosis, Project Management',

      'experience.marathon.time': '2025.05–2025.10',
      'experience.marathon.org': 'Frankfurt Marathon Debut Preparation',
      'experience.marathon.role': 'Self-Led',
      'experience.marathon.content': 'Independently designed a 16-week systematic training plan with weekly mileage and pace targets, accumulating over 10,000 km in total training volume. Executed the plan with discipline and broke the 3-hour barrier on debut, finishing in 2:51:52.',
      'experience.marathon.skills': 'Goal Decomposition, Planning & Execution, Long-Term Self-Management',

      'experience.dl.time': '2024.11–2025.02',
      'experience.dl.org': 'Business Deep Learning Project',
      'experience.dl.role': 'Team Lead',
      'experience.dl.content': 'Led the cleaning, integration, and feature engineering of a million-row business dataset, building a deep learning predictive model for business KPIs with Python. Iteratively refined feature engineering and model parameters, benchmarking multiple algorithms, ultimately improving prediction accuracy by 9%.',
      'experience.dl.skills': 'Python, Feature Engineering, Machine Learning, Data Cleaning',

      'experience.melbourne.time': 'Short-Term Exchange',
      'experience.melbourne.org': 'University of Melbourne',
      'experience.melbourne.role': 'Digital Marketing Visiting Scholar',
      'experience.melbourne.content': 'Cross-cultural digital marketing academic programme, achieving grade AB (90–94). Engaged in market data analysis, international team collaboration, and project presentations — strengthening data analytics and business communication skills in an English-speaking environment.',
      'experience.melbourne.skills': 'Data Analysis, Cross-Cultural Collaboration, Academic English, Project Management',

      'experience.cm.time': '2021.06–2021.09',
      'experience.cm.org': 'China Mobile Jiangsu',
      'experience.cm.role': 'Data Analyst Intern',
      'experience.cm.content': 'Leveraged Python and Excel pivot tables to segment 100K+ regional users and identify unmet needs across 3 high-potential customer groups. Designed and implemented targeted operational plans that improved user retention by 8%. Consolidated operational data and user feedback into analytical reports to support cross-department new business launches.',
      'experience.cm.skills': 'Python, Excel Pivot Tables, User Segmentation, Operations Analytics',

      // Skills
      'skills.title': 'Skills',
      'skills.cat1.title': 'Process Mining & Business Analytics',
      'skills.cat1.excel': 'Advanced Excel (Power Query, Pivot Tables)',
      'skills.cat2.title': 'Data & Programming',
      'skills.cat2.python': 'Python (Pandas, NumPy, PyTorch)',
      'skills.cat3.title': 'Languages & Certificates',
      'skills.cat4.title': 'Soft Skills',
      'skills.cat4.tag1': 'Goal Management',
      'skills.cat4.tag2': 'Cross-Cultural Communication',
      'skills.cat4.tag3': 'Project Planning',
      'skills.cat4.tag4': 'Logical Data Analysis',
      'skills.cat4.tag5': 'Execution Under Pressure',

      // Navigation
      'nav.about': 'About',
      'nav.education': 'Education',
      'nav.experience': 'Experience',
      'nav.skills': 'Skills',
      'nav.contact': 'Contact',

      // Contact
      'contact.title': 'Contact',
      'contact.intro': 'Feel free to reach out via the channels below — I look forward to connecting.',
      'contact.email.label': 'Email',
      'contact.linkedin.label': 'LinkedIn',
      'contact.linkedin.value': 'View Profile',
      'contact.cta': 'If you have opportunities in supply chain analytics, business strategy, or digital transformation, I welcome you to get in touch.'
    }
  };

  // ----- Accessibility: Respect reduced-motion preference in JS -----
  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ----- State -----
  const STORAGE_KEY = 'resume-lang';
  let currentLang = localStorage.getItem(STORAGE_KEY) || 'zh';

  // ----- Highlight quantified metrics in text -----
  function highlightMetrics(text) {
    var pattern = new RegExp(
      '(' +
      '\\d+(?:\\.\\d+)?%' +                     // 15%, 87.3%
      '|\\d+:\\d{2}:\\d{2}' +                   // 2:51:52
      '|\\d+\\s*小时\\s*\\d+\\s*分\\s*\\d+\\s*秒' + // 2 小时 51 分 52 秒
      '|\\d+\\.\\d+\\s*/\\s*\\d+' +             // 87.3 / 100
      '|\\d+(?:,\\d{3})*\\s*万\\+' +            // 10 万+
      '|\\d+[kK]\\+' +                           // 100K+
      '|\\d+(?:,\\d{3})*\\s*(?:公里|km)' +     // 10,000 公里 / 10,000 km
      '|\\b\\d+\\s*类' +                         // 3 类
      '|\\bGPA\\s*\\d+\\.\\d+\\b' +             // GPA 2.0
      '|\\bAB\\b\\s*[（(]\\d+[–\\-]\\d+[）)]' + // AB（90–94）
      ')',
      'g'
    );
    return text.replace(pattern, '<strong class="highlight">$1</strong>');
  }

  // ----- DOM References -----
  const htmlEl = document.documentElement;
  const langToggle = document.getElementById('langToggle');
  const langOptions = langToggle.querySelectorAll('.lang-option');

  // ----- Apply Language -----
  function applyLanguage(lang) {
    currentLang = lang;

    // Update html lang attribute
    htmlEl.setAttribute('lang', lang === 'zh' ? 'zh-CN' : 'en');

    // Update toggle button active state
    langOptions.forEach(function (opt) {
      var isActive = opt.getAttribute('data-lang') === lang;
      opt.classList.toggle('active', isActive);
    });

    // Update all i18n-marked elements
    var elements = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < elements.length; i++) {
      var el = elements[i];
      var key = el.getAttribute('data-i18n');
      var translation = i18n[lang] ? i18n[lang][key] : null;
      if (translation !== null && translation !== undefined) {
        if (el.hasAttribute('data-highlight')) {
          el.innerHTML = highlightMetrics(translation);
        } else {
          el.textContent = translation;
        }
      }
    }

    // Update download button href based on language
    var btn = document.getElementById('btnDownload');
    if (btn) {
      btn.setAttribute('href', lang === 'zh'
        ? 'Resume/刘正俊-个人简历.pdf'
        : 'Resume/Zhengjun_Liu_CV.pdf');
    }

    // Persist preference
    localStorage.setItem(STORAGE_KEY, lang);
  }

  // ----- Event: Language Toggle Click -----
  langToggle.addEventListener('click', function (e) {
    var target = e.target.closest('.lang-option');
    if (!target) return;
    var lang = target.getAttribute('data-lang');
    if (lang && lang !== currentLang) {
      applyLanguage(lang);
    }
  });

  // ----- Keyboard Accessibility -----
  langToggle.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      var nextLang = currentLang === 'zh' ? 'en' : 'zh';
      applyLanguage(nextLang);
    }
  });

  // Make the toggle focusable for keyboard users
  langToggle.setAttribute('tabindex', '0');
  langToggle.setAttribute('role', 'button');

  // ----- Smooth Scroll for All Anchor Links -----
  document.addEventListener('click', function (e) {
    var link = e.target.closest('a[href^="#"]');
    if (!link) return;
    e.preventDefault();
    var targetId = link.getAttribute('href').substring(1);
    var target = document.getElementById(targetId);
    if (target) {
      target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  });

  // ----- Sticky Nav Shadow via Sentinel -----
  var siteNav = document.getElementById('siteNav');
  var navSentinel = document.querySelector('.nav-sentinel');

  if (siteNav && navSentinel) {
    var sentinelObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        siteNav.classList.toggle('is-stuck', !entry.isIntersecting);
      });
    }, { threshold: 0 });
    sentinelObserver.observe(navSentinel);
  }

  // ----- Active Section Tracking -----
  var navLinks = document.querySelectorAll('.nav-links a');
  var sections = [];
  for (var i = 0; i < navLinks.length; i++) {
    var id = navLinks[i].getAttribute('href');
    if (id && id.charAt(0) === '#') {
      var section = document.getElementById(id.substring(1));
      if (section) sections.push({ link: navLinks[i], section: section });
    }
  }

  if (sections.length > 0) {
    var sectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var activeId = entry.target.id;
          for (var j = 0; j < navLinks.length; j++) {
            var href = navLinks[j].getAttribute('href');
            navLinks[j].classList.toggle('active', href === '#' + activeId);
          }
        }
      });
    }, {
      rootMargin: '-15% 0px -65% 0px',
      threshold: 0
    });

    for (var k = 0; k < sections.length; k++) {
      sectionObserver.observe(sections[k].section);
    }
  }

  // ----- Back to Top Button -----
  var btnBackToTop = document.getElementById('btnBackToTop');
  var heroSection = document.getElementById('hero');

  if (btnBackToTop && heroSection) {
    // Show button when hero scrolls out of view
    var backToTopObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        btnBackToTop.classList.toggle('is-visible', !entry.isIntersecting);
      });
    }, { threshold: 0 });
    backToTopObserver.observe(heroSection);

    // Smooth scroll to top on click
    btnBackToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });
  }

  // ----- Scroll-Triggered Section Fade-In -----
  var fadeSections = document.querySelectorAll('.section-fade');

  if (fadeSections.length > 0) {
    // Hero is already in view on load — make it visible immediately
    var heroSectionEl = document.getElementById('hero');
    if (heroSectionEl && heroSectionEl.classList.contains('section-fade')) {
      heroSectionEl.classList.add('is-visible');
    }

    var fadeObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          // Once visible, stop observing to save resources
          fadeObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -30px 0px'
    });

    fadeSections.forEach(function (section) {
      fadeObserver.observe(section);
    });
  }

  // ----- Initialize -----
  applyLanguage(currentLang);
})();
