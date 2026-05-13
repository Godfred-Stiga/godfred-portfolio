// src/data/profile.ts
export const basics = {
  name: "Godfred Okai Darko",
  tagline:
    "Research assistant & data analytics professional empowering African youth through technology.",
  location: "Accra, Ghana",
  email: "godarko.me@gmail.com",
  phone: "+233 24 992 2830",
  linkedin:
    "https://gh.linkedin.com/in/godfred-okai-darko-msc-287396115",
};

export const experience = [
  {
    role: "Research Assistant",
    org: "University of Energy and Natural Resources",
    location: "Sunyani, Ghana",
    period: "June 2024 – Present",
    bullets: [
      "Contribute to departmental research and data analysis.",
      "Support quality assurance processes and institutional surveys.",
    ],
  },
  {
    role: "Hub / Project Manager",
    org: "Inspinest Foundation",
    location: "Sunyani, Ghana",
    period: "Jan 2020 – June 2024",
    bullets: [
      "Managed three change-inspired projects impacting over 3,000 students.",
      "Mentored students in IT and data analytics.",
    ],
  },
  {
    role: "Sales Team Lead",
    org: "Sky Broadcasting Ltd",
    location: "Sunyani, Ghana",
    period: "Feb 2018 – Aug 2021",
    bullets: [
      "Achieved advertisement sales targets multiple times.",
      "Planned and managed five major events and promotions.",
      "Led and coordinated the sales team.",
    ],
  },
];

export const education = [
  {
    degree: "Post Graduate Diploma in Education",
    school: "Catholic University of Ghana",
    location: "Fiapre, Ghana",
    period: "Jan 2024 – Present",
    highlight:
      "Research: Application of machine learning models to predict BECE candidates’ grades.",
  },
  {
    degree: "MSc. Business and Data Analytics",
    school: "Kwame Nkrumah University of Science and Technology (KNUST)",
    location: "Kumasi, Ghana",
    period: "Sep 2020 – Nov 2022",
    highlight:
      "Research: Impact of Big Data Analytics on firm performance with business process agility as mediator.",
  },
  {
    degree: "BSc. Actuarial Science",
    school: "KNUST",
    location: "Kumasi, Ghana",
    period: "Sep 2013 – June 2017",
    highlight:
      "Research: Graph colouring approach for nurse scheduling (KNUST Hospital).",
  },
];

export const skills = {
  technical: [
    "Python for Data Science",
    "R for Data Science",
    "Power BI",
    "SPSS",
  ],
  professional: [
    "Academic Research",
    "Project Management",
    "Communication",
    "Microsoft Office",
  ],
};

export const activities = {
  conferences: [
    "Deep Learning Indaba, Senegal (2024)",
    "African Machine Learning Days, Nairobi (2024)",
    "Ghana Data Science Summit / IndabaX Ghana (2022–2024, Hackathon winner 2023)",
    "Neuromatch Deep Learning Summer School (2023)",
  ],
  mentorship: [
    "Google Research, Accra (under Abdoulaye Diack, Programme Manager, 2023)",
    "Deep Learning Indaba Mentorship, Senegal (2024)",
  ],
  interests: [
    "Research Technology",
    "Social Entrepreneurship",
    "International Politics",
    "Soccer (Arsenal)",
  ],
};

export const projects = [
  {
    title: "BECE Grade Prediction with Machine Learning",
    type: "Research / Education Analytics",
    summary:
      "Built and evaluated machine learning models to predict BECE candidates’ grades for targeted interventions.",
    stack: ["Python", "Pandas", "Scikit-learn", "Visualization"],
    link: null,
  },
  {
    title: "Big Data Analytics & Firm Performance Study",
    type: "Business Analytics Research",
    summary:
      "Investigated the mediating role of business process agility in the link between big data analytics and firm performance.",
    stack: ["Quantitative Methods", "Survey Design", "Statistical Modelling"],
    link: null,
  },
];