import { Experience } from "@/types";

export const experiences: Experience[] = [
  {
    id: "lp-tech",
    company: "LP TECHNOLOGY ELECTRONIC COMMERCE COMPANY LIMITED",
    period: "08/2024 - 08/2026",
    position: "FULL-STACK DEVELOPER",
    responsibilityGroups: [
      {
        title: "Project Planning & Collaboration",
        items: [
          "Collaborated closely with clients and cross-functional teams (Design, Business Analysis) to gather, clarify, and translate business requirements into technical specifications.",
          "Evaluated UI/UX design feasibility prior to implementation to ensure optimal usability and technical alignment.",
          "Conducted task breakdown, effort estimation, and timeline management to ensure on-time project delivery.",
          "Authored technical documentation and delivered user guides with client handover sessions to ensure smooth product adoption.",
        ],
      },
      {
        title: "Web Development",
        items: [],
        subGroups: [
          {
            title: "Frontend",
            items: [
              "Developed responsive, cross-browser web interfaces using HTML5, CSS3/SASS, Bootstrap, JavaScript, and jQuery.",
              "Implemented and customized Twig templates to seamlessly integrate frontend views with backend data models.",
              "Built semantic, SEO-friendly HTML structures and applied technical SEO best practices, including structured data markup.",
              "Optimized web performance, Core Web Vitals, and Google Lighthouse scores through asset optimization and lazy loading.",
            ],
          },
          {
            title: "Backend",
            items: [
              "Maintained and enhanced existing backend services to support evolving product requirements.",
              "Extended database schemas, data models, and core business logic.",
              "Implemented new backend features and modules using PHP and the proprietary LPTech Framework.",
            ],
          },
        ],
      },
      {
        title: "Zalo Mini App Development",
        items: [],
        subGroups: [
          {
            title: "Frontend",
            items: [
              "Built and deployed Zalo Mini App solutions using the ZMP SDK, React, and TypeScript.",
              "Utilized Tailwind CSS to construct modular, responsive UI components.",
              "Developed frontend views and integrated asynchronous backend data flows.",
            ],
          },
          {
            title: "State & Data Management",
            items: [
              "Architected centralized state management and optimized API caching and request performance using Redux Toolkit and RTK Query.",
            ],
          },
          {
            title: "Backend API",
            items: [
              "Designed and implemented RESTful APIs in PHP (LPTech Framework) for reliable data synchronization with Mini App clients.",
            ],
          },
        ],
      },
      {
        title: "Mobile App Development",
        items: [],
        subGroups: [
          {
            title: "Frontend",
            items: [
              "Developed and maintained Android mobile applications using React Native and TypeScript.",
              "Delivered new product features, refactored legacy modules, and migrated existing web codebases to mobile.",
              "Ensured application stability, smooth rendering performance, and scalable component architecture.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "hoang-nguyen",
    company: "HOANG NGUYEN TECHNOLOGY COMPANY",
    period: "02/2023 - 04/2023",
    position: "IT INTERN",
    responsibilityGroups: [
      {
        title: "Responsibilities",
        items: [
          "Operated and maintained e-commerce websites, including updating product catalog content and managing order fulfillment statuses.",
          "Monitored and tested Smart Home devices and surveillance camera systems to verify operational reliability.",
          "Inspected hardware conditions and processed warranty claims and technical support procedures for consumer technology products.",
          "Consulted and assisted customers with product onboarding, troubleshooting, and issue resolution.",
          "Coordinated with internal teams to diagnose technical issues, fulfill customer requests, and uphold service quality standards.",
        ],
      },
    ],
  },
];
