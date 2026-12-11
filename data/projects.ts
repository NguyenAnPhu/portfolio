import IMAGES from "@/assets/images";
import { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "nha-khoa-orion",
    category: "website",
    title: "Orion Dental Clinic",
    image: IMAGES.orion,
    shortDescription: "PHP, Twig, HTML, SCSS, JavaScript, jQuery, Bootstrap",
    description:
      "Dental clinic web platform showcasing clinical services, practitioner profiles, patient testimonials, and online appointment scheduling.",
    role: "Full-Stack Developer",
    responsibilities: [
      "Evaluated UI/UX designs for technical feasibility and optimal user experience prior to implementation.",
      "Built responsive frontend interfaces and integrated dynamic backend data models.",
      "Implemented a custom data extraction module to dynamically render highlight attributes across the News and Services sections.",
    ],
    features: [
      "Service catalog and detail pages with an integrated appointment booking workflow.",
      "Practitioner profiles, patient testimonials, FAQs, image galleries, and promotional video sections.",
    ],
    frontendHighlights: [
      "Responsive Twig/SCSS templates featuring adaptive desktop/mobile banners, Swiper, Fancybox, WOW.js, and lazy loading.",
      "Sticky service navigation sidebar, reusable Twig partials, Organization structured data (JSON-LD), and technical SEO metadata.",
    ],
    previewUrl: "https://nhakhoaorion.vn/",
  },
  {
    id: "greenvoices-media",
    category: "website",
    title: "Greenvoices Media",
    image: IMAGES.greenvoices,
    shortDescription: "PHP, Twig, HTML, SCSS, JavaScript, jQuery, Bootstrap",
    description:
      "Voice-training and audio production studio website supporting course discovery, service inquiries, and student showcases.",
    role: "Full-Stack Developer",
    responsibilities: [
      "Assessed UI/UX designs, built responsive interfaces, and integrated backend data pipelines.",
      "Engineered dynamic data-fetching and rendering logic for core homepage modules, including Courses, News, and Services.",
    ],
    features: [
      "Course catalog, keyword search, and detail pages displaying tuition, duration, start dates, and course codes.",
      "Course enrollment modal, consultation request forms, and Zalo Mini App entry point.",
      "Dedicated sections for studio services, recruitment, trainees, and faculty members.",
    ],
    frontendHighlights: [
      "Bootstrap tabbed interfaces for trainee reviews, media galleries, and studio offerings.",
      "Swiper carousels, Fancybox lightboxes, WOW.js scroll animations, lazy loading, and reusable Twig card components.",
    ],
    previewUrl: "https://greenvoices.vn/",
  },
  {
    id: "r-techno-vietnam",
    category: "website",
    title: "R Techno Vietnam",
    image: IMAGES.rtechno,
    shortDescription: "PHP, Twig, HTML, SCSS, JavaScript, jQuery, Bootstrap",
    description:
      "Recruitment portal supporting job search, candidate applications, saved listings, and HR applicant tracking.",
    role: "Full-Stack Developer",
    responsibilities: [
      "Architected the frontend interface and integrated RESTful backend APIs.",
      "Engineered backend workflows including multi-criteria job filtering, job bookmarking, application submission, status tracking, and per-listing candidate management.",
      "Implemented secure CV file uploads and structured data exports in Excel and CSV formats.",
    ],
    features: [
      "Job search with location and featured-job filters alongside structured role specifications.",
      "Application workflows for both guest and authenticated users, quick apply, CV upload, and downloadable application forms.",
      "Saved jobs, application history tracking, and HR candidate management dashboard.",
      "Surveys, marketplace, corporate news pages, automated email notifications, and Excel/CSV exports.",
    ],
    frontendHighlights: [
      "Debounced infinite scroll pagination with lazy-loaded imagery.",
      "AJAX bookmark toggle synchronizing state across job cards and empty-state views.",
      "Drag-and-drop CV upload with client-side file extension and size validation.",
    ],
    previewUrl: "https://rtechnovietnam.vn/",
  },
  {
    id: "fidimilk",
    category: "website",
    title: "FIDIMILK VIETNAM",
    image: IMAGES.fidimilk,
    shortDescription: "PHP, Twig, HTML, SCSS, JavaScript, jQuery, Bootstrap",
    description:
      "Nutrition brand website featuring product catalogs and tailored landing pages for mothers, children, and older adults.",
    role: "Full-Stack Developer",
    responsibilities: [
      "Participated in UI/UX design reviews to validate usability and implementation feasibility.",
      "Developed responsive frontend interfaces and integrated backend CMS data.",
    ],
    features: [
      "Product catalog and detail pages categorized by nutritional stage.",
      "Audience-specific landing pages for corporate overview, maternal care, children, seniors, and distribution partners.",
      "Nutritional benefit breakdowns, manufacturing process overview, testimonials, articles, and inquiry modals.",
    ],
    frontendHighlights: [
      "Twig template parsing of CMS HTML into structured benefit and nutrition groups.",
      "Swiper, Fancybox, WOW.js, lazy loading, and modular landing-page components.",
    ],
    previewUrl: "https://fidimilk.com/",
  },
  {
    id: "lptech",
    category: "website",
    title: "LPTECH ASIA",
    image: IMAGES.lptech,
    shortDescription: "PHP, Twig, HTML, SCSS, JavaScript, jQuery, Bootstrap",
    description:
      "Corporate website and knowledge hub for LPTech Asia's digital marketing, SEO services, and technical articles.",
    role: "Full-Stack Developer",
    responsibilities: [
      "Collaborated on UI/UX design evaluations to ensure usability and technical feasibility.",
      "Developed frontend interfaces and integrated dynamic backend content.",
      "Implemented a custom data extraction module to surface highlight attributes for News and Services.",
    ],
    features: [
      "Service highlight showcases, workflow breakdowns, and consultation entry points.",
      "Knowledge hub with category filtering, search, comments, author profiles, and tag navigation.",
    ],
    frontendHighlights: [
      "Dual desktop and AMP template sets powered by a unified backend data layer.",
      "Dynamic table of contents (TOC), Fancybox, lazy-loaded images and maps, structured SEO markup, and cookie consent controls.",
    ],
    previewUrl: "https://lptech.asia/",
  },
  {
    id: "ert",
    category: "website",
    title: "Institute for Socio-Economic Training & Research (ERT)",
    image: IMAGES.ert,
    shortDescription: "PHP, Twig, HTML, SCSS, JavaScript, jQuery, Bootstrap",
    description:
      "Academic institute website for training programs, research initiatives, advisory services, and public certificate verification.",
    role: "Full-Stack Developer",
    responsibilities: [
      "Evaluated UI/UX designs for usability and technical feasibility.",
      "Built responsive frontend interfaces and integrated backend data pipelines.",
      "Implemented dynamic attribute extraction for Product, News, and Services modules.",
    ],
    features: [
      "Training program catalog with category filtering, search, and detail views.",
      "Research project portfolio and institutional service pages.",
      "Public certificate verification by registered email, displaying cohort details and shareable credential pages.",
    ],
    frontendHighlights: [
      "Certificate lookup and result views driven by member and cohort records.",
      "Swiper, Fancybox, WOW.js, lazy loading, and reusable Twig partials.",
    ],
    previewUrl: "https://ertinstitute.com/",
  },
  {
    id: "vesinhcongnghiep",
    category: "website",
    title: "5-Star Industrial Cleaning",
    image: IMAGES.vscn,
    shortDescription: "PHP, Twig, HTML, SCSS, JavaScript, jQuery, Bootstrap",
    description:
      "Industrial cleaning service platform covering service packages, operational processes, equipment catalog, and quote requests.",
    role: "Full-Stack Developer",
    responsibilities: [
      "Reviewed UI/UX designs to ensure optimal user experience and implementation feasibility.",
      "Developed frontend interfaces and integrated backend data.",
      "Implemented dynamic attribute extraction across Product, News, and Services modules.",
    ],
    features: [
      "Service catalog and detail pages with quotation call-to-action flows.",
      "Cleaning workflow breakdown, service guarantees, and customer trust sections.",
      "Equipment catalog, customer reviews, rating summaries, news, and contact forms.",
    ],
    frontendHighlights: [
      "AJAX star-rating widget paired with a sticky service sidebar and live rating summary.",
      "Swiper, Fancybox, WOW.js, and lazy-loaded media.",
    ],
    previewUrl: "https://vesinhcongnghiep.com/",
  },
  {
    id: "Sensors",
    category: "website",
    title: "Sensors Vietnam",
    image: IMAGES.sensors,
    shortDescription: "PHP, Twig, HTML, SCSS, JavaScript, jQuery, Bootstrap",
    description:
      "Industrial sensor product catalog featuring technical specifications, brand filtering, datasheets, and customer reviews.",
    role: "Full-Stack Developer",
    responsibilities: [
      "Evaluated UI/UX designs to ensure usability and technical feasibility.",
      "Built frontend interfaces and integrated backend product data.",
      "Implemented dynamic attribute extraction for Product, News, and Services modules.",
    ],
    features: [
      "Categorized product catalog with keyword search.",
      "Product detail pages displaying SKU, stock availability, origin, brand, technical specs, and downloadable catalogs/manuals.",
      "Customer reviews, industry news, quote requests, promotional YouTube embeds, and product shortcodes.",
    ],
    frontendHighlights: [
      "Synchronized main and thumbnail Swiper galleries with Fancybox lightbox support.",
      "Dynamic specification attributes, WOW.js animations, and lazy loading.",
    ],
    previewUrl: "https://cambien.com.vn/",
  },
  {
    id: "thanglongjsc",
    category: "website",
    title: "Thang Long JSC",
    image: IMAGES.thanglongjsc,
    shortDescription: "PHP, Twig, HTML, SCSS, JavaScript, jQuery, Bootstrap",
    description:
      "Interior design and window-treatment website featuring product catalogs, solutions, project portfolios, digital lookbooks, and dealer locations.",
    role: "Full-Stack Developer",
    responsibilities: [
      "Participated in UI/UX design evaluations to ensure optimal user experience and feasibility.",
      "Developed frontend interfaces and integrated backend data.",
      "Implemented dynamic attribute extraction across Product, News, and Services modules.",
    ],
    features: [
      "Product catalog, solution showcases, and categorized project portfolios.",
      "Interactive digital catalog with thumbnail navigation, bookmarks, PDF download, and shareable links.",
      "Dealer locator with embedded maps, YouTube video library, news, and contact forms.",
    ],
    frontendHighlights: [
      "Interactive flipbook catalog reader with bookmarks, thumbnail previews, and download controls.",
      "Dynamic map iframe switching, lightweight YouTube embeds, Swiper, Fancybox, WOW.js, and lazy loading.",
    ],
    previewUrl: "https://thanglongjsc.com.vn/",
  },
  {
    id: "viarocoffee",
    category: "website",
    title: "Viaro Coffee",
    image: IMAGES.viarocoffee,
    shortDescription: "PHP, Twig, HTML, SCSS, JavaScript, jQuery, Bootstrap",
    description:
      "Coffee brand website featuring an iPOS-integrated menu and ordering flow, promotions, and an interactive store locator.",
    role: "Full-Stack Developer",
    responsibilities: [
      "Evaluated UI/UX designs for usability and technical feasibility.",
      "Developed responsive frontend interfaces and integrated backend data.",
    ],
    features: [
      "Categorized beverage menu with pricing and direct iPOS ordering deep links.",
      "Promotional campaign banners and brand storytelling sections.",
      "Store locator with interactive maps, Zalo OA contact integration, and news articles.",
    ],
    frontendHighlights: [
      "iPOS category Swiper carousels with direct ordering deep links.",
      "Per-store map iframe switching and promotional Swiper sliders.",
    ],
    previewUrl: "https://viarocoffee.com/",
  },
  {
    id: "Pokemon",
    category: "website",
    title: "Pokemon",
    image: IMAGES.pokemon,
    shortDescription: "Vue.js, HTML, SCSS, JavaScript, Vite, Tailwind CSS",
    description:
      "Vue 3 interactive web application built to practice reactive state, data binding, event handling, and component architecture.",
    role: "Full-Stack Developer",
    responsibilities: [
      "Built a Vue 3 application implementing core framework patterns, including the Reactivity API (ref/reactive), two-way data binding (v-model, v-bind), event handling (v-on), component communication (props/emits), and centralized state management.",
    ],
    previewUrl: "https://pokemonpuh.netlify.app/",
  },
  {
    id: "DopFood",
    category: "website",
    title: "DopFood",
    image: IMAGES.dopfood,
    shortDescription: "Laravel, Tailwind CSS, Vite, PHP, MySQL, JavaScript",
    description:
      "Laravel-based group food-ordering platform with order management, automated bill splitting, and payment tracking workflows.",
    role: "Full-Stack Developer",
    responsibilities: [
      "Analyzed business requirements and designed the core functional workflows and system architecture.",
      "Planned the development roadmap and structured iterative milestones to prioritize key deliverables.",
      "Built the frontend interface and interactive user flows, integrating seamlessly with backend APIs.",
      "Engineered the Laravel backend, including relational database schemas, business logic, RESTful APIs, order management, bill splitting, and payment workflows.",
      "Implemented precise cost-allocation logic accounting for shipping fees, promotional discounts, and VAT across group participants.",
      "Leveraged AI coding assistants (GitHub Copilot, Claude, Gemini) to accelerate debugging, code review, and solution design while maintaining full architectural control.",
    ],
    previewUrl: "https://dopfood.kesug.com/",
  },
  {
    id: "miniPanel",
    category: "zalo-mini-app",
    title: "miniPanel",
    image: IMAGES.miniPanel,
    shortDescription:
      "TypeScript, React, Redux Toolkit, RTK Query, ZMP SDK, Vite, Tailwind CSS, PHP",
    description:
      "Zalo Mini App administration dashboard for managing products, articles, contacts, menus, and order fulfillment statuses.",
    role: "Full-Stack Developer",
    responsibilities: [
      "Developed the Mini App dashboard UI and operational workflows using React and TypeScript.",
      "Configured and integrated the ZMP SDK alongside RESTful APIs to power application state and business logic.",
      "Implemented role-based permission checks and full CRUD management with filtering for products, articles, administrators, contacts, and menus.",
      "Built analytics summary views and order-status management workflows.",
      "Developed PHP RESTful APIs supporting full CRUD operations for Product, Article, Contact, and Admin resources.",
    ],
    previewUrl: "https://zalo.me/s/4219493405174168636",
  },
  {
    id: "mua-sam-online-ecom",
    category: "zalo-mini-app",
    title: "ECOM Online Shopping",
    image: IMAGES.ecom,
    shortDescription:
      "TypeScript, React, Redux Toolkit, RTK Query, ZMP SDK, Vite, Tailwind CSS, PHP",
    description:
      "E-commerce Zalo Mini App featuring user authentication, shopping cart management, checkout, and order history tracking.",
    role: "Full-Stack Developer",
    responsibilities: [
      "Built the user interface and deeply integrated the ZMP SDK for native Zalo ecosystem capabilities.",
      "Implemented end-to-end e-commerce business flows, including authentication, shopping cart state, and checkout processing.",
      "Designed and developed RESTful APIs supporting full CRUD operations for products, news, and user purchase histories.",
    ],
    previewUrl: "https://zalo.me/s/4165146460804774181",
  },
  {
    id: "greenvoices-media-zma",
    category: "zalo-mini-app",
    title: "Greenvoices Media",
    image: IMAGES.greenvoices_zmp,
    shortDescription:
      "TypeScript, React, Redux Toolkit, RTK Query, ZMP SDK, Vite, Tailwind CSS, PHP",
    description:
      "Zalo Mini App for Greenvoices Media built with React, TypeScript, and external RESTful APIs.",
    role: "Full-Stack Developer",
    responsibilities: [
      "Led frontend development of the Mini App interface and ZMP SDK configuration.",
      "Integrated external RESTful APIs with dynamic data binding.",
      "Managed end-to-end functional workflows and state synchronization across the application.",
    ],
    previewUrl: "https://zalo.me/s/677836201940591973",
  },
  {
    id: "hrnavi",
    category: "zalo-mini-app",
    title: "HRnavi",
    image: IMAGES.hrnavi,
    shortDescription:
      "TypeScript, React, Redux Toolkit, RTK Query, ZMP SDK, Vite, Tailwind CSS, PHP",
    description:
      "Recruitment Zalo Mini App built with React, TypeScript, ZMP SDK, and external API integrations.",
    role: "Full-Stack Developer",
    responsibilities: [
      "Led frontend development of the Mini App interface and ZMP SDK configuration.",
      "Integrated external RESTful APIs with dynamic data binding.",
      "Managed end-to-end functional workflows and state synchronization across the application.",
    ],
    previewUrl: "https://zalo.me/s/4219493405174168636",
  },
  {
    id: "bat-trach-lac-viet",
    category: "mobile-app",
    title: "Bat Trach Lac Viet",
    image: IMAGES.battrach,
    shortDescription: "TypeScript, React Native",
    description:
      "Android mobile application for Bat Trach Lac Viet, migrated from the existing web codebase to React Native.",
    role: "Full-Stack Developer",
    responsibilities: [
      "Leveraged AI-assisted refactoring to cleanly migrate the existing web codebase into a native Android application.",
      "Built the mobile application using React Native and TypeScript.",
      "Integrated backend APIs to ensure reliable data synchronization, responsive performance, and system stability.",
    ],
    previewUrl:
      "https://play.google.com/store/apps/details?id=com.lptech.battrach",
  },
];
