export interface ServiceProcess {
  step: string;
  description: string;
}

export interface ServiceFeature {
  title: string;
  description: string;
}

export type ServiceCategoryId =
  | 'all'
  | 'ecom-operations'
  | 'marketplace-growth'
  | 'digital-products'
  | 'ai-solutions'
  | 'brand-identity'
  | 'product-visuals'
  | 'campaigns'
  | 'content-systems';

export interface ServiceCategory {
  id: ServiceCategoryId;
  label: string;
}

export interface Service {
  id: string;
  slug: string;
  title: string;
  category: Exclude<ServiceCategoryId, 'all'>;
  shortDescription: string;
  fullDescription: string;
  badge: string;
  iconName: string;
  icon: string;
  timeline: string;
  deliverables: string[];
  technologies: string[];
  priceRange: string;
  process: ServiceProcess[];
  problemStatement: string;
  features: ServiceFeature[];
  featured: boolean;
  order: number;
}

export const serviceCategories: ServiceCategory[] = [
  { id: 'all', label: 'All Services (16)' },
  { id: 'ecom-operations', label: 'E-Com Operations & Logistics' },
  { id: 'marketplace-growth', label: 'Marketplace Growth' },
  { id: 'digital-products', label: 'Digital Products' },
  { id: 'ai-solutions', label: 'AI & Chatbots' },
  { id: 'brand-identity', label: 'Brand Identity' },
  { id: 'product-visuals', label: 'Product Visuals' },
  { id: 'campaigns', label: 'Campaigns' },
  { id: 'content-systems', label: 'Content Systems' }
];

