// Type Constructors for data
export type Education = {
  id: number;
  degree: string;
  school: string;
  location: string;
  gpa?: number;
  start_date: string;
  end_date?: string; // can be null to set to current or set to future
  courses: Array<string>;
  photo?: string;
  theme: string;
  minor?: string;
};
export type infoBlock = {
  header: string;
  text: string;
};
export type Project = {
  id: number;
  title: string;
  date_created: string;
  date_updated: string;
  photo: string;
  skills?: Array<string>;
  link: string;
  description: string;
  website?: string;
  photoPosition?: string;
};

export type JobEx = {
  id: number;
  title: string;
  company: string;
  location: string;
  start: string;
  end: string; // if not current
  response: string;
  skills: Array<string>;
  theme: string;
};

export type Cert_Award = {
  name: string;
  awarder: string;
  award_date: string;
  badge: string;
  id: number;
};
export type Social = {
  name: string;
  logo: string;
  link?: string;
  button?: string;
  email?: string;
};
export type About_Me = {
  title: string;
  start?: string;
  bullet?: Array<string>;
  data?: infoBlock[];
};
// --------------------------------------------------------------
//  Actual Data
export const meta = {
  name: "I'M ZAEYA DEBENEDETTI",
  pronouns: "she/her",
  location: "Charlotte, NC",
  intro:
    "I'm Zaeya (she/her) and I am a student at University of North Carolina at Charlotte pursuing a Bachelors in Computer Science. I am also an early entry student doing a Master of Science in Cybersecurity. Alongside this I am a part time Cashier / Customer Service Staff at Publix. I am the Vice President for the UNCC Taekwondo Club and the new Treasurer for the Criminal Justice Association. I look foward to combining both cybersecurity and criminal justice in my future career by pursuing digital forensics.",
};
export const my_info: About_Me[] = [
  {
    title: "About Me",
    start: "Who I am?",
    bullet: [
      "I'm Zaeya DeBenedetti (zay-ah | de-ben-ne-det-tea)",
      "Dedicated and adaptive cybersecurity student pursuing a masters and bachelors degree",
      "Interested in pursuing a career that has a focus on computer forensics or cybersecurity policy management",
    ],
    data: [
      {
        header: "Pronouns",
        text: "She/Her",
      },
      {
        header: "Age",
        text: "22",
      },
      {
        header: "Location",
        text: "Charlotte, NC",
      },
    ],
  },
  {
    title: "Current Roles",
    start: "What am I doing?",
    bullet: [
      "Full-Time Student at University of North Carolina Charlotte for Computer Science",
      "Early Entry Masters Student at UNCC for Cybersecurity",
      "Part-Time Cashier/Customer Service Staff at Publix",
      "Previous IT LAB Summer Security Intensive Fellow at Carnegie Mellon University",
    ],
    data: [
      {
        header: "Grade",
        text: "Senior",
      },
      {
        header: "Minor",
        text: "Criminal Justice",
      },
      {
        header: "Customer Service Experience",
        text: "3 years",
      },
    ],
  },
  {
    title: "Hobbies & Interests",
    start: "What do I do in my free time?",
    bullet: [
      "Love to cook new and exciting dishes for myself and others",
      "Practice Taekwondo where I compete in tournaments in Olympic-Style sparring (USATKD 2026 National Champion)",
      "Enjoy playing video games with friends and family",
      "Listening to music from artists like Olivia Rodrigo and Beabadobee",
    ],
    data: [
      {
        header: "Current Taekwondo Belt",
        text: "Green",
      },
      {
        header: "Current Games",
        text: "CS2, Deadlock, Zero Company",
      },
      {
        header: "Favorite Cuisine",
        text: "Korean & Mexican",
      },
    ],
  },
];
export const awards: Cert_Award[] = [
  {
    name: "Heinz College Summer Cybersecurity Fellowship Certificate",
    awarder: "Carnegie Mellon University",
    award_date: "Aug 2026",
    badge: "./heinz-itlab-badge.png",
    id: 1,
  },
  {
    name: "Google Cybersecurity Professional Certificate v2",
    awarder: "Coursera",
    award_date: "June 2026",
    badge: "./google-cyber-prof-badge.png",
    id: 2,
  },
  {
    name: "Chancellors List Fall 2023 - Spring 2026",
    awarder: "University of North Carolina at Charlotte",
    award_date: "2023-2026",
    badge: "./chancellor-list-s26.png",
    id: 3,
  },
  {
    name: "WiCyS 2027 Conference Scholarship Recipient",
    awarder: "Women in Cybersecurity",
    award_date: "Nov 2026",
    badge: "./wicys.png",
    id: 4,
  },
];
export const socials: Social[] = [
  {
    name: "LinkedIn",
    logo: "",
    link: "https://www.linkedin.com/in/zaeyadebenedetti/",
    button: "My LinkedIn Profile",
  },
  {
    name: "Github",
    logo: "",
    link: "https://github.com/Azeyzzz",
    button: "Check out my Github",
  },
  {
    name: "Contact me Here",
    logo: "",
    email: "contact@zaeyadebenedetti.com",
  },
];
export const projects: Project[] = [
  {
    id: 1,
    title: "Foward Secrecy: Group Messaging Service (ITIS 6200 Final Project)",
    date_created: "Nov 2026",
    date_updated: "Dec 2026",
    photo: "./forward-secrecy.png",
    link: "https://github.com/crmart216/6200FINAL",
    website: "https://github.com/crmart216/6200FINAL",
    skills: ["Python ", "Crytography ", "Communication ", "Research "],
    description:
      "Group project for ITIS 6200 where we had to find a way where we could create a group end to end encrypted chat that enforced Forward Secrecy. Our approach implemented the use of key ratcheting, ratchet trees and group epochs in order to ensure past messages couldn't be read.",
  },
  {
    id: 2,
    title: "Old Portfolio",
    date_created: "Nov 2025",
    date_updated: "June 2026",
    photo: "./old-portfolio.png",
    link: "https://github.com/Azeyzzz/Zaeya-Portfolio",
    skills: ["Web Development ", "Git ", "Debugging "],
    description:
      "The first personal portfolio I created using HTML, CSS and Javascript code that I learned in a Web development class. I was able to build off a previous project that I had completed in that class where I made a professional portfolio for a client.",
    website: "https://legacy.zaeyadebenedetti.com/",
    photoPosition: "center 60%",
  },
  {
    id: 3,
    title: "To_DayDashboard",
    date_created: "June 2026",
    date_updated: "June 2026",
    photo: "./to_day-dashboard.png",
    link: "https://github.com/Azeyzzz/to_day-dashoard",
    description:
      "A dashboard project I created with the help of LLMs. I wanted to create a dashboard I could use to keep track of daily tasks, reminders, and a post it note board.",
    skills: ["Web Development ", "Project Management", "Prompt Engineering"],
    website: "https://today.zaeyadebenedetti.com/",
  },
  {
    id: 4,
    title: "Course Project: Portfolio for Melanie",
    date_created: "Jan 2025",
    date_updated: "Nov 2025",
    photo: "./mel-port.png",
    link: "https://github.com/Azeyzzz/Zaeya-New-Portfolio",
    description:
      "A semester long project in which I created a portfolio tailored towards my client. My client wanted a professional portfolio that recruiters could use to find out more about them.",
    skills: ["HTML ", "CSS", "Javascript", "Design"],
    website:
      "https://webpages.charlotte.edu/ddebene1/Melanie-Portfolio/home.html",
    photoPosition: "center 15%",
  },
  {
    id: 5,
    title: "ITIS 5250 Final Project: Optguard Breach Investigation",
    date_created: "Oct 2026",
    date_updated: "Dec 2026",
    photo: "./forensicReport.png",
    link: "https://github.com/Azeyzzz",
    skills: [
      "Windows Forensics ",
      "Autopsy ",
      "Powershell Scripting ",
      "FTK Imager ",
      "RegRipper ",
    ],
    photoPosition: "center 7%",
    description:
      "Final Project for my Computer Forensics class where I created my own forensic lab that simulated a cyber attack on an airgapped network. The attack was conuducted through a USB and data was exfiltrated with Remote Desktop. I then used Autopsy and other tools to view the forensic evidence left behind to write a report.",
  },
  {
    id: 6,
    title: "Quantum Computing a New Age: IT Lab Research Paper",
    date_created: "June 2026",
    date_updated: "Aug 2026",
    photo: "./quantum-paper.png",
    skills: [
      "Quantum Computing ",
      "Research ",
      "Critical Thinking ",
      "Cryptography ",
    ],
    link: "https://doi.org/10.1184/R1/33420283",
    website: "https://doi.org/10.1184/R1/33420283",
    photoPosition: "center 20%",
    description:
      "Course project I completed during my time at the CMU IT LAB SSI where I was tasked with researching into Quantum Computing. I researched into the effects of quantum computing on modern-day cryptography and proposed solutions that can be taken.",
  },
];
export const education: Education[] = [
  {
    id: 1,
    degree: "Bachelor of Science: Computer Science",
    school: "University of North Carolina at Charlote",
    location: "Charlotte, North Carolina",
    minor: "Criminal Justice",
    gpa: 3.83,
    start_date: "Aug 2023",
    end_date: "May 2027",
    courses: [
      "Security Analytics",
      "Operating Systems ",
      "Prin Infra and Sec ",
      "Software Engineering ",
      "Interdisplinary Critical Thinking ",
      "Database and Design ",
      "Data Structures ",
    ],
    theme: "bg-[#00F0FF]",
  },
  {
    id: 2,
    degree: "Master of Science: Cybersecurity",
    school: "University of North Carolina at Charlote",
    location: "Charlotte, North Carolina",
    gpa: 3.66,
    start_date: "Aug 2026",
    end_date: "May 2028",
    courses: [
      "Secure Program Pen Testing ",
      "Computer Forensics ",
      "Competitive Cyber Defense ",
      "Prin Info Security & Privacy ",
    ],
    theme: "bg-[#00F0FF]",
  },
];
export const jobs: JobEx[] = [
  {
    id: 1,
    title: "Cashier / Customer Service Staff",
    company: "Publix",
    location: "Harrisburg, NC",
    start: "Feb 2025",
    end: "Current",
    response:
      "As a cross trained Customer Service Staff (CSS), I help to manage the front-end of the store by mitigating conflict and delegating tasks to associates. I handle various amounts of money through money services provided through Western Union and lottery from NC Lottery. I help to provide premier customer service by listening to customer's issues and working with them to come to a resolution",
    skills: [
      "Customer Service ",
      "Adaptive ",
      "Conflict Resolution ",
      "Leadership ",
    ],
    theme: "bg-[#00F0FF]",
  },
  {
    id: 2,
    title: "IT Lab: Summer Security Intensive Fellow",
    company: "Carnegie Mellon University Heinz College",
    location: "Pittsburgh, PA",
    start: "Jun 2026",
    end: "Aug 2026",
    response:
      "Completed three rigorious courses that involved topics such as Network Defense, Information Security and Security of AI while at Carnegie Mellon University. Published a research paper on Quantum Computing to CMU's research repository Kilthub. I worked as a Project Manager for a group research project where the feasibility of continuous risk dashboard.",
    skills: [
      "Wireshark ",
      "Research ",
      "Leadership ",
      "Hardworking ",
      "Snort ",
      "Splunk ",
      "Suricata ",
      "CTFs ",
    ],
    theme: "bg-[#00F0FF]",
  },
  {
    id: 3,
    title: "President",
    company: "UNCC Taekwondo",
    location: "Charlotte, NC",
    start: "Aug 2025",
    end: "Current",
    response:
      "As the President for the UNCC Taekwondo I will be leading and working with the E-board to plan out new events for our members. I will work with the Sport Club leadership to utilize our allocated budget and plan out potential tournaments. I currently am a green belt and have competed in national and state level sparring events",
    skills: ["Leadership ", "Dedication ", "Discipline ", "Teamwork "],
    theme: "bg-[#00F0FF]",
  },
  {
    id: 4,
    title: "Treasurer",
    company: "Criminal Justice Association",
    location: "Charlotte, NC",
    start: "Aug 2025",
    end: "Current",
    response:
      "I work with other exectutive members to plan out fundraising opportunities to bring in money for the club for future events. I also collect money from members whether it be for club dues or fees for certain events which gets allocated back to the club for later use.",
    skills: ["Criminal Justice ", "Budget Management ", "Communication "],
    theme: "bg-[#00F0FF]",
  },
];
