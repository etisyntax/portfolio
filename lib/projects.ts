import type { StaticImageData } from "next/image";
import aurelle from "@/public/work/aurelle.webp";
import aurelleBooking from "@/public/work/aurelle-booking.webp";
import aurelleMenu from "@/public/work/aurelle-menu.webp";
import aurelleStaff from "@/public/work/aurelle-staff.webp";
import aurelleTakings from "@/public/work/aurelle-takings.webp";
import keystead from "@/public/work/keystead.webp";
import keysteadAdmin from "@/public/work/keystead-admin.webp";
import keysteadAgent from "@/public/work/keystead-agent.webp";
import keysteadBuyer from "@/public/work/keystead-buyer.webp";
import keysteadEdit from "@/public/work/keystead-edit.webp";
import keysteadListings from "@/public/work/keystead-listings.webp";
import keysteadProperty from "@/public/work/keystead-property.webp";
import lendloop from "@/public/work/lend.webp";
import lendloopIncoming from "@/public/work/lendloop-incoming.webp";
import lendloopListings from "@/public/work/lendloop-listings.webp";
import lendloopTools from "@/public/work/lend2.webp";
import nexora from "@/public/work/nexora-client.webp";
import nexoraAdmin from "@/public/work/nexora-admin.webp";
import nexoraDeveloper from "@/public/work/nexora-developer.webp";
import nexoraInvoice from "@/public/work/nexora-invoice.webp";
import nexoraProject from "@/public/work/nexora-project.webp";
import studyflow from "@/public/work/study.webp";
import studyflowDashboard from "@/public/work/study2.webp";
import studyflowHistory from "@/public/work/studyflow-history.webp";
import studyflowLesson from "@/public/work/studyflow-lesson.webp";
import studyflowPlan from "@/public/work/studyflow-plan.webp";
import studyflowPlayground from "@/public/work/studyflow-playground.webp";
import studyflowQuiz from "@/public/work/studyflow-quiz.webp";
import studyflowQuizzes from "@/public/work/studyflow-quizzes.webp";
import velora from "@/public/work/velora.webp";
import veloraAdmin from "@/public/work/velora-admin.webp";
import veloraCheckout from "@/public/work/velora-checkout.webp";
import veloraHomepage from "@/public/work/velora-homepage.webp";
import veloraProduct from "@/public/work/velora-product.webp";
import veloraShop from "@/public/work/velora2.webp";

type Row = [name: string, text: string];

export type Project = {
  slug: string;
  name: string;
  tag: string;
  intro: string;
  built: string[];
  live: string;
  code: string;
  cover: StaticImageData; // shown on the home page
  main: { src: StaticImageData; caption: string };
  overview: string[];
  why: string;
  features: Row[];
  shots: { src: StaticImageData; name: string; caption: string; phone?: boolean }[];
  shotsNote?: string;
  tech: Row[];
  hard: Row[];
  learned: string[];
  details: Row[];
};

