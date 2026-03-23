export const NAV_LINKS = ["home", "about", "projects", "skills", "education", "contact"];

export const PROJECTS = [
  {
    title: "University Website",
    desc: "A fully responsive university website built with HTML & CSS featuring course listings, faculty info and contact pages.",
    tags: ["HTML", "CSS"],
    demo: "https://university-website-project-two.vercel.app/",
    github: "https://github.com/ShreetiShrestha1",
    img: "assets/8.JPG",
  },
  {
    title: "Sticky Notes",
    desc: "A Django and React-based sticky notes app that lets users CRUD personal notes with a clean and simple interface.",
    tags: ["Django", "React"],
    demo: null,
    github: "https://github.com/ShreetiShrestha1",
    img: "assets/6.JPG",
  },
  {
    title: "Library Management",
    desc: "A Django-based E-library Management System with full CRUD operations, book tracking and safe input handling.",
    tags: ["Django", "Python"],
    demo: null,
    github: "https://github.com/ShreetiShrestha1",
    img: "assets/5.JPG",
  },
  {
    title: "Calculator",
    desc: "A clean and functional web calculator built with HTML, CSS and JavaScript supporting basic arithmetic operations.",
    tags: ["HTML", "CSS", "JS"],
    demo: null,
    github: "https://github.com/ShreetiShrestha1/Web_Application_Programming/tree/main/Assignment-3",
    img: "assets/1.JPG",
  },
  {
    title: "To-Do App",
    desc: "A task management web app built with Django featuring full CRUD operations and user authentication.",
    tags: ["Django", "Python"],
    demo: null,
    github: "https://github.com/ShreetiShrestha1/To-Do",
    img: "assets/7.JPG",
  },
  {
    title: "Py Game",
    desc: "A side-scrolling shooter game built with Pygame featuring a classic game loop and real-time collision detection.",
    tags: ["Python", "Pygame"],
    demo: null,
    github: "https://github.com/ShreetiShrestha1/PY-game",
    img: "assets/3.JPG",
  },
];

export const PROJECTS_PER_PAGE = 3;

export const SKILL_GROUPS = [
  {
    category: "Frontend",
    icon: "bx bx-layout",
    skills: [
      { name: "HTML & CSS", icon: "devicon-html5-plain colored" },
      { name: "JavaScript", icon: "devicon-javascript-plain colored" },
      { name: "React", icon: "devicon-react-plain colored" },
      { name: "Bootstrap", icon: "devicon-bootstrap-plain colored" },
    ],
  },
  {
    category: "Backend",
    icon: "bx bx-server",
    skills: [
      { name: "Python", icon: "devicon-python-plain colored" },
      { name: "Django", icon: "devicon-django-plain colored" },
      { name: "SQL", icon: "devicon-mysql-plain colored" },
      { name: "REST APIs", icon: "devicon-fastapi-plain colored" },
    ],
  },
  {
    category: "Tools & Others",
    icon: "bx bx-wrench",
    skills: [
      { name: "Git", icon: "devicon-git-plain colored" },
      { name: "GitHub", icon: "devicon-github-plain colored" },
      { name: "C Programming", icon: "devicon-c-plain colored" },
      { name: "DSA", icon: "devicon-cplusplus-plain colored" },
    ],
  },
];

export const EDUCATION = [
  {
    year: "2007 — 2020",
    degree: "School Education (SEE)",
    school: "Innovative English School",
    gpa: "GPA 3.9",
    desc: "Built a strong academic foundation in Mathematics, Science and Computer fundamentals. Consistently performed well and developed a love for logical problem solving.",
  },
  {
    year: "2021 — 2022",
    degree: "Science (+2)",
    school: "Global School of Science",
    gpa: "GPA 3.6",
    desc: "Studied Physics, Chemistry and Mathematics. Developed strong analytical thinking and mathematical reasoning that now supports my engineering studies.",
  },
  {
    year: "2023 — Present",
    degree: "Bachelor in Computer Engineering (BCT)",
    school: "Himalaya College of Engineering",
    gpa: "5th Semester",
    desc: "Actively building real-world projects using Python, Django, React and more. Focused on full stack development and continuously expanding my technical skill set through hands-on learning.",
  },
];

export const COURSES = [
  {
    title: "CS50: Introduction to Computer Science",
    platform: "Harvard / edX",
    desc: "Completed Harvard's renowned intro to CS - covering algorithms, data structures, memory management, web development and more in C, Python and SQL.",
    icon: "devicon-c-plain colored",
  },
  {
    title: "Web Development Training",
    platform: "Formal Training",
    desc: "Completed a structured training program in HTML, CSS and JavaScript - building responsive layouts, interactive UIs and understanding web fundamentals.",
    icon: "devicon-html5-plain colored",
  },
  {
    title: "Django Web Framework",
    platform: "Formal Training",
    desc: "Completed hands-on Django training covering models, views, templates, authentication, CRUD operations and deploying web applications.",
    icon: "devicon-django-plain colored",
  },
  {
    title: "Data Structures & Algorithms",
    platform: "Academic + Self Study",
    desc: "Studied core DSA concepts including arrays, linked lists, stacks, queues, trees and sorting algorithms - practised problem solving on LeetCode.",
    icon: "devicon-cplusplus-plain colored",
  },
  {
  title: "Web Application Programming",
  platform: "Academic Course",
  desc: "Studied core web application development concepts including client-server architecture, HTTP, forms, sessions and building dynamic web applications.",
  icon: "devicon-javascript-plain colored",
},
];

export const PLATFORMS = [
  { name: "LeetCode", desc: "DSA practice & problem solving", icon: "devicon-github-plain colored" },
  { name: "W3Schools", desc: "Web development reference & practice", icon: "devicon-html5-plain colored" },
  { name: "GitHub", desc: "Version control & project hosting", icon: "devicon-github-plain colored" },
];
