// Mock data for portfolio
export const portfolioData = {
  personal: {
    name: "Danica Gonzales",
    title: "Content Coordinator & Graphic Designer",
    location: "Cavite, Philippines",
    email: "gonzalesdanica47@gmail.com",
    phone: "09060264901",
    tagline: "Creative professional specializing in content coordination, visual design, and cross-cultural project support.",
    bio: "Content coordinator and graphic designer with extensive experience supporting Japan-facing content through visual content creation, quality assurance, and structured coordination. Skilled in transcription accuracy and English-language customer support for international clients. Detail-oriented, process-driven, and actively studying Japanese (beginner)."
  },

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
        "Provided English-language support for a Japan-based tax refund service assisting Filipino workers",
        "Explained processes clearly and verified information accuracy"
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
  }
};
