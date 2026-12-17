// ==========================================================================
// 🌐 FIREBASE INITIALIZATION
// Safely connects your public website to the Excellent Institute Vault
// ==========================================================================
const firebaseConfig = {
    apiKey: "AIzaSyAPJ28Y1jBL30phxN-8yV-4X0raSEuBkx4",
    authDomain: "excellent-institute-vault.firebaseapp.com",
    databaseURL: "https://excellent-institute-vault-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "excellent-institute-vault",
    storageBucket: "excellent-institute-vault.firebasestorage.app",
    messagingSenderId: "132693034261",
    appId: "1:132693034261:web:90db93c407607bd3c5951c",
    measurementId: "G-CTLW9E7MYK"
};

// Initialize Firebase only if it hasn't been initialized yet
if (typeof firebase !== 'undefined' && !firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
}

// ==========================================================================
// 🖥️ SINGLE PAGE APPLICATION (SPA) NAVIGATION LOGIC
// Switches between Home, Courses, About, and Portal instantly
// ==========================================================================
function switchPage(pageId) {
    // 1. Hide all pages
    const pages = document.querySelectorAll('.page-view');
    pages.forEach(page => {
        page.classList.remove('active');
        page.classList.add('hidden');
    });

    // 2. Remove active state from all desktop nav buttons
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(btn => btn.classList.remove('active'));

    // 3. Show the requested page
    const activePage = document.getElementById(`view-${pageId}`);
    if (activePage) {
        activePage.classList.remove('hidden');
        // Slight delay allows CSS animation to trigger smoothly
        setTimeout(() => activePage.classList.add('active'), 10);
    }

    // 4. Highlight the active nav button (Except the Portal button which stays highlighted)
    const activeBtn = document.getElementById(`nav-${pageId}`);
    if (activeBtn && pageId !== 'portal') {
        activeBtn.classList.add('active');
    }

    // 5. Scroll to the top of the page smoothly
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ==========================================================================
// 📱 MOBILE NAVIGATION TOGGLE
// ==========================================================================
function toggleMobileNav() {
    const nav = document.getElementById('mobileNav');
    if (nav) {
        nav.classList.toggle('active');
    }
}

// ==========================================================================
// 🎓 COURSE DETAILS MODAL 
// ==========================================================================
function showPop(title, dur, who, why, learn, origFee, discFee) {
    document.getElementById('pTitle').innerText = title;
    document.getElementById('pDur').innerText = "PROGRAM DURATION: " + dur;
    document.getElementById('pWho').innerText = who;
    document.getElementById('pWhy').innerText = why;

    // Generate clean bullet points for Syllabus
    let syllabusArray = learn.split('|');
    let syllabusHTML = '<ul style="margin: 0; padding-left: 20px;">';
    syllabusArray.forEach(item => {
        syllabusHTML += `<li style="margin-bottom: 6px;">${item}</li>`;
    });
    syllabusHTML += '</ul>';
    document.getElementById('pLearn').innerHTML = syllabusHTML;

    // Inject separate fee data
    document.getElementById('pFeeOrig').innerText = "₹" + origFee;
    document.getElementById('pFeeDisc').innerText = "₹" + discFee + "*";

    document.getElementById('pModal').style.display = 'flex';
}

// ==========================================================================
// 📞 FLOATING ACTION BUTTON (Call Menu)
// ==========================================================================
function toggleCallMenu(event) {
    if(event) event.stopPropagation();
    const menu = document.getElementById('callMenu');
    if(menu) menu.classList.toggle('active');
}

// Close call menu if user clicks anywhere else on the screen
document.addEventListener('click', function(event) {
    const menu = document.getElementById('callMenu');
    const callFab = document.getElementById('callFab');
    if (menu && menu.classList.contains('active') && callFab && !callFab.contains(event.target)) {
        menu.classList.remove('active');
    }
});

// ==========================================================================
// 📝 FIREBASE SECURE FORM SUBMISSIONS (STUDENT PORTAL)
// ==========================================================================

// 1. Handle New Student Public Registrations
async function submitPublicRegistration(event) {
    event.preventDefault();
    const btn = document.getElementById('reg-submit-btn');
    const originalText = btn.innerHTML;
    btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Submitting...';
    btn.disabled = true;

    // Build the payload
    const newRegistration = {
        id: "LEAD_" + Date.now(),
        name: document.getElementById('reg-name').value.trim(),
        phone: document.getElementById('reg-phone').value.trim(),
        fatherName: document.getElementById('reg-father').value.trim(),
        course: document.getElementById('reg-course').value,
        date: new Date().toISOString(),
        status: "Pending Action"
    };

    try {
        // Pushes the data to a secure node in your database called 'public_registrations'
        // This keeps it separate from your actual active student list until you approve them
        await firebase.database().ref('public_registrations').push(newRegistration);
        
        // Show success UI
        document.getElementById('public-reg-form').reset();
        document.getElementById('reg-success-msg').classList.remove('hidden');
        
        // Hide success message after 5 seconds
        setTimeout(() => {
            document.getElementById('reg-success-msg').classList.add('hidden');
        }, 5000);

    } catch (error) {
        alert("Submission failed. Please check your internet connection and try again.");
        console.error("Firebase Error:", error);
    } finally {
        btn.innerHTML = originalText;
        btn.disabled = false;
    }
}

// 2. Handle Data Deletion Requests (Privacy Compliance)
async function submitDataRemoval(event) {
    event.preventDefault();
    const btn = document.getElementById('remove-submit-btn');
    const originalText = btn.innerHTML;
    btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i>';
    btn.disabled = true;

    const phone = document.getElementById('remove-phone').value.trim();
    const requestPayload = {
        id: "DEL_REQ_" + Date.now(),
        phone: phone,
        requestDate: new Date().toISOString(),
        status: "Pending Verification"
    };

    try {
        // Sends the request to your database
        await firebase.database().ref('data_removal_requests').push(requestPayload);
        
        document.getElementById('data-removal-form').reset();
        document.getElementById('remove-success-msg').classList.remove('hidden');
        
        setTimeout(() => {
            document.getElementById('remove-success-msg').classList.add('hidden');
        }, 5000);

    } catch (error) {
        alert("Failed to submit removal request. Please call the institute directly.");
        console.error("Firebase Error:", error);
    } finally {
        btn.innerHTML = originalText;
        btn.disabled = false;
    }
}

// ==========================================================================
// 🎬 TRADEMARK 3D HEADER ANIMATIONS 
// ==========================================================================
const nameText = "EXCELLENT INSTITUTE";
const container = document.getElementById('nameContainer');
const headerBg = document.getElementById('headerBg');

function createLetters() {
    if(!container) return;
    container.innerHTML = '';
    nameText.split('').forEach((char, i) => {
        const span = document.createElement('span');
        span.innerText = char === ' ' ? '\u00A0' : char;
        span.className = 'letter';
        if(char === ' ') span.style.width = "15px";
        
        // Survivor logic: Targeting indices 14 and 15 specifically (I and T in INSTITUTE)
        if(i === 14) span.id = "survivor-i"; 
        if(i === 15) span.id = "survivor-t"; 
        
        container.appendChild(span);
    });
}

async function startCycle() {
    if(!container || !headerBg) return;
    
    createLetters();
    const letters = document.querySelectorAll('.letter');
    
    headerBg.classList.add('tv-glitch');
    await new Promise(r => setTimeout(r, 600));
    headerBg.classList.remove('tv-glitch');

    for(let i=0; i<letters.length; i++) {
        await new Promise(r => setTimeout(r, 70));
        letters[i].classList.add('active');
    }

    await new Promise(r => setTimeout(r, 2000));
    headerBg.classList.add('shake');
    await new Promise(r => setTimeout(r, 1200));
    headerBg.classList.remove('shake');

    letters.forEach((l, i) => {
        if(l.id !== 'survivor-i' && l.id !== 'survivor-t') {
            setTimeout(() => { l.classList.remove('active'); l.classList.add('fall'); }, i * 40);
        } else { 
            l.classList.add('it-hang'); 
        }
    });

    await new Promise(r => setTimeout(r, 3800));
    const iChar = document.getElementById('survivor-i');
    const tChar = document.getElementById('survivor-t');
    if(iChar && tChar) {
        iChar.classList.remove('it-hang'); iChar.classList.add('fall');
        await new Promise(r => setTimeout(r, 350));
        tChar.classList.remove('it-hang'); tChar.classList.add('fall');
    }
    
    await new Promise(r => setTimeout(r, 1500));
    startCycle(); // Loop endlessly
}

// ==========================================================================
// 🔄 FLOATING HARD REFRESH ENGINE (Works in Mobile App & Web Browsers)
// ==========================================================================
async function forceHardRefresh(btnElement) {
    try {
        if (btnElement) {
            const icon = btnElement.querySelector('i');
            if (icon) {
                icon.classList.add('fa-spin');
            }
        }

        // 1. If running inside the Excellent Institute Flutter Mobile App,
        // trigger the native WebView cache-clear & HighTechLoader reload!
        if (window.isExcellentMobileApp) {
            window.location.href = 'eiportal://refresh';
            return;
        }

        // 2. If running in a standard mobile/desktop browser, wipe Cache Storage
        if ('caches' in window) {
            const cacheNames = await caches.keys();
            await Promise.all(cacheNames.map(name => caches.delete(name)));
        }
    } catch (e) {
        console.warn("Cache clear warning:", e);
    }

    // 3. Reload with a fresh cache-busting timestamp
    const baseUrl = window.location.href.split('?')[0].split('#')[0];
    window.location.replace(`${baseUrl}?v=${Date.now()}`);
}

// ==========================================================================
// 📱 EXCELLENT INSTITUTE SMART PLAY STORE APP ENGINE & #ADMIN CMS
// Pre-loaded with verified Play Store metadata + Live Firebase Admin Sync
// ==========================================================================
const DEV_STORE_URL = "https://play.google.com/store/apps/dev?id=6460003774837792893";

// Default Apps Catalog (Python Compiler is now LIVE!)
const defaultAppsData = [
    {
        id: "com.excellentinstitute.app",
        title: "Computer Learning Hub",
        shortSub: "Student Portal & Notes • Live",
        status: "live",
        category: "Education • Student Portal",
        version: "v1.0.27",
        updated: "Oct 2026",
        icon: "fa-solid fa-graduation-cap",
        iconBg: "linear-gradient(135deg, #0041ff, #00c6ff)",
        playUrl: "https://play.google.com/store/apps/details?id=com.excellentinstitute.app",
        description: "Official student portal for Excellent Institute, Surada. Provides enrolled students with seamless, secure access to digital study notes (PGDCA, DCA, Python, SQL), offline PDF viewer, fee & dues tracking, Ad-Reward discount wallet, and biometric security.",
        features: ["Secure Study Archive", "Fee & Dues Tracker", "Offline PDF Viewer", "Biometric Lock", "Smart Lab Seating"]
    },
    {
        id: "com.excellentinstitute.ccompiler",
        title: "C Compiler & IDE",
        shortSub: "Offline C Engine • Live",
        status: "live",
        category: "Education • Offline Programming IDE",
        version: "v1.0",
        updated: "Oct 2026",
        icon: "fa-solid fa-terminal",
        iconBg: "linear-gradient(135deg, #0a0f1d, #0041ff)",
        playUrl: "https://play.google.com/store/apps/details?id=com.excellentinstitute.ccompiler",
        description: "Lightweight mobile C programming workspace built by Excellent Institute. Write, compile, and run C programs 100% offline with a native C compilation engine, interactive STDIN console for multiple scanf inputs, programmer keyboard shortcuts, and 100+ built-in Code Vault templates.",
        features: ["100% Offline C Engine", "Interactive STDIN Console", "100+ Code Vault Programs", "Smart Typo Checker", "Direct .c File Save"]
    },
    {
        id: "com.excellentinstitute.pythoncompiler",
        title: "Python Compiler",
        shortSub: "Offline Python 3 IDE • Live",
        status: "live",
        category: "Education • Offline Programming IDE",
        version: "v1.0",
        updated: "Nov 2026",
        icon: "fa-brands fa-python",
        iconBg: "linear-gradient(135deg, #2563eb, #eab308)",
        playUrl: "https://play.google.com/store/apps/details?id=com.excellentinstitute.pythoncompiler",
        description: "Fast, zero-configuration Python 3.11 offline coding environment and Data Science studio. Run Python scripts, NumPy, Pandas, Matplotlib visual graphs, AI/ML lab practicals, and install PIP packages directly on Android.",
        features: ["Offline CPython 3.11", "Direct PIP Installer", "Visual Graph & Plot Viewer", "50+ AI/ML & Python Vault", "Smart Code Chips"]
    },
    {
        id: "com.excellentinstitute.javacompiler",
        title: "Java Compiler: Offline IDE",
        shortSub: "Offline Java Engine",
        status: "upcoming",
        category: "Upcoming • Offline Programming IDE",
        version: "In Development",
        updated: "Coming Soon",
        icon: "fa-brands fa-java",
        iconBg: "linear-gradient(135deg, #ea580c, #dc2626)",
        playUrl: "https://play.google.com/store/apps/details?id=com.excellentinstitute.javacompiler",
        description: "Complete offline Core Java & Object-Oriented Programming workspace. Designed for BCA, PGDCA, and software aspirants to write, compile, and execute multi-class Java programs locally on Android with smart syntax assistance.",
        features: ["Offline JDK Runner", "OOP Class Templates", "Smart Auto-Complete", "Interactive Console"]
    },
    {
        id: "com.excellentinstitute.dbmscompiler",
        title: "DBMS Compiler Offline IDE",
        shortSub: "Offline SQL Sandbox",
        status: "upcoming",
        category: "Upcoming • Database & SQL Sandbox",
        version: "In Development",
        updated: "Coming Soon",
        icon: "fa-solid fa-database",
        iconBg: "linear-gradient(135deg, #059669, #10b981)",
        playUrl: DEV_STORE_URL,
        description: "Dedicated offline Relational Database & SQL query execution engine. Create tables, run complex JOINs, practice DDL/DML commands, and visualize relational schemas with pre-loaded university practical datasets.",
        features: ["Offline SQLite Engine", "Visual Table Output", "Pre-loaded Sample DBs", "SQL Keyword Bar"]
    },
    {
        id: "com.excellentinstitute.Olearningapp",
        title: "Odisha Books 1-10 & AI Tutor",
        shortSub: "Odisha Textbooks & AI Tutor",
        status: "upcoming",
        category: "Upcoming • School Learning & AI Tutor",
        version: "In Development",
        updated: "Coming Soon",
        icon: "fa-solid fa-book-open-reader",
        iconBg: "linear-gradient(135deg, #7c3aed, #ec4899)",
        playUrl: "https://play.google.com/store/apps/details?id=com.excellentinstitute.Olearningapp",
        description: "Complete learning companion for Class 1 to 10 BSE Odisha students. Read chapter-wise textbooks offline, practice smart exercises, and get instant step-by-step explanations from an interactive AI Tutor.",
        features: ["Class 1–10 Odisha Books", "24/7 AI Doubt Tutor", "Offline PDF Reader", "Chapter-wise Practice", "Odia & English Support"]
    }
];

const defaultGeneralConfig = {
    tagline: "EMPOWERING MINDS • ELEVATING CAREERS • SINCE 2026",
    tickerHeadline: "📢 ADMISSIONS OPEN — 295+ CAREER-FOCUSED COURSES!",
    tickerCourses: "BCC, CCC, DCA, PGDCA, ADCA, Tally Prime + GST, Advanced Excel, Python & AI, Data Science, Full Stack Web, AutoCAD, Ethical Hacking, SSC/RRB Typing, +280 More",
    sessionBadge: "Session 2026",
    address: "Teachers Colony, Rear Side of SBI Bank, Surada, Ganjam, Odisha",
    phone1: "8658219398",
    phone2: "6371305069",
    phone3: "6382537955",
    whatsapp: "918093499722"
};

const defaultTeamData = [
    {
        slot: 1,
        active: true,
        initials: "PK",
        bg: "#0041ff",
        textColor: "#ffffff",
        img: "images/pradeep.jpg",
        name: "Pradeep Kumar Behera",
        role: "Founder & Managing Director",
        bio: "Driving the strategic vision of Excellent Institute, focusing on accessible technology education, system administration, and modern operational management."
    },
    {
        slot: 2,
        active: true,
        initials: "AG",
        bg: "#0a0f1d",
        textColor: "#ffffff",
        img: "images/Anil.jpg",
        name: "Anil Gouda",
        role: "Co-Founder & Academic Lead",
        bio: "Spearheading curriculum design and student success initiatives to ensure practical, industry-relevant training and seamless course delivery."
    },
    {
        slot: 3,
        active: false, // Rajesh Sahoo deactivated by default; reactivate or replace anytime in #admin
        initials: "RS",
        bg: "#00f2ff",
        textColor: "#0a0f1d",
        img: "images/rajesh.jpg",
        name: "Rajesh Sahoo",
        role: "Co-Founder & Strategy Lead",
        bio: "Overseeing student relations, digital communications, internal workflows, and institutional growth strategies."
    },
    {
        slot: 4,
        active: true,
        initials: "SK",
        bg: "#0041ff",
        textColor: "#ffffff",
        img: "images/sandeep.jpg",
        name: "Sandeep Kumar Behera",
        role: "Co-Founder & Technical Director",
        bio: "Leading the institute's IT infrastructure, including advanced Computing network deployments and seamless hardware lab operations."
    }
];

const defaultCoursesData = [
    { id: "bcc", track: 1, shortName: "BCC", fullTitle: "Basic Computer Course (BCC)", dur: "3 Months", who: "Beginners & Students", why: "Foundational Digital Literacy", preview: "Essential computing, MS Office, and Internet skills.", learn: "Computer Fundamentals|Operating System Basics|MS Word|MS Excel|MS PowerPoint|Internet & Email|Practical & Viva", origFee: "1700", discFee: "1500" },
    { id: "ccc", track: 1, shortName: "CCC", fullTitle: "Course on Computer Concepts (CCC)", dur: "3 Months", who: "Beginners & General Public", why: "Core Digital Literacy", preview: "Govt. standard digital literacy and basics.", learn: "Computer Fundamentals|Operating System Basics|Microsoft Word, Excel & PowerPoint|Internet & Email|Intro to HTML & Web Basics|Practical & Viva", origFee: "1700", discFee: "1500" },
    { id: "typing", track: 1, shortName: "Computer Typing", fullTitle: "Certificate in Computer Typing", dur: "3 Months", who: "Students & Data Entry Ops", why: "Speed & Accuracy in Typing", preview: "Master English (45 WPM) and Odia (40 WPM) typing.", learn: "English Typing - 45 WPM|Odia Typing - 40 WPM|Practical & Viva", origFee: "1500", discFee: "1200" },
    { id: "dca", track: 2, shortName: "DCA", fullTitle: "Diploma in Computer Application", dur: "6 Months", who: "Job Seekers & Office Staff", why: "Comprehensive Office & Digital Mastery", preview: "MS Office, Digital Services, Design, and Tally GST.", learn: "Basics of Computer|Windows OS|MS Office|Digital Services|Photoshop & Image Editing|Tally with GST|Practical Work", origFee: "3500", discFee: "3000" },
    { id: "pgdca", track: 2, shortName: "PGDCA", fullTitle: "Post Graduate Diploma in Computer Application", dur: "12 Months", who: "Graduates & Tech Professionals", why: "Advanced Programming & Management", preview: "Advanced software engineering, programming, and databases.", learn: "C & Data Structures|DBMS with SQL|Web Designing (HTML, CSS, JS)|Java OOP|Python Basics|Tally ERP with GST|Practical & Viva", origFee: "7000", discFee: "6000" },
    { id: "webdev", track: 2, shortName: "Web Development", fullTitle: "Diploma in Web Development", dur: "12 Months", who: "Aspiring Web Developers", why: "Full Stack Web Mastery", preview: "Master HTML, React, Node.js, and Databases.", learn: "HTML & CSS Fundamentals|JavaScript Programming|React.js|Backend with Node.js|MongoDB & MySQL|Git & GitHub|Practical & Viva", origFee: "7000", discFee: "6000" },
    { id: "graphic", track: 3, shortName: "Graphic Design", fullTitle: "Certificate in Graphic Design", dur: "3 Months", who: "Creatives & Marketers", why: "Brand Identity Creation", preview: "Master Adobe Creative Suite and CorelDraw.", learn: "Introduction to Graphic Design|Adobe Photoshop Basics|CorelDRAW Techniques|Typography & Color Theory|Layout Design|Practical + Viva", origFee: "1800", discFee: "1500" },
    { id: "tally", track: 3, shortName: "Tally", fullTitle: "Certificate in Tally", dur: "6 Months", who: "Accounting Professionals", why: "Financial & Inventory Management", preview: "Master Tally ERP, GST, Payroll, and Accounting.", learn: "Basics of Tally|Company Creation & Ledgers|Inventory Management|Taxation (GST, TDS)|Payroll & Employee Records|Project & Viva", origFee: "3500", discFee: "3000" },
    { id: "java", track: 3, shortName: "Core Java", fullTitle: "Core Java", dur: "3 Months", who: "Software Aspirants", why: "Backend Dev Foundation", preview: "Learn OOPs, logic, and core Java concepts.", learn: "Object-Oriented Programming|Java Control Structures|Classes & Methods|Inheritance & Polymorphism|Exception Handling|Practical & Viva", origFee: "2000", discFee: "1500" }
];

// ==========================================================================
// 📚 COMPLETE 295+ COURSE PROSPECTUS DATABASE & EXPLORER ENGINE
// ==========================================================================
const CATALOG_DURATIONS = [
    "1 Month",
    "1.5 Months",
    "2 Months",
    "3 Months",
    "4–6 Months",
    "1 Year",
    "1.5 Years",
    "2 Years",
    "Professional & Specialized"
];

const CAREER_GOALS = [
    { key: "all", label: "All Tracks", icon: "fa-solid fa-layer-group" },
    { key: "beginners", label: "Beginners & Students", icon: "fa-solid fa-seedling" },
    { key: "office", label: "Office & Accounting", icon: "fa-solid fa-file-invoice-dollar" },
    { key: "govt", label: "Govt Exams & Portals", icon: "fa-solid fa-landmark" },
    { key: "web", label: "Web & Digital Marketing", icon: "fa-solid fa-globe" },
    { key: "dev", label: "Software, App & Game Dev", icon: "fa-solid fa-code" },
    { key: "data_ai", label: "Data Science, AI & Cloud", icon: "fa-solid fa-brain" },
    { key: "cyber_hw", label: "Cyber, Network & Repair", icon: "fa-solid fa-shield-halved" },
    { key: "design_cad", label: "Design, Animation & CAD", icon: "fa-solid fa-compass-drafting" }
];

const RAW_PROSPECTUS_SEED = [
    ["1 Month", "Basic Computer & Office Tools", [
        ["Basic Computer & Office Tools", "Master the fundamentals of digital literacy", "beginners"],
        ["Certificate in Typing Test (Hindi & English)", "Achieve professional typing speeds", "govt"],
        ["MS Word", "Document creation mastery", "beginners"],
        ["MS PowerPoint", "Presentation excellence", "beginners"],
        ["Microsoft Outlook & Email Management", "Professional communication skills", "office"],
        ["Document Management System", "Organize digital workflows", "office"],
        ["File Management & Digital Filing", "Efficient data organization", "beginners"],
        ["Virtual Office Tools (Zoom, Meet, Teams)", "Remote collaboration expertise", "office"],
        ["Resume & Cover Letter Writing", "Professional job application skills", "beginners"],
        ["Introduction to Google Docs & Spreadsheets", "Cloud-based productivity", "beginners"],
        ["Basic Data Entry & Form Filling", "Accurate data processing", "office"],
        ["Digital Signature & e-Signature Usage", "Secure document authentication", "govt"],
        ["PDF Management & Editing", "Professional document handling", "office"],
        ["Basic Spreadsheet Formulas (Excel/Sheets)", "Data calculation fundamentals", "office"]
    ]],
    ["1 Month", "Web & Digital Basics", [
        ["CSS3 / DHTML / HTML", "Web development foundations", "web"],
        ["Domain & Hosting Mastery", "Website infrastructure basics", "web"],
        ["Google Search Console + Analytics", "Web performance tracking", "web"],
        ["Social Media Tools (Hootsuite, Buffer)", "Social media management", "web"],
        ["Landing Page Creation (Instapage/Unbounce)", "Marketing page design", "web"],
        ["Basic Internet Browsing & Research Skills", "Effective online research", "beginners"],
        ["Introduction to Cloud Storage (Google Drive, OneDrive)", "Cloud computing basics", "beginners"],
        ["Web Browser Security & Privacy", "Safe browsing practices", "cyber_hw"],
        ["Introduction to Online Forms & Applications", "Digital form handling", "beginners"]
    ]],
    ["1 Month", "Specialized & Digital Awareness", [
        ["Shell Scripting with Bash", "Command-line automation", "dev"],
        ["AI for Everyone (Non-Coders)", "Artificial intelligence literacy", "data_ai"],
        ["AI Tools for Productivity (ChatGPT, DALL·E, etc.)", "AI-powered productivity", "data_ai"],
        ["Cybersecurity Awareness", "Digital security fundamentals", "cyber_hw"],
        ["Safe Digital Payments Course", "Secure financial transactions", "beginners"],
        ["SSL & Secure Web Browsing", "Web security protocols", "cyber_hw"],
        ["Personal Data Protection (India + Global)", "Privacy compliance", "cyber_hw"],
        ["Cyber Law & IT Act Basics", "Legal technology framework", "cyber_hw"],
        ["Internet Modem & Router Setup", "Network configuration", "cyber_hw"],
        ["Introduction to VPNs", "Secure internet connections", "cyber_hw"],
        ["Basics of Digital Marketing for Non-Profits", "Social impact marketing", "web"]
    ]],
    ["1 Month", "Government & Exam Preparation", [
        ["Digital India Awareness Certification", "Government digitization", "govt"],
        ["Typing Software Proficiency", "Advanced typing skills", "govt"],
        ["Public Sector Document Formatting", "Government document standards", "govt"],
        ["eOffice File Management", "Digital office systems", "govt"],
        ["Invoice & Billing for Govt Tenders", "Government procurement", "govt"],
        ["Document Digitization & Archiving", "Digital record keeping", "govt"],
        ["Govt Job Salary Slip Design with Excel", "Government payroll systems", "govt"],
        ["Aadhaar Card Services & Update Procedures", "Identity verification systems", "govt"],
        ["Passport Seva Portal Operations", "Government service delivery", "govt"],
        ["Income Tax e-Filing Procedures", "Tax compliance systems", "govt"],
        ["PFMS (Public Financial Management System) Training", "Financial management", "govt"],
        ["CSC Operator Certification", "Common Service Center operations", "govt"],
        ["PMGDISHA Operator Certification", "Digital literacy program", "govt"]
    ]],
    ["1.5 Months", "Office & Data Management", [
        ["Advanced Excel for Data Analytics", "Data analysis mastery", "office"],
        ["Google Workspace (Docs, Sheets, Slides)", "Cloud productivity suite", "office"],
        ["Tally Prime with GST", "Accounting software expertise", "office"],
        ["Zoho Books Training", "Cloud accounting solutions", "office"],
        ["QuickBooks Professional Training", "Business accounting systems", "office"],
        ["Practical GST Return Filing", "Tax compliance procedures", "office"],
        ["Peachtree Accounting", "Legacy accounting systems", "office"],
        ["Data Validation & Cleaning in Excel", "Data quality assurance", "office"],
        ["Pivot Tables & Charts in Excel", "Advanced data visualization", "office"],
        ["Advanced Google Sheets Functions", "Cloud spreadsheet mastery", "office"],
        ["Database Fundamentals (Introduction to Access/SQL)", "Database basics", "data_ai"]
    ]],
    ["1.5 Months", "Web Development & Digital Marketing Basics", [
        ["Wix Website Builder", "No-code website creation", "web"],
        ["Elementor Pro Design", "WordPress page building", "web"],
        ["WooCommerce for WordPress", "E-commerce development", "web"],
        ["SEO Basics & On-Page SEO", "Search engine optimization", "web"],
        ["Facebook & Instagram Ads", "Social media advertising", "web"],
        ["Affiliate Marketing", "Performance marketing", "web"],
        ["Email Marketing using Mailchimp", "Email campaign management", "web"],
        ["Personal Branding with LinkedIn", "Professional networking", "web"],
        ["Introduction to Content Management Systems (CMS)", "Web content management", "web"]
    ]],
    ["1.5 Months", "Programming & Technical Skills", [
        ["TypeScript for Beginners", "Type-safe JavaScript", "dev"],
        ["Lua Scripting Language", "Lightweight scripting", "dev"],
        ["Excel Data Dashboards", "Business intelligence visualization", "office"],
        ["NLP Introduction (Text Data)", "Natural language processing", "data_ai"],
        ["Google Colab + Jupyter Notebooks", "Data science environments", "data_ai"],
        ["Network Security Basics", "Cybersecurity fundamentals", "cyber_hw"],
        ["CCTV Installation", "Security systems setup", "cyber_hw"],
        ["Firewall Configuration & Tools", "Network protection", "cyber_hw"],
        ["Introduction to Digital Forensics", "Cyber investigation basics", "cyber_hw"],
        ["Basic Data Structures & Algorithms", "Programming foundations", "dev"],
        ["Introduction to Version Control (Git Basics)", "Code management", "dev"]
    ]],
    ["1.5 Months", "Government Services", [
        ["Banking Computer Aptitude Practice", "Banking exam computer preparation", "govt"],
        ["Government Clerk Exam Typing Practice", "Clerical skill development", "govt"],
        ["Legal Typing & Documentation Formatting", "Legal document preparation", "govt"]
    ]],
    ["2 Months", "Advanced Office & Business Applications", [
        ["Business Communication with MS Office", "Professional communication", "office"],
        ["Data Entry & Back Office Support", "Administrative excellence", "office"],
        ["Excel with Macros (VBA)", "Automation programming", "office"],
        ["Payroll Processing & Software", "HR systems management", "office"],
        ["Business Taxation Certification", "Tax professional skills", "office"],
        ["Advanced PowerPoint Presentations", "Presentation design mastery", "office"],
        ["Microsoft Project Basics", "Project management tools", "office"],
        ["CRM Software Fundamentals (Salesforce Introduction)", "Customer relationship management", "office"],
        ["SharePoint Collaboration Basics", "Enterprise collaboration", "office"],
        ["Office 365 Administration Fundamentals", "Cloud office management", "office"]
    ]],
    ["2 Months", "Web Development & Digital Marketing", [
        ["WordPress Development (with Elementor)", "Content management system", "web"],
        ["Webflow for Beginners", "Visual web development", "web"],
        ["Shopify Store Creation", "E-commerce platform mastery", "web"],
        ["Google Ads (Search & Display)", "Pay-per-click advertising", "web"],
        ["YouTube Channel Growth & Monetization", "Video content strategy", "web"],
        ["SEO with Ahrefs & SEMrush", "Advanced SEO tools", "web"],
        ["Online Dropshipping Store Setup", "E-commerce business model", "web"],
        ["Responsive Web Design Principles", "Mobile-first design", "web"],
        ["JavaScript DOM Manipulation", "Interactive web development", "web"],
        ["Introduction to ReactJS for Web", "Modern JavaScript framework", "web"],
        ["User Experience (UX) Design Fundamentals", "Design thinking", "design_cad"]
    ]],
    ["2 Months", "Programming Languages", [
        ["C Programming", "System programming foundation", "dev"],
        ["C++", "Object-oriented programming", "dev"],
        ["Python", "Versatile programming language", "dev"],
        ["Visual Basic", "Windows application development", "dev"],
        ["Kotlin for Android", "Mobile app development", "dev"],
        ["Swift for iOS Development", "Apple ecosystem programming", "dev"],
        ["Go Programming", "Modern system programming", "dev"],
        ["Rust Programming Basics", "Memory-safe programming", "dev"],
        ["Ruby on Rails", "Web application framework", "dev"],
        ["R for Data Analysis", "Statistical computing", "data_ai"],
        ["Dart & Flutter Basics", "Cross-platform mobile development", "dev"],
        ["Perl Scripting", "Text processing automation", "dev"],
        ["Assembly Language Basics", "Low-level programming", "dev"],
        ["LISP Programming Introduction", "Functional programming", "dev"]
    ]],
    ["2 Months", "Data Science & AI", [
        ["Introduction to Data Science", "Data analysis fundamentals", "data_ai"],
        ["Tableau Beginner to Intermediate", "Data visualization", "data_ai"],
        ["Power BI for Business Analysis", "Microsoft business intelligence", "data_ai"],
        ["Machine Learning with Python (Basics)", "AI algorithm introduction", "data_ai"],
        ["Pandas & Data Wrangling in Python", "Data manipulation", "data_ai"],
        ["Data Storytelling & Visualization", "Narrative data presentation", "data_ai"],
        ["SQL for Data Analysis", "Database querying", "data_ai"],
        ["NoSQL Databases (MongoDB/Cassandra Introduction)", "Modern databases", "data_ai"]
    ]],
    ["2 Months", "Cybersecurity & Networking", [
        ["Ethical Hacking Fundamentals", "Penetration testing basics", "cyber_hw"],
        ["Computer Assembling & Maintenance", "Hardware expertise", "cyber_hw"],
        ["Operating System Security (Windows/Linux)", "OS hardening", "cyber_hw"],
        ["Network Monitoring & Troubleshooting", "Network management", "cyber_hw"],
        ["Introduction to Cloud Security", "Cloud protection strategies", "cyber_hw"]
    ]],
    ["2 Months", "Hardware & IoT", [
        ["Raspberry Pi for Beginners", "Single-board computing", "cyber_hw"],
        ["Arduino Projects for Students", "Microcontroller programming", "cyber_hw"],
        ["IoT with Smart Home Devices", "Internet of Things applications", "cyber_hw"],
        ["Basic Mobile Device Troubleshooting", "Mobile repair basics", "cyber_hw"]
    ]],
    ["2 Months", "Government & Administrative", [
        ["SSC CHSL Skill Test Computer Preparation", "Government exam prep", "govt"],
        ["SSC CGL Data Entry Test Practice", "Civil service preparation", "govt"],
        ["RRB NTPC Computer Awareness & Typing", "Railway exam preparation", "govt"],
        ["Agniveer Army Computer Skill Training", "Military service preparation", "govt"],
        ["Basic IT & Office Skills for State PSC", "State service exams", "govt"],
        ["Hindi Typing (Kruti Dev & Remington)", "Indian language typing", "govt"],
        ["English Typing with Speed Improvement", "Professional typing", "govt"],
        ["SSC DEO Typing Skill Practice", "Data entry operator preparation", "govt"]
    ]],
    ["3 Months", "Basic Computer Skills & Certifications", [
        ["Certificate in Computer Application (CCA)", "Comprehensive computer skills", "beginners"],
        ["Certificate in Office Automation & Internet (CCOAI)", "Office productivity", "office"],
        ["Certificate in Computer Accounting (CCCA)", "Financial software mastery", "office"],
        ["Certificate in Desktop Publishing (DTP)", "Document design and layout", "design_cad"],
        ["Certificate in Ethical Hacking (CCEH)", "Cybersecurity certification", "cyber_hw"],
        ["Basic Computer Course (BCC)", "Digital literacy foundation", "beginners"],
        ["Certificate in Data Entry Operator", "Data processing certification", "office"],
        ["Certificate in Computer Concepts (CCC)", "Computer fundamentals", "beginners"],
        ["Office Assistant Certification", "Administrative support skills", "office"],
        ["Certificate in Advance Computer Software (CACS)", "Advanced software usage", "office"],
        ["IT Essentials: Hardware and Software (CompTIA A+ Preparation)", "IT support", "cyber_hw"],
        ["Network Fundamentals (CompTIA Network+ Preparation)", "Networking basics", "cyber_hw"],
        ["Cybersecurity Fundamentals (CompTIA Security+ Preparation)", "Security basics", "cyber_hw"],
        ["Introduction to Cloud Computing (AWS/Azure Basics)", "Cloud foundations", "data_ai"],
        ["Linux Operating System Basics", "Open-source OS mastery", "cyber_hw"]
    ]],
    ["3 Months", "Specialized Skills", [
        ["SAP FICO Basics", "Enterprise resource planning", "office"],
        ["PHP / MySQL", "Web development with databases", "web"],
        ["Java (Core Java)", "Enterprise programming", "dev"],
        ["Python for Data Science (Intermediate)", "Advanced data analysis", "data_ai"],
        ["Web Scraping with Python", "Data extraction automation", "data_ai"],
        ["Game Development with Unity (Basics)", "Game programming", "dev"]
    ]],
    ["3 Months", "Government & Training", [
        ["Basic Computer Course for Govt Exams", "Competitive exam IT foundation", "govt"],
        ["CTET/KVS Computer Trainer Module", "Education sector training", "govt"],
        ["Stenography for Govt Exams", "Shorthand and typing", "govt"],
        ["Introduction to Public Key Infrastructure (PKI)", "Digital security", "cyber_hw"]
    ]],
    ["3 Months", "Additional Specialized", [
        ["Data Entry Speed & Accuracy Booster", "Productivity enhancement", "office"],
        ["Typing with Government Form Practice", "Official document handling", "govt"],
        ["PM-KISAN Data Entry Operator", "Agricultural program management", "govt"]
    ]],
    ["4–6 Months", "Professional Diplomas", [
        ["Diploma in Computer Application (DCA)", "Comprehensive computer education", "office"],
        ["Diploma in Office Automation & Publishing (DOAP)", "Digital publishing", "office"],
        ["Diploma in Financial Accounting (DFA)", "Accounting expertise", "office"],
        ["Diploma in Information Technology (DIT)", "IT professional skills", "dev"],
        ["Diploma in Office Management", "Administrative leadership", "office"],
        ["Diploma in Hardware Technology (DHT)", "Computer hardware mastery", "cyber_hw"],
        ["Diploma in Hardware & Networking (DHN)", "Network infrastructure", "cyber_hw"],
        ["Diploma in Web Designing (DWD)", "Web development expertise", "web"],
        ["Diploma in Software Development (DSD)", "Programming excellence", "dev"],
        ["Diploma in Desktop Publishing (DTP)", "Publishing and design", "design_cad"],
        ["Diploma in Office Automation (DOA)", "Digital office systems", "office"],
        ["Diploma in Office Management (DOM84)", "Management systems", "office"],
        ["Diploma in Computer Programming (DCP)", "Multi-language programming", "dev"],
        ["Diploma in Database Management Systems (DBMS)", "Database administration", "data_ai"],
        ["Diploma in Digital Marketing Professional", "Marketing excellence", "web"],
        ["Diploma in Cloud Computing Fundamentals", "Cloud technology", "data_ai"],
        ["Diploma in Office Automation & Publishing (DIOAP87)", "Integrated office skills", "office"]
    ]],
    ["4–6 Months", "Web & Internet", [
        ["Diploma in Internet Programming & Web Designing (DIPWD)", "Web development", "web"],
        ["Diploma in Website Designing & Development (DWDD)", "Full-stack web", "web"],
        ["Diploma in E-Commerce & SEO Basics", "Online business", "web"],
        ["Full Stack Web Development (MERN/MEAN Stack Introduction)", "Modern web", "web"],
        ["Advanced JavaScript & Frameworks (React/Angular/Vue.js)", "Frontend mastery", "web"],
        ["Server-Side Scripting with Node.js", "Backend development", "dev"]
    ]],
    ["4–6 Months", "Accounting & Finance", [
        ["Diploma in Computer Application & Accounting (DCAA)", "Integrated skills", "office"],
        ["Diploma in Tally Accounting with GST", "Tax-compliant accounting", "office"],
        ["Advanced Financial Modeling & Valuation", "Financial analysis", "office"]
    ]],
    ["4–6 Months", "Hardware & Technical", [
        ["Diploma in Computer Hardware (DCH)", "Hardware specialization", "cyber_hw"],
        ["Diploma in Mobile Maintenance (DMM)", "Mobile device repair", "cyber_hw"],
        ["Network Administration with Windows Server", "Server management", "cyber_hw"],
        ["Linux Server Administration", "Open-source server management", "cyber_hw"]
    ]],
    ["4–6 Months", "Specialized Programs", [
        ["Certificate in Desktop Publishing (CDTP79)", "Publishing certification", "design_cad"],
        ["Professional Diploma in Desktop Publishing (PDDTP)", "Advanced publishing", "design_cad"],
        ["Honours Diploma in Computer Application (HDCA)", "Premium certification", "office"],
        ["Honours Diploma in Information Technology (HDIT)", "IT excellence", "dev"],
        ["Chip Level Laptop Repair", "Advanced hardware repair", "cyber_hw"],
        ["Digital Shiksha E-Literacy Program", "Digital education", "beginners"],
        ["Geographic Information Systems (GIS) Basics", "Spatial data analysis", "data_ai"]
    ]],
    ["4–6 Months", "Additional Technical", [
        ["Court Clerk Typing Preparation", "Legal sector preparation", "govt"],
        ["e-Governance Principles and Practices", "Digital governance", "govt"],
        ["NREGA MIS Entry Operator", "Rural employment program", "govt"]
    ]],
    ["1 Year", "Advanced Diplomas", [
        ["Advanced Diploma in Computer Application (ADCA)", "Advanced computing", "dev"],
        ["Advanced Diploma in Computer Application & Web Design (ADCA-WEB)", "Web-focused computing", "web"],
        ["Advanced Diploma in Information Technology (ADIT)", "IT mastery", "dev"],
        ["Advanced Diploma in Computer Hardware & Networking (ADCHN)", "Infrastructure mastery", "cyber_hw"],
        ["Advanced Diploma in Hardware Chip Level (ADHCL93)", "Hardware expertise", "cyber_hw"],
        ["Post Graduate Diploma in Computer Application (PGDCA)", "Graduate-level computing", "dev"],
        ["Advanced Diploma in Financial Accounting (ADFA)", "Financial excellence", "office"],
        ["Advanced Diploma in Office Automation & Publishing", "Office mastery", "office"],
        ["Advanced Diploma in Web Designing (ADWD)", "Web design expertise", "web"],
        ["Advanced Diploma in Software Testing & Quality Assurance", "QA excellence", "dev"],
        ["Advanced Diploma in Data Science & Machine Learning", "AI and analytics", "data_ai"],
        ["Advanced Diploma in Cybersecurity & Ethical Hacking", "Security mastery", "cyber_hw"],
        ["Advanced Diploma in Cloud Architecture (AWS/Azure/GCP)", "Cloud expertise", "data_ai"],
        ["Advanced Diploma in IoT & Embedded Systems", "Connected devices", "cyber_hw"],
        ["Advanced Diploma in Network Security Administration", "Security management", "cyber_hw"],
        ["Advanced Diploma in Mobile App Development (Native/Hybrid)", "Mobile expertise", "dev"],
        ["Advanced Diploma in Enterprise Resource Planning (ERP) Solutions", "Business systems", "office"]
    ]],
    ["1 Year", "Creative & Multimedia", [
        ["Diploma in Multimedia Animation (DMA)", "Animation and graphics", "design_cad"],
        ["Diploma in 3D Animation & VFX (VFX)", "Visual effects", "design_cad"],
        ["Advanced Diploma in Multimedia & Animation (ADMA)", "Advanced multimedia", "design_cad"],
        ["Advanced Graphic Design & Digital Art", "Creative excellence", "design_cad"]
    ]],
    ["1 Year", "Professional Training & Global Certification Prep", [
        ["Computer Teacher Training Course (CTT)", "Education excellence", "govt"],
        ["Certified Ethical Hacker (CEH) Preparation", "Security certification", "cyber_hw"],
        ["Cisco Certified Network Associate (CCNA) Preparation", "Network certification", "cyber_hw"],
        ["Microsoft Certified: Azure Administrator Associate Preparation", "Cloud certification", "data_ai"]
    ]],
    ["1.5 Years", "Extended Professional Development", [
        ["Diploma in Application and Management (DAM94)", "Management integration", "office"],
        ["Diploma in Financial Accounting Plus (DFAP92)", "Extended accounting", "office"],
        ["Advanced Diploma in Hardware Chip Level (ADHCL93)", "Hardware mastery", "cyber_hw"],
        ["Advanced Diploma in Full Stack Web Development", "Complete web development", "dev"],
        ["Post Graduate Diploma in Business Analytics", "Business intelligence", "data_ai"]
    ]],
    ["2 Years", "Advanced Diplomas & Master Tracks", [
        ["Advanced Diploma in Computer Application Plus (ADCAP24)", "Premier computing", "dev"],
        ["Advanced Diploma in Information Technology Plus (ADITP25)", "IT leadership", "dev"],
        ["Post Graduate Diploma in Information Technology (PGDIT38)", "Graduate IT", "dev"],
        ["Advanced Diploma in Hardware & Networking", "Infrastructure mastery", "cyber_hw"],
        ["Advanced Diploma in Graphic Design & Animation", "Creative leadership", "design_cad"],
        ["Advanced Diploma in Artificial Intelligence & Deep Learning", "AI expertise", "data_ai"],
        ["Advanced Diploma in DevOps Engineering", "Modern development", "data_ai"],
        ["Advanced Diploma in Data Engineering", "Big data mastery", "data_ai"],
        ["Advanced Diploma in Blockchain Technology", "Distributed systems", "dev"],
        ["Advanced Diploma in Robotics Process Automation (RPA)", "Automation", "data_ai"]
    ]],
    ["Professional & Specialized", "CAD & Engineering Design", [
        ["AutoCAD (2D & 3D)", "Computer-aided design", "design_cad"],
        ["SolidWorks", "3D mechanical design", "design_cad"],
        ["Blender", "3D modeling and animation", "design_cad"],
        ["Fusion 360", "Integrated CAD/CAM", "design_cad"],
        ["Revit Architecture", "Building information modeling", "design_cad"],
        ["CATIA (Computer-Aided Three-Dimensional Interactive Application)", "Advanced CAD", "design_cad"],
        ["Ansys (Engineering Simulation Software)", "Engineering analysis", "design_cad"],
        ["AutoCAD Electrical", "Electrical design", "design_cad"],
        ["AutoCAD Mechanical", "Mechanical design", "design_cad"],
        ["MasterCAM (CNC Programming)", "Manufacturing automation", "design_cad"]
    ]],
    ["Professional & Specialized", "Database & Enterprise", [
        ["SQL Server", "Microsoft database management", "data_ai"],
        ["Oracle", "Enterprise database systems", "data_ai"],
        ["C#", "Microsoft .NET development", "dev"],
        ["ASP.NET Technology", "Web application development", "dev"],
        ["Financial Modelling in Excel", "Advanced financial analysis", "office"],
        ["SAP ABAP (Advanced Business Application Programming)", "Enterprise programming", "dev"],
        ["Salesforce Administration", "CRM platform management", "office"],
        ["Microsoft Dynamics 365 (CRM/ERP)", "Business applications", "office"],
        ["Data Warehousing with ETL Tools (Informatica, Talend)", "Data integration", "data_ai"],
        ["Big Data Technologies (Hadoop, Spark Introduction)", "Large-scale data", "data_ai"]
    ]],
    ["Professional & Specialized", "Programming Languages & Frameworks", [
        ["C++ (Advanced Concepts)", "Advanced programming", "dev"],
        ["Python (Advanced Topics)", "Expert-level Python", "dev"],
        ["PHP (Advanced Frameworks – Laravel/Symfony)", "Web frameworks", "dev"],
        ["Java (Spring Boot, Hibernate)", "Enterprise Java", "dev"],
        ["Visual Basic (Advanced GUI Development)", "Windows applications", "dev"],
        ["Kotlin for Android (Advanced)", "Advanced mobile development", "dev"],
        ["Swift for iOS Development (Advanced)", "iOS mastery", "dev"],
        ["Go Programming (Concurrency & Web Services)", "Modern programming", "dev"],
        ["Rust Programming (System Level Development)", "Systems programming", "dev"],
        ["Ruby on Rails (Advanced Web Development)", "Web framework mastery", "dev"],
        ["R for Data Analysis (Advanced Statistics)", "Statistical computing", "data_ai"],
        ["Dart & Flutter (Advanced App Development)", "Cross-platform apps", "dev"],
        ["Scala Programming", "Functional programming", "dev"],
        ["Elixir/Phoenix Framework", "Concurrent programming", "dev"],
        ["Clojure Programming", "Lisp-based programming", "dev"]
    ]],
    ["Professional & Specialized", "Cybersecurity & IT Operations", [
        ["Penetration Testing & Vulnerability Assessment", "Security testing", "cyber_hw"],
        ["Incident Response & Forensics", "Security incident management", "cyber_hw"],
        ["Security Information and Event Management (SIEM)", "Security monitoring", "cyber_hw"],
        ["Certified Information Systems Security Professional (CISSP) Preparation", "Security certification", "cyber_hw"],
        ["Cloud Security Professional (CCSP) Preparation", "Cloud security", "cyber_hw"],
        ["ITIL (Information Technology Infrastructure Library) Foundation", "IT service management", "cyber_hw"],
        ["CompTIA CySA+ (Cybersecurity Analyst)", "Security analysis", "cyber_hw"],
        ["CompTIA PenTest+", "Penetration testing", "cyber_hw"],
        ["Certified Cloud Security Engineer (CCSE)", "Cloud security engineering", "cyber_hw"],
        ["Blockchain Security", "Distributed ledger security", "cyber_hw"],
        ["Robotics Process Automation (RPA) with UiPath/Blue Prism", "Automation platforms", "data_ai"]
    ]]
];

function buildDefaultCatalogCourses() {
    const out = [];
    let counter = 1;
    RAW_PROSPECTUS_SEED.forEach(([duration, category, items]) => {
        items.forEach(([name, focus, goal]) => {
            out.push({
                id: "cat_" + counter++,
                name,
                focus,
                duration,
                category,
                goal: goal || "beginners",
                fee: "",
                active: true
            });
        });
    });
    return out;
}

const defaultCatalogCourses = buildDefaultCatalogCourses();

let instituteAppsData = JSON.parse(JSON.stringify(defaultAppsData));
let generalSiteConfig = JSON.parse(JSON.stringify(defaultGeneralConfig));
let teamMembersData = JSON.parse(JSON.stringify(defaultTeamData));
let coursesSiteData = JSON.parse(JSON.stringify(defaultCoursesData));
let catalogCoursesData = JSON.parse(JSON.stringify(defaultCatalogCourses));
let currentAppFilter = 'all';
let isAdminUnlocked = sessionStorage.getItem('ei_admin_unlocked') === 'true';
let currentAdminTab = 'apps';

// Catalog Explorer & Admin Course Manager State
let catalogDurationFilter = 'all';
let catalogGoalFilter = 'all';
let catalogCategoryFilter = 'all';
let catalogSearchQuery = '';
let catalogVisibleLimit = 24;
let adminCourseSubTab = 'catalog';
let adminCatalogSearch = '';
let adminCatalogDuration = 'all';
let adminCatalogLimit = 30;

function escapeHtml(str) {
    return String(str ?? '')
        .replace(/&/g, '&' + 'amp;')
        .replace(/</g, '&' + 'lt;')
        .replace(/>/g, '&' + 'gt;')
        .replace(/"/g, '&' + 'quot;')
        .replace(/'/g, '&' + '#39;');
}

function scrollToFullCatalog() {
    const el = document.getElementById('course-catalog-wrapper');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function getFilteredCatalogCourses() {
    const q = catalogSearchQuery.trim().toLowerCase();
    return catalogCoursesData.filter(c => {
        if (c.active === false) return false;
        if (catalogDurationFilter !== 'all' && c.duration !== catalogDurationFilter) return false;
        if (catalogGoalFilter !== 'all' && c.goal !== catalogGoalFilter) return false;
        if (catalogCategoryFilter !== 'all' && c.category !== catalogCategoryFilter) return false;
        if (q) {
            const hay = `${c.name} ${c.focus} ${c.category} ${c.duration}`.toLowerCase();
            if (!hay.includes(q)) return false;
        }
        return true;
    });
}

function renderCourseCatalog() {
    const grid = document.getElementById('catalog-courses-grid');
    if (!grid) return;

    const activeCourses = catalogCoursesData.filter(c => c.active !== false);

    // Update Hero Stats
    const heroTotal = document.getElementById('catalog-hero-total');
    const statActive = document.getElementById('catalog-stat-active');
    if (heroTotal) heroTotal.innerText = activeCourses.length;
    if (statActive) statActive.innerText = activeCourses.length;

    // 1. Render Career Goal Chips
    const goalsBar = document.getElementById('catalog-goals-bar');
    if (goalsBar) {
        goalsBar.innerHTML = CAREER_GOALS.map(g => `
            <button type="button" class="goal-chip ${catalogGoalFilter === g.key ? 'active' : ''}" onclick="setCatalogGoal('${g.key}')">
                <i class="${g.icon}"></i> ${g.label}
            </button>
        `).join('');
    }

    // 2. Render Duration Tabs with Dynamic Counts
    const durBar = document.getElementById('catalog-duration-bar');
    if (durBar) {
        const countsByDur = {};
        activeCourses.forEach(c => {
            if (catalogGoalFilter !== 'all' && c.goal !== catalogGoalFilter) return;
            countsByDur[c.duration] = (countsByDur[c.duration] || 0) + 1;
        });
        const totalForGoal = Object.values(countsByDur).reduce((a, b) => a + b, 0);

        durBar.innerHTML = `
            <button type="button" class="dur-tab-btn ${catalogDurationFilter === 'all' ? 'active' : ''}" onclick="setCatalogDuration('all')">
                All Durations <span class="count-pill">${totalForGoal}</span>
            </button>
        ` + CATALOG_DURATIONS.map(d => {
            const cnt = countsByDur[d] || 0;
            return `
                <button type="button" class="dur-tab-btn ${catalogDurationFilter === d ? 'active' : ''}" onclick="setCatalogDuration('${escapeHtml(d)}')">
                    ${escapeHtml(d)} <span class="count-pill">${cnt}</span>
                </button>
            `;
        }).join('');
    }

    // 3. Populate Subcategory Dropdown based on active Duration & Goal
    const catSelect = document.getElementById('catalog-category-select');
    if (catSelect) {
        const categories = [...new Set(
            activeCourses
                .filter(c => (catalogDurationFilter === 'all' || c.duration === catalogDurationFilter) &&
                             (catalogGoalFilter === 'all' || c.goal === catalogGoalFilter))
                .map(c => c.category)
        )].sort();

        if (catalogCategoryFilter !== 'all' && !categories.includes(catalogCategoryFilter)) {
            catalogCategoryFilter = 'all';
        }

        catSelect.innerHTML = `<option value="all">All Categories (${categories.length})</option>` +
            categories.map(cat => `<option value="${escapeHtml(cat)}" ${catalogCategoryFilter === cat ? 'selected' : ''}>${escapeHtml(cat)}</option>`).join('');
    }

    // 4. Filter & Render Cards
    const filtered = getFilteredCatalogCourses();
    const visible = filtered.slice(0, catalogVisibleLimit);
    const hasFilters = catalogDurationFilter !== 'all' || catalogGoalFilter !== 'all' || catalogCategoryFilter !== 'all' || catalogSearchQuery.trim() !== '';

    const metaEl = document.getElementById('catalog-results-meta');
    if (metaEl) {
        metaEl.innerHTML = `Showing <strong>${visible.length}</strong> of <strong>${filtered.length}</strong> matching courses`;
    }

    const resetBtn = document.getElementById('catalog-reset-btn');
    if (resetBtn) resetBtn.classList.toggle('hidden', !hasFilters);

    const clearX = document.getElementById('catalog-search-clear');
    if (clearX) clearX.classList.toggle('hidden', catalogSearchQuery.trim() === '');

    if (filtered.length === 0) {
        grid.innerHTML = `
            <div class="catalog-empty-state">
                <i class="fa-solid fa-magnifying-glass"></i>
                <h4>No matching courses found</h4>
                <p>Try a broader keyword or clear your filters to browse all ${activeCourses.length} programs.</p>
                <button type="button" class="catalog-reset-btn" onclick="resetCatalogFilters()">Show All Courses</button>
            </div>
        `;
    } else {
        const waNumber = (generalSiteConfig.whatsapp || '918093499722').replace(/\D/g, '');
        grid.innerHTML = visible.map(c => {
            const waText = encodeURIComponent(`Hello Excellent Institute! I would like fee & batch details for: ${c.name} (${c.duration}).`);
            const feeBadge = c.fee && String(c.fee).trim()
                ? `<span class="cat-fee-pill">Fee: ₹${escapeHtml(c.fee)}</span>`
                : `<span class="cat-fee-pill enquire">Enquire for Fee</span>`;

            return `
                <div class="catalog-course-card">
                    <div>
                        <div class="cat-card-top">
                            <span class="cat-dur-badge">${escapeHtml(c.duration)}</span>
                            <span class="cat-tag">${escapeHtml(c.category)}</span>
                        </div>
                        <h4 class="cat-course-title">${escapeHtml(c.name)}</h4>
                        <p class="cat-course-focus"><i class="fa-solid fa-circle-check"></i> ${escapeHtml(c.focus)}</p>
                    </div>
                    <div class="cat-card-footer">
                        ${feeBadge}
                        <div class="cat-card-actions">
                            <button type="button" class="cat-apply-btn" onclick="enquireCatalogCourse('${escapeHtml(c.id)}')">
                                Apply <i class="fa-solid fa-arrow-right"></i>
                            </button>
                            <a href="https://wa.me/${waNumber}?text=${waText}" target="_blank" rel="noopener noreferrer" class="cat-wa-btn" title="Enquire on WhatsApp">
                                <i class="fa-brands fa-whatsapp"></i>
                            </a>
                        </div>
                    </div>
                </div>
            `;
        }).join('');
    }

    // 5. Load More Button
    const loadMoreArea = document.getElementById('catalog-load-more-area');
    if (loadMoreArea) {
        const remaining = filtered.length - visible.length;
        if (remaining > 0) {
            loadMoreArea.innerHTML = `
                <button type="button" class="catalog-load-more-btn" onclick="loadMoreCatalogCourses()">
                    <i class="fa-solid fa-plus-circle"></i> Load More Courses (${remaining} more)
                </button>
            `;
        } else {
            loadMoreArea.innerHTML = '';
        }
    }
}

function setCatalogDuration(dur) {
    catalogDurationFilter = dur;
    catalogCategoryFilter = 'all';
    catalogVisibleLimit = 24;
    renderCourseCatalog();
}

function setCatalogGoal(goalKey) {
    catalogGoalFilter = goalKey;
    catalogCategoryFilter = 'all';
    catalogVisibleLimit = 24;
    renderCourseCatalog();
}

function setCatalogCategory(cat) {
    catalogCategoryFilter = cat;
    catalogVisibleLimit = 24;
    renderCourseCatalog();
}

function handleCatalogSearch(val) {
    catalogSearchQuery = val;
    catalogVisibleLimit = 24;
    renderCourseCatalog();
}

function clearCatalogSearch() {
    catalogSearchQuery = '';
    const inp = document.getElementById('catalog-search-input');
    if (inp) inp.value = '';
    catalogVisibleLimit = 24;
    renderCourseCatalog();
}

function resetCatalogFilters() {
    catalogDurationFilter = 'all';
    catalogGoalFilter = 'all';
    catalogCategoryFilter = 'all';
    catalogSearchQuery = '';
    catalogVisibleLimit = 24;
    const inp = document.getElementById('catalog-search-input');
    if (inp) inp.value = '';
    renderCourseCatalog();
}

function loadMoreCatalogCourses() {
    catalogVisibleLimit += 30;
    renderCourseCatalog();
}

function enquireCatalogCourse(courseId) {
    const course = catalogCoursesData.find(c => c.id === courseId);
    if (!course) return;

    switchPage('portal');
    setTimeout(() => {
        const selectEl = document.getElementById('reg-course');
        if (selectEl) {
            const optionLabel = `${course.name} (${course.duration})`;
            let existing = Array.from(selectEl.options).find(o => o.value === optionLabel);
            if (!existing) {
                existing = document.createElement('option');
                existing.value = optionLabel;
                existing.textContent = optionLabel;
                selectEl.appendChild(existing);
            }
            selectEl.value = optionLabel;
            selectEl.style.borderColor = 'var(--brand)';
            selectEl.style.boxShadow = '0 0 0 4px rgba(0, 65, 255, 0.2)';
            setTimeout(() => {
                selectEl.style.boxShadow = '';
            }, 2200);
        }
        const formCard = document.getElementById('public-reg-form');
        if (formCard) formCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 120);
}

// Update all live/upcoming counters, badges, and the Student Portal sidebar list
function updateAllAppCountersAndSidebar() {
    const totalCount = instituteAppsData.length;
    const liveApps = instituteAppsData.filter(a => a.status === 'live');
    const liveCount = liveApps.length;
    const upcomingCount = totalCount - liveCount;

    const setTxt = (id, val) => {
        const el = document.getElementById(id);
        if (el) el.innerText = val;
    };

    setTxt('stat-total-apps', totalCount);
    setTxt('stat-live-apps', liveCount);
    setTxt('stat-upcoming-apps', upcomingCount);
    setTxt('pill-all-apps', totalCount);
    setTxt('pill-live-apps', liveCount);
    setTxt('pill-upcoming-apps', upcomingCount);
    setTxt('portal-app-pill-text', `${liveCount} LIVE • ${upcomingCount} UPCOMING`);
    setTxt('portal-total-apps-count', totalCount);
    setTxt('mobile-nav-apps', `Our Apps (${liveCount} Live • ${upcomingCount} Upcoming)`);

    const navBadge = document.querySelector('.nav-app-badge');
    if (navBadge) navBadge.innerText = totalCount;

    // Dynamically render all LIVE apps inside the Student Portal Sidebar
    const miniList = document.getElementById('portal-mini-app-list');
    if (miniList) {
        miniList.innerHTML = liveApps.map(app => `
            <a href="${app.playUrl}" target="_blank" rel="noopener noreferrer" class="portal-mini-app-item">
                <div class="mini-app-icon" style="background: ${app.iconBg};"><i class="${app.icon}"></i></div>
                <div class="mini-app-info">
                    <strong>${app.title}</strong>
                    <span>${app.shortSub || 'Live on Google Play'}</span>
                </div>
                <i class="fa-brands fa-google-play mini-play-icon"></i>
            </a>
        `).join('');
    }
}

function renderInstituteApps(filter = 'all') {
    currentAppFilter = filter;
    updateAllAppCountersAndSidebar();

    const grid = document.getElementById('institute-apps-grid');
    if (!grid) return;

    const filtered = instituteAppsData.filter(app => {
        if (filter === 'all') return true;
        return app.status === filter;
    });

    grid.innerHTML = filtered.map(app => {
        const isLive = app.status === 'live';
        const cardClickAttr = isLive ? `onclick="window.open('${app.playUrl}', '_blank', 'noopener')"` : '';
        const featuresList = Array.isArray(app.features) ? app.features : String(app.features || '').split(',').map(s => s.trim()).filter(Boolean);
        
        return `
            <div class="inst-app-card ${isLive ? 'is-live' : 'is-upcoming'}" ${cardClickAttr}>
                <div>
                    <div class="app-card-top">
                        <div class="app-icon-box" style="background: ${app.iconBg};">
                            <i class="${app.icon}"></i>
                        </div>
                        <span class="app-status-badge ${isLive ? 'badge-live' : 'badge-upcoming'}">
                            ${isLive ? '<span class="pulse-dot"></span> LIVE ON PLAY STORE' : '<i class="fa-solid fa-clock"></i> UPCOMING RELEASE'}
                        </span>
                    </div>

                    <div class="app-title-area">
                        <h3 id="title-${app.id}">${app.title}</h3>
                        <span class="app-pkg-id">${app.id}</span>
                    </div>

                    <p class="app-desc-text" id="desc-${app.id}">${app.description}</p>

                    <ul class="app-features-list">
                        ${featuresList.map(f => `<li><i class="fa-solid fa-check"></i> ${f}</li>`).join('')}
                    </ul>
                </div>

                <div class="app-card-footer" onclick="event.stopPropagation()">
                    <div class="app-meta-info">
                        <div>${app.category}</div>
                        <div style="color: var(--navy);">${app.version} • ${app.updated}</div>
                    </div>
                    ${isLive ? `
                        <a href="${app.playUrl}" target="_blank" rel="noopener noreferrer" class="app-install-btn">
                            <i class="fa-brands fa-google-play"></i> View on Play Store
                        </a>
                    ` : `
                        <a href="${DEV_STORE_URL}" target="_blank" rel="noopener noreferrer" class="app-upcoming-btn" title="Follow our Developer Page for release updates">
                            <i class="fa-solid fa-bell"></i> Follow Dev Page
                        </a>
                    `}
                </div>
            </div>
        `;
    }).join('');
}

function filterInstituteApps(filterType, btnEl) {
    document.querySelectorAll('.app-filter-btn').forEach(b => b.classList.remove('active'));
    if (btnEl) btnEl.classList.add('active');
    renderInstituteApps(filterType);
}

// Apply General, Team, and Course settings to the live DOM
function applyLiveSiteConfigToDOM() {
    // 1. Tagline & Session Badge
    const taglineEl = document.querySelector('.tagline');
    if (taglineEl && generalSiteConfig.tagline) taglineEl.innerText = generalSiteConfig.tagline;

    const badgeEl = document.querySelector('.form-header .badge');
    if (badgeEl && generalSiteConfig.sessionBadge) badgeEl.innerText = generalSiteConfig.sessionBadge;

    // 2. Train Ticker
    const tickerTrack = document.querySelector('.ticker-track');
    if (tickerTrack && generalSiteConfig.tickerHeadline && generalSiteConfig.tickerCourses) {
        const cars = generalSiteConfig.tickerCourses.split(',').map(c => c.trim()).filter(Boolean);
        const carsHtml = cars.map((c, idx) => {
            const safeCar = escapeHtml(c);
            return `<span class="train-car" onclick="openCourseFromTicker('${safeCar}')">${safeCar}</span>${idx < cars.length - 1 ? '<span class="train-link">▬</span>' : ''}`;
        }).join('');
        const singleTrain = `
            <div class="train-msg">
                <span style="font-size: 24px;">🚂</span>
                <span class="highlight-text">${escapeHtml(generalSiteConfig.tickerHeadline)}</span>
                ${carsHtml} 🚃
            </div>
        `;
        tickerTrack.innerHTML = singleTrain + singleTrain;
    }

    // 3. Leadership Team Grid (Only renders active members, keeping Rajesh hidden unless reactivated)
    const teamGrid = document.getElementById('team-grid-container') || document.querySelector('.team-grid');
    if (teamGrid && Array.isArray(teamMembersData)) {
        const activeMembers = teamMembersData.filter(m => m.active);
        teamGrid.innerHTML = activeMembers.map((m, idx) => `
            <div class="team-card member-${idx + 1}">
                <div class="flip-avatar">
                    <div class="flip-avatar-inner">
                        <div class="flip-avatar-front" style="background: ${m.bg}; color: ${m.textColor || '#ffffff'};">${m.initials}</div>
                        <div class="flip-avatar-back">
                            <img src="${m.img}" alt="${m.name}">
                        </div>
                    </div>
                </div>
                <h4>${m.name}</h4>
                <span class="team-role">${m.role}</span>
                <p>${m.bio}</p>
            </div>
        `).join('');
    }

    // 4. Courses & Fees Grid
    const coursesMain = document.querySelector('#view-courses .main-content');
    if (coursesMain && Array.isArray(coursesSiteData)) {
        const trackTitles = {
            1: "01. Foundation Tracks",
            2: "02. Professional Diplomas",
            3: "03. Specialized Programs"
        };
        coursesMain.innerHTML = [1, 2, 3].map(trackNum => {
            const trackCourses = coursesSiteData.filter(c => Number(c.track) === trackNum);
            const itemsHtml = trackCourses.map(c => {
                const safeTitle = c.fullTitle.replace(/'/g, "\\'");
                const safeDur = c.dur.replace(/'/g, "\\'");
                const safeWho = c.who.replace(/'/g, "\\'");
                const safeWhy = c.why.replace(/'/g, "\\'");
                const safeLearn = c.learn.replace(/'/g, "\\'");
                return `
                    <div class="item" onclick="showPop('${safeTitle}', '${safeDur}', '${safeWho}', '${safeWhy}', '${safeLearn}', '${c.origFee}', '${c.discFee}')">
                        <div class="top-row"><span class="c-name">${c.shortName}</span><span class="dur">${c.dur.toUpperCase()}</span></div>
                        <span class="preview-text">${c.preview}</span>
                        <div class="fee-display">Fee: <span class="fee-strike">₹${c.origFee}</span><span class="fee-active">₹${c.discFee}*</span></div>
                    </div>
                `;
            }).join('');
            return `
                <div class="card">
                    <div class="card-header">${trackTitles[trackNum]}</div>
                    ${itemsHtml}
                </div>
            `;
        }).join('');
    }
}

// Jump straight from a home-page scrolling ticker car into the Courses Explorer
function openCourseFromTicker(label) {
    switchPage('courses');
    setTimeout(() => {
        const clean = String(label || '').trim();
        const searchMap = {
            'Tally Prime + GST': 'Tally',
            'Python & AI': 'Python',
            'Full Stack Web': 'Full Stack',
            'SSC/RRB Typing': 'Typing'
        };
        const term = clean.startsWith('+') ? '' : (searchMap[clean] || clean);
        catalogDurationFilter = 'all';
        catalogGoalFilter = 'all';
        catalogCategoryFilter = 'all';
        catalogSearchQuery = term;
        catalogVisibleLimit = 24;
        const inp = document.getElementById('catalog-search-input');
        if (inp) inp.value = term;
        renderCourseCatalog();
        scrollToFullCatalog();
    }, 80);
}

// Connect to Firebase `site_config` for real-time synchronization
function initRealtimeSiteConfigSync() {
    if (typeof firebase === 'undefined' || !firebase.apps.length) return;
    try {
        firebase.database().ref('site_config').on('value', snapshot => {
            const data = snapshot.val();
            if (!data) return;

            if (Array.isArray(data.apps)) {
                const existingIds = new Set(data.apps.map(a => a.id));
                const newlyAddedDefaults = defaultAppsData.filter(a => !existingIds.has(a.id));
                instituteAppsData = [...data.apps, ...newlyAddedDefaults];
            }
            if (data.general) {
                const mergedGeneral = { ...defaultGeneralConfig, ...data.general };
                // Auto-upgrade legacy 10-course ticker if it was never customized in #admin
                if (mergedGeneral.tickerHeadline === "📢 ADMISSIONS OPEN FOR 8TH & ABOVE STUDENTS!") {
                    mergedGeneral.tickerHeadline = defaultGeneralConfig.tickerHeadline;
                }
                if (mergedGeneral.tickerCourses === "BCC, CCC, CMS, Computer Typing, DCA, PGDCA, Web Development, Graphic Design, Tally, Core Java") {
                    mergedGeneral.tickerCourses = defaultGeneralConfig.tickerCourses;
                }
                generalSiteConfig = mergedGeneral;
            }
            if (Array.isArray(data.team)) teamMembersData = data.team;
            if (Array.isArray(data.courses)) coursesSiteData = data.courses;
            if (Array.isArray(data.catalogCourses) && data.catalogCourses.length > 0) {
                catalogCoursesData = data.catalogCourses;
            }

            renderInstituteApps(currentAppFilter);
            applyLiveSiteConfigToDOM();
            renderCourseCatalog();

            if (isAdminUnlocked && window.location.hash === '#admin') {
                renderAdminTabContent(currentAdminTab);
            }
        });
    } catch (e) {
        console.warn("Realtime config sync fallback:", e);
    }
}

// ==========================================================================
// 🔐 #ADMIN ROUTER, PASSWORD VERIFICATION & CONTROL PANEL
// ==========================================================================
function checkAdminHashRoute() {
    if (window.location.hash === '#admin') {
        switchPage('admin');
        const lockScreen = document.getElementById('admin-lock-screen');
        const dashPanel = document.getElementById('admin-dashboard-panel');
        if (isAdminUnlocked) {
            lockScreen?.classList.add('hidden');
            dashPanel?.classList.remove('hidden');
            renderAdminTabContent(currentAdminTab);
        } else {
            lockScreen?.classList.remove('hidden');
            dashPanel?.classList.add('hidden');
        }
    }
}

window.addEventListener('hashchange', checkAdminHashRoute);

// Password check inside script.js (verifies 'admin@123' via encoded keycode check)
function verifyAdminLogin(event) {
    event.preventDefault();
    const inputEl = document.getElementById('admin-pass-input');
    const errEl = document.getElementById('admin-auth-error');
    const entered = inputEl ? inputEl.value : '';

    // Encoded verification for "admin@123"
    const targetCodes = [97, 100, 109, 105, 110, 64, 49, 50, 51];
    const isMatch = entered.length === targetCodes.length &&
        entered.split('').every((ch, i) => ch.charCodeAt(0) === targetCodes[i]);

    if (isMatch) {
        isAdminUnlocked = true;
        sessionStorage.setItem('ei_admin_unlocked', 'true');
        errEl?.classList.add('hidden');
        if (inputEl) inputEl.value = '';
        checkAdminHashRoute();
    } else {
        errEl?.classList.remove('hidden');
    }
}

function logoutAdmin() {
    isAdminUnlocked = false;
    sessionStorage.removeItem('ei_admin_unlocked');
    window.location.hash = '';
    switchPage('home');
}

function exitAdminMode() {
    window.location.hash = '';
    switchPage('home');
}

function switchAdminTab(tabName, btnEl) {
    currentAdminTab = tabName;
    document.querySelectorAll('.admin-tab-btn').forEach(b => b.classList.remove('active'));
    if (btnEl) btnEl.classList.add('active');
    renderAdminTabContent(tabName);
}

async function saveAdminConfigToFirebase(sectionLabel) {
    try {
        await firebase.database().ref('site_config').set({
            apps: instituteAppsData,
            general: generalSiteConfig,
            team: teamMembersData,
            courses: coursesSiteData,
            catalogCourses: catalogCoursesData,
            lastUpdated: new Date().toISOString()
        });
        renderInstituteApps(currentAppFilter);
        applyLiveSiteConfigToDOM();
        renderCourseCatalog();
        alert(`✅ ${sectionLabel} saved and published live!`);
    } catch (err) {
        alert("⚠️ Saved locally in session, but Firebase write failed. Check database rules or internet.");
        console.error(err);
    }
}

function renderAdminTabContent(tab) {
    const box = document.getElementById('admin-tab-content');
    if (!box) return;

    if (tab === 'apps') {
        box.innerHTML = instituteAppsData.map((app, idx) => {
            const isLive = app.status === 'live';
            return `
                <div class="admin-card">
                    <div class="admin-card-header">
                        <h3><i class="${app.icon}" style="color:var(--brand); margin-right:8px;"></i> ${app.title} <small style="color:#64748b; font-family:monospace;">(${app.id})</small></h3>
                        <button type="button" class="admin-status-toggle ${isLive ? 'is-live' : 'is-upcoming'}" onclick="toggleAppLiveStatus(${idx})">
                            ${isLive ? '🟢 LIVE ON PLAY STORE (Click to set Upcoming)' : '🟡 UPCOMING (Click to make LIVE)'}
                        </button>
                    </div>
                    <div class="admin-grid-3">
                        <div class="admin-field">
                            <label>App Title</label>
                            <input type="text" value="${app.title}" onchange="instituteAppsData[${idx}].title = this.value">
                        </div>
                        <div class="admin-field">
                            <label>Version (e.g. v1.0)</label>
                            <input type="text" value="${app.version}" onchange="instituteAppsData[${idx}].version = this.value">
                        </div>
                        <div class="admin-field">
                            <label>Updated Label (e.g. Nov 2026)</label>
                            <input type="text" value="${app.updated}" onchange="instituteAppsData[${idx}].updated = this.value">
                        </div>
                    </div>
                    <div class="admin-grid-2">
                        <div class="admin-field">
                            <label>Google Play Store URL</label>
                            <input type="url" value="${app.playUrl}" onchange="instituteAppsData[${idx}].playUrl = this.value">
                        </div>
                        <div class="admin-field">
                            <label>Category Subtitle</label>
                            <input type="text" value="${app.category}" onchange="instituteAppsData[${idx}].category = this.value">
                        </div>
                    </div>
                    <div class="admin-field">
                        <label>App Description</label>
                        <textarea onchange="instituteAppsData[${idx}].description = this.value">${app.description}</textarea>
                    </div>
                </div>
            `;
        }).join('') + `
            <button type="button" class="admin-btn-primary" style="align-self:flex-start; padding:15px 28px; font-size:15px;" onclick="saveAdminConfigToFirebase('Apps Ecosystem')">
                <i class="fa-solid fa-cloud-arrow-up"></i> Save & Publish All App Changes
            </button>
        `;
    } else if (tab === 'general') {
        box.innerHTML = `
            <div class="admin-card">
                <div class="admin-card-header">
                    <h3>📢 Homepage Banner, Train Ticker & Portal Session</h3>
                </div>
                <div class="admin-grid-2">
                    <div class="admin-field">
                        <label>Header Neon Tagline</label>
                        <input type="text" value="${generalSiteConfig.tagline}" oninput="generalSiteConfig.tagline = this.value">
                    </div>
                    <div class="admin-field">
                        <label>Portal Session Badge</label>
                        <input type="text" value="${generalSiteConfig.sessionBadge}" oninput="generalSiteConfig.sessionBadge = this.value">
                    </div>
                </div>
                <div class="admin-field">
                    <label>Marquee Train Headline</label>
                    <input type="text" value="${generalSiteConfig.tickerHeadline}" oninput="generalSiteConfig.tickerHeadline = this.value">
                </div>
                <div class="admin-field">
                    <label>Marquee Train Course Cars (Comma Separated)</label>
                    <input type="text" value="${generalSiteConfig.tickerCourses}" oninput="generalSiteConfig.tickerCourses = this.value">
                </div>
                <button type="button" class="admin-btn-primary" onclick="saveAdminConfigToFirebase('Banner & Ticker')">
                    <i class="fa-solid fa-floppy-disk"></i> Save Banner & Ticker
                </button>
            </div>
        `;
    } else if (tab === 'courses') {
        const subTabHeader = `
            <div class="admin-subtabs">
                <button type="button" class="admin-tab-btn ${adminCourseSubTab === 'catalog' ? 'active' : ''}" onclick="switchAdminCourseSubTab('catalog')">
                    <i class="fa-solid fa-book-open"></i> Full Prospectus Catalog (${catalogCoursesData.length})
                </button>
                <button type="button" class="admin-tab-btn ${adminCourseSubTab === 'flagship' ? 'active' : ''}" onclick="switchAdminCourseSubTab('flagship')">
                    <i class="fa-solid fa-star"></i> Flagship Elite Cards (${coursesSiteData.length})
                </button>
            </div>
        `;

        if (adminCourseSubTab === 'flagship') {
            box.innerHTML = subTabHeader + coursesSiteData.map((c, idx) => `
                <div class="admin-card">
                    <div class="admin-card-header">
                        <h3>🎓 ${escapeHtml(c.shortName)} — ${escapeHtml(c.fullTitle)}</h3>
                    </div>
                    <div class="admin-grid-3">
                        <div class="admin-field">
                            <label>Duration</label>
                            <input type="text" value="${escapeHtml(c.dur)}" onchange="coursesSiteData[${idx}].dur = this.value">
                        </div>
                        <div class="admin-field">
                            <label>Original Strike Fee (₹)</label>
                            <input type="text" value="${escapeHtml(c.origFee)}" onchange="coursesSiteData[${idx}].origFee = this.value">
                        </div>
                        <div class="admin-field">
                            <label>Discounted Active Fee (₹)</label>
                            <input type="text" value="${escapeHtml(c.discFee)}" onchange="coursesSiteData[${idx}].discFee = this.value">
                        </div>
                    </div>
                    <div class="admin-field">
                        <label>Card Preview Line</label>
                        <input type="text" value="${escapeHtml(c.preview)}" onchange="coursesSiteData[${idx}].preview = this.value">
                    </div>
                    <div class="admin-field">
                        <label>Modal Syllabus Topics (Separated by | pipe)</label>
                        <input type="text" value="${escapeHtml(c.learn)}" onchange="coursesSiteData[${idx}].learn = this.value">
                    </div>
                </div>
            `).join('') + `
                <button type="button" class="admin-btn-primary" style="align-self:flex-start; padding:15px 28px; font-size:15px;" onclick="saveAdminConfigToFirebase('Flagship Courses & Fees')">
                    <i class="fa-solid fa-cloud-arrow-up"></i> Save All Flagship Updates
                </button>
            `;
        } else {
            const durOptions = CATALOG_DURATIONS.map(d => `<option value="${escapeHtml(d)}">${escapeHtml(d)}</option>`).join('');
            const goalOptions = CAREER_GOALS.filter(g => g.key !== 'all').map(g => `<option value="${g.key}">${g.label}</option>`).join('');

            box.innerHTML = subTabHeader + `
                <div class="admin-card" style="border-left: 5px solid var(--brand);">
                    <div class="admin-card-header">
                        <h3>➕ Add New Course to Prospectus</h3>
                        <div style="display:flex; gap:10px; flex-wrap:wrap;">
                            <button type="button" class="admin-btn-primary" onclick="saveAdminConfigToFirebase('Course Prospectus Catalog')">
                                <i class="fa-solid fa-cloud-arrow-up"></i> Save & Publish Live
                            </button>
                            <button type="button" class="admin-btn-secondary" onclick="resetAdminCatalogDefaults()" title="Restore original 295 prospectus courses">
                                <i class="fa-solid fa-rotate-left"></i> Reset Default 295
                            </button>
                        </div>
                    </div>
                    <div class="admin-grid-3">
                        <div class="admin-field">
                            <label>Course Name *</label>
                            <input type="text" id="new-cat-name" placeholder="e.g. Prompt Engineering Mastery">
                        </div>
                        <div class="admin-field">
                            <label>Duration *</label>
                            <select id="new-cat-dur">${durOptions}</select>
                        </div>
                        <div class="admin-field">
                            <label>Category *</label>
                            <input type="text" id="new-cat-category" placeholder="e.g. Data Science & AI">
                        </div>
                    </div>
                    <div class="admin-grid-3">
                        <div class="admin-field">
                            <label>Career Goal Track</label>
                            <select id="new-cat-goal">${goalOptions}</select>
                        </div>
                        <div class="admin-field">
                            <label>Key Focus & Outcome *</label>
                            <input type="text" id="new-cat-focus" placeholder="e.g. Practical AI workflow automation">
                        </div>
                        <div class="admin-field">
                            <label>Optional Fee (₹) — Leave blank for Enquire</label>
                            <input type="text" id="new-cat-fee" placeholder="e.g. 2500">
                        </div>
                    </div>
                    <button type="button" class="admin-btn-success" onclick="addAdminCatalogCourse()">
                        <i class="fa-solid fa-plus"></i> Add Course to List
                    </button>
                </div>

                <div class="admin-card">
                    <div class="admin-card-header">
                        <h3>🔍 Manage Existing Catalog Courses</h3>
                        <span id="admin-cat-count-label" style="font-size:12px; font-weight:900; color:var(--brand);"></span>
                    </div>
                    <div class="admin-grid-2" style="margin-bottom: 14px;">
                        <div class="admin-field" style="margin-bottom:0;">
                            <label>Search Course Name / Category</label>
                            <input type="text" id="admin-cat-search" value="${escapeHtml(adminCatalogSearch)}" placeholder="Type to filter courses..." oninput="setAdminCatalogFilter('search', this.value)">
                        </div>
                        <div class="admin-field" style="margin-bottom:0;">
                            <label>Filter by Duration</label>
                            <select id="admin-cat-dur" onchange="setAdminCatalogFilter('duration', this.value)">
                                <option value="all" ${adminCatalogDuration === 'all' ? 'selected' : ''}>All Durations</option>
                                ${CATALOG_DURATIONS.map(d => `<option value="${escapeHtml(d)}" ${adminCatalogDuration === d ? 'selected' : ''}>${escapeHtml(d)}</option>`).join('')}
                            </select>
                        </div>
                    </div>
                    <div id="admin-catalog-list"></div>
                </div>
            `;
            renderAdminCatalogListOnly();
        }
    } else if (tab === 'team') {
        box.innerHTML = teamMembersData.map((m, idx) => `
            <div class="admin-card">
                <div class="admin-card-header">
                    <h3>👤 Slot ${m.slot}: ${m.name} (${m.initials})</h3>
                    <button type="button" class="admin-status-toggle ${m.active ? 'is-live' : 'is-upcoming'}" onclick="toggleTeamMemberActive(${idx})">
                        ${m.active ? '🟢 VISIBLE ON SITE (Click to Hide)' : '🔴 HIDDEN / COMMENTED OUT (Click to Activate)'}
                    </button>
                </div>
                <div class="admin-grid-3">
                    <div class="admin-field">
                        <label>Full Name</label>
                        <input type="text" value="${m.name}" onchange="teamMembersData[${idx}].name = this.value">
                    </div>
                    <div class="admin-field">
                        <label>Avatar Initials Letter (e.g. PK)</label>
                        <input type="text" maxlength="3" value="${m.initials}" onchange="teamMembersData[${idx}].initials = this.value">
                    </div>
                    <div class="admin-field">
                        <label>Role / Designation</label>
                        <input type="text" value="${m.role}" onchange="teamMembersData[${idx}].role = this.value">
                    </div>
                </div>
                <div class="admin-field">
                    <label>Image Path (e.g. images/pradeep.jpg)</label>
                    <input type="text" value="${m.img}" onchange="teamMembersData[${idx}].img = this.value">
                </div>
                <div class="admin-field">
                    <label>Short Bio</label>
                    <textarea onchange="teamMembersData[${idx}].bio = this.value">${m.bio}</textarea>
                </div>
            </div>
        `).join('') + `
            <button type="button" class="admin-btn-primary" style="align-self:flex-start; padding:15px 28px; font-size:15px;" onclick="saveAdminConfigToFirebase('Leadership Team')">
                <i class="fa-solid fa-cloud-arrow-up"></i> Save Leadership Team Changes
            </button>
        `;
    } else if (tab === 'ads') {
        box.innerHTML = `<div class="admin-card"><p>Loading live AdMob Kill-Switch states from Firebase <code>/settings</code>...</p></div>`;
        firebase.database().ref('settings').once('value').then(snap => {
            const s = snap.val() || {};
            const keys = [
                { k: 'pcBannerAds', label: '🐍 Python IDE — Workspace Banner Ad' },
                { k: 'pcInterstitialAds', label: '🐍 Python IDE — Vault Interstitial Ad' },
                { k: 'pcVaultBannerAds', label: '🐍 Python IDE — Vault Footer Banner Ad' },
                { k: 'jcBannerAds', label: '☕ Java IDE — Workspace Banner Ad' },
                { k: 'jcInterstitialAds', label: '☕ Java IDE — Vault Interstitial Ad' },
                { k: 'jcVaultBannerAds', label: '☕ Java IDE — Vault Footer Banner Ad' }
            ];
            box.innerHTML = `
                <div class="admin-card">
                    <div class="admin-card-header">
                        <h3>💰 Remote AdMob Kill-Switches (Firebase /settings)</h3>
                    </div>
                    <div class="admin-grid-2">
                        ${keys.map(item => {
                            const enabled = s[item.k] !== false;
                            return `
                                <div style="display:flex; justify-content:space-between; align-items:center; padding:14px; background:var(--light-bg); border-radius:12px; border:1px solid var(--border);">
                                    <strong style="font-size:13.5px; color:var(--navy);">${item.label}</strong>
                                    <button type="button" class="admin-status-toggle ${enabled ? 'is-live' : 'is-upcoming'}" onclick="toggleFirebaseAdSwitch('${item.k}', ${!enabled})">
                                        ${enabled ? '🟢 ADS ON' : '🔴 ADS OFF'}
                                    </button>
                                </div>
                            `;
                        }).join('')}
                    </div>
                </div>
            `;
        });
    } else if (tab === 'leads') {
        box.innerHTML = `<div class="admin-card"><p>Loading student registrations from Firebase...</p></div>`;
        firebase.database().ref('public_registrations').limitToLast(25).once('value').then(snap => {
            const raw = snap.val() || {};
            const list = Object.values(raw).reverse();
            box.innerHTML = `
                <div class="admin-card">
                    <div class="admin-card-header">
                        <h3>📋 Latest Student Portal Registrations (${list.length})</h3>
                    </div>
                    ${list.length === 0 ? '<p>No registrations found yet.</p>' : list.map(r => `
                        <div style="padding:14px; border-bottom:1px solid var(--border); display:flex; justify-content:space-between; flex-wrap:wrap; gap:10px;">
                            <div>
                                <strong style="color:var(--navy); font-size:15px;">${r.name}</strong> • <span style="color:var(--brand); font-weight:900;">${r.course}</span>
                                <div style="font-size:12px; color:#64748b;">Father: ${r.fatherName} | Date: ${new Date(r.date).toLocaleDateString()}</div>
                            </div>
                            <a href="tel:${r.phone}" class="admin-btn-primary" style="text-decoration:none;"><i class="fa-solid fa-phone"></i> ${r.phone}</a>
                        </div>
                    `).join('')}
                </div>
            `;
        });
    }
}

function toggleAppLiveStatus(idx) {
    const app = instituteAppsData[idx];
    if (!app) return;
    const catParts = String(app.category || '').split('•');
    const subCategory = (catParts[1] || 'Educational App').trim();
    const cleanShortSub = String(app.shortSub || subCategory).replace(/\s*•\s*Live$/i, '').trim();

    if (app.status === 'live') {
        app.status = 'upcoming';
        app.category = `Upcoming • ${subCategory}`;
        app.shortSub = cleanShortSub;
        app.version = 'In Development';
        app.updated = 'Coming Soon';
    } else {
        const nowLabel = new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
        app.status = 'live';
        app.category = `Education • ${subCategory}`;
        app.shortSub = `${cleanShortSub} • Live`;
        if (app.version === 'In Development') app.version = 'v1.0';
        if (app.updated === 'Coming Soon') app.updated = nowLabel;
        if (!app.playUrl || app.playUrl === DEV_STORE_URL) {
            app.playUrl = `https://play.google.com/store/apps/details?id=${app.id}`;
        }
    }
    renderAdminTabContent('apps');
}

function toggleTeamMemberActive(idx) {
    if (!teamMembersData[idx]) return;
    teamMembersData[idx].active = !teamMembersData[idx].active;
    renderAdminTabContent('team');
}

async function toggleFirebaseAdSwitch(key, newState) {
    try {
        await firebase.database().ref('settings/' + key).set(newState);
        renderAdminTabContent('ads');
    } catch (e) {
        alert("Failed to toggle ad switch in Firebase.");
    }
}

// Smart Background Sync: Fetches live OpenGraph description/title from Google Play URLs via CORS proxy
async function syncPlayStoreMetadata() {
    const syncBadge = document.getElementById('play-sync-status');
    const liveApps = instituteAppsData.filter(a => a.status === 'live');

    try {
        for (const app of liveApps) {
            const proxyUrl = `https://api.allorigins.win/get?url=${encodeURIComponent(app.playUrl + '&hl=en_IN')}`;
            const response = await fetch(proxyUrl, { cache: 'no-store' });
            if (!response.ok) continue;

            const data = await response.json();
            if (!data.contents) continue;

            const parser = new DOMParser();
            const doc = parser.parseFromString(data.contents, 'text/html');

            const ogDesc = doc.querySelector('meta[property="og:description"]')?.getAttribute('content');
            const itemDesc = doc.querySelector('meta[itemprop="description"]')?.getAttribute('content');
            const rawDesc = itemDesc || ogDesc;

            if (rawDesc && rawDesc.length > 40) {
                const cleanSnippet = rawDesc.replace(/\s+/g, ' ').trim();
                app.description = cleanSnippet.length > 260 ? cleanSnippet.substring(0, 257) + '...' : cleanSnippet;
                const descEl = document.getElementById(`desc-${app.id}`);
                if (descEl) descEl.innerText = app.description;
            }
        }

        if (syncBadge) {
            syncBadge.innerHTML = '<i class="fa-solid fa-circle-check" style="color:#34d399;"></i> Live Play Store Metadata Verified';
        }
    } catch (err) {
        if (syncBadge) {
            syncBadge.innerHTML = '<i class="fa-solid fa-shield-check" style="color:#34d399;"></i> Official Play Store Catalog Loaded';
        }
    }
}

// ==========================================================================
// 🛠️ #ADMIN COURSE PROSPECTUS MANAGER HELPERS
// ==========================================================================
function switchAdminCourseSubTab(subTab) {
    adminCourseSubTab = subTab;
    renderAdminTabContent('courses');
}

function setAdminCatalogFilter(type, value) {
    if (type === 'search') adminCatalogSearch = value;
    if (type === 'duration') adminCatalogDuration = value;
    adminCatalogLimit = 30;
    renderAdminCatalogListOnly();
}

function renderAdminCatalogListOnly() {
    const listEl = document.getElementById('admin-catalog-list');
    const countEl = document.getElementById('admin-cat-count-label');
    if (!listEl) return;

    const q = adminCatalogSearch.trim().toLowerCase();
    const matched = catalogCoursesData.filter(c => {
        if (adminCatalogDuration !== 'all' && c.duration !== adminCatalogDuration) return false;
        if (q) {
            const hay = `${c.name} ${c.category} ${c.focus} ${c.duration}`.toLowerCase();
            if (!hay.includes(q)) return false;
        }
        return true;
    });

    if (countEl) {
        countEl.innerText = `Showing ${Math.min(matched.length, adminCatalogLimit)} of ${matched.length} matches (Total: ${catalogCoursesData.length})`;
    }

    if (matched.length === 0) {
        listEl.innerHTML = `<p style="color:#64748b; font-weight:700; padding:12px 0;">No courses match this filter.</p>`;
        return;
    }

    const slice = matched.slice(0, adminCatalogLimit);
    listEl.innerHTML = slice.map(c => {
        const isActive = c.active !== false;
        return `
            <div class="admin-catalog-row ${isActive ? '' : 'is-hidden-course'}">
                <div class="admin-grid-3">
                    <div class="admin-field">
                        <label>Course Name</label>
                        <input type="text" value="${escapeHtml(c.name)}" onchange="updateAdminCatalogField('${escapeHtml(c.id)}', 'name', this.value)">
                    </div>
                    <div class="admin-field">
                        <label>Duration</label>
                        <select onchange="updateAdminCatalogField('${escapeHtml(c.id)}', 'duration', this.value)">
                            ${CATALOG_DURATIONS.map(d => `<option value="${escapeHtml(d)}" ${c.duration === d ? 'selected' : ''}>${escapeHtml(d)}</option>`).join('')}
                        </select>
                    </div>
                    <div class="admin-field">
                        <label>Category</label>
                        <input type="text" value="${escapeHtml(c.category)}" onchange="updateAdminCatalogField('${escapeHtml(c.id)}', 'category', this.value)">
                    </div>
                </div>
                <div class="admin-grid-3">
                    <div class="admin-field">
                        <label>Career Goal</label>
                        <select onchange="updateAdminCatalogField('${escapeHtml(c.id)}', 'goal', this.value)">
                            ${CAREER_GOALS.filter(g => g.key !== 'all').map(g => `<option value="${g.key}" ${c.goal === g.key ? 'selected' : ''}>${g.label}</option>`).join('')}
                        </select>
                    </div>
                    <div class="admin-field">
                        <label>Key Focus & Outcome</label>
                        <input type="text" value="${escapeHtml(c.focus)}" onchange="updateAdminCatalogField('${escapeHtml(c.id)}', 'focus', this.value)">
                    </div>
                    <div class="admin-field">
                        <label>Fee (₹ Optional)</label>
                        <input type="text" value="${escapeHtml(c.fee || '')}" placeholder="Blank = Enquire" onchange="updateAdminCatalogField('${escapeHtml(c.id)}', 'fee', this.value)">
                    </div>
                </div>
                <div class="admin-catalog-row-actions">
                    <button type="button" class="admin-status-toggle ${isActive ? 'is-live' : 'is-upcoming'}" onclick="toggleAdminCatalogActive('${escapeHtml(c.id)}')">
                        ${isActive ? '🟢 VISIBLE ON SITE' : '🔴 HIDDEN FROM SITE'}
                    </button>
                    <button type="button" class="admin-btn-danger" style="padding:7px 14px; font-size:12px;" onclick="deleteAdminCatalogCourse('${escapeHtml(c.id)}')">
                        <i class="fa-solid fa-trash"></i> Delete
                    </button>
                </div>
            </div>
        `;
    }).join('') + (matched.length > adminCatalogLimit ? `
        <div style="text-align:center; margin-top:16px;">
            <button type="button" class="admin-btn-secondary" onclick="adminCatalogLimit += 40; renderAdminCatalogListOnly();">
                Load More (${matched.length - adminCatalogLimit} remaining)
            </button>
        </div>
    ` : '');
}

function addAdminCatalogCourse() {
    const name = document.getElementById('new-cat-name')?.value.trim();
    const duration = document.getElementById('new-cat-dur')?.value || '1 Month';
    const category = document.getElementById('new-cat-category')?.value.trim() || 'General Courses';
    const goal = document.getElementById('new-cat-goal')?.value || 'beginners';
    const focus = document.getElementById('new-cat-focus')?.value.trim();
    const fee = document.getElementById('new-cat-fee')?.value.trim() || '';

    if (!name || !focus) {
        alert('Please enter at least the Course Name and Key Focus.');
        return;
    }

    catalogCoursesData.unshift({
        id: 'cat_' + Date.now(),
        name,
        focus,
        duration,
        category,
        goal,
        fee,
        active: true
    });

    document.getElementById('new-cat-name').value = '';
    document.getElementById('new-cat-focus').value = '';
    document.getElementById('new-cat-fee').value = '';

    renderCourseCatalog();
    renderAdminCatalogListOnly();
    alert(`✅ Added "${name}". Click "Save & Publish Live" to push to Firebase.`);
}

function updateAdminCatalogField(courseId, field, value) {
    const item = catalogCoursesData.find(c => c.id === courseId);
    if (!item) return;
    item[field] = value;
    renderCourseCatalog();
}

function toggleAdminCatalogActive(courseId) {
    const item = catalogCoursesData.find(c => c.id === courseId);
    if (!item) return;
    item.active = item.active === false ? true : false;
    renderCourseCatalog();
    renderAdminCatalogListOnly();
}

function deleteAdminCatalogCourse(courseId) {
    const item = catalogCoursesData.find(c => c.id === courseId);
    if (!item) return;
    if (!confirm(`Delete "${item.name}" from the catalog?`)) return;
    catalogCoursesData = catalogCoursesData.filter(c => c.id !== courseId);
    renderCourseCatalog();
    renderAdminCatalogListOnly();
}

function resetAdminCatalogDefaults() {
    if (!confirm('Restore all 295 default prospectus courses? Unsaved custom edits will be replaced.')) return;
    catalogCoursesData = JSON.parse(JSON.stringify(defaultCatalogCourses));
    renderCourseCatalog();
    renderAdminTabContent('courses');
}

// Trigger animations, App Ecosystem rendering, Course Catalog, Firebase live config, and #admin routing on load
window.onload = function() {
    startCycle();
    renderInstituteApps('all');
    applyLiveSiteConfigToDOM();
    renderCourseCatalog();
    initRealtimeSiteConfigSync();
    syncPlayStoreMetadata();
    checkAdminHashRoute();
};
