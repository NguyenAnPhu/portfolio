import IMAGES from "@/assets/images";
import { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "nha-khoa-orion",
    category: "website",
    title: "Nha Khoa Orion",
    image: IMAGES.orion,
    shortDescription: "PHP, TWIG, HTML, SCSS, JS, JQUERY, BOOTSTRAP",
    description:
      "Dental clinic website covering services, dentists, patient testimonials and appointment booking.",
    role: "Fullstack Developer",
    responsibilities: [
      "Participated in UI/UX design evaluations to ensure optimal user experience and feasibility.",
      "Developed Frontend interfaces and seamlessly integrated data from the Backend.",
      "Implemented an advanced data extraction feature to dynamically display highlight attributes for the News and Services modules.",
    ],
    features: [
      "Service catalogue and detail pages with an appointment booking form.",
      "Dentist profiles, testimonials, FAQ, gallery and promotional videos.",
    ],
    frontendHighlights: [
      "Responsive Twig/SCSS with desktop/mobile banners, Swiper, Fancybox, WOW.js and lazy loading.",
      "Sticky service sidebar, reusable Twig partials, Organization schema and SEO metadata.",
    ],
    previewUrl: "https://nhakhoaorion.vn/",
  },
  {
    id: "greenvoices-media",
    category: "website",
    title: "Greenvoices Media",
    image: IMAGES.greenvoices,
    shortDescription: "PHP, TWIG, HTML, SCSS, JS, JQUERY, BOOTSTRAP",
    description:
      "Voice-training and recording studio website for course discovery, services and student content.",
    role: "Fullstack Developer",
    responsibilities: [
      "Evaluated UI/UX designs, built responsive interfaces and integrated Backend functionalities.",
      "Developed complex data fetching and rendering logic for core Homepage modules, including Courses, News and Services.",
    ],
    features: [
      "Course catalogue, search and detail pages with price, duration, start date and course code.",
      "Course registration modal, consultation requests and Zalo Mini App entry.",
      "Service, recruitment, trainee and member sections.",
    ],
    frontendHighlights: [
      "Bootstrap tabs for trainee reviews, gallery and products.",
      "Swiper, Fancybox, WOW.js, lazy loading and reusable Twig cards.",
    ],
    previewUrl: "https://greenvoices.vn/",
  },
  {
    id: "r-techno-vietnam",
    category: "website",
    title: "R Techno VietNam",
    image: IMAGES.rtechno,
    shortDescription: "PHP, TWIG, HTML, SCSS, JS, JQUERY, BOOTSTRAP",
    description:
      "Recruitment portal for job search, applications, saved jobs and HR candidate management.",
    role: "Fullstack Developer",
    responsibilities: [
      "Developed the complete frontend architecture and integrated RESTful backend APIs.",
      "Engineered robust backend features including advanced job filtering, bookmarking/saving jobs, job application workflows, application status updates, saved-job user tracking, and candidate management per job listing.",
      "Implemented file handling operations, including secure file uploads and data export functionalities (Excel/CSV formats).",
    ],
    features: [
      "Job search with location/hot-job filters and detailed job attributes.",
      "Apply flow for guests and logged-in users, quick apply, CV upload and application-form download.",
      "Saved jobs, application history/status and HR candidate management.",
      "Surveys, marketplace, company/news pages, email notifications and Excel/CSV export.",
    ],
    frontendHighlights: [
      "Scroll-based infinite loading with debounce and lazy-image handling.",
      "AJAX bookmark toggle that syncs state across job cards and empty states.",
      "Drag-and-drop CV upload with extension/size validation.",
    ],
    previewUrl: "https://rtechnovietnam.vn/",
  },
  {
    id: "fidimilk",
    category: "website",
    title: "FIDIMILK VIETNAM",
    image: IMAGES.fidimilk,
    shortDescription: "PHP, TWIG, HTML, SCSS, JS, JQUERY, BOOTSTRAP",
    description:
      "Nutrition brand website with product pages and dedicated landing pages for mothers, children and the elderly.",
    role: "Fullstack Developer",
    responsibilities: [
      "Participated in UI/UX design evaluations to ensure optimal user experience and feasibility.",
      "Developed Frontend interfaces and seamlessly integrated data from the Backend.",
    ],
    features: [
      "Product catalogue and detail pages by nutrition stage.",
      "Landing pages for about, mother, children, elderly and partner audiences.",
      "Benefit/nutrition content, production process, testimonials, articles and contact popups.",
    ],
    frontendHighlights: [
      "Twig parsing of CMS HTML into benefit and nutrition groups.",
      "Swiper, Fancybox, WOW.js, lazy loading and shared landing-page components.",
    ],
    previewUrl: "https://fidimilk.com/",
  },
  {
    id: "lptech",
    category: "website",
    title: "LPTECH ASIA",
    image: IMAGES.lptech,
    shortDescription: "PHP, TWIG, HTML, SCSS, JS, JQUERY, BOOTSTRAP",
    description:
      "Corporate website and knowledge hub for LPTech Asia's SEO/digital-marketing services and articles.",
    role: "Fullstack Developer",
    responsibilities: [
      "Participated in UI/UX design evaluations to ensure optimal user experience and feasibility.",
      "Developed Frontend interfaces and seamlessly integrated data from the Backend.",
      "Implemented an advanced data extraction feature to dynamically display highlight attributes for the News and Services modules.",
    ],
    features: [
      "Service highlights, process section and consultation entry points.",
      "Knowledge hub with categories, search, comments, author profiles and tags.",
    ],
    frontendHighlights: [
      "Separate desktop and AMP template sets over the same backend data.",
      "TOC, Fancybox, lazy images/maps, SEO markup and cookie controls.",
    ],
    previewUrl: "https://lptech.asia/",
  },
  {
    id: "ert",
    category: "website",
    title: "Viện Đào tạo & Nghiên cứu Kinh tế - Xã hội (ERT)",
    image: IMAGES.ert,
    shortDescription: "PHP, TWIG, HTML, SCSS, JS, JQUERY, BOOTSTRAP",
    description:
      "Institute website for training programmes, research projects, services and certificate lookup.",
    role: "Fullstack Developer",
    responsibilities: [
      "Participated in UI/UX design evaluations to ensure optimal user experience and feasibility.",
      "Developed Frontend interfaces and seamlessly integrated data from the Backend.",
      "Implemented an advanced data extraction feature to dynamically display highlight attributes for the Product, News and Services modules.",
    ],
    features: [
      "Product/training catalogue with category, search and detail pages.",
      "Research project portfolio and service pages.",
      "Certificate lookup by registered course email, with class details and public credential page.",
    ],
    frontendHighlights: [
      "Certificate search/result views driven by member and class data.",
      "Swiper, Fancybox, WOW.js, lazy loading and reusable Twig partials.",
    ],
    previewUrl: "https://ertinstitute.com/",
  },
  {
    id: "vesinhcongnghiep",
    category: "website",
    title: "Vệ Sinh Công Nghiệp 5 Sao",
    image: IMAGES.vscn,
    shortDescription: "PHP, TWIG, HTML, SCSS, JS, JQUERY, BOOTSTRAP",
    description:
      "Industrial cleaning company website for services, process, products and quote requests.",
    role: "Fullstack Developer",
    responsibilities: [
      "Participated in UI/UX design evaluations to ensure optimal user experience and feasibility.",
      "Developed Frontend interfaces and seamlessly integrated data from the Backend.",
      "Implemented an advanced data extraction feature to dynamically display highlight attributes for the Product, News and Services modules.",
    ],
    features: [
      "Service catalogue/detail pages with quotation calls to action.",
      "Cleaning process, commitment/policy and customer-trust sections.",
      "Product catalogue, reviews, rating summary, news and contact forms.",
    ],
    frontendHighlights: [
      "AJAX star-rating widget and sticky service sidebar with rating summary.",
      "Swiper, Fancybox, WOW.js and lazy loading.",
    ],
    previewUrl: "https://vesinhcongnghiep.com/",
  },
  {
    id: "Sensors",
    category: "website",
    title: "SENSORS VIỆT NAM",
    image: IMAGES.sensors,
    shortDescription: "PHP, TWIG, HTML, SCSS, JS, JQUERY, BOOTSTRAP",
    description:
      "Product catalogue for industrial sensors with specifications, brands, documents and reviews.",
    role: "Fullstack Developer",
    responsibilities: [
      "Participated in UI/UX design evaluations to ensure optimal user experience and feasibility.",
      "Developed Frontend interfaces and seamlessly integrated data from the Backend.",
      "Implemented an advanced data extraction feature to dynamically display highlight attributes for the Product, News and Services modules.",
    ],
    features: [
      "Catalogue by category with keyword search.",
      "Detail pages with SKU, stock, origin, brand, technical description, catalogue and manual downloads.",
      "Reviews, news, quote requests, YouTube promotion and product shortcodes.",
    ],
    frontendHighlights: [
      "Linked main/thumbnail Swiper galleries with Fancybox lightbox.",
      "Dynamic attributes, WOW.js and lazy loading.",
    ],
    previewUrl: "https://cambien.com.vn/",
  },
  {
    id: "thanglongjsc",
    category: "website",
    title: "Thăng Long JSC",
    image: IMAGES.thanglongjsc,
    shortDescription: "PHP, TWIG, HTML, SCSS, JS, JQUERY, BOOTSTRAP",
    description:
      "Interior and curtain website with products, solutions, projects, catalogue and dealers.",
    role: "Fullstack Developer",
    responsibilities: [
      "Participated in UI/UX design evaluations to ensure optimal user experience and feasibility.",
      "Developed Frontend interfaces and seamlessly integrated data from the Backend.",
      "Implemented an advanced data extraction feature to dynamically display highlight attributes for the Product, News and Services modules.",
    ],
    features: [
      "Product catalogue, solution pages and project portfolio by category.",
      "Digital catalogue with thumbnails, bookmarks, download and copy-link.",
      "Dealer listing with map, YouTube library, news and contact.",
    ],
    frontendHighlights: [
      "Flipbook catalogue reader with bookmarks, thumbnails and download controls.",
      "Map iframe switching, lite YouTube, Swiper, Fancybox, WOW.js and lazy loading.",
    ],
    previewUrl: "https://thanglongjsc.com.vn/",
  },
  {
    id: "viarocoffee",
    category: "website",
    title: "Viaro Coffee",
    image: IMAGES.viarocoffee,
    shortDescription: "PHP, TWIG, HTML, SCSS, JS, JQUERY, BOOTSTRAP",
    description:
      "Coffee brand website with iPOS menu/ordering, promotions and store locator.",
    role: "Fullstack Developer",
    responsibilities: [
      "Participated in UI/UX design evaluations to ensure optimal user experience and feasibility.",
      "Developed Frontend interfaces and seamlessly integrated data from the Backend.",
    ],
    features: [
      "Menu by category with prices and direct iPOS order links.",
      "Promotion banners and brand-story content.",
      "Store locator with map, Zalo OA contact and articles.",
    ],
    frontendHighlights: [
      "iPOS category Swipers with order deep links.",
      "Map iframe switching per store and promotion Swiper.",
    ],
    previewUrl: "https://viarocoffee.com/",
  },
  {
    id: "Pokemon",
    category: "website",
    title: "Pokemon",
    image: IMAGES.pokemon,
    shortDescription: "VueJS, HTML, SCSS, JS, VITE, TAILWINDCSS",
    description:
      "Vue 3 learning project covering reactivity, data binding, events and component communication.",
    role: "Fullstack Developer",
    responsibilities: [
      "This project is designed to learn the fundamentals of Vue.js 3, covering essential concepts such as the Reactivity system (ref/reactive), data binding (v-model, v-bind), event handling (v-on), component communication (Props/Emits), and basic state management.",
    ],
    previewUrl: "https://pokemonpuh.netlify.app/",
  },
  {
    id: "DopFood",
    category: "website",
    title: "DopFood",
    image: IMAGES.dopfood,
    shortDescription: "LARAVEL, TAILWINDCSS, VITE, PHP, MYSQL, JAVASCRIPT",
    description:
      "Laravel food-ordering app with order management, bill splitting and payment workflows.",
    role: "Fullstack Developer",
    responsibilities: [
      "Analyzed the business requirements and designed the core features and functional workflows of the application.",
      "Planned the development roadmap and divided the project into development phases to organize and prioritize features effectively.",
      "Developed the frontend interface and user interactions, integrating frontend components with Backend APIs.",
      "Developed the Backend using Laravel, including database structures, business logic, RESTful APIs, order management, bill splitting, cost calculation, and payment workflows.",
      "Implemented complex bill calculations involving shipping fees, discounts, and VAT to ensure accurate cost allocation among participants.",
      "Utilized AI coding assistants such as GitHub Copilot, Claude, and Gemini to support coding, debugging, code analysis, and solution development while maintaining control over the implementation and technical decisions.",
    ],
    previewUrl: "https://dopfood.kesug.com/",
  },
  {
    id: "miniPanel",
    category: "zalo-mini-app",
    title: "miniPanel",
    image: IMAGES.miniPanel,
    shortDescription:
      "TypeScript, ReactJS, Redux Toolkit, RTK Query, ZMP SDK, VITE, TAILWINDCSS, PHP",
    description:
      "Zalo Mini App dashboard for products, articles, contacts, menus and order-status management.",
    role: "Fullstack Developer",
    responsibilities: [
      "Developed the Mini App dashboard interface and functional workflows using ReactJS and TypeScript.",
      "Configured and integrated ZMP SDK and RESTful APIs to handle application data and business logic.",
      "Implemented permission checks and management features for products, articles, administrators, contacts, and menus, including CRUD operations and filtering.",
      "Developed dashboard statistics and order status management features.",
      "Developed RESTful APIs using PHP for Product, Article, Contact and Admin CRUD operations.",
    ],
    previewUrl: "https://zalo.me/s/4219493405174168636",
  },
  {
    id: "mua-sam-online-ecom",
    category: "zalo-mini-app",
    title: "Mua sắm online ECOM",
    image: IMAGES.ecom,
    shortDescription:
      "TypeScript, ReactJS, Redux Toolkit, RTK Query, ZMP SDK, VITE, TAILWINDCSS, PHP",
    description:
      "Zalo Mini App for authentication, cart, checkout and purchase history.",
    role: "Fullstack Developer",
    responsibilities: [
      "Built the user interface and deeply integrated the ZMP SDK.",
      "Handled complex business logic flows including Authentication, Cart Management and Checkout process.",
      "Designed and developed RESTful APIs to manage full CRUD operations for Products, News and User Purchase Histories.",
    ],
    previewUrl: "https://zalo.me/s/4165146460804774181",
  },
  {
    id: "greenvoices-media-zma",
    category: "zalo-mini-app",
    title: "Greenvoices Media",
    image: IMAGES.greenvoices_zmp,
    shortDescription:
      "TypeScript, ReactJS, Redux Toolkit, RTK Query, ZMP SDK, VITE, TAILWINDCSS, PHP",
    description:
      "Zalo Mini App for Greenvoices Media, built with React/TypeScript and external APIs.",
    role: "Fullstack Developer",
    responsibilities: [
      "Took primary responsibility for building the Mini App interface and configuring the ZMP SDK.",
      "Fully integrated external APIs.",
      "Handled dynamic data binding.",
      "Successfully managed the end-to-end functional workflows of the application.",
    ],
    previewUrl: "https://zalo.me/s/677836201940591973",
  },
  {
    id: "hrnavi",
    category: "zalo-mini-app",
    title: "HRnavi",
    image: IMAGES.hrnavi,
    shortDescription:
      "TypeScript, ReactJS, Redux Toolkit, RTK Query, ZMP SDK, VITE, TAILWINDCSS, PHP",
    description:
      "Zalo Mini App built with React/TypeScript, ZMP SDK and external APIs.",
    role: "Fullstack Developer",
    responsibilities: [
      "Took primary responsibility for building the Mini App interface and configuring the ZMP SDK.",
      "Fully integrated external APIs.",
      "Handled dynamic data binding.",
      "Successfully managed the end-to-end functional workflows of the application.",
    ],
    previewUrl: "https://zalo.me/s/4219493405174168636",
  },
  {
    id: "bat-trach-lac-viet",
    category: "mobile-app",
    title: "Bát Trạch Lạc Việt",
    image: IMAGES.battrach,
    shortDescription: "TypeScript, React Native",
    description:
      "Android version of Bát Trạch Lạc Việt, migrated from the existing web codebase to React Native.",
    role: "Fullstack Developer",
    responsibilities: [
      "Utilized AI assistance to refactor the existing codebase and smoothly migrate the project into a mobile app for Android.",
      "Developed the application using React Native (TypeScript).",
      "Integrated comprehensive APIs to ensure Data synchronization, High performance and System stability.",
    ],
    previewUrl:
      "https://play.google.com/store/apps/details?id=com.lptech.battrach",
  },
];