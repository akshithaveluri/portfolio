import {
  Github,
  Linkedin,
  Link2Icon,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { SiLeetcode, SiCodechef } from "react-icons/si";


export const personalInfo = {
  name: "Akshitha Veluri",
  alias: "AV",
  shortAlias: "AV",
  location: "Tadepalligudem, Andhra Pradesh, India",
  role: "Full Stack Developer",
  roles: [
    "Full Stack Developer",
    "MERN Stack Developer",
    "AI/ML Enthusiast",
  ],
  college: "Sasi Institute of Technology and Engineering",
  collegeUrl: "https://sasi.ac.in/",
  avatarUrl: "/assets/mee.png",
  status: "Available for work",
  aboutText: "Computer Science undergraduate specializing in full-stack MERN development and AI-integrated solutions. Passionate about building scalable, user-centric web applications with a focus on code quality and real-world problem solving.",
  aboutText1: "I'm Akshitha Veluri, a Computer Science undergraduate (2023-2027) based in Tadepalligudem, Andhra Pradesh. Currently studying at ",
  aboutText2: ". I specialize in building full-stack web applications using the MERN stack with increasing focus on AI integration. My work emphasizes scalable systems, responsive design, and delivering practical solutions.",
};

export const fetchData = [
  { label: "User", value: "akshithaveluri" },
  { label: "Location", value: "Tadepalligudem, Andhra Pradesh" },
  { label: "Status", value: "Computer Science Undergraduate (2023-2027)" },
  { label: "Specialization", value: "Full Stack Development (MERN)" },
  { label: "Focus", value: "AI-Integrated Web Applications" },
  { label: "Email", value: "akshithaveluri62@gmail.com" },
  { label: "Phone", value: "+91 6304661311" },
  { label: "Experience", value: "MERN Stack Developer Intern - Micro IT" },
];

export const skills = [
  {
    category: "Frontend",
    items: [
      { name: "ReactJS", icon: "https://cdn.simpleicons.org/react" },
      { name: "HTML5", icon: "https://cdn.simpleicons.org/html5" },
      { name: "CSS3", icon: "https://cdn.simpleicons.org/css" },
      { name: "TailwindCSS", icon: "https://cdn.simpleicons.org/tailwindcss" },
      { name: "JavaScript", icon: "https://cdn.simpleicons.org/javascript" },
    ],
  },
  {
    category: "Backend",
    items: [
      { name: "NodeJS", icon: "https://cdn.simpleicons.org/nodedotjs" },
      { name: "ExpressJS", icon: "https://cdn.simpleicons.org/express", invertDark: true },
      { name: "MongoDB", icon: "https://cdn.simpleicons.org/mongodb" },
      { name: "MySQL", icon: "https://cdn.simpleicons.org/mysql" },
      { name: "REST APIs", icon: "https://cdn.simpleicons.org/swagger" },
    ],
  },
  {
    category: "AI/ML",
    items: [
      { name: "Python", icon: "https://cdn.simpleicons.org/python" },
      { name: "AI API Integration", icon: "https://cdn.simpleicons.org/openrouter" },
      { name: "Image Recognition", icon: "https://cdn.simpleicons.org/tensorflow" },
    ],
  },
  {
    category: "Tools",
    items: [
      { name: "Git", icon: "https://cdn.simpleicons.org/git" },
      { name: "GitHub", icon: "https://cdn.simpleicons.org/github" },
      { name: "VS Code", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg" },
      { name: "Postman", icon: "https://cdn.simpleicons.org/postman" },
      { name: "npm", icon: "https://cdn.simpleicons.org/npm" },
    ],
  },
];

export const facts = [
  "Computer Science Undergraduate",
  "MERN Stack Developer",
  "AI/ML Enthusiast",
  "Problem Solver",
  "Team Player",
];

export const timeline = [
  {
    year: "2024",
    detail:
      "MERN Stack Developer Intern at Micro IT, Hyderabad.",
    more:
      "Developed and maintained full-stack web applications, designed responsive UI components, integrated RESTful APIs, and participated in code reviews to improve code quality and best practices.",
  },
  {
    year: "2023",
    detail:
      "Began Computer Science undergraduate studies at Sasi Institute of Technology and Engineering.",
    more:
      "Focused on data structures, algorithms, database management systems, and object-oriented programming while building foundational development skills.",
  },
  {
    year: "2021",
    detail:
      "Began learning my Junior year curriculum at Sasi Junior College.",
    more:
      "Focused on subjects like Mathematics, Physics, and Computer Science.",
  },
];

export const contactItems = [
  {
    icon: FaGithub,
    label: "GitHub",
    value: "github.com/akshithaveluri",
    href: "https://github.com/akshithaveluri",
    color: "text-foreground",
  },
  {
    icon: FaLinkedin,
    label: "LinkedIn",
    value: "linkedin.com/in/akshitha-veluri-7aa9332a0",
    href: "https://www.linkedin.com/in/akshitha-veluri-7aa9332a0",
    color: "text-blue-600",
  },
  {
    icon: MdEmail,
    label: "Email",
    value: "akshithaveluri62@gmail.com",
    href: "mailto:akshithaveluri62@gmail.com",
    color: "text-red-500",
  },
  {
    icon: SiLeetcode,
    label: "LeetCode",
    value: "leetcode.com/akshithaveluri",
    href: "https://leetcode.com/akshithaveluri",
    color: "text-yellow-600",
  },
  {
    icon: SiCodechef,
    label: "CodeChef",
    value: "codechef.com/users/akshithaveluri",
    href: "https://www.codechef.com/users/akshithaveluri",
    color: "text-orange-500",
  },
];

export const projectData = [
  {
    name: "AI Nutrition Diet Analyzer",
    description: "AI-powered full-stack web application that analyzes food images to estimate calorie counts and nutritional values with personalized diet recommendations.",
    tech: ["ReactJS", "NodeJS", "ExpressJS", "MongoDB", "AI Image Recognition API"],
    github: "https://github.com/akshithaveluri/nutrition-analyzer",
    category: "Web",
  },
  {
    name: "RecoverMate",
    description: "AI Voice-Enabled Debt Recovery System with automated voice reminders and admin dashboard for managing payment recovery workflows.",
    tech: ["ReactJS", "NodeJS", "ExpressJS", "MongoDB", "AI Voice Generation API"],
    github: "https://github.com/akshithaveluri/recovermate",
    category: "Web",
  },
];

export const resume = {
  "full-stack-developer": "/resume.pdf",
};