export const services: Service[] = [
  {
    id: 'web-development',
    slug: 'web-development',
    title: 'Website Development',
    category: 'digital-products',
    shortDescription:
      'High-performance, bespoke web platforms engineered for lightning speed, modern conversions, and brand elevation.',
    fullDescription:
      'Vuronix designs and develops custom digital storefronts and web experiences that merge architectural precision with tactile, conversion-ready branding. Built on modern stacks like Vite, React, Next.js, and Node.js with responsive layouts, accessible UI, and peak performance.',
    badge: 'Core Service',
    iconName: 'Globe',
    icon: '🌐',
    timeline: '2-6 weeks',
    deliverables: [
      'Responsive multi-device layout (Mobile, Tablet, Desktop)',
      'Custom animations and interactive 3D visualizers',
      'SEO-friendly semantic HTML5 structure',
      'Admin CMS and analytics integration',
      'High-speed hosting & SSL configuration'
    ],
    technologies: ['React', 'Vite', 'Tailwind CSS', 'Node.js', 'Next.js', 'REST API'],
    priceRange: 'Call us for custom quote',
    process: [
      { step: 'Discovery & Architecture', description: 'Aligning business goals, conversion flows, and technical stack.' },
      { step: 'UI/UX Prototyping', description: 'Designing high-fidelity interfaces and interactive motion cues.' },
      { step: 'Full-Stack Engineering', description: 'Writing clean, fast, SEO-ready React, Next.js, and API code.' },
      { step: 'QA & Launch', description: 'Cross-device performance audits, SSL setup, and production deployment.' }
    ],
    problemStatement:
      'Generic templates slow down conversions and blend into competitors. Modern brands need fast, custom-engineered web platforms built to convert.',
    features: [
      { title: 'Modern Tech Stack', description: 'Vite, React, Tailwind CSS, Next.js, and Node microservices for blazing performance.' },
      { title: 'Conversion Focused', description: 'Built to turn casual visitors into loyal inquiries and transactions.' },
      { title: 'Complete Ownership', description: 'Clean documented codebase with zero platform vendor lock-in.' }
    ],
    featured: true,
    order: 1
  },
  {
    id: 'app-development',
    slug: 'app-development',
    title: 'Mobile App Development',
    category: 'digital-products',
    shortDescription:
      'Cross-platform native iOS & Android applications tailored for sleek user workflows and offline reliability.',
    fullDescription:
      'We build intuitive, fluid mobile applications that bring your business directly into your customers’ pockets. From concept to App Store and Google Play deployment, our mobile engineering ensures smooth gestures, low latency, and secure backend synchronization.',
    badge: 'Popular',
    iconName: 'Smartphone',
    icon: '📱',
    timeline: '4-8 weeks',
    deliverables: [
      'Production-ready iOS & Android application binaries',
      'Figma wireframes and high-fidelity interaction prototypes',
      'Store listing setup (Apple App Store & Google Play)',
      'Push notification & authentication architecture',
      'Source code repository and documentation'
    ],
    technologies: ['React Native', 'Flutter', 'Firebase', 'Node.js', 'Redux', 'Expo'],
    priceRange: 'Call us for custom quote',
    process: [
      { step: 'User Flow Mapping', description: 'Mapping mobile journeys, offline states, and core features.' },
      { step: 'Interactive Prototypes', description: 'Crafting tactile mobile UI/UX screens and gesture flows.' },
      { step: 'Cross-Platform Build', description: 'Engineering shared iOS/Android builds with secure API sync.' },
      { step: 'Store Publishing', description: 'Handling Play Store & App Store compliance, release, and monitoring.' }
    ],
    problemStatement:
      'Fragmented or sluggish mobile experiences drive user churn. Businesses need fluid native-feel apps across both iOS and Android without doubling costs.',
    features: [
      { title: 'Single Codebase Agility', description: 'Cost-effective multi-platform delivery with React Native and Flutter.' },
      { title: 'Offline-First Sync', description: 'Ensures users can interact seamlessly even in poor network zones.' }
    ],
    featured: true,
    order: 2
  },
  {
    id: 'ai-integration',
    slug: 'ai-integration',
    title: 'AI Integration & Automation',
    category: 'ai-solutions',
    shortDescription:
      'Connect cutting-edge Large Language Models and intelligent workflow pipelines directly into your operational stack.',
    fullDescription:
      'Supercharge your daily operations with custom AI integrations. From semantic document processing and automatic catalog tag generation to predictive recommendations and customized internal knowledge agents, Vuronix makes AI practical, measurable, and reliable.',
    badge: 'Next-Gen',
    iconName: 'Cpu',
    icon: '🤖',
    timeline: '3-6 weeks',
    deliverables: [
      'Custom LLM API orchestration (OpenAI, Gemini, Claude)',
      'Automated background data pipeline workflows',
      'Intelligent document summarization & extraction',
      'AI-assisted customer insight dashboard',
      'Privacy-first security & token cost optimization'
    ],
    technologies: ['OpenAI', 'Gemini API', 'LangChain', 'Python', 'Vector DB', 'FastAPI'],
    priceRange: 'Call us for custom quote',
    process: [
      { step: 'Workflow Audit', description: 'Identifying repetitive manual bottlenecks with the highest ROI.' },
      { step: 'RAG & Model Design', description: 'Selecting LLMs, vector indexes, and guardrail architectures.' },
      { step: 'API & Pipeline Build', description: 'Connecting FastAPI/Node services with CRMs, catalogs, and docs.' },
      { step: 'Evaluation & Scaling', description: 'Latency tuning, accuracy testing, and secure cloud deployment.' }
    ],
    problemStatement:
      'Off-the-shelf AI tools do not understand your private data or operational stack. Custom integrations turn manual hours into automated seconds.',
    features: [
      { title: 'Practical ROI', description: 'We prioritize tangible time-savings and automation over flashy gimmicks.' },
      { title: 'Secure & Private', description: 'Zero data leakage; safe API gateway enforcement.' }
    ],
    featured: true,
    order: 3
  },
  {
    id: 'chatbot-solutions',
    slug: 'chatbot-solutions',
    title: 'Intelligent Chatbot Solutions',
    category: 'ai-solutions',
    shortDescription:
      '24/7 autonomous customer care, lead qualification, and WhatsApp / Web conversational assistants.',
    fullDescription:
      'Never lose another midnight lead or support ticket. Vuronix builds conversational AI assistants that understand bilingual vernaculars, answer complex business questions accurately, book appointments, and hand off smoothly to human operators when needed.',
    badge: 'High Conversion',
    iconName: 'MessageSquareCode',
    icon: '💬',
    timeline: '2-4 weeks',
    deliverables: [
      'Omnichannel chatbot (Web, WhatsApp Business, Instagram DM)',
      'Contextual FAQ database training and dynamic retrieval',
      'Lead capture routing straight to CRM / Email / WhatsApp',
      'Multi-language conversational support (Hindi, English, Hinglish)',
      'Live chat agent fallback and control dashboard'
    ],
    technologies: ['WhatsApp Cloud API', 'WebSockets', 'NLP', 'Node.js', 'React'],
    priceRange: 'Call us for custom quote',
    process: [
      { step: 'Persona & Intent Design', description: 'Defining brand tone, qualification paths, and escalation triggers.' },
      { step: 'Knowledge Indexing', description: 'Indexing product catalogs, FAQs, and policies for accurate answers.' },
      { step: 'Channel Integration', description: 'Deploying across Website, WhatsApp Business API, and CRM hooks.' },
      { step: 'Tuning & Live Handoff', description: 'Testing Hinglish/English queries and monitoring conversion metrics.' }
    ],
    problemStatement:
      'Slow manual replies cost high-intent leads. Businesses need instant 24/7 conversational agents that qualify buyers and book appointments automatically.',
    features: [
      { title: 'Natural Vernacular', description: 'Fluid comprehension of conversational nuances, Hindi, and English.' },
      { title: 'Instant Action Triggers', description: 'Schedules calls, takes orders, and captures verified contact details.' }
    ],
    featured: true,
    order: 4
  },
  {
    id: 'seo-search-growth',
    slug: 'seo-search-growth',
    title: 'SEO & Search Growth',
    category: 'digital-products',
    shortDescription:
      'Technical SEO audits, high-intent keyword positioning, and organic rank momentum that drives lasting revenue.',
    fullDescription:
      'Climb Google ranks and capture high-intent buyers organically. We address Core Web Vitals, semantic schema markups, backlink profiles, competitive keyword mapping, and local Google My Business signals for maximum visibility.',
    badge: 'Growth Engine',
    iconName: 'TrendingUp',
    icon: '📈',
    timeline: 'Monthly retainer',
    deliverables: [
      'Comprehensive 40+ point technical SEO audit & fix report',
      'Competitor keyword gap analysis & target search roadmap',
      'On-page metadata, schema markup, and speed optimization',
      'Local SEO setup (Google Business Profile & local citations)',
      'Monthly rank tracking and traffic analytics reports'
    ],
    technologies: ['Google Search Console', 'Ahrefs', 'Schema.org', 'Lighthouse', 'Vite SSR'],
    priceRange: 'Call us for custom quote',
    process: [
      { step: 'Technical Audit', description: 'Inspecting crawlability, Core Web Vitals, and indexing health.' },
      { step: 'Keyword & Intent Map', description: 'Targeting high-converting buyer queries and local search terms.' },
      { step: 'On-Page & Schema', description: 'Optimizing content structure, metadata, and rich snippets.' },
      { step: 'Authority & Reporting', description: 'Building quality citations and tracking monthly rank growth.' }
    ],
    problemStatement:
      'A great website without search visibility leaves organic revenue on the table. Technical precision and search intent alignment unlock compounding traffic.',
    features: [
      { title: 'Core Web Vitals Perfection', description: 'Sub-second loads to ensure both Google crawler approval and user delight.' },
      { title: 'Intent Matching', description: 'Targets searchers who are actively ready to purchase your services.' }
    ],
    featured: false,
    order: 5
  },
  {
    id: 'brand-identity',
    slug: 'brand-identity',
    title: 'Brand Identity & Logo Systems',
    category: 'brand-identity',
    shortDescription:
      'Memorable brand marks, complete identity kits, business cards, letterheads, and digital ID cards that leave an impression.',
    fullDescription:
      'Your brand is the soul of your business. Vuronix crafts memorable visual identities that blend dimensional depth, cohesive color architecture, and typographic elegance—from initial sketch concepts to complete vector master kits.',
    badge: '5 Vector Logos Deliverable',
    iconName: 'Sparkles',
    icon: '✨',
    timeline: '1-3 weeks',
    deliverables: [
      'Deliverable: 5 custom vector logos in professional PDF format',
      'Complete brand identity kit with typography & color standards',
      'Print-ready premium business card designs',
      'Official corporate letterhead templates',
      'Digital employee & executive ID cards'
    ],
    technologies: ['Adobe Illustrator', 'Figma', 'Vector Math', 'PDF/X-4', 'CMYK Specs'],
    priceRange: 'Call us for custom quote',
    process: [
      { step: 'Brand Positioning', description: 'Defining personality, visual cues, and category differentiation.' },
      { step: '5 Vector Concepts', description: 'Exploring distinct monogram, wordmark, and emblem directions.' },
      { step: 'Identity System', description: 'Finalizing typography, palette hierarchy, and usage guidelines.' },
      { step: 'Print & Digital Kit', description: 'Delivering CMYK print-ready files, letterheads, and vector PDFs.' }
    ],
    problemStatement:
      'Inconsistent visuals weaken customer trust at first glance. A cohesive identity kit makes every touchpoint look established and unmistakable.',
    features: [
      { title: 'Complete Identity Kit', description: 'Cohesive design language across social, digital, and physical paper touchpoints.' },
      { title: '5 Custom Logo Concepts', description: 'Versatile vector options with distinct thematic directions.' }
    ],
    featured: true,
    order: 6
  },
  {
    id: 'marketplace-growth',
    slug: 'marketplace-growth',
    title: 'Marketplace Growth (Catalog to Checkout)',
    category: 'marketplace-growth',
    shortDescription:
      'End-to-end catalog management and product listing support optimized for Amazon, Meesho, and Flipkart.',
    fullDescription:
      'Turn marketplace traffic into consistent checkouts. We handle complete catalog creation, high-converting product titles, keyword-rich bullet points, backend search terms, A+ content layouts, and pricing strategy across leading e-commerce marketplaces.',
    badge: 'E-Commerce Power',
    iconName: 'ShoppingBag',
    icon: '🛍️',
    timeline: 'Ongoing / Retainer',
    deliverables: [
      'End-to-end catalog management & batch product listing setup',
      'Optimized listing copy for Amazon, Meesho, and Flipkart',
      'A+ Content (EBC) banner layouts and brand store design',
      'Marketplace keyword indexing & category node mapping',
      'Inventory sync guidance & buy-box optimization'
    ],
    technologies: ['Amazon Seller Central', 'Flipkart Seller Hub', 'Meesho Supplier Panel', 'Excel Batch', 'A+ Builder'],
    priceRange: 'Call us for custom quote',
    process: [
      { step: 'Catalog Audit', description: 'Reviewing existing SKUs, category nodes, and buy-box health.' },
      { step: 'Keyword & Copy', description: 'Crafting search-indexed titles, bullet points, and backend tags.' },
      { step: 'A+ & Brand Store', description: 'Designing conversion-focused comparison tables and visual banners.' },
      { step: 'Checkout Optimization', description: 'Tuning pricing parity, promos, and listing velocity.' }
    ],
    problemStatement:
      'Poorly indexed listings and weak visuals bury great products on marketplaces. Structured catalog optimization converts impressions into daily orders.',
    features: [
      { title: 'Multi-Marketplace Reach', description: 'Structured workflows across Amazon India, Flipkart, and Meesho.' },
      { title: 'Catalog to Checkout', description: 'Holistic funnel focus from first search impression to final confirmed order.' }
    ],
    featured: true,
    order: 7
  },
  {
    id: 'product-visuals',
    slug: 'product-visuals',
    title: 'Product Visuals & Retouching',
    category: 'product-visuals',
    shortDescription:
      'Background removal, clean cut-outs, color correction, high-resolution upscaling, lifestyle visuals, and packaging specs.',
    fullDescription:
      'High-converting e-commerce starts with visuals that inspire trust. Vuronix provides studio-grade background removal, ultra-clean shadow generation, precise color matching, sharp callout infographics, and lifestyle renders that showcase products in real-world environments.',
    badge: 'Studio Precision',
    iconName: 'Image',
    icon: '📸',
    timeline: '3-7 days',
    deliverables: [
      'Clean background removal & crisp edge cut-outs',
      'High-resolution upscaling and detail retouching',
      'Feature callout infographics and dimension breakdown cards',
      'Lifestyle contextual visuals showing product in use',
      'Packaging specification mockups and 3D preview wraps'
    ],
    technologies: ['Photoshop', 'Lightroom', 'AI Upscaling', 'Substance 3D', 'Canva Pro'],
    priceRange: 'Call us for custom quote',
    process: [
      { step: 'Asset Intake', description: 'Reviewing raw product shots, dimensions, and marketplace guidelines.' },
      { step: 'Retouch & Cut-Out', description: 'Surgical background removal, shadow grounding, and color balance.' },
      { step: 'Infographics & Lifestyle', description: 'Adding feature callouts, scale visuals, and lifestyle scenes.' },
      { step: 'Marketplace Export', description: 'Exporting compliant high-res images for Amazon, Flipkart, and D2C.' }
    ],
    problemStatement:
      'Low-res or cluttered product photos kill buyer confidence instantly. Studio-grade visuals lift click-through and conversion rates immediately.',
    features: [
      { title: 'Clean Cut-Outs', description: 'Surgical edge refinement on transparent and pure white e-commerce backgrounds.' },
      { title: 'Lifestyle Visuals', description: 'Contextual staging that illustrates scale, utility, and sensory appeal.' }
    ],
    featured: false,
    order: 8
  },
  {
    id: 'campaigns-marketing',
    slug: 'campaigns-marketing',
    title: 'Campaigns (Screen & Paper)',
    category: 'campaigns',
    shortDescription:
      'Digital marketing strategies, promotional assets, pamphlets, menus, catalogs, brochures, and offline banners.',
    fullDescription:
      'Integrated advertising that connects online impressions with physical street presence. Whether launching a festive discount on social media or distributing luxury print collateral at trade shows, our campaigns command attention and drive footfall.',
    badge: '5 Print Collaterals Deliverable',
    iconName: 'Megaphone',
    icon: '📣',
    timeline: '1-3 weeks / Campaign',
    deliverables: [
      'Deliverable: 5 professional flyers, brochures, and offline banners in high-resolution PDF',
      'Comprehensive digital marketing strategy & launch calendar',
      'Social media ad creative sets with targeted copy variations',
      'Physical print collateral (menus, catalogs, folded brochures)',
      'Large format outdoor hoardings and offline exhibition banners'
    ],
    technologies: ['Meta Ads', 'Google Ads', 'InDesign', 'Illustrator', 'High-Res PDF/X'],
    priceRange: 'Call us for custom quote',
    process: [
      { step: 'Campaign Brief', description: 'Defining offer mechanics, audience segments, and channel mix.' },
      { step: 'Creative Direction', description: 'Designing cohesive screen ads and 300 DPI CMYK print layouts.' },
      { step: 'Launch & Distribution', description: 'Deploying Meta/Google ad sets alongside print-ready PDF masters.' },
      { step: 'ROAS Optimization', description: 'A/B testing creatives and refining targeting for lower CPA.' }
    ],
    problemStatement:
      'Disconnected digital ads and print materials dilute brand recall. Omni-channel campaign systems unify every screen and physical touchpoint.',
    features: [
      { title: 'Unified Omni-Channel', description: 'Harmonious brand messaging on smartphone screens and tangible paper.' },
      { title: 'Print-Ready Precision', description: 'Exact 300 DPI, CMYK color profiles, bleeds, and vector typography.' }
    ],
    featured: true,
    order: 9
  },
  {
    id: 'content-systems',
    slug: 'content-systems',
    title: 'Content Systems & Social Media',
    category: 'content-systems',
    shortDescription:
      'Social media posts, Facebook covers, profile graphics, and campaign creatives that keep your brand consistently active.',
    fullDescription:
      'Consistent presence is the key to digital dominance. Vuronix builds repeatable content engines: bespoke social post templates, dynamic carousel graphics, eye-catching profile covers, and campaign banners ready for weekly distribution.',
    badge: '5 Social Creative PDFs Deliverable',
    iconName: 'Share2',
    icon: '📲',
    timeline: 'Monthly retainer',
    deliverables: [
      'Deliverable: 5 social media creative PDFs tailored to your brand voice',
      'Custom Facebook, LinkedIn & Twitter banners and cover graphics',
      'Polished profile avatars and recognizable icon lockups',
      'Weekly social post calendar framework and caption copy',
      'High-impact carousel graphics and promotional announcement cards'
    ],
    technologies: ['Figma', 'Photoshop', 'After Effects', 'Canva', 'Social Buffer'],
    priceRange: 'Call us for custom quote',
    process: [
      { step: 'Voice & Grid Audit', description: 'Establishing visual grid harmony and brand tone across platforms.' },
      { step: 'Content Calendar', description: 'Mapping weekly educational, product, and promotional pillars.' },
      { step: 'Creative Production', description: 'Designing carousels, reels covers, and profile graphics.' },
      { step: 'Scheduling & Growth', description: 'Publishing consistently and tracking engagement velocity.' }
    ],
    problemStatement:
      'Inconsistent posting causes audiences to forget your brand. A structured content system keeps your feeds active, cohesive, and persuasive.',
    features: [
      { title: 'Always Active Presence', description: "Never go dark; maintain constant authority in your audience's feeds." },
      { title: 'Multi-Format Fit', description: 'Tailored aspect ratios for 1:1 feeds, 9:16 reels/stories, and widescreen covers.' }
    ],
    featured: true,
    order: 10
  },
  {
    id: 'order-creation-processing',
    slug: 'order-creation-processing',
    title: 'Order Creation & Processing',
    category: 'ecom-operations',
    shortDescription:
      'High-speed multi-channel order capture, automated GST invoice generation, packaging slip printing, and SKU mapping across Amazon, Flipkart, Meesho & Shopify.',
    fullDescription:
      'Vuronix manages your daily e-commerce order flow from the moment a customer clicks Buy to the final pack. We handle bulk order fetching, batch GST tax invoice generation, shipping label printing, SKU bundling, address validation, and marketplace status confirmation with zero fulfillment delays.',
    badge: 'E-Com Core',
    iconName: 'PackageCheck',
    icon: '📦',
    timeline: 'Daily / Retainer',
    deliverables: [
      'Multi-marketplace automated order pulling & validation',
      'Batch GST tax invoice & packing slip generation',
      'Combo & virtual bundle SKU mapping to physical warehouse inventory',
      'Address hygiene & COD customer confirmation follow-up',
      'Marketplace fulfillment status auto-updates (Amazon Easy Ship, Flipkart Smart, Meesho Direct)'
    ],
    technologies: ['Amazon Seller Central', 'Flipkart Seller Hub', 'Meesho Supplier Panel', 'Shopify Plus', 'Unicommerce', 'EasyEcom'],
    priceRange: 'Call us for custom quote',
    process: [
      { step: 'Channel Integration', description: 'Connecting Amazon, Flipkart, Meesho, and Shopify order feeds.' },
      { step: 'SKU & Bundle Mapping', description: 'Linking combo listings accurately to warehouse bin inventory.' },
      { step: 'Invoice & Label Batch', description: 'Automating GST invoices, packing slips, and COD checks.' },
      { step: 'SLA Confirmation', description: 'Updating marketplace readiness within strict dispatch windows.' }
    ],
    problemStatement:
      'Manual order processing leads to wrong shipments, late-dispatch penalties, and high COD cancellations. Automated workflows protect seller health.',
    features: [
      { title: 'Zero Latency Order Dispatch', description: 'Processes bulk orders within 2 hours of arrival to maintain top seller tier badges.' },
      { title: 'Error-Free SKU Mapping', description: 'Translates complex combo listings into exact individual warehouse pick items.' },
      { title: 'COD Verification', description: 'Filters bogus cash-on-delivery orders before dispatch to slash return-to-origin rates.' }
    ],
    featured: true,
    order: 11
  },
  {
    id: 'product-listing-cataloging',
    slug: 'product-listing-cataloging',
    title: 'Product Listing & Cataloging',
    category: 'marketplace-growth',
    shortDescription:
      'Algorithm-optimized product listings, parent-child variation setups, keyword-dense bullet points, and high-converting A+ Content / EBC for online marketplaces.',
    fullDescription:
      'Win search visibility and click-through rates across Amazon, Flipkart, Meesho, Shopify, and Myntra. We build high-ranking product titles, bullet points engineered around customer pain points, backend search term indexing, and visually stunning A+ Content / Enhanced Brand Content (EBC) that turns browsers into buyers.',
    badge: 'High Conversion',
    iconName: 'FileSpreadsheet',
    icon: '🗂️',
    timeline: '3-10 days',
    deliverables: [
      'Parent-child multi-variant matrix setup (Size, Color, Material, Pack combinations)',
      'High-intent search keyword integration in Titles, Bullet Points & Backend Terms',
      'A+ Content (Enhanced Brand Content) modules, banner layouts & comparison charts',
      'Brand Registry, GTIN/UPC exemption & category ungating documentation',
      'Multi-marketplace catalog syndication (Amazon, Flipkart, Meesho, Shopify, Blinkit, Zepto)'
    ],
    technologies: ['Helium 10', 'Jungle Scout', 'Photoshop', 'Amazon Brand Registry', 'Flipkart Assured', 'Shopify'],
    priceRange: 'Call us for custom quote',
    process: [
      { step: 'Keyword Research', description: 'Extracting high-volume buyer search terms via Helium 10 & Jungle Scout.' },
      { step: 'Variation Matrix', description: 'Structuring parent-child SKU families cleanly without suppression.' },
      { step: 'A+ / EBC Design', description: 'Building rich comparison charts and visual brand storytelling.' },
      { step: 'Compliance & Sync', description: 'Validating GTIN/category attributes across all marketplaces.' }
    ],
    problemStatement:
      'Unoptimized listings with broken variations miss organic search traffic and get suppressed. Compliant, keyword-rich cataloging multiplies conversion.',
    features: [
      { title: 'Marketplace Search Optimization', description: 'In-depth keyword extraction from Helium 10 and Jungle Scout for top organic ranking.' },
      { title: 'A+ Visual Conversion Storytelling', description: 'Rich graphic modules that boost listing conversion rates by up to 28%.' },
      { title: 'Zero Category Rejection', description: '100% compliant with strict marketplace attributes and mandatory compliance values.' }
    ],
    featured: true,
    order: 12
  },
  {
    id: 'dispatch-logistics-management',
    slug: 'dispatch-logistics-management',
    title: 'Dispatch & Logistics Management',
    category: 'ecom-operations',
    shortDescription:
      'Warehouse packaging coordination, multi-courier partner allocation, manifest creation, SLA-driven pickup handover, and transit tracking.',
    fullDescription:
      'Vuronix ensures your packed orders leave the warehouse swiftly, securely, and strictly within marketplace shipping SLAs. We coordinate multi-courier partner allocations, automate manifest generation, monitor carrier pickup handoffs, and proactively track parcels to deliver stellar customer satisfaction and 99.8%+ on-time dispatch metrics.',
    badge: 'Operational SLA',
    iconName: 'Truck',
    icon: '🚚',
    timeline: 'Ongoing / Daily SLA',
    deliverables: [
      'Multi-carrier shipping integration (Shiprocket, Delhivery, BlueDart, Ecom Express, Xpressbees)',
      'Batch manifest printing and physical courier pickup handover sign-offs',
      'Late-dispatch alert prevention & SLA breach safeguards',
      'Packaging spec compliance (fragile taping, bubble wrap specs, corrugated box sizing)',
      'Proof of Delivery (POD) archiving and transit tracking'
    ],
    technologies: ['Shiprocket', 'Delhivery One', 'BlueDart', 'Ecom Express', 'Amazon Easy Ship', 'Smart Pack'],
    priceRange: 'Call us for custom quote',
    process: [
      { step: 'Carrier Selection', description: 'Routing each pin code to the fastest, lowest-cost courier partner.' },
      { step: 'Packaging & QC', description: 'Enforcing fragile, box-size, and marketplace taping compliance.' },
      { step: 'Manifest & Handover', description: 'Generating batch manifests with verified courier pickup sign-offs.' },
      { step: 'Transit Monitoring', description: 'Tracking in-transit parcels and preventing SLA breaches.' }
    ],
    problemStatement:
      'Missed courier pickups and high shipping rates erode seller margins and ratings. Disciplined dispatch orchestration guarantees 99.8%+ SLA adherence.',
    features: [
      { title: 'Carrier Rate Optimization', description: 'Dynamically routes orders to the lowest-cost, highest-reliability carrier per pin code.' },
      { title: '99.8% On-Time SLA', description: 'Protects your seller rating and avoids marketplace late-shipment penalty fees.' },
      { title: 'Manifest Audit Trail', description: 'Counters courier misplacement claims with signed digital & paper manifests.' }
    ],
    featured: true,
    order: 13
  },
  {
    id: 'returns-rto-claims',
    slug: 'returns-rto-claims',
    title: 'Returns & Claims Management (RTO)',
    category: 'ecom-operations',
    shortDescription:
      'Aggressive RTO reduction strategies, physical returns unboxing audit, and recovery of lost/damaged funds via Amazon Safe-T and Flipkart SPF claims.',
    fullDescription:
      'Stop bleeding profits to fraudulent returns and lost transit items. Vuronix audits physical return packages with video/photo evidence, executes NDR outreach to convert failed deliveries, and files high-recovery Amazon Safe-T and Flipkart SPF reimbursement claims.',
    badge: 'Profit Recovery',
    iconName: 'RotateCcw',
    icon: '🔄',
    timeline: 'Ongoing / Weekly Audit',
    deliverables: [
      'Automated NDR (Non-Delivery Report) customer WhatsApp & IVR outreach',
      'Physical return package unboxing inspection with high-res photo/video evidence',
      'Amazon Safe-T claim & Flipkart SPF claim filing with 90%+ recovery success rate',
      'Courier return transit monitoring to prevent lost in transit (LIT) inventory leaks',
      'Bi-weekly damage reimbursement audit report'
    ],
    technologies: ['Safe-T Portal', 'Flipkart SPF', 'WhatsApp Business API', 'WMS Returns Desk', 'Excel Claims Tracker'],
    priceRange: 'Call us for custom quote',
    process: [
      { step: 'NDR Intervention', description: 'Reaching customers on WhatsApp/IVR before parcels return to origin.' },
      { step: 'Unboxing Evidence', description: 'Recording photo/video proof of damaged, swapped, or missing returns.' },
      { step: 'Safe-T & SPF Filing', description: 'Submitting compliant claims before marketplace deadline windows.' },
      { step: 'Recovery Reconciliation', description: 'Tracking claim payouts and blocking repeat return abusers.' }
    ],
    problemStatement:
      'Unchecked RTOs and swapped returns silently drain up to 15-20% of e-commerce revenue. Systematic claim recovery turns losses back into profit.',
    features: [
      { title: 'Up to 35% RTO Reduction', description: 'Proactively corrects flawed addresses and re-attempts deliveries before courier return.' },
      { title: 'Maximum Claim Payouts', description: 'Recovers substantial revenue annually in wrongful return reimbursements.' },
      { title: 'Fraud Buyer Blacklisting', description: 'Maintains internal database of chronic return abusers to block future losses.' }
    ],
    featured: true,
    order: 14
  },
  {
    id: 'inventory-stock-sync',
    slug: 'inventory-stock-sync',
    title: 'Inventory & Stock Management',
    category: 'ecom-operations',
    shortDescription:
      'Centralized multi-channel stock allocation across FBA, Flipkart Assured/Lite, Meesho, and self-ship warehouses to prevent stockouts and high cancel penalties.',
    fullDescription:
      'Eliminate overselling penalties and dead-stock storage fees. Vuronix synchronizes real-time inventory pools across Amazon FBA, Flipkart Assured, Meesho, and self-ship warehouses with automated reorder triggers and inbound shipment prep.',
    badge: 'Stock Protection',
    iconName: 'Boxes',
    icon: '🏬',
    timeline: 'Ongoing / Real-Time Sync',
    deliverables: [
      'Centralized multi-channel stock sync pool across all selling channels',
      'Low-stock threshold triggers and supplier reorder lead-time forecasting',
      'Amazon FBA & Flipkart warehouse inbound shipment creation (box labeling, pallet prep)',
      'Dead stock and aging inventory velocity reports to minimize storage fees',
      'Virtual bundle inventory allocation with auto-adjusting child counts'
    ],
    technologies: ['Amazon FBA', 'Flipkart Assured', 'Meesho Inventory Hub', 'Unicommerce', 'Vinculum', 'Excel WMS'],
    priceRange: 'Call us for custom quote',
    process: [
      { step: 'Pool Centralization', description: 'Unifying stock counts across FBA, FC, and self-ship locations.' },
      { step: 'Bundle Allocation', description: 'Auto-calculating available combo quantities from child SKUs.' },
      { step: 'FBA / FC Inbounding', description: 'Scheduling appointments, barcode labels, and shipment manifests.' },
      { step: 'Velocity Forecasting', description: 'Flagging reorder thresholds and aging stock liquidation actions.' }
    ],
    problemStatement:
      'Out-of-sync stock across marketplaces causes duplicate orders, cancellation penalties, and lost Buy Box rankings.',
    features: [
      { title: 'Zero Cancellation Penalties', description: 'Real-time multi-channel inventory locking stops duplicate sales on identical stock.' },
      { title: 'FBA & FC Inbounding', description: 'End-to-end appointment scheduling, barcode labeling, and shipment manifests.' },
      { title: 'Aging Stock Liquidation', description: 'Identifies slow-moving SKUs before expensive long-term storage fees kick in.' }
    ],
    featured: true,
    order: 15
  },
  {
    id: 'ecom-account-management',
    slug: 'ecom-account-management',
    title: 'End-to-End E-Commerce Account Management',
    category: 'marketplace-growth',
    shortDescription:
      'Dedicated operational team managing daily seller central health, Buy Box retention, festival promotion campaigns, and aggressive sales growth.',
    fullDescription:
      'Your dedicated marketplace growth pod. Vuronix oversees daily Seller Central & Supplier Hub operations—protecting account health metrics, winning the Buy Box, scaling festival deal events, and delivering transparent weekly P&L and GMV unit economics.',
    badge: 'Flagship Retainer',
    iconName: 'Store',
    icon: '🏪',
    timeline: 'Monthly Retainer',
    deliverables: [
      'Dedicated E-Commerce Operations Lead managing Seller Central & Supplier Hubs',
      'Daily account health maintenance (ODR, Late Dispatch, Cancellation Rate safeguards)',
      'Festival sale deal registration (Lightning Deals, 7-Day Deals, Price Drops, Coupons)',
      'Buy Box price parity monitoring and automated competitor repricing',
      'Weekly unit economics, gross merchandise value (GMV), and P&L financial reports'
    ],
    technologies: ['Amazon Seller Central', 'Flipkart Seller Hub', 'Meesho Supplier Panel', 'Shopify Admin', 'Helium 10', 'PowerBI'],
    priceRange: 'Call us for custom quote',
    process: [
      { step: 'Account Health Audit', description: 'Securing ODR, cancellation, and policy compliance baselines.' },
      { step: 'Buy Box & Pricing', description: 'Monitoring price parity and winning the Buy Box across top SKUs.' },
      { step: 'Event & Ad Scaling', description: 'Registering Lightning Deals, coupons, and festive campaign inventory.' },
      { step: 'Weekly P&L Reviews', description: 'Reporting net margins after commissions, shipping, ads, and GST.' }
    ],
    problemStatement:
      'Juggling seller policy flags, price wars, and festive campaigns takes full-time operational expertise. Dedicated management turns marketplaces into predictable profit engines.',
    features: [
      { title: 'Proactive Policy Guardian', description: 'Quick resolution of listing suppressions, trademark claims, and performance flags.' },
      { title: 'Festival Event Scaling', description: 'Pre-stocks inventory and optimizes bids to capture 5x-10x sales surges during festive seasons.' },
      { title: 'Transparent Unit Economics', description: 'Tracks net margins after commission, shipping fees, ads, and GST deductions.' }
    ],
    featured: true,
    order: 16
  }
];
