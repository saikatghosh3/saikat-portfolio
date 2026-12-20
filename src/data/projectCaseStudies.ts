import { ProjectCaseStudy } from '../types';

export const projectCaseStudies: Record<string, ProjectCaseStudy> = {
  ghorkotha: {
    problem: 'Small producers of regional ghee and Sundarbans honey need a clear online storefront to explain origin and make ordering straightforward for local buyers.',
    audience: 'Bangladeshi households looking for pantry staples who prefer cash on delivery and want product details before ordering.',
    features: [
      'Separate honey and ghee collections with sizes, prices, and product details laid out clearly.',
      'Origin-focused storytelling for Sundarbans honey and ghee from the Pabna–Sirajganj region.',
      'Cash-on-delivery ordering with nationwide delivery information presented on the site.',
    ],
    decisions: [
      { choice: 'Next.js', rationale: 'Route-based pages for products and stories make links shareable and help each item stand on its own.' },
      { choice: 'Tailwind CSS', rationale: 'Responsive utility styles keep an image-led storefront consistent on phones and desktops.' },
      { choice: 'Cash on delivery', rationale: 'The ordering flow shown keeps things simple for customers who do not want to pay online upfront.' },
    ],
    alternatives: [
      { option: 'Social-media-only catalog', tradeoff: 'Easy to start, but sizes, prices, and origin details are harder to browse in a structured way.' },
      { option: 'Card checkout', tradeoff: 'Can speed up payments, but adds payment-gateway work that is not needed for the COD flow shown.' },
    ],
    challenge: 'The key challenge is building confidence in products buyers cannot inspect online. Clear origin details, product sizes, and delivery terms help answer practical questions before an order.',
    nextSteps: 'A useful next step would be harvest and source updates for each product, plus clearer order confirmation and delivery-status updates.',
    quality: {
      testing: 'Try the main flows by hand: pick sizes, check price updates, and place a test-style COD order on phone and desktop.',
      validation: 'Forms and required fields are not fully visible from the live page, so order errors and edge cases should be tested directly on the site.',
      security: 'There is no sign-in in the shown flow. I could not confirm how order details are stored or whether any keys are used behind the scenes from the public site.',
      bugFixes: 'No bug-fix notes were shared, so nothing specific is listed here.',
    },
  },
  'rosh-polli': {
    problem: 'Seasonal date-palm goods like jaggery, fresh sap, and sweets are easy to miss outside harvest time, so shoppers need a clear place to browse collections and understand what they are buying.',
    audience: 'People in Bangladesh buying winter foods, gifts, or traditional ingredients and who want clear info before ordering.',
    features: [
      'Collections for date-palm jaggery, fresh sap, sweets, and premium picks so visitors can find what they need quickly.',
      'Product pages that describe preparation, available sizes, and storage or usage notes.',
      'Seasonal arrivals highlighted alongside delivery, returns, and cash-on-delivery details.',
    ],
    decisions: [
      { choice: 'Next.js', rationale: 'Separate collection and product routes keep the catalog easy to share and navigate.' },
      { choice: 'Story-led product copy', rationale: 'Harvest and preparation notes help buyers feel confident about seasonal items.' },
      { choice: 'Cash on delivery', rationale: 'Shown as the main option so ordering does not depend on online payment.' },
    ],
    alternatives: [
      { option: 'Single seasonal landing page', tradeoff: 'Faster to maintain, but harder to explore multiple collections and product details.' },
      { option: 'Marketplace listing', tradeoff: 'Wider reach, but less control over branding and how seasonal products are presented.' },
    ],
    challenge: 'Seasonal availability makes it difficult to keep product choices, quantities, and delivery expectations clear at the same time.',
    nextSteps: 'A harvest calendar with live availability by product would help customers understand what is in season and when an order can arrive.',
    quality: {
      testing: 'Check by hand: browse collections, open products, confirm sizes/variants, and review how seasonal items appear on mobile and desktop.',
      validation: 'Delivery and product details are shown, but order form rules and server-side checks are not visible from the live site.',
      security: 'No login is shown. I could not confirm how orders or customer details are handled or whether any keys run behind the scenes from the public site.',
      bugFixes: 'No bug-fix notes were shared, so nothing specific is listed here.',
    },
  },
  abhra: {
    problem: 'Buying fragrance online is hard because people cannot smell scents on screen, so the store needs clear categories and descriptions that make choosing easier.',
    audience: 'Shoppers comparing oud, floral, unisex, and premium fragrances who want enough detail before buying.',
    features: [
      'Separate collections for men, women, unisex, and premium lines so browsing stays focused.',
      'Product pages with scent notes and descriptions to guide choices without trying in person.',
      'New arrivals, prices, and delivery or return details shown alongside products.',
    ],
    decisions: [
      { choice: 'Next.js', rationale: 'Collection and product routes make each fragrance easy to link, share, and revisit.' },
      { choice: 'Strong visuals and scent copy', rationale: 'Images plus notes help shoppers understand the feel of a fragrance online.' },
      { choice: 'Collection-first navigation', rationale: 'Starting by fragrance family is clearer for this curated range than one big grid.' },
    ],
    alternatives: [
      { option: 'Filter-heavy catalog', tradeoff: 'Works well for huge inventories, but can feel less personal for a curated premium brand.' },
      { option: 'Single collection page', tradeoff: 'Simpler navigation, but harder to share or browse categories on their own.' },
    ],
    challenge: 'The main challenge is helping people choose a fragrance without being able to smell it. Scent families and descriptive notes need to do more work than a standard product photo.',
    nextSteps: 'A guided scent finder, sample discovery set, or comparison by fragrance notes could make choosing online more personal.',
    quality: {
      testing: 'Check by hand: collection links, prices, and image loading on mobile.',
      validation: 'Catalog and product details are visible, but checkout steps and error messages are not clear from the live site.',
      security: 'No sign-in is shown. I could not confirm payment handling, order processing, or any server-side keys from the public site.',
      bugFixes: 'No bug-fix notes were shared, so nothing specific is listed here.',
    },
  },
  threadcraft: {
    problem: 'Shoppers need a fast way to browse clothing collections and spot new arrivals or best sellers, while still being able to check fit, fabric, and buying details without digging through cluttered pages.',
    audience: 'People shopping for everyday apparel on mobile or desktop who want clear product visuals, pricing, and store policies before they buy.',
    features: [
      'Entry points for collections, new arrivals, best sellers, and featured products so shoppers can jump into the right range quickly.',
      'Product cards that lead with imagery, price, and promotional labels to support quick comparisons.',
      'Store details surfaced alongside shopping such as delivery, cash on delivery, returns, and fabric quality information.',
    ],
    decisions: [
      { choice: 'Next.js', rationale: 'A route-based structure fits separate shop, collection, and product views and keeps browsing links shareable.' },
      { choice: 'Product-first cards', rationale: 'Apparel choices are visual first; prioritizing photos, price, and key labels reduces friction in browsing.' },
      { choice: 'Tailwind CSS', rationale: 'Utility classes make it easier to keep responsive grids, spacing, and typography consistent across catalog-heavy pages.' },
    ],
    alternatives: [
      { option: 'Social-commerce storefront', tradeoff: 'Quicker to launch and easy to share, but collection structure and reusable product detail pages are harder to maintain.' },
      { option: 'Large filter panel as primary navigation', tradeoff: 'Helpful for very large catalogs, but adds interaction cost for a focused, featured-collection shopping experience.' },
    ],
    challenge: 'Apparel is highly visual, but shoppers still need help judging fit, fabric, and availability. Keeping product discovery attractive without hiding those decision details is the central challenge.',
    nextSteps: 'A size and fit guide, variant-level availability, and collection filters would help shoppers move from browsing to a confident choice.',
    quality: {
      testing: 'Check by hand: move through collections, open product links, and try the layout on phones and larger screens.',
      validation: 'Delivery, cash on delivery, returns, and fabric notes appear on the site, but cart, size or variant choices, and the full order flow are hard to judge from the live demo alone.',
      security: 'There is no shopper sign-in shown. Checkout, payments, customer data handling, and any keys in use are not visible on the public site.',
      bugFixes: 'No bug-fix notes were shared, so nothing specific is listed here.',
    },
  },
  'elite-store': {
    problem: 'A wide catalog of everyday essentials can feel overwhelming unless items are grouped clearly and easy to search.',
    audience: 'Shoppers in Bangladesh looking across multiple categories for daily-use products.',
    features: [
      'Category browsing and product search to help people find items quickly or explore by type.',
      'Product cards showing price, category, and popular-item cues for faster scanning.',
      'A cart entry point with store information for delivery, returns, and payment shown on the site.',
    ],
    decisions: [
      { choice: 'Next.js', rationale: 'Separate routes for browsing, product details, and cart keep the shopping flow organized.' },
      { choice: 'MongoDB (listed in the stack)', rationale: 'A flexible document store fits varied product fields across categories; the live demo does not prove the backend setup by itself.' },
      { choice: 'Categories plus search', rationale: 'Guided browsing helps new visitors; search helps people who already know what they want.' },
    ],
    alternatives: [
      { option: 'Relational database', tradeoff: 'Strong structure and relationships, but product-specific fields across many categories can take more schema work.' },
      { option: 'Static product list', tradeoff: 'Simpler for a small demo, but harder to manage for a changing multi-category catalog.' },
    ],
    challenge: 'A broad essentials catalog can overwhelm shoppers if search, categories, and product details do not stay consistent across different kinds of goods.',
    nextSteps: 'Adding price and availability filters, clearer empty-search guidance, and saved cart state would make repeat shopping easier.',
    quality: {
      testing: 'Check by hand: search with filters, empty results, and cart item counts.',
      validation: 'Browsing and search work as shown, but quantity, stock limits, and order checks are not visible from the public site.',
      security: 'No login is shown. I could not confirm database access, order handling, or stored secrets from the frontend.',
      bugFixes: 'No bug-fix notes were shared, so nothing specific is listed here.',
    },
  },
  jatra: {
    problem: 'Booking a city, hourly, intercity, or airport ride can mean unclear vehicle options and lots of back-and-forth to share trip details.',
    audience: 'People and families in Bangladesh who want to compare rental vehicles and send a ride request.',
    features: [
      'Entry points for different trip types like city, hourly, intercity, and airport rides.',
      'Vehicle info such as category, capacity, fuel type, city, and daily rate to help shortlist cars.',
      'A booking request form that collects pickup, destination, date, and contact details.',
    ],
    decisions: [
      { choice: 'Next.js', rationale: 'Vehicle pages and a booking-focused layout fit well with route-based structure.' },
      { choice: 'Request-first booking', rationale: 'The flow shown asks for a request/callback instead of taking payment before confirmation.' },
      { choice: 'Comparison cards', rationale: 'Putting capacity and rates together makes it easier to pick a vehicle before filling trip details.' },
    ],
    alternatives: [
      { option: 'Instant booking with online payment', tradeoff: 'More automated, but needs live availability, pricing rules, and payment setup.' },
      { option: 'Phone-only booking', tradeoff: 'Simple to run, but vehicle and price comparisons are less clear up front.' },
    ],
    challenge: 'A ride request depends on several details at once: trip type, route, timing, vehicle capacity, and contact information. Missing or unclear inputs can make a booking hard to confirm.',
    nextSteps: 'A fare estimate before submission, clearer vehicle availability, and a request-status update would make the booking journey easier to trust.',
    quality: {
      testing: 'Check by hand: try required fields, date and time choices, and what happens when no vehicle is picked.',
      validation: 'The request form is visible, but phone, date, and location rules plus server error messages are not clear from the live demo.',
      security: 'No account login is shown. Contact details are personal data, and how they are stored or protected is not clear from the public site.',
      bugFixes: 'No bug-fix notes were shared, so nothing specific is listed here.',
    },
  },
  healthcare: {
    problem: 'People looking for care need an easy way to understand services, find doctors, and spot urgent-care options without digging through confusing pages.',
    audience: 'Patients and families exploring a healthcare provider online.',
    features: [
      'Sections for medical services and doctor discovery.',
      'Health-check packages and emergency-care information presented clearly.',
      'A patient-portal style experience described in the project brief (beyond the public landing view shown here).',
    ],
    decisions: [
      { choice: 'React with TypeScript', rationale: 'Reusable components and typed data help keep a multi-section healthcare UI consistent and easier to maintain.' },
      { choice: 'Redux (listed in the stack)', rationale: 'A shared store can coordinate UI state across portal-style screens; the public page alone does not show the full patient workflow.' },
      { choice: 'Tailwind CSS', rationale: 'Responsive styles keep service details readable on phones, tablets, and desktops.' },
    ],
    alternatives: [
      { option: 'Static informational site', tradeoff: 'Simpler to build, but would not support portal-style interactions mentioned in the brief.' },
      { option: 'Server-rendered React framework', tradeoff: 'Can help with routing and content delivery, but this build is set up as a React/Vite-style app in the stack listed.' },
    ],
    challenge: 'Healthcare information must be easy to scan while avoiding confusion between general information and personal medical advice. Emergency guidance also needs to remain easy to find.',
    nextSteps: 'A clear appointment-request flow, accessible service search, and carefully reviewed multilingual information could improve the patient-facing experience.',
    quality: {
      testing: 'Check by hand: service navigation, any appointment or form steps shown, and basic keyboard use.',
      validation: 'I cannot review the code here, so form rules and how sensitive health details are handled are not clear from the public demo.',
      security: 'No patient login or API is visible to review. A real portal should protect accounts and health data on the server; the public page does not show that.',
      bugFixes: 'No bug-fix notes were shared, so nothing specific is listed here.',
    },
  },
  'business-portfolio': {
    problem: 'A digital services provider needs a clear website that explains offerings and builds trust quickly for potential business clients.',
    audience: 'Organizations comparing internet, hosting, or related technology services.',
    features: [
      'Service-focused sections covering broadband, corporate connectivity, and dedicated server options.',
      'Company details, trust cues, and clear paths to get in touch.',
      'Content grouped into scannable sections so visitors can scan quickly on any screen size.',
    ],
    decisions: [
      { choice: 'React with TypeScript', rationale: 'Reusable sections keep a long marketing page consistent and easier to update.' },
      { choice: 'Tailwind CSS with light motion', rationale: 'Utility styling and subtle animation add polish while keeping information easy to read.' },
      { choice: 'Lead with service categories', rationale: 'Visitors can tell early whether the offer fits before reaching out.' },
    ],
    alternatives: [
      { option: 'Static HTML site', tradeoff: 'Lightweight and simple, but reusable interactive blocks are harder to manage.' },
      { option: 'Multi-page corporate site', tradeoff: 'Better for deep documentation, but more pages and upkeep for a compact pitch site.' },
    ],
    challenge: 'The challenge for a service portfolio is making distinct offers understandable without burying visitors in technical detail or vague marketing claims.',
    nextSteps: 'Service-specific landing pages with real coverage details, transparent plans, and a focused enquiry form could help visitors find the right option.',
    quality: {
      testing: 'Check by hand: anchor links, contact links or buttons, and how the menu and sections look on different screens.',
      validation: 'The site is mostly informational. If there is a contact or lead form, its behavior and error messages are not clear from the public page.',
      security: 'No login area is shown. Form targets and any embedded keys are not visible on the public page.',
      bugFixes: 'No bug-fix notes were shared, so nothing specific is listed here.',
    },
  },
  'movie-app': {
    problem: 'Finding something good to watch takes time when popular, top-rated, and genre-based titles are buried in a big catalog.',
    audience: 'People browsing movies by popularity, ratings, genre, language, or release year.',
    features: [
      'Discovery sections for trending, popular, and top-rated movies.',
      'Browsing by genre, language, and year as described in the app experience.',
      'Responsive layouts with reusable cards and artwork from remote image sources.',
    ],
    decisions: [
      { choice: 'React, TypeScript, and Vite', rationale: 'A fast client-side setup with typed movie and filter data keeps the browsing UI manageable.' },
      { choice: 'Reusable components', rationale: 'Shared cards and controls make lists and filters look and behave consistently.' },
      { choice: 'Remote artwork hosting', rationale: 'Pulling poster images from a remote source fits a visual catalog; how API keys are handled is not visible from the public demo.' },
    ],
    alternatives: [
      { option: 'Server-rendered catalog', tradeoff: 'Can improve first load and link previews, but needs more backend or framework setup than this client app.' },
      { option: 'Static local dataset', tradeoff: 'No API keys and predictable data, but titles and ratings go stale without manual updates.' },
    ],
    challenge: 'Movie discovery works best when multiple filters narrow results without making the catalog feel empty or unpredictable.',
    nextSteps: 'A watchlist, resilient loading and error states, and remembering the viewer’s filters would make returning to the app more useful.',
    quality: {
      testing: 'Check by hand: empty search results, mixed filters, and what happens if images or API calls fail.',
      validation: 'Filters appear in the UI, but input limits, loading states, and API error handling are not clear from the deployed page alone.',
      security: 'No login is shown. If a third-party API key is used in the browser, it should be set up carefully; I cannot confirm that from the public demo.',
      bugFixes: 'No bug-fix notes were shared, so nothing specific is listed here.',
    },
  },
  'desi-mango': {
    problem: 'Buying seasonal mangoes online raises questions about source, ripeness, weight, and delivery, so growers need a direct way to explain varieties and order terms clearly.',
    audience: 'Mango buyers in Bangladesh looking for seasonal Rajshahi-area varieties with clear pricing and delivery info.',
    features: [
      'Product pages focused on varieties with per-kilogram pricing and minimum order details.',
      'Notes on farm origin, freshness, packaging, and delivery expectations.',
      'A direct order call to action alongside cash-on-delivery information.',
    ],
    decisions: [
      { choice: 'Next.js', rationale: 'Seasonal, product-led pages are easier to share and keep content clear per variety.' },
      { choice: 'MongoDB (listed in the stack)', rationale: 'A flexible catalog can hold different variety details and seasonal notes; the live site does not confirm the database setup on its own.' },
      { choice: 'Order terms near the product', rationale: 'Showing source, minimum quantity, and price together helps buyers decide before contacting the seller.' },
    ],
    alternatives: [
      { option: 'Generic marketplace listing', tradeoff: 'More built-in audience, but less room to explain sourcing and handling practices.' },
      { option: 'Fixed non-seasonal catalog', tradeoff: 'Easier to run, but not a good fit when availability changes through the harvest.' },
    ],
    challenge: 'Mango varieties have short harvest windows and different prices and order quantities. Visitors need those details before they commit to a seasonal order.',
    nextSteps: 'A variety-by-variety harvest calendar, delivery-zone checker, and clear sold-out or pre-order states would make seasonal availability easier to manage.',
    quality: {
      testing: 'Check by hand: minimum order rules shown in the UI, variety pricing, and how out-of-season items appear.',
      validation: 'Minimum order and order prompts are shown, but form rules, contact checks, and server errors are not clear from the live demo.',
      security: 'No login is shown for the COD flow. I could not confirm how customer data or the backend is secured from the public site.',
      bugFixes: 'No bug-fix notes were shared, so nothing specific is listed here.',
    },
  },
  'mobile-gadget-store': {
    problem: 'Comparing phones and gadgets is frustrating when specs, categories, and prices are spread across messy listings.',
    audience: 'Shoppers in Bangladesh comparing mobiles, computers, and accessories.',
    features: [
      'Shop navigation by category plus featured and top-selling sections.',
      'Product pages that show model, brand, category, and price details.',
      'Store information for shipping, support, and payment options.',
    ],
    decisions: [
      { choice: 'Next.js', rationale: 'Shop and product routes stay organized in a structured catalog layout.' },
      { choice: 'MongoDB (listed in the stack)', rationale: 'Different product types need different fields; a document store fits that flexibility, but the live demo does not confirm the backend.' },
      { choice: 'Categories and featured picks', rationale: 'Helps people who know what they want and people who are still browsing.' },
    ],
    alternatives: [
      { option: 'Relational database', tradeoff: 'Good for strict inventory/orders, but varied specs across categories need careful schema design.' },
      { option: 'Single flat product feed', tradeoff: 'Fast to build, but weak when the store spans several device types.' },
    ],
    challenge: 'Comparing devices is difficult when each category has different specifications. Buyers need comparable details without forcing phones, computers, and accessories into one misleading template.',
    nextSteps: 'Category-specific spec filters, a side-by-side comparison view, and clear stock and warranty details would support more informed purchases.',
    quality: {
      testing: 'Check by hand: category navigation, price and discount display, and out-of-stock behavior if shown.',
      validation: 'Product browsing is visible, but cart quantities, stock limits, and checkout rules are not clear from the public demo.',
      security: 'No login is shown. I could not review order or inventory APIs, database access, or payment credentials from the deployed page.',
      bugFixes: 'No bug-fix notes were shared, so nothing specific is listed here.',
    },
  },
  'expense-tracker': {
    problem: 'People tracking day-to-day spending want a quick way to log expenses and see where money goes without heavy accounting software.',
    audience: 'Individuals who want a simple personal expense overview on desktop or mobile.',
    features: [
      'An expense-tracking screen with charts to summarize spending at a glance.',
      'Responsive React interface styled with Tailwind CSS.',
      'A lightweight setup meant for personal use rather than full business accounting.',
    ],
    decisions: [
      { choice: 'React', rationale: 'Components make it easier to handle repeated entries and keep totals in sync.' },
      { choice: 'Tailwind CSS', rationale: 'Utility styles keep the layout readable on smaller screens.' },
      { choice: 'Client-side charts', rationale: 'Visual summaries work well without needing a separate reporting backend for a small app.' },
    ],
    alternatives: [
      { option: 'Spreadsheet', tradeoff: 'Familiar and flexible, but less interactive and easy to turn into a guided dashboard.' },
      { option: 'Full finance platform with sync', tradeoff: 'Can sync across devices, but needs accounts and stronger security than this demo shows.' },
    ],
    challenge: 'Expense summaries are only useful when entries, dates, and categories produce totals people can understand and verify at a glance.',
    nextSteps: 'A monthly budget view, recurring expenses, and exportable reports could add value while keeping the lightweight workflow intact.',
    quality: {
      testing: 'Check by hand: add and edit amounts, try different dates, watch totals, and look at empty chart states.',
      validation: 'From the public view I could not fully test the app, so amount, category, and date rules plus save errors need trying in the live app.',
      security: 'No sign-in or sync is confirmed. If data is stored online, account and data protection would need a code review.',
      bugFixes: 'No bug-fix notes were shared, so nothing specific is listed here.',
    },
  },
  'personal-business-portfolio': {
    problem: 'A small business needs one clear website to explain services, build credibility, and guide visitors toward contacting the team.',
    audience: 'Potential customers evaluating the business and what it offers.',
    features: [
      'A landing page built around services and company information.',
      'Sectioned layout that moves visitors from an overview to contact details or actions.',
      'Live link points to the DitrixitHub site (internet and technology services), so content reflects that offering.',
    ],
    decisions: [
      { choice: 'HTML, CSS, and JavaScript', rationale: 'A simple landing page can run in the browser without a framework stack.' },
      { choice: 'Service-first structure', rationale: 'People can quickly see if the services match their needs before reaching out.' },
      { choice: 'Single-page with anchors', rationale: 'Keeps navigation short for a concise business introduction.' },
    ],
    alternatives: [
      { option: 'Multi-page CMS site', tradeoff: 'Easier to grow content over time, but needs more setup and ongoing content work.' },
      { option: 'Website builder', tradeoff: 'Fast to edit for non-developers, but less control over custom behavior and code.' },
    ],
    challenge: 'The live link is shared with another portfolio entry, so the intended scope of this particular project cannot be distinguished reliably from the public demo.',
    nextSteps: 'Giving this project its own live URL and a clearly defined service or business brief would make its purpose and results easier to evaluate.',
    quality: {
      testing: 'Check by hand: anchor links, contact links, and how sections stack on mobile.',
      validation: 'The site is mostly informational. If a contact form exists, its validation and error messages are not clear from the public page.',
      security: 'No login shown. Form targets and any embedded third-party keys are not visible on the public site.',
      bugFixes: 'No bug-fix notes were shared, so nothing specific is listed here.',
    },
  },
  'react-landing-page': {
    problem: 'A focused landing page should explain one main offer quickly and guide visitors to a clear next step without extra navigation.',
    audience: 'First-time visitors checking out a service or product promoted on the page.',
    features: [
      'Single-page React layout with responsive sections.',
      'In-page navigation and a clear call to action pattern as described in the project card.',
      'This card shares the same live URL as the DitrixitHub business portfolio entry, so I cannot review this as a separate standalone landing demo from that link alone.',
    ],
    decisions: [
      { choice: 'React', rationale: 'Reusable sections make it easy to build a hero, benefits, and closing CTA flow.' },
      { choice: 'Tailwind CSS', rationale: 'Utility classes handle spacing and typography responsively without extra stylesheets.' },
      { choice: 'Smooth in-page scrolling', rationale: 'A short scroll journey fits a single offer better than extra pages.' },
    ],
    alternatives: [
      { option: 'Static HTML and CSS', tradeoff: 'Lighter for a purely static page, but less convenient if React components are reused elsewhere.' },
      { option: 'Multi-page site', tradeoff: 'Better for many services, but can distract from one clear goal.' },
    ],
    challenge: 'A landing page needs one clear audience and action. The current live link is shared with the business portfolio, which makes this entry’s separate landing-page goal hard to verify.',
    nextSteps: 'A standalone deployment with a distinct offer, audience, and measurable call to action would make this project a clearer case study.',
    quality: {
      testing: 'Check by hand: CTA links, anchor scrolling, and layout on narrow screens.',
      validation: 'The shared live URL means this page’s interactions cannot be reviewed separately from the other entry, so form or error behavior is unclear.',
      security: 'No login is expected for a simple page. Any form endpoint or embedded keys would need a code review.',
      bugFixes: 'No bug-fix notes were shared, so nothing specific is listed here.',
    },
  },
  typely: {
    problem: 'Typing practice can feel repetitive, and many tools do not show progress in a clear way.',
    audience: 'People who want to improve speed and accuracy through short practice sessions.',
    features: [
      'A timed 60-second sprint with live feedback on pace and accuracy.',
      'Practice paths and lessons aimed at different goals, including work and code-style text.',
      'Progress saved in the browser with no sign-up or password mentioned on the live product.',
    ],
    decisions: [
      { choice: 'Browser-local progress', rationale: 'Keeping history on the device avoids accounts and makes it quick to start.' },
      { choice: 'Short timed sessions', rationale: 'One-minute runs are easy to repeat and compare over time.' },
      { choice: 'React and TypeScript', rationale: 'Components and typed state fit timers, input, and progress tracking.' },
    ],
    alternatives: [
      { option: 'Cloud sync with accounts', tradeoff: 'History follows you across devices, but needs sign-up, storage, and extra privacy work.' },
      { option: 'Only long tests', tradeoff: 'Good for endurance, but less friendly for quick daily practice.' },
    ],
    challenge: 'Typing feedback must feel immediate and fair: timer behavior, accuracy, and speed calculations need to stay in sync as someone types.',
    nextSteps: 'Personalized practice based on error patterns, accessible keyboard guidance, and optional cross-device progress could extend the practice experience.',
    quality: {
      testing: 'Check by hand: timer start and end, WPM and accuracy results, and whether saved progress loads again from local storage.',
      validation: 'Typing works in the UI, but paste behavior, timing edges, and local storage problems need testing in the real app or code.',
      security: 'No sign-up is mentioned, so there is no password flow. Local storage is on the device; code review is better if privacy is a concern.',
      bugFixes: 'No bug-fix notes were shared, so nothing specific is listed here.',
    },
  },
  'smart-hisab': {
    problem: 'Shops that sell on credit need an easy way to track who owes what, what was paid, and when to follow up.',
    audience: 'Shopkeepers and small business owners managing customer balances and day-to-day transactions.',
    features: [
      'Dashboard with totals for due amounts, collections, customer accounts, and reminder activity.',
      'Transaction entry fields for customer, phone number, amount, type, date, and an optional note.',
      'A recent transactions list showing due or paid status and reference details.',
    ],
    decisions: [
      { choice: 'Dashboard plus ledger view', rationale: 'Daily work is checking balances and recent entries, so those come first.' },
      { choice: 'Local currency and phone records', rationale: 'Matches how small shops in Bangladesh track customers and follow up.' },
      { choice: 'SMS reminder workflow (shown in UI)', rationale: 'Reminders fit credit tracking, but the demo does not prove an SMS service is wired up.' },
    ],
    alternatives: [
      { option: 'Spreadsheet', tradeoff: 'Familiar, but summaries are manual and repeat entries are easy to mess up.' },
      { option: 'Full accounting software', tradeoff: 'More features, but often heavier than a small credit ledger needs.' },
    ],
    challenge: 'A ledger must keep due and paid amounts understandable as transactions change; mistakes can affect real customer balances and follow-up.',
    nextSteps: 'An auditable transaction history, data export and backup, and clear confirmation before edits would strengthen day-to-day reliability.',
    quality: {
      testing: 'Check by hand: due and paid totals, amount and date inputs, and how edits or duplicate entries behave.',
      validation: 'Fields shown include name, phone, amount, type, date, and note. Required rules, limits, and save errors are best checked in the app or code.',
      security: 'Names, phone numbers, and balances are sensitive. Login, permissions, data storage, and any SMS settings are not visible in the public demo.',
      bugFixes: 'No bug-fix notes were shared, so nothing specific is listed here.',
    },
  },
  'sikkha-daan': {
    problem: 'An education initiative needs a clear landing page so visitors quickly understand the purpose and know what to do next.',
    audience: 'Learners, families, or supporters exploring the initiative (based on the page’s education focus).',
    features: [
      'A dedicated landing page with a visual, story-led layout.',
      'Responsive React sections styled with utility classes for reading on any device.',
      'Content shown is focused on introduction; deeper features depend on what the live site includes.',
    ],
    decisions: [
      { choice: 'React and TypeScript', rationale: 'Reusable sections keep the page organized and typed props reduce mistakes as content grows.' },
      { choice: 'GSAP (listed in the stack)', rationale: 'Animation can guide attention when it stays subtle and does not hurt readability.' },
      { choice: 'Single-page layout', rationale: 'A short, focused page works well until there is enough content to justify multiple pages.' },
    ],
    alternatives: [
      { option: 'Static HTML page', tradeoff: 'Lighter and simpler, but animated React sections are easier to manage in components.' },
      { option: 'Multi-page site', tradeoff: 'Better for lots of programs or resources, but needs more content and navigation planning.' },
    ],
    challenge: 'An education-focused landing page needs to explain who the initiative serves and what visitors can do next without making the first visit feel complicated.',
    nextSteps: 'Once program details are confirmed, adding a clear learning-path overview and a simple, accessible enquiry or application route could make the page more actionable.',
    quality: {
      testing: 'Check by hand: keyboard navigation, reduced-motion settings, and section layout on mobile.',
      validation: 'No clear public forms are shown here. If forms are added later, field rules and error messages should be tested in the real build.',
      security: 'No login is shown. If donations or personal data are collected, payment and data handling need to be reviewed in the actual implementation.',
      bugFixes: 'No bug-fix notes were shared, so nothing specific is listed here.',
    },
  },
  'apex-football': {
    problem: 'League fans need fixtures, standings, team info, and match updates in one place instead of jumping between different sources.',
    audience: 'Supporters following a community football league through the season.',
    features: [
      'Upcoming fixtures, match schedules, and league table views.',
      'Club profiles, player rankings, match statistics, and league news sections.',
      'A homepage that highlights the next fixture and top table positions.',
    ],
    decisions: [
      { choice: 'Next.js', rationale: 'Separate routes for fixtures, table, teams, and rankings keep related views organized.' },
      { choice: 'Stats alongside fixtures', rationale: 'Table context makes upcoming matches easier to understand at a glance.' },
      { choice: 'TypeScript', rationale: 'Typed data models help keep fixture and standings views consistent.' },
    ],
    alternatives: [
      { option: 'Social media only', tradeoff: 'Good for quick news, but hard to browse a full schedule and compare standings.' },
      { option: 'Single static page', tradeoff: 'Simple to publish, but gets cluttered as the season grows.' },
    ],
    challenge: 'Fixtures, standings, and rankings become misleading if results are stale or table calculations are inconsistent across sections.',
    nextSteps: 'A reliable match-data update workflow, season archive, and clear postponed or completed match states would make the league hub more dependable.',
    quality: {
      testing: 'Check by hand: table order and points, fixture dates, empty schedule states, and team links.',
      validation: 'The site looks like a public fan view. How data is updated and any editor checks are not visible publicly.',
      security: 'No fan login is shown. Admin access and any data or API credentials are not visible on the public site.',
      bugFixes: 'No bug-fix notes were shared, so nothing specific is listed here.',
    },
  },
  'corruption-newsbd24': {
    problem: 'Investigative stories and video reports are easier to miss when articles and topics are not organized in one clear place.',
    audience: 'Bengali readers looking for investigative journalism and video reports.',
    features: [
      'Bengali homepage featuring investigations and topic-based sections.',
      'Article pages with publication details, summaries, and reading time.',
      'A section for video reports with links to watch the videos.',
    ],
    decisions: [
      { choice: 'Next.js', rationale: 'Article, category, and video routes make each story easy to share and find again.' },
      { choice: 'Topic-led navigation', rationale: 'Categories help readers browse an archive instead of scrolling one long feed.' },
      { choice: 'TypeScript', rationale: 'Typed article fields keep titles, dates, authors, and categories consistent across pages.' },
    ],
    alternatives: [
      { option: 'Social media first', tradeoff: 'Good for reach, but weaker control over structure and long-term browsing.' },
      { option: 'Generic blog theme', tradeoff: 'Quicker to set up, but may not highlight investigations and video sections clearly.' },
    ],
    challenge: 'Readers need to distinguish reporting from opinion and find supporting context, while the site organizes many topics and formats in Bengali.',
    nextSteps: 'Adding visible sourcing and author information, a searchable archive, and captions or transcripts for video reports would improve trust and accessibility.',
    quality: {
      testing: 'Check by hand: article and category links, missing images or media, and date or author text.',
      validation: 'Readers see published stories, but editing rules, content checks, and moderation are not visible on the public site.',
      security: 'No reader login is shown. Editor accounts, publishing controls, comments, and any private keys need a code review.',
      bugFixes: 'No bug-fix notes were shared, so nothing specific is listed here.',
    },
  },
  zilian: {
    problem: 'Restaurant customers need to understand the menu, current offers, and available dining or catering options before they order or enquire.',
    audience: 'Diners in Dhaka looking for dine-in, takeaway, party booking, or catering.',
    features: [
      'A detailed menu with dish descriptions, serving options, and prices.',
      'Separate information for dine-in, takeaway, celebrations, and catering.',
      'Promotions and clear menu, contact, and reservation entry points.',
    ],
    decisions: [
      { choice: 'Next.js', rationale: 'A dedicated menu route and service sections suit a restaurant site with multiple kinds of visitor intent.' },
      { choice: 'Menu detail over a photo-only gallery', rationale: 'Descriptions, portion options, and prices help customers choose and plan before contacting the restaurant.' },
      { choice: 'Phone-based reservation action', rationale: 'A direct call is a lightweight booking path when real-time table inventory is not shown.' },
    ],
    alternatives: [
      { option: 'A third-party delivery marketplace as the whole site', tradeoff: 'Convenient ordering infrastructure, but less space for dine-in, catering, and brand information.' },
      { option: 'A static image menu', tradeoff: 'Simple to publish, but less accessible and harder to update or browse by dish.' },
    ],
    challenge: 'Restaurant information serves different needs—choosing a dish, planning a visit, arranging catering, or making a reservation—so visitors need a clear route to the right details.',
    nextSteps: 'A searchable menu with dietary labels, current offer dates, and a reservation flow that confirms availability would make planning a visit easier.',
    quality: {
      testing: 'Check by hand: menu navigation, offer dates, phone links, and how dish details look on mobile.',
      validation: 'Menu and contact actions are shown, but reservation or catering form rules and submission errors are not clear from the public site.',
      security: 'No customer login is shown. Any reservation tools, embedded third parties, or how contact data is stored are not clear from the public site.',
      bugFixes: 'No bug-fix notes were shared, so nothing specific is listed here.',
    },
  },
};
