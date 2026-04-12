// Mock data for portfolio
export const portfolioData = {
  personal: {
    name: "Danica Gonzales",
    title: "Content Coordinator & Graphic Designer",
    location: "Cavite, Philippines",
    email: "gonzalesdanica47@gmail.com",
    phone: "+639060264901",
    tagline: "Creative professional specializing in content coordination, visual design, and structured project support.",
    bio: "Content coordinator and graphic designer with extensive experience in visual content creation, quality assurance, and structured coordination. Skilled in transcription accuracy and customer support for international clients. Detail-oriented, process-driven, and currently learning Japanese to expand cross-cultural communication capabilities."
  },

  portfolio: [
    {
      id: 1,
      title: "Comprehensive Property Listing Design",
      type: "Real Estate Content Posting",
      client: "RAM Realty",
      location: "Asagaya Kita, Suginami-Ku, Tokyo",
      description: "Created detailed property listing featuring exterior photos, interior layouts, floor plans, and location mapping for rental apartment",
      image: "https://customer-assets.emergentagent.com/job_talent-display-342/artifacts/bdnqtm7j_IMG_20251121_131229.jpg",
      tags: ["Layout Design", "Property Listing", "Visual Content"]
    },
    {
      id: 2,
      title: "Multi-Room Apartment Showcase",
      type: "Real Estate Content Posting",
      client: "RAM Realty",
      location: "Tokyo, Japan",
      description: "Designed engaging apartment listing layout showcasing kitchen, bedrooms, living rooms, and restroom with professional photo arrangement",
      image: "https://customer-assets.emergentagent.com/job_talent-display-342/artifacts/h7ay4sbe_IMG_20251121_131308.jpg",
      tags: ["Photo Composition", "Content Layout", "Marketing Design"]
    },
    {
      id: 3,
      title: "Real Estate Brand Promotion",
      type: "Marketing Material Design",
      client: "RAM Realty",
      location: "Tokyo, Japan",
      description: "Created promotional material featuring high-rise properties, interior design showcase, and brand positioning for real estate services",
      image: "https://customer-assets.emergentagent.com/job_talent-display-342/artifacts/6qs4t96a_FB_IMG_1763700944852.jpg",
      tags: ["Brand Design", "Marketing Collateral", "Visual Identity"]
    }
  ],

  skills: [
    { name: "Attention to Detail", icon: "eye", level: 90 },
    { name: "Task Coordination", icon: "calendar", level: 85 },
    { name: "Process-Oriented Work", icon: "workflow", level: 90 },
    { name: "Content Verification", icon: "check", level: 85 },
    { name: "Graphic Design", icon: "palette", level: 80 },
    { name: "Japanese Language", icon: "languages", level: 30 }
  ],

  experience: [
    {
      id: 1,
      title: "Graphic Design / Content Posting",
      company: "Intracom Tokai",
      location: "Tokyo, Japan (Remote)",
      type: "Full-time",
      startDate: "Jul 2022",
      endDate: "Jun 2025",
      current: false,
      responsibilities: [
        "Created and posted visual content for real estate listings with clear room, layout, and location presentation",
        "Maintained consistent formatting based on content guidelines and schedules"
      ]
    },
    {
      id: 2,
      title: "Transcription & Quality Control",
      company: "Gigazen Tech Data Processing Services",
      location: "Philippines (Remote)",
      type: "Part-time",
      startDate: "Mar 2022",
      endDate: "Jan 2023",
      current: false,
      responsibilities: [
        "Transcribed audio to text with a focus on accuracy and completeness",
        "Reviewed and flagged missing or unclear information"
      ]
    },
    {
      id: 3,
      title: "Customer Support / Coordination",
      company: "R&M Nenkin Lump Sum Tax Refund Service Japan",
      location: "Saitama, Japan (Remote)",
      type: "Part-time",
      startDate: "Nov 2020",
      endDate: "Dec 2022",
      current: false,
      responsibilities: [
        "Provided English-language customer support for international clients including Filipino, Vietnamese, and Portuguese workers",
        "Guided clients through processes and verified information accuracy"
      ]
    }
  ],

  education: [
    {
      degree: "Bachelor of Science in Information Technology",
      school: "AMA OED University",
      year: "BSIT",
      description: "Comprehensive IT education covering software development, systems analysis, and digital technologies."
    }
  ],

  socialLinks: {
    linkedin: "#",
    email: "gonzalesdanica47@gmail.com"
  },

  resumeUrl: "https://customer-assets.emergentagent.com/job_talent-display-342/artifacts/ugngpf5g_Danica%20Gonzales.pdf"
};
