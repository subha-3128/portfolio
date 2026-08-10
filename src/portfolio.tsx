import emoji from "react-easy-emoji";
import splashAnimation from "./assets/lottie/splashAnimation.json";
import srmLogo from "./assets/images/srm.png";
import sclLogo from "./assets/images/scl.png";
import eyLogo from "./assets/images/EY.png";
import kidneyStoneLogo from "./assets/images/kidney.stonedetection.png";
import gapLensLogo from "./assets/images/GapLens-AI.png";
import voiceLogo from "./assets/images/voice.png";
import awsLogo from "./assets/images/Amazon.svg";
import sapLogo from "./assets/images/SAP-Logo.svg";

const splashScreen = {
  enabled: true,
  animation: splashAnimation,
  duration: 2000
};

const illustration = {
  animated: true
};

const greeting = {
  username: "Subhajit Bepari",
  title: "Namaste, I'm Subhajit",
  subTitle: emoji(
    "Aspiring Software Engineer pursuing a B.Tech in Computer Science and Engineering at SRM Institute of Science and Technology. I enjoy building scalable applications and AI-driven solutions using Python, React.js, FastAPI, TensorFlow, and cloud technologies. With hands-on project experience in deep learning, I am eager to learn, collaborate, and contribute to innovative software products."
  ),
  resumeLink: "https://drive.google.com/file/d/1GWTxvEs0v8_3FKUxzyieQS6EEhhpvFwY/view?usp=sharing",
  displayGreeting: true
};

const socialMediaLinks = {
  github: "https://github.com/subha-3128",
  linkedin: "https://www.linkedin.com/in/subhajit-bepari/",
  gmail: "subhajitbepari01@gmail.com",
  display: true
};

const skillsSection = {
  title: "What I do",
  subTitle: "Aspiring AI & Software Engineer Building Intelligent and Scalable Applications",
  skills: [
    emoji("⚡ Build AI-powered applications using Machine Learning, Deep Learning, Computer Vision"),
    emoji("⚡ Develop responsive web applications and REST APIs with React.js, FastAPI, Python, and modern development tools."),
    emoji("⚡ Integration of third party services such as Firebase/ AWS / Digital Ocean")
  ],
  softwareSkills: [
    { skillName: "html-5", fontAwesomeClassname: "fab fa-html5" },
    { skillName: "css3", fontAwesomeClassname: "fab fa-css3-alt" },
    { skillName: "python", fontAwesomeClassname: "fab fa-python" },
    { skillName: "C++", fontAwesomeClassname: "fas fa-code" },
    { skillName: "reactjs", fontAwesomeClassname: "fab fa-react" },
    { skillName: "git", fontAwesomeClassname: "fab fa-git-alt" },
    { skillName: "npm", fontAwesomeClassname: "fab fa-npm" },
    { skillName: "sql-database", fontAwesomeClassname: "fas fa-database" },
    { skillName: "aws", fontAwesomeClassname: "fab fa-aws" },
    { skillName: "firebase", fontAwesomeClassname: "fas fa-fire" },
    { skillName: "docker", fontAwesomeClassname: "fab fa-docker" }
  ],
  display: true
};

const educationInfo = {
  display: true,
  schools: [
    {
      schoolName: "SRM Institute of Science and Technology",
      logo: srmLogo,
      subHeader: "Bachelor of Technology in Computer Science and Engineering",
      duration: "August 2023 - May 2027",
      desc: "Currently pursuing B.Tech in Computer Science and Engineering.",
      descBullets: [
        "Coursework includes Data Structures & Algorithms, Operating Systems, Database Management Systems, Computer Networks, and Artificial Intelligence.",
        "Built AI-powered projects in Deep Learning, Computer Vision, and Natural Language Processing using Python, TensorFlow, FastAPI, and React.js.",
        "Earned AWS Solutions Architect – Associate and SAP certifications in Generative AI and ABAP Cloud."
      ]
    },
    {
      schoolName: "Helencha High School",
      logo: sclLogo,
      subHeader: "Higher Secondary Education",
      duration: "2020 - 2022",
      desc: "Completed Class XII with 84.4% under the West Bengal Council of Higher Secondary Education.",
      descBullets: [
        "Studied Physics, Chemistry, Mathematics, and Biology.",
        "Developed a strong foundation in analytical thinking and problem-solving"
      ]
    }
  ]
};