export const projects: Project[] = [
  {
    slug: "lendloop",
    name: "LendLoop",
    tag: "Community lending platform",
    intro: "Neighbours lend each other tools they already own. Requests, answers and late returns each send their own email.",
    built: ["Next.js", "TypeScript", "Convex", "Clerk", "n8n"],
    live: "https://lendloop-hq.vercel.app",
    code: "https://github.com/etisyntax/lendloop",
    cover: lendloop,
    main: { src: lendloop, caption: "The LendLoop homepage." },
    overview: [
      "LendLoop is a web app for neighbours who want to borrow tools instead of buying them. Most people use a drill once or twice, then it sits in a cupboard. Borrowing one usually means a long chat, and nobody remembers when it's due back. LendLoop keeps the request, the dates and the reminders in one place.",
    ],
    why: "LendLoop began as a take home project for a developer role. I wanted to go past a simple listing site and solve the awkward part of lending, which is asking for your things back. So the app does the reminding.",
    features: [
      ["Tools", "Browse what's available and filter by category."],
      ["Requests", "Ask for the dates you need. Double bookings are blocked."],
      ["Answers", "Owners approve, decline or mark a tool as returned."],
      ["Pick up notes", "Kept private, and deleted when the tool comes back."],
      ["Emails", "Sent when a loan changes, and once a day when a tool is late."],
      ["Admin page", "Manage listings and loans, and award a Trusted Lender badge."],
    ],
    shots: [
      { src: lendloopTools, name: "Available tools", caption: "Everything neighbours can borrow, by category." },
      { src: lendloopIncoming, name: "Incoming requests", caption: "Owners see every loan and which emails went out." },
      { src: lendloopListings, name: "My listings", caption: "Owners add their tools and see which ones are out on loan." },
    ],
    tech: [
      ["Frontend", "Next.js, TypeScript and Tailwind CSS, hosted on Vercel."],
      ["Database", "Convex stores the tools, loans and email records. The loan rules run there too, so the browser can't skip them."],
      ["Authentication", "Clerk handles sign up and sign in."],
      ["Integrations", "n8n runs the automations and sends emails through Gmail."],
      ["Payments", "None, because borrowing is free."],
    ],
    hard: [
      ["Never sending the same email twice", "Each email has its own key in the database. The automation must claim that key before sending, so running it again sends nothing extra."],
      ["Trusting messages between two systems", "The app and the automation sign every message they exchange. Anything unsigned, changed or older than five minutes is refused."],
      ["Coping when email fails", "The loan is saved first, then the email is sent. If sending fails, it tries again, and the admin gets an alert."],
    ],
    learned: [
      "Keeping important rules on the server.",
      "Planning for the same message arriving twice.",
      "Connecting separate services securely.",
      "Testing with real accounts and real inboxes.",
    ],
    details: [
      ["Project type", "Full stack web app"],
      ["Technologies", "Next.js, TypeScript, Tailwind CSS, Convex, Clerk, n8n"],
      ["Status", "Live"],
      ["Timeline", "December 2026"],
      ["My role", "Design and full stack development"],
    ],
  },
  {
    slug: "aurelle",
    name: "Aurelle",
    tag: "Restaurant website and dashboards",
    intro: "Guests book a table or order food from three kitchens. Staff run each kitchen, and the owner sees the takings.",
    built: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase"],
    live: "https://aurelle-hq.vercel.app",
    code: "https://github.com/etisyntax/AURELLE",
    cover: aurelle,
    main: { src: aurelle, caption: "The Aurelle homepage." },
    overview: [
      "Aurelle is a website and management system for a restaurant with kitchens in Lagos, Abuja and Port Harcourt. Guests book tables, order for delivery or pickup and follow their orders. Each kitchen's staff handle their own bookings and orders. The owner sees every kitchen from one dashboard.",
      "It's a personal project, built from a client-style brief. The restaurant isn't real.",
    ],
    why: "I wanted to go past a restaurant site that only shows a menu. The harder part is what happens after a guest books or orders: the right kitchen has to see it, the table has to be free, and the owner has to know what came in.",
    features: [
      ["Table booking", "Pick a kitchen, date and party size, and see the times that are free."],
      ["Online ordering", "Delivery or pickup, with delivery areas and fees for each kitchen."],
      ["Order tracking", "Guests follow an order from received to delivered."],
      ["Guest accounts", "Bookings, past orders, saved details and an Order again button."],
      ["Kitchen orders board", "New, In the kitchen and Ready, with timers and a sound for new orders."],
      ["Sold out dishes", "Staff mark a dish sold out at their kitchen, and it comes back the next day."],
      ["Takings", "Every order listed by day or month, with statements to download as CSV or PDF."],
      ["Team and menu", "The owner adds staff by email address, gives them a kitchen and changes menu prices."],
    ],
    shots: [
      { src: aurelleBooking, name: "Book a table", caption: "Choose a kitchen, guests and date, then a free time." },
      { src: aurelleMenu, name: "Menu", caption: "Dishes with photos and prices. Guests add them to an order from here." },
      { src: aurelleStaff, name: "Kitchen orders", caption: "Staff move each order from new to ready, with a timer on every ticket." },
      { src: aurelleTakings, name: "Admin takings", caption: "Totals, each kitchen and the best sellers, from today to the last 12 months." },
    ],
    shotsNote: "The staff and admin screens show sample data.",
    tech: [
      ["Frontend", "Next.js 15 with the App Router, TypeScript and Tailwind CSS 4."],
      ["Database", "Supabase Postgres. Prices, totals and booking rules are worked out there, so the browser can't change them."],
      ["Authentication", "Supabase Auth, with guest, staff and admin roles. Only an admin can give someone staff or admin access."],
      ["Live updates", "Supabase Realtime refreshes the staff screens, with a regular check as a backup."],
      ["Testing", "More than 100 database checks, covering guests, customers, staff and the admin."],
      ["Payments", "Guests pay on delivery or at pickup. Online card payment is planned."],
      ["Hosting", "Vercel, in a region close to the database."],
    ],
    hard: [
      ["Not overbooking a time", "Two guests can try to book the last seats at the same moment. The database handles bookings for the same kitchen and time one after the other, and counts the guests before it accepts each one."],
      ["Keeping each kitchen separate", "Staff in Lagos shouldn't see Abuja's orders. The database checks each person's role and kitchen, so the rule holds even if someone goes around the interface."],
      ["Orders sent twice", "A double tap or a slow network can send the same order again. Each order carries its own key, so a repeat returns the first order and doesn't create a new one."],
    ],
    learned: [
      "Designing one system for guests, staff and an owner.",
      "Handling two people booking at the same moment.",
      "Testing database rules as each kind of user.",
      "Keeping prices and totals on the server.",
    ],
    details: [
      ["Project type", "Full stack restaurant website"],
      ["Technologies", "Next.js 15, React 19, TypeScript, Tailwind CSS 4, Supabase, Vercel"],
      ["Status", "Live, with card payments planned"],
      ["Timeline", "December 2026"],
      ["My role", "Design and full stack development"],
    ],
  },
  {
    slug: "velora",
    name: "Velora",
    tag: "Fashion online store",
    intro: "An online store for clothing, footwear and accessories, with a full admin dashboard for running it.",
    built: ["React", "Tailwind CSS", "Supabase", "Paystack"],
    live: "https://velora-hq.vercel.app",
    code: "https://github.com/etisyntax/Velora",
    cover: velora,
    main: { src: velora, caption: "The homepage, with its slideshow." },
    overview: [
      "Velora is a complete online store, built as a personal project. Shoppers can browse more than 100 products, choose a colour and size, pay online and follow their order. The owner manages products, stock, orders and the homepage from a private dashboard.",
      "It's for brands that sell through chats and direct messages, where stock, payments and orders are easy to lose track of. Velora puts them all in one place.",
    ],
    why: "I wanted to build a store that works all the way through, not just a set of nice product pages. The difficult part of ecommerce starts when someone taps Pay. Is the item still in stock? Did the money really arrive? What happens if they tap twice? I built Velora to answer those questions properly.",
    features: [
      ["Browse and search", "By department, size, colour, stock and sale."],
      ["Live stock", "Sold out sizes can't be selected."],
      ["Checkout", "Card payment, promo codes, and standard or express delivery."],
      ["Accounts", "Saved items, order tracking, and reviews from real buyers only."],
      ["Owner's overview", "Sales, orders to pack, low stock and best sellers."],
      ["Products and orders", "Photos, stock for every size, and delivery updates."],
      ["Homepage editor", "Change the slideshow, featured outfit and promo without code."],
      ["Searches", "See what shoppers look for and what the store doesn't have."],
    ],
    shots: [
      { src: veloraShop, name: "Shop", caption: "Products arranged by department, with filters and live counts." },
      { src: veloraProduct, name: "Product page", caption: "Swipe through photos, check the size guide and add to bag.", phone: true },
      { src: veloraCheckout, name: "Checkout", caption: "Contact, delivery and payment, with the total always in view." },
      { src: veloraAdmin, name: "Admin overview", caption: "What sold, what to pack and what is running low." },
      { src: veloraHomepage, name: "Homepage editor", caption: "The owner updates the shop front without a developer." },
    ],
    shotsNote: "The checkout and admin screens show sample data.",
    tech: [
      ["Frontend", "React and Vite, styled with Tailwind CSS. The storefront and admin are separate sections of one app."],
      ["Database", "PostgreSQL on Supabase, with 16 tables. Every colour and size has its own stock count."],
      ["Authentication", "Supabase Auth. Admins and customers use the same sign in form, and their role decides where they land."],
      ["Security", "Database rules make sure customers only see their own orders. Only an admin can open the dashboard data."],
      ["Payments", "Paystack in test mode. A server function confirms each payment before the order is marked as paid."],
      ["Hosting", "Vercel, with a daily job that keeps the database awake."],
    ],
    hard: [
      ["Selling the last item only once", "Two people can try to buy the last coat at the same moment. The database locks the stock while it creates an order, so only one of them gets it. The item is held during payment. If the order is still unpaid after 30 minutes, the item goes back on sale when the next order comes in."],
      ["Knowing a payment is real", "A browser can be tampered with, so its word isn't enough. The server asks Paystack directly whether the payment succeeded and checks that the amount covers the order. The Pay button also ignores double taps, so one purchase creates one order."],
      ["The blank page after sign in", "After signing in, the page stayed blank until it was refreshed. The app was loading the customer's profile before the sign in had finished. I moved that step to run afterwards, and added a time limit so the page can't get stuck waiting."],
    ],
    learned: [
      "Prices, discounts and stock should be worked out on the server, never trusted from the browser.",
      "Database rules protect data better than hiding buttons on the screen.",
      "Payments need a plan for failure: closed windows, slow networks and double taps.",
      "A store has two users. The owner's side needs as much care as the shopper's.",
    ],
    details: [
      ["Project type", "Full stack ecommerce website"],
      ["Technologies", "React, Vite, Tailwind CSS, Supabase, PostgreSQL, Paystack, Vercel"],
      ["Status", "Live, with payments in test mode"],
      ["Timeline", "12 to 22 December 2026"],
      ["My role", "Designer and full stack developer"],
    ],
  },
  {
    slug: "keystead",
    name: "Keystead",
    tag: "Real estate marketplace",
    intro: "A property site for Nigeria where invited agents list homes for sale and rent, and buyers search, save and enquire in one place.",
    built: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase"],
    live: "https://keystead-hq.vercel.app",
    code: "https://github.com/etisyntax/keystead",
    cover: keystead,
    main: { src: keystead, caption: "The homepage, with its search card." },
    overview: [
      "Keystead is a property marketplace covering Lagos, Abuja, Port Harcourt, Ibadan and Enugu. Buyers and renters filter homes, save the ones they like and contact the agent. Agents manage their listings, photos and enquiries from their own dashboard. The admin decides who can list, and approves every home before it goes live.",
      "It's designed around a common problem on property sites: fake listings, recycled photos and agents who never reply.",
    ],
    why: "Finding a home online in Nigeria often means scrolling past listings that are long gone or never existed. I wanted to build a marketplace where trust is part of the design. Only invited agents can list, every home is checked before it appears, and buyers can reach a real person.",
    features: [
      ["Search and filters", "By city, area, property type, bedrooms, price, and buy or rent."],
      ["Saved homes and searches", "A saved search shows how many new homes have matched since your last visit."],
      ["Enquiries", "Buyers send an enquiry from the listing, and agents reply by WhatsApp, call or email."],
      ["Agent dashboard", "Add listings, upload photos, track views and saves, and see a listing strength score."],
      ["Listing approval", "Nothing goes live until the admin approves it."],
      ["Invite-only agents", "The admin adds an email, and signing up with it opens the agent dashboard."],
      ["Admin overview", "Site figures, members, every enquiry, and an alert when an agent leaves a buyer waiting over a day."],
      ["A menu for each role", "Laptops get a sidebar and phones get a bottom tab bar."],
    ],
    shots: [
      { src: keysteadListings, name: "Listings with filters", caption: "Search by city, area, type, bedrooms and price." },
      { src: keysteadProperty, name: "Property page", caption: "The photo gallery, home details and the agent to contact." },
      { src: keysteadAgent, name: "Agent overview", caption: "New enquiries first, then views, saves and listings that need attention." },
      { src: keysteadEdit, name: "Edit listing", caption: "Photo upload, details and a strength score that suggests improvements." },
      { src: keysteadAdmin, name: "Admin overview", caption: "Listings waiting for review, site figures and slow-reply alerts." },
      { src: keysteadBuyer, name: "Buyer home on a phone", caption: "Search first, then saved homes and new listings.", phone: true },
    ],
    shotsNote: "The homes are sample listings, and the dashboards show sample data.",
    tech: [
      ["Frontend", "Next.js 16 with the App Router, React 19 and Tailwind CSS 4. Pages render on the server, and only small interactive parts run in the browser. Listing pages are cached and refresh when a listing changes."],
      ["Database", "Supabase Postgres, with tables for listings, photos, agents, invites, enquiries, saved homes and saved searches. Row level security means each person only sees what they're allowed to."],
      ["Authentication", "Supabase Auth with email and password, plus password reset. Roles live in the database and decide where each person lands after signing in."],
      ["Storage", "Agents' photos are resized in the browser before upload, then stored in Supabase Storage."],
      ["Integrations", "WhatsApp click-to-chat for agent replies."],
      ["Payments", "None by design. Keystead connects buyers to agents, and the deal happens between them."],
      ["Hosting", "Vercel."],
    ],
    hard: [
      ["Permissions that can't be bypassed", "Hiding admin buttons isn't enough, because anyone can call the database directly. I moved the rules into the database itself. Security policies decide who can read and write, database functions handle approvals and invites, and a trigger stops agents from publishing their own listings or faking view counts."],
      ["Invite-only agents", "When an admin adds an email, the account has to become an agent automatically, whether the person signs up later or already has an account. A database function runs on sign-up and claims the invite. If the account already exists, the same function runs straight away."],
      ["Abuse and honest numbers", "A public enquiry form can be flooded, and view counts can be faked with a script. I limited enquiries to 5 an hour per email, with no repeat on the same home within 10 minutes. Each visitor counts as one view per home each hour, using a one-way hash so their IP address is never stored."],
    ],
    learned: [
      "Designing security in the database first, instead of relying on what the interface hides.",
      "Using Next.js 16 caching so pages stay fast but still show changes quickly.",
      "Shaping one product around three different users, each with their own menu and starting page.",
      "Thinking about trust as a product feature: approvals, invites and reply-time alerts.",
    ],
    details: [
      ["Project type", "Real estate marketplace"],
      ["Technologies", "Next.js 16, React 19, TypeScript, Tailwind CSS 4, Supabase, Vercel"],
      ["Status", "Live, with sample homes"],
      ["Timeline", "December 2026"],
      ["My role", "Solo: design, development, database and deployment"],
    ],
  },
  {
    slug: "nexora",
    name: "Nexora",
    tag: "Client portal for a software studio",
    intro: "Clients request projects, talk to their developer and track invoices in one place.",
    built: ["React", "Supabase", "PostgreSQL"],
    live: "https://usenexora-hq.vercel.app",
    code: "https://github.com/etisyntax/Nexora",
    cover: nexora,
    main: { src: nexora, caption: "The client dashboard, with active projects and unpaid invoices." },
    overview: [
      "Nexora is a web app for small software studios and their clients. Project details often end up spread across chats, emails and bank alerts. Nexora keeps the request, the build, the files and the invoices together, so both sides can see where things stand.",
    ],
    why: "I wanted to build something closer to a real business tool than a simple website. A studio portal was a good test because clients, developers and admins all use the same data, but each should see only their part.",
    features: [
      ["Requests", "Clients send a brief with a budget, deadline and files."],
      ["Progress", "Clients follow each project on a timeline."],
      ["Chat", "Clients and developers message in real time, share files and see when a message is read."],
      ["Handover", "Clients approve finished work or ask for changes."],
      ["Invoices", "Admins bill in Naira and confirm payments."],
      ["Support", "Clients open tickets and get replies in the same thread."],
    ],
    shots: [
      { src: nexoraProject, name: "Project page", caption: "Progress, files and chat for one project." },
      { src: nexoraDeveloper, name: "Developer workspace", caption: "A developer sees only the projects assigned to them." },
      { src: nexoraAdmin, name: "Admin control center", caption: "Payments by month, and everything waiting for a decision." },
      { src: nexoraInvoice, name: "Invoice builder", caption: "Line items with a live preview." },
    ],
    shotsNote: "These screens show sample data.",
    tech: [
      ["Frontend", "React 19, React Router and Vite, with a separate area for each role."],
      ["Database", "Supabase Postgres. Row level security decides what each person can read or change."],
      ["Authentication", "Supabase Auth. New accounts start as clients, and approved developer emails get the developer role automatically."],
      ["Real time and files", "Supabase Realtime runs the chat, ticket replies and team notes. Project files sit in Supabase Storage."],
      ["Payments", "Clients submit their payment and an admin confirms it. Card payments with Paystack are planned."],
      ["Hosting", "Vercel."],
    ],
    hard: [
      ["Keeping each role in its place", "Hiding a button does not protect data. I put the access rules in the database, so a client cannot open another client's project even by going around the interface."],
      ["A chat that would not send", "The messages table had security switched on but no rules, so the database blocked every message. I added rules that let only the client and the assigned developer write, while admins can read."],
      ["Letting clients approve work safely", "Clients needed to update a project's status and nothing else. A database trigger now checks each change and rejects anything outside approving or requesting changes."],
    ],
    learned: [
      "Planning permissions before building screens.",
      "Working with Postgres policies, triggers and live updates.",
      "Designing one product for three kinds of users.",
    ],
    details: [
      ["Project type", "Full stack web app"],
      ["Technologies", "React, Vite, Supabase, Postgres, Vercel"],
      ["Status", "Live, with card payments planned"],
      ["Timeline", "December 2026"],
      ["My role", "Design and development"],
    ],
  },
  {
    slug: "studyflow",
    name: "StudyFlow",
    tag: "Learning platform",
    intro: "Students read lessons, practise code and take quizzes, then get a revision plan built from their mistakes.",
    built: ["React", "Supabase", "PostgreSQL"],
    live: "https://studyflow-hazel-omega.vercel.app",
    code: "https://github.com/etisyntax/Studyflow",
    cover: studyflow,
    main: { src: studyflowDashboard, caption: "The student dashboard, on the demo account." },
    overview: [
      "StudyFlow is a web development learning platform for students. It brings lessons, a live code playground, quizzes and progress tracking into one place.",
      "It covers 7 courses (HTML, CSS, Bootstrap, Tailwind CSS, JavaScript, TypeScript and React), with 100 lessons and 27 quizzes.",
    ],
    why: "Students learning to code jump between scattered sites. They read on one, practise on another and test on a third. After a quiz, they get a score but no idea what to study next. I wanted one place that teaches, tests, and then tells each student exactly where they're weak.",
    features: [
      ["Revision plan", "Ranks the lessons a student is weakest in, using their wrong answers."],
      ["Secure quizzes", "Answers are checked on the server. The right one isn't sent until the student has answered."],
      ["Code playground", "Write HTML, CSS, JavaScript or React and see the result."],
      ["Progress tracking", "Completed lessons, course progress and a personal dashboard."],
      ["12 badges", "Milestones that keep students going."],
      ["Quiz history", "Every attempt, with filters and a CSV download."],
      ["Accounts", "Sign up, log in and reset a password by email."],
    ],
    shots: [
      { src: studyflowPlan, name: "Revision plan", caption: "After every quiz, the lessons to review, weakest first." },
      { src: studyflowPlayground, name: "Code playground", caption: "A live editor, inside a lesson or full screen." },
      { src: studyflowQuiz, name: "Quiz in progress", caption: "Each answer is checked by the server, with feedback." },
      { src: studyflowQuizzes, name: "Quizzes", caption: "27 quizzes, filtered by topic and difficulty." },
      { src: studyflowHistory, name: "Quiz history", caption: "Every attempt with scores, filters and CSV export." },
      { src: studyflowLesson, name: "Lesson page", caption: "Short sections with examples, and progress at the top." },
    ],
    tech: [
      ["Frontend", "React with Vite and React Router. Reusable components and plain CSS with shared variables."],
      ["Database", "PostgreSQL on Supabase, with 7 linked tables. Each question links to the lesson it tests, which powers the revision plan."],
      ["Security", "Row level security, so each student only reads their own data. Quiz answers live in a hidden column that only database functions can read."],
      ["Authentication", "Supabase Auth with email and password, protected routes, and password reset by email."],
      ["Server logic", "Two database functions, check_answer and submit_quiz, check answers and calculate scores on the server."],
      ["Hosting", "Vercel, with automatic deploys on every push to GitHub."],
    ],
    hard: [
      ["Hiding quiz answers", "My first version sent answers to the browser, where anyone could find them in developer tools. I moved checking into database functions. The browser sends a choice, and only then gets back the result and the right answer. Scores are calculated on the server too."],
      ["Stopping infinite loops", "A student's while (true) could freeze the whole page. I run JavaScript in a Web Worker on its own thread, and stop it after 5 seconds idle or 30 seconds in total. HTML and React previews run in a sandboxed iframe."],
      ["Keeping the revision plan", "The plan vanished when a student opened a lesson and came back. I saved the result in sessionStorage, so it stays until they finish reviewing."],
    ],
    learned: [
      "Building a full product in React, from components and state to routing and Context.",
      "Designing a relational database, and protecting it with row level security.",
      "Why anything sent to the browser is public, and how to keep logic on the server.",
      "Running students' code separately from the page with Web Workers and iframes.",
    ],
    details: [
      ["Project type", "Web application, EdTech"],
      ["Technologies", "React, Vite, React Router, Supabase, PostgreSQL, Vercel"],
      ["Status", "Live"],
      ["Timeline", "September to November 2026"],
      ["My role", "Solo developer: design, frontend, database and deployment"],
    ],
  },
];
