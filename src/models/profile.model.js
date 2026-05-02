export const profile = {
  name: "Vidhant Shriwas",
  email: "vidhantshrivas1@gmail.com",
  college: "Baderia Global Institute of Engineering and Management, Jabalpur",
  github: "https://github.com/vidhant098",
  leetcode: "https://leetcode.com/u/k7vmb1kWra/",
  leetcodeSolved: "185+",
  phone: "9340638455",
  linkedin: "https://www.linkedin.com/in/vidhant-shriwas-9a579730b/",
  projectLive: "https://food-delivery-app-9ytl.vercel.app/",
};

export const skills = [
  ["Frontend", "React, HTML, CSS, JavaScript"],
  ["Backend", "Node.js, Express, REST APIs"],
  ["Database", "MongoDB, NoSQL data modeling"],
  ["Media", "Multer, ImageKit, file workflows"],
  ["Tools", "Git, GitHub, VS Code"],
  ["Deployment", "Netlify, Vercel, AWS, Render"],
  ["Containerization", "Docker"],
  ["Programming", "Java Core, C++"],
  ["Problem Solving", "185+ LeetCode questions solved"],
];

export const projects = [
  {
    name: "Food Delivery App",
    type: "Food Delivery App",
    description:
      "A food delivery interface built to practice full-stack product flows, polished UI composition, and deployable web architecture.",
    specs: ["MERN Stack", "Responsive UI", "Live Deployment"],
    liveUrl: profile.projectLive,
    sourceUrl: profile.github,
  },
  {
    name: "Food Reels Platform",
    type: "Food Media Platform",
    description:
      "A full-stack MERN application with JWT authentication, Multer-based video uploads, and ImageKit CDN integration, enabling users to like, comment, save posts, and view profiles with role-based navigation and optimized backend performance.",
    specs: [
      "MERN Stack",
      "JWT Authentication",
      "Multer Video Uploads",
      "ImageKit CDN",
      "Like Comment Save",
      "User Profiles",
      "Role-Based Navigation",
      "Optimized Backend",
    ],
    liveUrl: "",
    sourceUrl: "https://github.com/vidhant098/-Food-Based-Reels-Platform.git",
  },
];
