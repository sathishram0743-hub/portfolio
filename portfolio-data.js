/* ==========================================================================
   PORTFOLIO DATA FILE — portfolio-data.js
   ==========================================================================
   EDIT ALL YOUR PERSONAL DETAILS HERE!
   You do NOT need to touch index.html or script.js to update your text,
   skills, education, projects, GitHub link, resume path, or contact info.

   Quick Tips:
   - Keep text inside quotes: "Like this"
   - Put a comma (,) at the end of every item in a list
   - Leave optional fields as "" (empty quotes) to automatically hide them
   - Save this file and refresh your browser to see changes immediately
   ========================================================================== */

const portfolioData = {
  // ------------------------------------------------------------------------
  // 1. BASIC PROFILE (Shown in Navbar, Hero Section, Terminal Card & Footer)
  // ------------------------------------------------------------------------
  name: "Sathish Kumar R",
  initials: "SR",
  role: "Aspiring Software Developer",

  // Short introduction shown directly under your name in the Home hero section
  heroTagline:
    "B.Sc Computer Science student building strong foundations in C, Python, and web development — focused on writing clean, reliable software.",

  // Status badge displayed above your name in the Home hero section
  // (Set to "" if you want to hide the badge)
  availabilityBadge: "Open to Learning & Software Opportunities",

  // ------------------------------------------------------------------------
  // 2. RESUME PDF SETTINGS
  // ------------------------------------------------------------------------
  // IMPORTANT: Place your actual resume PDF at:
  //   assets/Sathish_Kumar_Resume.pdf
  //
  // - filePath: relative path to the real PDF file inside this project
  // - downloadFilename: the filename saved when a visitor clicks Download
  // - openInNewTab: keeps "View Resume" opening the PDF in a new browser tab
  resume: {
    filePath: "assets/Sathish_Kumar_Resume.pdf",
    downloadFilename: "Sathish_Kumar_R_Resume.pdf",
    heroButtonLabel: "Download My Resume",
    aboutButtonLabel: "Download Resume",
    viewButtonLabel: "View Resume",
    helperNote:
      "PDF format • Saves as Sathish_Kumar_R_Resume.pdf or opens in a new tab."
  },

  // ------------------------------------------------------------------------
  // 3. ABOUT SECTION
  // ------------------------------------------------------------------------
  // Add or remove paragraphs inside the brackets to update your bio.
  about: {
    heading: "Building fundamentals through practical code.",
    paragraphs: [
      "I am Sathish Kumar R, an aspiring software developer pursuing B.Sc Computer Science. I enjoy turning core programming concepts into structured, practical applications.",
      "My current focus spans programming in C and Python, web fundamentals with HTML and CSS, and academic coursework covering Java, DBMS, and Operating Systems."
    ],
    // Concise factual highlights shown next to your bio (no invented metrics)
    highlights: [
      { label: "Degree", value: "B.Sc Computer Science" },
      { label: "Core Languages", value: "C, Python" },
      { label: "Web Foundations", value: "HTML, CSS" },
      { label: "Featured Build", value: "Student Management System" }
    ]
  },

  // ------------------------------------------------------------------------
  // 4. SKILLS & COURSEWORK
  // ------------------------------------------------------------------------
  // Add a new skill by adding a string inside the matching items list.
  // You can also add an entire new group by copying one of the blocks below.
  skillGroups: [
    {
      title: "Programming",
      description: "Languages I use for problem solving and core software logic.",
      icon: "code", // Options: "code", "globe", "book"
      items: ["C", "Python"]
    },
    {
      title: "Web Skills",
      description: "Foundational technologies for structured, responsive web pages.",
      icon: "globe",
      items: ["HTML", "CSS"]
    },
    {
      title: "Coursework",
      description: "Core computer science subjects studied in my degree program.",
      icon: "book",
      items: ["C", "Java", "Python", "DBMS", "Operating Systems"]
    }
  ],

  // ------------------------------------------------------------------------
  // 5. EDUCATION
  // ------------------------------------------------------------------------
  // To add your institution name or year later, simply replace "" with text.
  // Empty optional fields are automatically hidden on the page.
  education: [
    {
      degree: "B.Sc Computer Science",
      institution: "", // Example: "Your College Name"
      duration: "",    // Example: "2023 – 2026"
      description:
        "Focused on programming fundamentals, database management, and core systems concepts.",
      coursework: ["C", "Java", "Python", "DBMS", "Operating Systems"]
    }
  ],

  // ------------------------------------------------------------------------
  // 6. PROJECTS (Easy to Add New Projects!)
  // ------------------------------------------------------------------------
  // HOW TO ADD A NEW PROJECT:
  // Copy the object template commented below, paste it inside the [ ... ]
  // array after a comma, and edit the text. A new card appears automatically!
  //
  // {
  //   title: "Project Name",
  //   category: "Application",           // Shown as a small badge on the card
  //   summary: "One or two clear sentences describing what this project does.",
  //   features: [
  //     "First key feature",
  //     "Second key feature"
  //   ],
  //   technologies: ["Python", "HTML"],  // Leave as [] if you don't want tags
  //   githubUrl: "https://github.com/sathishram0743-hub", // Or "" to hide
  //   liveUrl: ""                        // Optional live demo URL, or "" to hide
  // }
  projects: [
    {
      title: "Student Management System",
      category: "Academic Project",
      summary:
        "A straightforward record management application built to organize and maintain student details through essential CRUD operations.",
      features: [
        "Add new student information records",
        "Update existing student details",
        "Delete student records cleanly",
        "View stored student information"
      ],
      technologies: [], // Add the exact stack used if desired (e.g., ["C"] or ["Python"])
      githubUrl: "https://github.com/sathishram0743-hub",
      liveUrl: ""
    }
  ],

  // ------------------------------------------------------------------------
  // 7. GITHUB & CONTACT INFORMATION
  // ------------------------------------------------------------------------
  // Only non-empty fields are displayed on the website.
  // Add your email, LinkedIn, or location anytime inside the quotes below.
  contact: {
    heading: "Let's connect and build something useful.",
    description:
      "You can explore my code and future projects on GitHub, or view and download my resume above.",
    githubUrl: "https://github.com/sathishram0743-hub",
    githubHandle: "@sathishram0743-hub",
    email: "",    // Example: "yourname@example.com" (auto-shows when filled in)
    linkedin: "", // Example: "https://linkedin.com/in/your-profile"
    location: ""  // Example: "Tamil Nadu, India"
  }
};
