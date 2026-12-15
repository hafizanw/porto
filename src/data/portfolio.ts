import {
  siBootstrap, siCss, siDocker, siFigma, siGit, siGithub, siHtml5,
  siJavascript, siLaravel, siMysql, siPandas, siPhp, siPython,
  siPytorch, siReact, siScikitlearn, siTailwindcss, siTensorflow,
} from "simple-icons";

type WebUrl = `https://${string}`;

export interface Profile {
  name: string;
  role: string;
  location: string;
  email: string;
  introduction: string;
  about: string[];
  photo?: string;
  cv?: string;
  socials: Partial<Record<"github" | "linkedin" | "instagram", WebUrl>>;
}

export interface Experience {
  position: string;
  company: string;
  period: string;
  responsibilities: string[];
}

export interface Project {
  slug: string;
  title: string;
  category: string;
  description: string;
  detail: string;
  placeholder: string;
  technologies: string[];
  image?: string;
  repository?: WebUrl;
  demo?: WebUrl;
}

export interface Research {
  title: string;
  description: string;
  metrics: { label: string; value: string }[];
  verifiedPublicationUrl?: WebUrl;
}

export const profile: Profile = {
  name: "Hafiz Anwar",
  role: "Software Developer & Data Enthusiast",
  location: "Yogyakarta, Indonesia",
  email: "Hafizanwar30@gmail.com",
  introduction: "Building functional digital experiences and turning data into meaningful insights.",
  about: [
    "I'm an Informatics student at Universitas Amikom Yogyakarta with a strong interest in software development, data analytics, and machine learning.",
    "Currently, I'm working as a Web Developer and Quality Assurance Intern at UIINET — PT Global Prima Utama, contributing to the development and quality improvement of hospital information systems.",
    "I enjoy learning new technologies, solving complex problems, and developing applications that deliver practical value to users.",
  ],
  socials: {
    github: "https://github.com/hafizanw",
    linkedin: "https://linkedin.com/in/hafizanw",
  },
};

export const education = {
  institution: "Universitas Amikom Yogyakarta",
  degree: "Bachelor's Degree in Informatics",
};

export const experience: Experience[] = [
  {
    position: "Web Developer & Quality Assurance Intern",
    company: "UIINET — PT Global Prima Utama",
    period: "2026 – Present",
    responsibilities: [
      "Contribute to the development and customization of the Hospital Management Information System (SIMRS) at Bukit Manoreh Hospital, Magelang.",
      "Perform functional testing and quality assurance.",
      "Conduct direct user interviews to identify requirements and operational challenges.",
      "Implement system improvements based on user requirements.",
    ],
  },
  {
    position: "Teaching Assistant",
    company: education.institution,
    period: "2024 – Present",
    responsibilities: [
      "Assist lecturers in conducting practical learning sessions.",
      "Support students in understanding technical concepts.",
      "Help students resolve programming-related problems.",
    ],
  },
];

export const techStack = {
  "Backend & Database": [
    { name: "PHP", icon: siPhp },
    { name: "Laravel", icon: siLaravel },
    { name: "Phalcon", icon: "/images/phalcon.svg" },
    { name: "MySQL", icon: siMysql },
  ],
  Frontend: [
    { name: "HTML", icon: siHtml5 },
    { name: "CSS", icon: siCss },
    { name: "JavaScript", icon: siJavascript },
    { name: "Bootstrap", icon: siBootstrap },
    { name: "Tailwind CSS", icon: siTailwindcss },
    { name: "React", icon: siReact },
  ],
  "Data & Machine Learning": [
    { name: "Python", icon: siPython },
    { name: "Pandas", icon: siPandas },
    { name: "TensorFlow", icon: siTensorflow },
    { name: "PyTorch", icon: siPytorch },
    { name: "Scikit-learn", icon: siScikitlearn },
  ],
  "Tools & Development": [
    { name: "Git", icon: siGit },
    { name: "GitHub", icon: siGithub },
    { name: "Docker", icon: siDocker },
    { name: "Figma", icon: siFigma },
  ],
};

export const projects: Project[] = [
  {
    slug: "laporskuy",
    placeholder: "/images/projects/feedback.svg",
    detail: "A student who reports a campus issue needs a way to follow up. LaporSkuy brings the initial complaint and its progress together so students can track the issues they raise.",
    title: "LaporSkuy",
    category: "Web Application",
    description: "A campus complaint management system designed to streamline student feedback, complaint submissions, and issue tracking.",
    technologies: ["Laravel", "MySQL", "Python"],
  },
  {
    slug: "kulakanku",
    placeholder: "/images/projects/retail.svg",
    detail: "Retail staff need to know both what they sell and what remains in stock. Kulakanku brings checkout, product management, and inventory tracking into one application.",
    title: "Kulakanku",
    category: "Point of Sale",
    description: "A point-of-sale and inventory management application designed to simplify retail transactions, product management, and business operations.",
    technologies: ["Laravel", "React", "MySQL"],
  },
  {
    slug: "sakubumi",
    placeholder: "/images/projects/travel.svg",
    detail: "SakuBumi helps travelers weigh what they want to do against what they can spend. They can explore AI-assisted suggestions while organizing a trip and managing its budget.",
    title: "SakuBumi",
    category: "AI Travel & Budget Planner",
    description: "A travel planning application designed to help users organize trips, manage travel budgets, and explore AI-assisted recommendations.",
    technologies: ["Laravel", "React", "Tailwind CSS"],
  },
  {
    slug: "indonesian-sentiment-analysis",
    placeholder: "/images/projects/sentiment.svg",
    detail: "How well do IndoBERT, IndoRoBERTa, and IndoBERTweet classify sentiment in Indonesian YouTube comments about the closure of the Strait of Hormuz? The study compares the models using class weighting and regularization to address uneven representation across sentiment classes.",
    title: "Indonesian Sentiment Analysis",
    category: "Machine Learning & Research",
    description: "A comparative study of Indonesian Transformer models for sentiment analysis of YouTube comments discussing the closure of the Strait of Hormuz.",
    technologies: ["Python", "NLP", "IndoBERT", "IndoRoBERTa", "IndoBERTweet"],
  },
];

export const research: Research = {
  title: "Perbandingan Kinerja Model Transformer Berbahasa Indonesia pada Analisis Sentimen Komentar YouTube Penutupan Selat Hormuz",
  description: "This study compares how IndoBERT, IndoRoBERTa, and IndoBERTweet classify sentiment in Indonesian YouTube comments about the closure of the Strait of Hormuz. It uses class weighting and regularization to address class imbalance.",
  metrics: [
    { label: "Preprocessed YouTube comments", value: "10,990" },
    { label: "Transformer models compared", value: "3" },
    { label: "Best accuracy", value: "≈90%" },
    { label: "Best macro F1-score", value: "≈90%" },
  ],
};