const techStack = {
  viewSkillBars: true,
  experience: [
    { Stack: "Artificial Intelligence & Machine Learning", progressPercentage: "80%" },
    { Stack: "Backend Development", progressPercentage: "70%" },
    { Stack: "Frontend Development", progressPercentage: "40%" }
  ],
  displayCodersrank: false
};

const workExperiences = {
  display: false,
  experience: [
    {
      role: "Software Engineering Intern",
      company: "Ernst & Young (EY)",
      companylogo: eyLogo,
      date: "June 2026 – August 2026",
      desc: "Worked on enterprise solutions while collaborating with cross-functional teams.",
      descBullets: [
        "Developed and maintained features using modern development tools and best practices.",
        "Participated in code reviews, debugging, testing, and agile development processes."
      ]
    }
  ]
};

const openSource = {
  showGithubProfile: "true",
  display: true
};

const bigProjects = {
  title: "Projects",
  subtitle: "Some of my works",
  projects: [
    {
      image: kidneyStoneLogo,
      projectName: "AI-Powered Kidney Stone Detection",
      projectDesc: "Developed an AI-powered medical imaging system that detects kidney stones from ultrasound scans using an ensemble of EfficientNet and ResNet50 models. Integrated Grad-CAM explainability to make predictions interpretable and automated PDF report generation for end-to-end clinical workflow.",
      footerLink: [
        { name: "Visit Website", url: "https://kidney-stone-ai.vercel.app/" }
      ]
    },
    {
      image: gapLensLogo,
      projectName: "GapLens-AI",
      projectDesc: "Built an AI-powered resume-to-JD gap analysis platform using Hybrid RAG with BM25 and dense vector search to identify skill gaps with grounded evidence. Integrated ATS compatibility auditing and LaTeX resume optimization to generate actionable, evidence-based recommendations while reducing AI hallucinations.",
      footerLink: [
        { name: "GitHub", url: "https://github.com/subha-3128/GapLens-AI.git" }
      ]
    },
    {
      image: voiceLogo,
      projectName: "Offline Voice-Controlled Assistant",
      projectDesc: "A multilingual offline voice assistant built with Python, Vosk, and spaCy. Includes system monitoring, task automation, and supports English, Hindi, and Bengali without requiring cloud APIs.",
      footerLink: [
        { name: "GitHub", url: "https://github.com/subha-3128/Voice-Assistant.git" }
      ]
    }
  ],
  display: true
};

const achievementSection = {
  title: emoji("Achievements And Certifications 🏆 "),
  subtitle: "Achievements, Certifications, Award Letters and Some Cool Stuff that I have done !",
  achievementsCards: [
    {
      title: "AWS Certified Solutions Architect – Associate",
      subtitle: "Amazon Web Services (AWS)",
      image: awsLogo,
      imageAlt: "AWS Certified Solutions Architect – Associate Logo",
      footerLink: [
        { name: "Certification", url: "https://drive.google.com/file/d/16WpJ5V1__OjQr_5DQeT_i6BygA7oLxQZ/view?usp=sharing" }
      ]
    },
    {
      title: "SAP Certified – SAP Generative AI Developer",
      subtitle: "SAP",
      image: sapLogo,
      imageAlt: "SAP Certified – SAP Generative AI Developer Logo",
      footerLink: [
        { name: "Certification", url: "https://drive.google.com/file/d/1eULhdXJCQXp_wUmB0UTFSzVWacvnwsL7/view?usp=sharing" }
      ]
    },
    {
      title: "SAP Certified – Back-End Developer – ABAP Cloud",
      subtitle: "SAP",
      image: sapLogo,
      imageAlt: "SAP Certified – Back-End Developer – ABAP Cloud Logo",
      footerLink: [
        { name: "Certification", url: "https://drive.google.com/file/d/1b0UboKP0xbdN529i8Lgm4cH49sSNdxg4/view?usp=sharing" }
      ]
    }
  ],
  display: true
};

const contactInfo = {
  title: emoji("Contact Me ☎️"),
  subtitle: "Discuss a project or just want to say hi? My Inbox is open for all.",
  number: "+91 9832080964",
  email_address: "subhajitbepari01@gmail.com"
};

const isHireable = true;

export {
  illustration,
  greeting,
  socialMediaLinks,
  splashScreen,
  skillsSection,
  educationInfo,
  techStack,
  workExperiences,
  openSource,
  bigProjects,
  achievementSection,
  contactInfo,
  isHireable
};
