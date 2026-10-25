export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  role: string;
  year: string;
  category: string;
  description: string;
  technologies: string[];
  featured: boolean;
  accentBg: string;
  image?: string;
  images?: string[];
  liveUrl?: string;
  repoUrl?: string;
  caseStudy?: {
    en: string[];
    id: string[];
  };
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  logo?: string;
  description: string;
  responsibilities: string[];
}

export interface AwardItem {
  id: string;
  title: string;
  issuer: string;
  type: "Certification" | "Award";
  year: string;
}

export interface FaqItem {
  id: string;
  number: string;
  question: string;
  answer: string;
}

export const PERSONAL_INFO = {
  name: "Muhammad Rifqi Setiawan",
  shortName: "Rifqi",
  handle: "@rifqistwn",
  title: "Data Engineer · Software Engineer · Data Analyst",
  tagline: "Turning complex data into actionable insights & engineering ideas into scalable digital solutions.",
  bio: "Turning complex data into strategic insight and engineering bold ideas into high-performance digital solutions. Experienced in building Medallion lakehouse pipelines, RESTful microservices, and AI-driven automation using Python, SQL, DuckDB, PostgreSQL, and FastAPI.",
  email: "rifqis232@gmail.com",
  status: "Online",
  socials: [
    { label: "LINKEDIN", url: "https://www.linkedin.com/in/rifqistwn/" },
    { label: "GITHUB", url: "https://github.com/Rifqi-Setiawan" },
    { label: "EMAIL", url: "mailto:rifqis232@gmail.com" }
  ]
};

export interface TechStackItem {
  name: string;
  icon: string;
}

