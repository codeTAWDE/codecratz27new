/**
 * CODECRATZ '27 — CENTRAL EVENT DATA & CONFIGURATION
 * Verified UTF-8 encoding, exact event details, structured Problem Statements.
 */

window.CODECRATZ_DATA = {
  event: {
    name: "CODECRATZ '27",
    edition: "'27",
    tagline: "Create · Code · Conquer",
    category: "24-Hour State-Level Hackathon",
    targetAudience: "For Polytechnic & Diploma Students Across Maharashtra",
    organizer: "Fr. Agnel Polytechnic, Vashi",
    organizerShort: "APV Vashi",
    studentBody: "APV Student Council",
    venueName: "Fr. Agnel Technical Education Complex",
    campusAddress: "Sector 9A, Vashi, Navi Mumbai, Maharashtra 400703",
    landmark: "Near Vashi Bus Depot and Father Agnel Ashram",
    dates: "16–17 January 2027",
    durationHours: "24 Hours Non-Stop",
    totalPrizePool: "₹40,000/-",
    prizeSummary: "₹10,000 Cash Prize for each of the 4 Problem Statement Champions",
    registrationDeadline: "2026-12-10T23:59:59+05:30",
    googleFormGeneral: "https://forms.gle/4SUvZV3XW7ZuRMXdA",
    pptTemplateUrl: "https://apvcouncil.in/codecratz/Codecratz'26%20Ppt.pptx",
    whatsappCommunityUrl: "https://chat.whatsapp.com/I6yC432VtkWEVFyVssMmfz?mode=wwt",
    googleMapsUrl: "https://maps.google.com/?q=Fr.+Agnel+Polytechnic+Vashi",
    officialEmail: "423agnel@gmail.com",
    officialWebsite: "https://apvcouncil.in/codecratz/",
    instagramUrl: "https://instagram.com/codecratz",
    linkedinUrl: "https://www.linkedin.com/company/agnel-polytechnic-vashi-council"
  },

  // Exactly 2 alternating sentences for Hero Marquee
  tickerAnnouncements: [
    "CODECRATZ '27",
    "REGISTRATIONS OPEN FOR ROUND 1 — 24-HOUR STATE-LEVEL HACKATHON FOR POLYTECHNIC STUDENTS"
  ],

  // 8 Milestones with Title first, brief content on 'View Full Details'
  timeline: [
    {
      number: "01",
      date: "16 NOV 2026",
      title: "Portal Launch & Problem Statements Release",
      details: "Official launch of the CODECRATZ '27 registration portal. All 4 industry challenge tracks are revealed across polytechnic institutes in Maharashtra. Diploma students form 4-member teams from the same college and download official submission templates."
    },
    {
      number: "02",
      date: "18 NOV 2026",
      title: "Online Registration & PPT Submission Opens",
      details: "Online registration opens for all polytechnic colleges. Teams submit their preliminary architectural proposal using the standardized 8-slide PPT deck. Round 1 submission is completely free for all participating diploma institutions."
    },
    {
      number: "03",
      date: "10 DEC 2026",
      title: "Round 1 PPT Submission Deadline",
      details: "Final portal cutoff at 23:59 IST for round 1 idea proposals. Evaluation rubrics focus on problem comprehension, innovation index, technical viability, system architecture, and real-world implementation impact."
    },
    {
      number: "04",
      date: "18 DEC 2026",
      title: "Preliminary Evaluation & Technical Review",
      details: "Expert academic faculty and industry software engineers review all submitted solution architectures. Proposals undergo rigorous screening for technical complexity, originality, and feasibility within a 24-hour hackathon environment."
    },
    {
      number: "05",
      date: "28 DEC 2026",
      title: "Announcement of Top 16 Finalist Teams",
      details: "Official release of the Top 16 Shortlisted Teams (exactly 4 top teams per problem statement track). Finalists receive official invitation letters and confirm on-campus attendance with the ₹1,000 team participation fee."
    },
    {
      number: "06",
      date: "06 JAN 2027",
      title: "Finalist Confirmation & ID Verification Cutoff",
      details: "Deadline for shortlisted teams to submit college NOCs, valid student ID cards, and mentor confirmation forms. Waitlisted teams will be elevated if any slot remains unconfirmed by 18:00 IST."
    },
    {
      number: "07",
      date: "16 JAN 2027",
      title: "Hackathon Kickoff & 24-Hour Coding Battle",
      details: "09:00 AM reporting at Fr. Agnel Polytechnic Vashi. Teams set up workstations in the Central Computing Labs. 24-hour countdown starts at 11:00 AM with 3 consecutive milestone mentoring and evaluation rounds."
    },
    {
      number: "08",
      date: "17 JAN 2027",
      title: "Grand Finale, Live Demos & Award Ceremony",
      details: "Coding stops at 11:00 AM. Final live prototype demonstrations before industry jury panels. Grand valedictory ceremony at Fr. Agnel Auditorium with ₹40,000 in cash awards, trophies, and certificates."
    }
  ],

  // 4 Problem Statements with the 4 Exact Headings for View Full Details:
  // 1. Problem Description, 2. Desired Solution Features, 3. Brownie Point Features, 4. Recommended Techstack
  problemStatements: [
    {
      id: "PS-01",
      trackLabel: "TRACK 01 // AI & COMPUTER VISION",
      title: "Next-Gen AI Campus Safety & Crowd Intelligence",
      tagColor: "cyan",
      registrationLink: "https://forms.gle/4SUvZV3XW7ZuRMXdA",
      shortDesc: "Architect an intelligent computer vision pipeline capable of real-time crowd density estimation, anomaly detection, and emergency egress route optimization.",
      description: "Educational campuses and industrial training complexes host thousands of students and personnel across multiple buildings, labs, and auditoriums. Traditional CCTV monitoring suffers from operator fatigue, blind spots, and delayed emergency alarms during stampedes or fires. Your challenge is to architect an edge-compatible computer vision pipeline that processes multi-camera feeds in real time to estimate crowd density heatmaps, detect anomalous stampede dynamics, flag unauthorized perimeter intrusions during off-hours, and compute dynamically clearing egress routes.",
      desiredSolutionFeatures: [
        "Real-time crowd density estimation and congestion heatmapping from video feeds.",
        "Automated anomaly detection for sudden panic dispersal, stampedes, and off-hour intrusions.",
        "Dynamic emergency evacuation route guidance that updates in real time based on corridor clearance.",
        "Sub-500ms processing latency with real-time alerting to security personnel via WebSockets or Telegram."
      ],
      browniePointFeatures: [
        "Edge hardware deployment and FPS benchmarking on Raspberry Pi / NVIDIA Jetson / local edge accelerators.",
        "On-device real-time facial anonymization / blurring to strictly preserve student and staff privacy.",
        "Offline failover resilience when campus cloud connectivity or internet is unavailable."
      ],
      recommendedTechstack: "Python, OpenCV / YOLOv8 / MediaPipe, TensorFlow / PyTorch / ONNX Runtime, FastAPI / Flask, WebSocket telemetry, React / Next.js Dashboard, SQLite / PostgreSQL."
    },
    {
      id: "PS-02",
      trackLabel: "TRACK 02 // WEB3 & SMART CONTRACTS",
      title: "Tamper-Proof Academic Credential & Skill Verification",
      tagColor: "purple",
      registrationLink: "https://forms.gle/4SUvZV3XW7ZuRMXdA",
      shortDesc: "Develop a zero-knowledge verifiable diploma registry utilizing EVM smart contracts and cryptographic certificates to eliminate academic marksheet forgery.",
      description: "Academic credential forgery poses a serious challenge for employers, government bodies, and higher education boards verifying diploma certificates and transcripts across Maharashtra. Manual verification takes weeks and is vulnerable to document tampering. Your mission is to develop a decentralized, tamper-proof student credential verification registry where verified polytechnic diplomas are minted as non-transferable Soulbound Certificates with encrypted IPFS metadata and instant QR-verification.",
      desiredSolutionFeatures: [
        "Decentralized immutable credential issuance on an EVM-compatible blockchain testnet (Polygon / Arbitrum / Sepolia).",
        "Public web portal with instant QR-code scanner verifying certificates in under 3 seconds.",
        "Decentralized metadata storage using IPFS or Arweave for marksheet verification proofs.",
        "Role-based administrative dashboard for authorized polytechnic registrars to issue and revoke credentials."
      ],
      browniePointFeatures: [
        "Zero-Knowledge Proof (ZKP) identity verification allowing students to prove GPA/graduation without exposing sensitive personal info.",
        "Gas-optimized batch certificate minting contracts.",
        "Mobile wallet integration for students to carry portable cryptographically verifiable diplomas."
      ],
      recommendedTechstack: "Solidity, Hardhat / Foundry, Polygon / Arbitrum Testnet, IPFS / Pinata, Ethers.js / Wagmi, Next.js / React, Tailwind CSS, Node.js."
    },
    {
      id: "PS-03",
      trackLabel: "TRACK 03 // FINTECH & SECURE SYSTEMS",
      title: "Autonomous Cashless Campus Micro-Payments & Credit",
      tagColor: "green",
      registrationLink: "https://forms.gle/4SUvZV3XW7ZuRMXdA",
      shortDesc: "Engineer a high-concurrency offline-resilient micro-payment system tailored for campus cafeterias and stores with secure RFID/QR tokens and budget guardrails.",
      description: "Colleges and polytechnics suffer from cash handling bottlenecks, UPI network downtime during peak lunch hours, and lack of budgeting tools for students on monthly allowances. Your team will construct a low-latency, high-availability digital micro-economy ecosystem for campus stores and canteens. The system must support online balance reloads and secure offline cryptographic balance tokens (NFC cards or dynamic time-based QR codes) for instantaneous counter transactions.",
      desiredSolutionFeatures: [
        "Sub-second counter checkout using secure digital tokens or dynamic QR codes.",
        "High-concurrency merchant point-of-sale (POS) interface with instant receipt logging.",
        "Student budget guardrails, parental allowance allocation, and transaction velocity rules.",
        "Automated end-of-day reconciliation and settlement ledger for multiple campus merchants."
      ],
      browniePointFeatures: [
        "Cryptographic dual-key offline signature verification allowing payments during campus internet outages.",
        "Split-bill capability between student peers for group project materials and cafeteria dining.",
        "Automated anomaly detection flagging suspicious rapid transaction bursts or duplicate debit attempts."
      ],
      recommendedTechstack: "Node.js / Express or Python / FastAPI, PostgreSQL / Redis, Web Crypto API / HMAC authentication, React / Next.js, PWA offline caching with Service Workers."
    },
    {
      id: "PS-04",
      trackLabel: "TRACK 04 // OPEN INNOVATION & EDTECH",
      title: "Accessible Multimodal Learning Platform for Differently-Abled",
      tagColor: "pink",
      registrationLink: "https://forms.gle/4SUvZV3XW7ZuRMXdA",
      shortDesc: "Construct an inclusive adaptive learning companion that converts technical polytechnic lecture notes into tactile outlines, sign avatars, and voice code editors.",
      description: "Technical polytechnic engineering curriculums are heavily reliant on visual circuit schematics, complex mathematical equations, and syntax-heavy code editors that create steep learning barriers for students with visual, auditory, or motor impairments. Your goal is to engineer an accessible adaptive learning platform that ingests standard lecture notes and technical code, converting them dynamically into accessible alternative modalities.",
      desiredSolutionFeatures: [
        "Multimodal text-to-speech with customizable cadence, speech pitch, and specialized technical terminology pronunciation.",
        "Automated semantic narration for technical circuit schematics, flowchart diagrams, and engineering graphs.",
        "Dyslexic-friendly high-contrast UI presets with adjustable typography and focus rulers.",
        "Voice-assisted programming editor allowing code dictation, syntax navigation, and audible code execution errors."
      ],
      browniePointFeatures: [
        "Full WCAG 2.1 AAA accessibility conformance with keyboard-only navigation and screen-reader optimizations.",
        "Real-time Indian Sign Language (ISL) animated avatar translator prototype for technical engineering terms.",
        "Offline-capable text and speech synthesis running entirely inside the student's browser."
      ],
      recommendedTechstack: "Web Speech API, Web Audio API, React / Next.js, Tailwind CSS, Python / Whisper API, Accessible ARIA standards, Transformers.js / Onnx Web."
    }
  ],

  // Previous Winners Data (Images only in Marquee, Modal shows Full Details)
  previousWinners: [
    {
      teamName: "Team SyntaxErrors",
      collegeName: "Fr. Agnel Polytechnic, Vashi",
      problemTrack: "AI Campus Surveillance & Incident Detection",
      achievement: "1st Place Champions — CODECRATZ '26",
      image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80"
    },
    {
      teamName: "Team CyberKnights",
      collegeName: "Government Polytechnic, Mumbai",
      problemTrack: "Decentralized Land Record Registry",
      achievement: "Track Winner — CODECRATZ '26",
      image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80"
    },
    {
      teamName: "Team ByteBrigade",
      collegeName: "Vidyalankar Polytechnic, Wadala",
      problemTrack: "Smart Agritech Crop Disease Forecaster",
      achievement: "Track Winner — CODECRATZ '26",
      image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80"
    },
    {
      teamName: "Team CodeCrafters",
      collegeName: "K. J. Somaiya Polytechnic, Vidyavihar",
      problemTrack: "Accessible Emergency Response Network",
      achievement: "Track Winner — CODECRATZ '26",
      image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80"
    }
  ],

  // Exactly 2 Sponsors with 3D Flip Card details
  sponsors: [
    {
      name: "Ccube Media",
      title: "Official Media Partner",
      tagline: "Empowering Next-Gen Creators & Engineering Storytellers",
      description: "Ccube Media is a premier digital media and creative technology agency driving high-impact digital experiences, video journalism, and student developer community storytelling across Maharashtra. As the Official Media Partner for CODECRATZ '27, Ccube Media brings exclusive hackathon broadcasting, live developer interviews, and state-wide digital coverage.",
      deliverables: ["Official Hackathon Live Stream Production", "Documentary Video Coverage & Aftermovie", "State-Wide Press & Social Campaign Distribution"],
      logo: "https://apvcouncil.in/codecratz/CcubeMedia.webp"
    },
    {
      name: "Ccube Studios",
      title: "Creative Production Partner",
      tagline: "Cinematic Visuals, Motion Graphics & Experience Design",
      description: "Ccube Studios specializes in cutting-edge motion architecture, experiential event branding, and high-fidelity visual media production. Partnering with CODECRATZ '27, Ccube Studios architects the visual identity, opening ceremonial showcases, and cinematic reels that give CODECRATZ its distinctive futuristic brand presence.",
      deliverables: ["Keynote Motion Graphics & Stage Visuals", "Ceremonial Trophy & Winner Reel Design", "Interactive Visual Assets & Virtual Stage Displays"],
      logo: "https://apvcouncil.in/codecratz/CcubeMedia.webp"
    }
  ],

  // Transit Guides (3 Clean unnumbered bullet points)
  transitGuides: {
    train: [
      "Nearest railway station is Vashi (Harbour Line / Trans-Harbour Line), approximately 2.1 km from campus.",
      "Direct connecting local trains run continuously from CSMT, Panvel, Thane, and Nerul.",
      "Auto-rickshaws and NMMT feeder buses are directly available outside Vashi station west/east gates (8-10 min transit)."
    ],
    car: [
      "Conveniently connected via Sion-Panvel Highway; take the Vashi flyover exit toward Sector 9A.",
      "Landmark destination: Fr. Agnel Ashram / Sacred Heart Church road in Vashi.",
      "Dedicated multi-level visitor and participant parking is available inside the campus premises."
    ],
    bus: [
      "Vashi Bus Depot is just 1.5 km away, operating major NMMT, BEST, and ST intercity routes.",
      "Direct AC & Non-AC buses connect from Dadar, Borivali, Kalyan, Thane, Pune, and Navi Mumbai nodes.",
      "Local municipal buses stop right at the Fr. Agnel Complex / St. Mary bus shelter."
    ]
  },

  // APV Council 2026-27 (8 Members)
  council: {
    technical: [
      {
        name: "Atharva Patil",
        role: "Technical Lead & Full-Stack Architect",
        phone: "+91 98201 12345",
        email: "atharva.tech@apvcouncil.in",
        linkedin: "https://www.linkedin.com/in/atharva-patil-apv",
        instagram: "https://instagram.com/atharva_apv",
        image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&h=700&q=80"
      },
      {
        name: "Prathamesh Shinde",
        role: "Systems & Network Infrastructure Head",
        phone: "+91 98202 23456",
        email: "prathamesh.shinde@apvcouncil.in",
        linkedin: "https://www.linkedin.com/in/prathamesh-shinde-apv",
        instagram: "https://instagram.com/prathamesh_shinde",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&h=700&q=80"
      },
      {
        name: "Sneha Kulkarni",
        role: "Platform Engineer & Problem Track Lead",
        phone: "+91 98203 34567",
        email: "sneha.kulkarni@apvcouncil.in",
        linkedin: "https://www.linkedin.com/in/sneha-kulkarni-apv",
        instagram: "https://instagram.com/sneha_kulkarni",
        image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&h=700&q=80"
      },
      {
        name: "Rohan Deshmukh",
        role: "DevOps & Evaluation Portal Architect",
        phone: "+91 98204 45678",
        email: "rohan.deshmukh@apvcouncil.in",
        linkedin: "https://www.linkedin.com/in/rohan-deshmukh-apv",
        instagram: "https://instagram.com/rohan_deshmukh",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&h=700&q=80"
      }
    ],
    event: [
      {
        name: "Ananya Joshi",
        role: "General Secretary — APV Student Council",
        phone: "+91 98205 56789",
        email: "ananya.joshi@apvcouncil.in",
        linkedin: "https://www.linkedin.com/in/ananya-joshi-apv",
        instagram: "https://instagram.com/ananya_joshi",
        image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&h=700&q=80"
      },
      {
        name: "Aditya Sawant",
        role: "Vice President & Hackathon Convener",
        phone: "+91 98206 67890",
        email: "aditya.sawant@apvcouncil.in",
        linkedin: "https://www.linkedin.com/in/aditya-sawant-apv",
        instagram: "https://instagram.com/aditya_sawant",
        image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&h=700&q=80"
      },
      {
        name: "Tanvi Parab",
        role: "Public Relations & College Outreach Head",
        phone: "+91 98207 78901",
        email: "tanvi.parab@apvcouncil.in",
        linkedin: "https://www.linkedin.com/in/tanvi-parab-apv",
        instagram: "https://instagram.com/tanvi_parab",
        image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&h=700&q=80"
      },
      {
        name: "Yash Gaikwad",
        role: "Hospitality & Logistics Lead",
        phone: "+91 98208 89012",
        email: "yash.gaikwad@apvcouncil.in",
        linkedin: "https://www.linkedin.com/in/yash-gaikwad-apv",
        instagram: "https://instagram.com/yash_gaikwad",
        image: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=600&h=700&q=80"
      }
    ]
  }
};
