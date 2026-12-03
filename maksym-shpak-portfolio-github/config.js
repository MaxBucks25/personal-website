/**
 * ============================================================================
 * MAKSYM SHPAK — PORTFOLIO CONFIGURATION (EASY EDIT FILE)
 * ============================================================================
 * Edit this file anytime to update your photo, CV file, links, or add
 * project screenshots/photos without touching the rest of the code.
 */

const SITE_CONFIG = {
  // 1. Personal & Contact Details
  name: "Maksym Shpak",
  location: {
    de: "Wien, Österreich",
    en: "Vienna, Austria"
  },
  email: "maxbucks25@gmail.com",
  phone: "+49 176 84755536",
  phoneRaw: "+4917684755536",

  // 2. Photos & Documents (Put your files inside the 'assets/' folder)
  profilePhoto: "assets/profile.jpg",
  cvPdfPath: "assets/CV_Maksym_Shpak.pdf",

  // 3. External Links (Set to "" to hide a link)
  links: {
    linkedin: "https://www.linkedin.com/in/maksym-shpak",
    github: "https://github.com", // Replace with your exact GitHub profile URL, e.g. https://github.com/maksymshpak
  },

  // 4. Availability Badge
  availability: {
    active: true,
    de: "Offen für Werkstudenten- & Junior-Positionen in Wien",
    en: "Open to Working Student & Junior Roles in Vienna"
  },

  // 5. Optional Photo Gallery / Visual Artifacts
  // Drop any images into 'assets/' and list them here — they will automatically
  // render in the Visual Highlights & Gallery section with a fullscreen lightbox.
  galleryItems: [
    {
      image: "assets/profile.jpg",
      category: "profile",
      title: {
        de: "Maksym Shpak — Wien",
        en: "Maksym Shpak — Vienna"
      },
      caption: {
        de: "FH des BFI Wien · Wirtschaft, Datenanalyse & Unternehmenssysteme",
        en: "FH des BFI Wien · Economics, Data Analytics & Enterprise Systems"
      }
    }
    // Example: To add a photo from Berlin conference, Georgia Erasmus+, or dashboards:
    // {
    //   image: "assets/berlin-conference.jpg",
    //   category: "leadership",
    //   title: { de: "Youth European Security Conference 25", en: "Youth European Security Conference 25" },
    //   caption: { de: "Moderation internationaler Panels in Berlin", en: "Moderating international panels in Berlin" }
    // }
  ]
};