export const TECH_STACK: TechStackItem[] = [
  { name: "React JS", icon: "/icons/tech/react.png" },
  { name: "Laravel", icon: "/icons/tech/laravel.png" },
  { name: "JavaScript", icon: "/icons/tech/javascript.svg" },
  { name: "Figma", icon: "/icons/tech/figma.png" },
  { name: "Next JS", icon: "/icons/tech/nextjs.svg" },
  { name: "Supabase", icon: "/icons/tech/supabase.png" },
  { name: "Node JS", icon: "/icons/tech/nodejs.svg" },
  { name: "My SQL", icon: "/icons/tech/mysql.png" },
  { name: "Cloudflare", icon: "/icons/tech/cloudflare.svg" },
  { name: "HTML", icon: "/icons/tech/html.png" },
  { name: "CSS", icon: "/icons/tech/css.svg" },
  { name: "Shadcn UI", icon: "/icons/tech/shadcn.png" },
  { name: "PHP", icon: "/icons/tech/php.png" },
  { name: "Python", icon: "/icons/tech/python.svg" },
  { name: "Java", icon: "/icons/tech/java.png" },
  { name: "Vercel", icon: "/icons/tech/vercel.png" },
  { name: "Typescript", icon: "/icons/tech/typescript.png" },
  { name: "Apps Script", icon: "/icons/tech/appsscript.png" },
  { name: "Framer", icon: "/icons/tech/framer.png" },
  { name: "Flask", icon: "/icons/tech/flask.png" },
  { name: "Google Colab", icon: "/icons/tech/googlecolab.svg" },
  { name: "Postman", icon: "/icons/tech/postman.png" },
  { name: "VS Code", icon: "/icons/tech/vscode.png" },
  { name: "Notion", icon: "/icons/tech/notion.png" },
  { name: "Trello", icon: "/icons/tech/trello.png" },
  { name: "Prisma", icon: "/icons/tech/prisma.png" },
  { name: "Tailwind CSS", icon: "/icons/tech/tailwindcss.png" },
  { name: "Git", icon: "/icons/tech/git.png" },
  { name: "Github", icon: "/icons/tech/github.png" },
  { name: "PostgreSQL", icon: "/icons/tech/postgresql.png" },
];

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: "proj-de-1",
    slug: "techhiring-data-lakehouse-intelligence",
    title: "TechHiring.id",
    role: "LEAD DATA ENGINEER & ARCHITECT",
    year: "2026",
    category: "Data Engineering & Lakehouse",
    description: "An end-to-end Medallion lakehouse and salary intelligence platform ingesting, standardizing, and modeling Indonesia tech hiring telemetry across 5 job portals (LinkedIn, Glints, Jobstreet, Indeed, Kalibrr) with DuckDB Star Schema, dbt-duckdb, 5-layer automated quality gates, and blue/green zero-downtime publishing.",
    technologies: ["DuckDB", "dbt", "Python", "FastAPI", "Next.js 15", "Docker"],
    featured: false,
    accentBg: "rgb(241, 245, 249)",
    image: "/projects/techhiring_mockup.webp",
    images: [
      "/projects/techhiring_mockup.webp",
      "/projects/techhiring_salary_benchmark.webp",
      "/projects/techhiring_tech_stack_trends.webp",
    ],
    liveUrl: "https://jobs.rifqisetiawan.my.id",
    repoUrl: "https://github.com/Rifqi-Setiawan/indonesia-tech-hiring-platform",
    caseStudy: {
      en: [
        "Architected an end-to-end Medallion Lakehouse (Bronze -> Silver -> Gold) processing 15,400+ raw observations and 14,600+ conformed tech postings across 5 Indonesian portals.",
        "Modeled analytical dimensional data marts using DuckDB and dbt-duckdb with sub-second P99 query latency (<25ms) and IEEE-754 loss-free temporal currency normalization.",
        "Engineered an automated 5-Layer Data Quality Framework (L1 schema, L2 nullability, L3 domain ranges, L4 referential integrity, L5 zero-contamination) with 55 pre-publication gate assertions.",
        "Implemented zero-downtime Blue/Green atomic symlink publishing with read-only release immutability (chmod 0444) and in-flight query refcounting.",
        "Built decoupled serving layer featuring a strict read-only FastAPI OLAP microservice and Next.js 15 production web dashboard with salary boxplot ladders and skill taxonomy matrix."
      ],
      id: [
        "Merancang arsitektur Medallion Lakehouse end-to-end (Bronze -> Silver -> Gold) yang memproses 15.400+ observasi mentah dan 14.600+ lowongan kerja IT terstandarisasi dari 5 portal Indonesia.",
        "Memodelkan data mart analitis skema bintang menggunakan DuckDB dan dbt-duckdb dengan latensi query P99 sub-detik (<25ms) serta normalisasi kurs mata uang temporal bebas kehilangan presisi.",
        "Merekayasa Framework Kualitas Data 5-Layer otomatis (L1 skema, L2 nullability, L3 rentang domain, L4 integritas referensial, L5 zero-contamination) dengan 55 asersi gate pra-publikasi.",
        "Menerapkan mekanisme Blue/Green atomic symlink publishing tanpa downtime dengan immutabilitas rilis read-only (chmod 0444) dan refcounting koneksi in-flight.",
        "Membangun lapisan penyajian terpisah mencakup microservice OLAP FastAPI read-only berkecepatan tinggi dan dashboard web Next.js 15 dengan visualisasi boxplot tangga gaji dan matriks keahlian."
      ]
    }
  },
  {
    id: "proj-de-2",
    slug: "national-food-inflation-lakehouse",
    title: "National Food Lakehouse",
    role: "LEAD DATA ENGINEER & ARCHITECT",
    year: "2026",
    category: "Data Engineering & Lakehouse",
    description: "An end-to-end Medallion Lakehouse and macro inflation early-warning platform ingesting PIHPS Bank Indonesia and market telemetry across 38 provinces with DuckDB Star Schema, dbt-core, 5-layer automated quality gates (55 assertions), and Snowflake Cloud DW sync, outperforming official BPS monthly inflation reporting latency by 3 weeks.",
    technologies: ["DuckDB", "dbt", "Python", "FastAPI", "Snowflake", "Docker"],
    featured: false,
    accentBg: "rgb(240, 249, 255)",
    image: "/projects/food_inflation_mockup.webp",
    images: [
      "/projects/food_inflation_mockup.webp",
      "/projects/food_inflation_analytics.webp",
      "/projects/food_inflation_simulation.webp",
    ],
    liveUrl: "https://food.rifqisetiawan.my.id",
    repoUrl: "https://github.com/Rifqi-Setiawan/national-food-lakehouse",
    caseStudy: {
      en: [
        "Architected an end-to-end Medallion Lakehouse (Bronze ZSTD Parquet -> Silver SCD Type 2 -> Gold Kimball Star Schema) ingesting 418 daily commodity observables across 38 Indonesian provinces.",
        "Bypassed official BPS monthly inflation reporting latency by 3 weeks, delivering daily nowcasting signals, Regional Price Disparity Index (RPDI), and provincial UMR purchasing power deficit analysis.",
        "Engineered an automated 5-Layer Data Quality Gate (L1 schema invariance, L2 nullability, L3 price range bounds, L4 referential integrity, L5 volatility Z-scores) with automated Dead-Letter Queue quarantine on >30% spikes.",
        "Implemented a hybrid serving architecture: high-concurrency read-only FastAPI microservice backed by DuckDB connection pooling (<28ms P99 latency) plus automated external staging to Snowflake Cloud Data Warehouse (OLZKRKR-WM24562).",
        "Developed a production Next.js decision intelligence dashboard featuring an interactive 38-province SVG choropleth heatmap, 40 real-time supply bottleneck alerts, and Power BI semantic modeling assets (.pbip with 7 DAX measures)."
      ],
      id: [
        "Merancang arsitektur Medallion Lakehouse end-to-end (Bronze ZSTD Parquet -> Silver SCD Type 2 -> Gold Skema Bintang Kimball) yang memproses 418 observasi komoditas harian di 38 provinsi Indonesia.",
        "Memangkas jeda pelaporan inflasi bulanan resmi BPS hingga 3 minggu lebih awal, menghasilkan sinyal nowcasting harian, Indeks Disparitas Harga Regional (RPDI), dan analisis defisit daya beli upah minimum (UMR).",
        "Merekayasa Framework Kualitas Data 5-Layer otomatis (L1 invariansi skema, L2 nullability, L3 batas wajar harga, L4 integritas referensial, L5 volatilitas Z-score) dengan karantina Dead-Letter Queue otomatis pada lonjakan >30%.",
        "Menerapkan arsitektur penyajian hybrid: microservice FastAPI read-only berlatensi rendah didukung pool koneksi DuckDB (P99 < 28ms) serta replikasi stage eksternal otomatis ke Snowflake Cloud Data Warehouse.",
        "Membangun dashboard pengambil keputusan interaktif berbasis Next.js dengan peta koroplet 38 provinsi, feed 40 peringatan dini pasokan, dan aset model semantik Power BI (.pbip dengan 7 ukuran DAX)."
      ]
    }
  },
  {
    id: "proj-1",
    slug: "wellmom-maternal-health",
    title: "WellMom",
    role: "FULL-STACK DEVELOPER & AI CHATBOT",
    year: "2026",
    category: "Full-Stack & AI Engineering",
    description: "An early-risk screening system for pregnant women in Hamparan Pugu Village, Kerinci, Jambi. Combines wearable vital-sign monitoring, an AI-assisted mobile application, and a centralized web dashboard connecting maternal health data with local Puskesmas.",
    technologies: ["Flutter", "FastAPI", "Next.js", "Node.js", "PostgreSQL", "Docker"],
    featured: true,
    accentBg: "rgb(245, 248, 253)",
    image: "/projects/wellmom_ecosystem_mockup.webp",
    images: [
      "/projects/wellmom_ecosystem_mockup.webp",
      "/projects/wellmom_field_implementation.webp",
    ],
    caseStudy: {
      en: [
        "Architected an end-to-end maternal health screening platform connecting wearable vital-sign hardware with a cross-platform mobile app and hospital dashboard.",
        "Facilitated remote vital-sign tracking and proactive risk stratification for pregnant mothers facing transportation barriers in Kerinci, Jambi.",
        "Engineered real-time data ingestion and alert synchronization pipelines between patient field apps and Puskesmas health workers.",
        "Integrated AI chatbot assistant for automated triage consultation, maternal guidance, and immediate emergency notification routing.",
        "Developed using Flutter for mobile, Next.js for central clinical dashboard, and high-performance FastAPI/PostgreSQL containerized on Docker."
      ],
      id: [
        "Merancang platform penapisan kesehatan ibu hamil end-to-end yang menghubungkan perangkat monitor wearable dengan aplikasi mobile dan dashboard rumah sakit.",
        "Memfasilitasi pemantauan tanda vital jarak jauh dan penapisan risiko proaktif bagi ibu hamil dengan kendala akses transportasi di Kerinci, Jambi.",
        "Merekayasa pipeline sinkronisasi data real-time dan notifikasi darurat antara aplikasi pasien di lapangan dan tenaga medis Puskesmas.",
        "Mengintegrasikan asisten chatbot AI untuk konsultasi triase otomatis, panduan kehamilan, dan perutean peringatan darurat seketika.",
        "Dikembangkan menggunakan Flutter untuk mobile, Next.js untuk dashboard klinis Puskesmas, serta backend FastAPI dan PostgreSQL di atas Docker."
      ]
    }
  },
  {
    id: "proj-2",
    slug: "smokeguard-gas-station-safety",
    title: "SmokeGuard",
    role: "SOFTWARE & COMPUTER VISION DEVELOPER",
    year: "2025",
    category: "Computer Vision & Mobile",
    description: "A real-time smoking detection system designed to improve safety monitoring at gas stations. Uses camera streams and a YOLOv8 computer vision model to identify smoking activity, compute confidence scores, and automatically dispatch safety alerts.",
    technologies: ["Flutter", "Python", "YOLOv8", "Flask", "OpenCV", "REST API"],
    featured: true,
    accentBg: "rgb(240, 244, 248)",
    image: "/projects/smokeguard_mockup.webp",
    caseStudy: {
      en: [
        "Trained and fine-tuned a custom YOLOv8 computer vision model optimized for rapid detection of cigarettes, smoke plumes, and open flames.",
        "Engineered low-latency video streaming and frame-by-frame inference pipelines using OpenCV and lightweight Python Flask microservices.",
        "Integrated cross-platform Flutter mobile client providing real-time alert pushes, detection bounding boxes, and confidence score telemetry.",
        "Eliminated exclusive reliance on manual supervisory personnel, reducing fire hazard detection latency at gas station pumps to sub-second speeds."
      ],
      id: [
        "Melatih dan menyempurnakan model computer vision YOLOv8 khusus yang dioptimalkan untuk deteksi cepat rokok, asap, dan nyala api di area SPBU.",
        "Merekayasa pipeline streaming video berlatensi rendah dan inferensi per-frame menggunakan OpenCV dan microservice Python Flask yang ringkas.",
        "Mengintegrasikan aplikasi mobile Flutter lintas platform yang mengirimkan notifikasi darurat real-time, kotak deteksi visual, dan skor keyakinan.",
        "Mengeliminasi ketergantungan penuh pada pengawasan mata manual, memangkas latensi deteksi potensi bahaya kebakaran hingga di bawah satu detik."
      ]
    }
  },
  {
    id: "proj-3",
    slug: "tel-u-cup-sports-platform",
    title: "Tel-U Cup",
    role: "BACKEND DEVELOPER & AI ENGINEER",
    year: "2025",
    category: "Backend & AI Engineering",
    description: "Integrated digital sports tournament management platform for Telkom University. Centralizes participant registration, tournament brackets, field verification, real-time match telemetry, and AI-assisted safety risk assessment.",
    technologies: ["Node.js", "FastAPI", "PostgreSQL", "REST API", "Docker", "AI Assistant"],
    featured: true,
    accentBg: "rgb(240, 244, 248)",
    image: "/projects/telucup_mockup.webp",
    caseStudy: {
      en: [
        "Digitized end-to-end university tournament operations from student athlete registration and bracket elimination logic to field verification.",
        "Engineered robust high-concurrency Node.js and FastAPI REST services backed by PostgreSQL for instant score updates and match telemetry.",
        "Introduced an AI-assisted smart tournament assistant capable of answering schedule queries, bracket standings, and participant guidelines.",
        "Streamlined event coordination across dozens of athletic teams while creating transparent, tamper-proof match audit logs."
      ],
      id: [
        "Mendigitalisasi operasional turnamen kampus secara menyeluruh dari registrasi atlet, logika bagan eliminasi, hingga verifikasi kehadiran di lapangan.",
        "Merekayasa REST service berkinerja tinggi berbasis Node.js dan FastAPI dengan PostgreSQL untuk pembaruan skor instan dan telemetri tanding.",
        "Mengembangkan asisten turnamen cerdas berbasis AI yang melayani tanya-jawab jadwal, klasemen bagan, dan regulasi pertandingan secara otomatis.",
        "Mempermudah koordinasi pertandingan puluhan tim cabang olahraga sekaligus menciptakan riwayat audit skor yang transparan dan akurat."
      ]
    }
  },
  {
    id: "proj-4",
    slug: "agentic-ai-adaptive-knowledge-acquisition",
    title: "Agentic AI for Adaptive Knowledge Acquisition",
    role: "AGENTIC AI & DATA PIPELINE ENGINEER",
    year: "2025",
    category: "Backend & Agentic AI",
    description: "An AI-powered agentic data processing system designed to transform heterogeneous and unstructured Excel datasets into standardized agricultural knowledge management formats with automated schema matching and provenance.",
    technologies: ["Python", "FastAPI", "DuckDB", "PostgreSQL", "Agentic AI", "Excel Engine"],
    featured: true,
    accentBg: "rgb(241, 245, 250)",
    image: "/projects/cabai_kms_mockup.webp",
    caseStudy: {
      en: [
        "Architected an autonomous agentic workflow combining spreadsheet structural parsing, semantic schema alignment, and automated quality assertions.",
        "Standardized messy, inconsistent agricultural Excel files into unified, queryable DuckDB and PostgreSQL database schemas.",
        "Implemented multimodal AI validation rules and automated anomaly quarantine, cutting manual data-cleaning labor by over 90%.",
        "Maintained complete audit trails and temporal provenance across historical agricultural pricing, commodity volumes, and supply records."
      ],
      id: [
        "Merancang alur kerja agen otonom yang menggabungkan penguraian struktur spreadsheet, penyelarasan skema semantik, dan pengujian kualitas otomatis.",
        "Menstandarisasi berkas Excel pertanian yang berantakan dan tidak konsisten menjadi skema basis data DuckDB dan PostgreSQL yang terpadu.",
        "Menerapkan aturan validasi AI multimodal dan karantina anomali otomatis, memangkas beban kerja pembersihan data manual lebih dari 90%.",
        "Mempertahankan rekam jejak audit komprehensif dan silsilah data temporal pada data historis harga pangan dan volume pasokan komoditas."
      ]
    }
  },
  {
    id: "proj-partpilot",
    slug: "partpilot",
    title: "PartPilot",
    role: "BACKEND & DATA LAYER CONTRIBUTOR",
    year: "2026",
    category: "Full-Stack & AI Engineering",
    description: "A collaborative spare-parts sourcing prototype built for ITB Agentic AI Hackathon 2026 with web UI by Hilmi Musyafa. Implements backend decision support for five-warehouse inventory checks, vendor simulation, and deterministic recovery costs.",
    technologies: ["Python", "FastAPI", "PostgreSQL", "Next.js (integration)", "WhatsApp"],
    featured: false,
    accentBg: "rgb(240, 249, 245)",
    image: "/projects/partpilot-flow-id.png",
    images: [
      "/projects/partpilot-flow-id.png",
      "/projects/partpilot-legend-id.png"
    ],
    repoUrl: "https://github.com/Rifqi-Setiawan/partpilot",
    caseStudy: {
      en: [
        "Contributed backend and data engineering to a team hackathon prototype (ITB Agentic AI Hackathon 2026), integrating backend services with the web UI built by Hilmi Musyafa.",
        "Designed the PostgreSQL schema, bearing knowledge bundle, warehouse naming rules, and description-based matching for spare-part identification.",
        "Implemented five-warehouse demo inventory checks, live vendor comparison with one-round negotiation, and optional WhatsApp sourcing with QR session restore.",
        "Modeled deterministic recovery-cost calculations and approved demo purchase-order PDFs, using synthetic data and a vendor simulator without production or financial transactions."
      ],
      id: [
        "Berkontribusi pada backend dan lapisan data dalam proyek prototipe tim ITB Agentic AI Hackathon 2026, mengintegrasikan layanan backend dengan web UI yang dibangun oleh Hilmi Musyafa.",
        "Merancang skema PostgreSQL, pustaka pengetahuan bearing, aturan penamaan gudang, serta pencocokan suku cadang berbasis deskripsi.",
        "Membangun alur demo inventaris lima gudang, komparasi vendor dengan negosiasi satu putaran, serta pencarian vendor via simulator dan WhatsApp opsional berbasis sesi QR.",
        "Memodelkan kalkulasi biaya pemulihan deterministik dan pembuatan demo PDF purchase order (PO), berbasis data sintetis tanpa transaksi keuangan atau penggunaan produksi riil."
      ]
    }
  }
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "exp-1",
    role: "Quality Assurance Intern",
    company: "PT XLSMART Telecom Sejahtera Tbk",
    period: "Jun 2026 – Present",
    logo: "/icons/exp/xlsmart.png",
    description: "Worked in an API and microservices environment supporting system integration testing for REST-based services across 10+ core production services.",
    responsibilities: [
      "Automated and maintained 80+ API test scenarios across 15+ REST API endpoints using Katalon Studio and Groovy.",
      "Implemented test flows covering authentication token generation, REST requests, HTTP status validation, database verification, and negative testing.",
      "Executed 100+ functional, regression, integration, and negative test scenarios across 10+ services, helping reduce repetitive manual regression steps and improve test coverage.",
      "Key Production Metrics: 15+ API Endpoints · 100+ Test Scenarios · 80+ Automated Scenarios · 10+ Microservices."
    ]
  },
  {
    id: "exp-2",
    role: "Mobile Developer Intern",
    company: "Humic Engineering",
    period: "Aug 2025 – Dec 2025",
    logo: "/icons/exp/humic.png",
    description: "Developed TumbuhKita, a Flutter mobile application designed for community health centers and mothers to support child growth monitoring.",
    responsibilities: [
      "Implemented mobile application features including authentication, form validation, local storage, and GetX-based reactive state management.",
      "Integrated REST APIs and managed data synchronization between the Flutter client application and remote backend services.",
      "Collaborated with backend, frontend web, and UI/UX team members to deliver a completed mobile application using a structured Screens–Controllers–Services–Models architecture."
    ]
  }
];

export const AWARDS: AwardItem[] = [
  { id: "a-1", title: "1st Place - Innovillage 2025 (Social Tech Innovation)", issuer: "Innovillage / Telkom Indonesia", type: "Award", year: "2025" },
  { id: "a-2", title: "1st Place – ADIKARA Innovation Division", issuer: "ADIKARA National Competition", type: "Award", year: "2025" },
  { id: "a-3", title: "1st Place in Digiwar #1 Computer Vision", issuer: "Digiwar Hackathon", type: "Award", year: "2025" },
  { id: "c-1", title: "Associate Data Scientist", issuer: "Badan Nasional Sertifikasi Profesi (BNSP)", type: "Certification", year: "2026" },
  { id: "c-2", title: "Associate Data Engineer in SQL", issuer: "DataCamp", type: "Certification", year: "2026" },
  { id: "c-3", title: "Data Analyst Associate", issuer: "DataCamp", type: "Certification", year: "2026" },
  { id: "c-4", title: "Data Science", issuer: "Digital Skola", type: "Certification", year: "2026" },
];

export const FAQS: FaqItem[] = [
  {
    id: "faq-1",
    number: "01",
    question: "What services and domains do you focus on?",
    answer: "I specialize in Full-Stack Development (Next.js, FastAPI, Node.js), Mobile Engineering with Flutter, Agentic AI & Data Lakehouse systems, and Automated API Testing."
  },
  {
    id: "faq-2",
    number: "02",
    question: "How do you approach software reliability and testing?",
    answer: "I integrate test-driven principles across every layer: automated API scenarios with Katalon Studio, unit tests for business logic, contract schema assertions, and CI/CD pipelines."
  },
  {
    id: "faq-3",
    number: "03",
    question: "Are you open to full-time roles or engineering collaborations?",
    answer: "Yes, I am actively open to discussing full-time opportunities, high-impact engineering internships, and research collaborations."
  }
];

export const WORK_PROCESS = [
  {
    step: "01",
    title: "Discovery & Problem Definition",
    desc: "Analyzing user pain points, system bottlenecks, and technical constraints to establish measurable architectural goals."
  },
  {
    step: "02",
    title: "Architecture & Data Modeling",
    desc: "Designing scalable schemas, API contracts, entity relationships, and choosing the optimal technology stack."
  },
  {
    step: "03",
    title: "Implementation & Integration",
    desc: "Engineering clean, modular code across frontend, mobile, and backend microservices with rigorous type safety."
  },
  {
    step: "04",
    title: "Automated Testing & Delivery",
    desc: "Writing comprehensive automated test suites, verifying edge cases, and deploying to cloud infrastructure with zero downtime."
  }
];
