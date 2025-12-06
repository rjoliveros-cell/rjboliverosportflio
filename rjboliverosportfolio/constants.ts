import { Experience, EducationItem, SkillCategory, LeadershipRole } from './types';

export const PERSONAL_INFO = {
  name: "Reiner Joseph B. Oliveros, LPT",
  title: "Licensed Professional Teacher | Social Studies Major",
  email: "reinerjosepholiveros@gmail.com",
  phone: "0945-4359-226",
  address: "47 San Luis St., Sitio Fatima, SAV VI, Barangay San Isidro, Parañaque City",
  profile: "Dedicated and detail-oriented Licensed Professional Teacher (LPT) with extensive experience in School Administration, Curriculum Planning, and Social Studies Instruction. Proven track record in leadership as a Senior High School Coordinator, successfully overseeing faculty performance and student services. Instrumental in the PEAC-ESC Accreditation process, demonstrating strong capability in quality assurance and regulatory compliance. Committed to fostering academic excellence and operational efficiency in educational institutions.",
  details: {
    birthday: "May 04, 2000",
    citizenship: "Filipino",
    civilStatus: "Single",
    languages: "Filipino and English"
  }
};

export const WORK_EXPERIENCE: Experience[] = [
  {
    id: "1",
    role: "Social Media Team Head",
    company: "Mary Immaculate School (Parañaque), Inc.",
    period: "2025",
    details: []
  },
  {
    id: "2",
    role: "Senior High School Academic Coordinator",
    company: "Mary Immaculate School (Parañaque), Inc.",
    period: "2024 - 2025",
    details: [
      "Professional Learning Community Secretary",
      "DRRR Officer Committee Head",
      "Supreme Secondary Learner Government Adviser"
    ]
  },
  {
    id: "3",
    role: "Junior High School and Senior High School Faculty",
    company: "Mary Immaculate School (Parañaque), Inc.",
    period: "2023 - 2024"
  },
  {
    id: "4",
    role: "Pre-service Teacher",
    company: "Ilaya Barangka Integrated School",
    period: "2022 - 2023"
  },
  {
    id: "5",
    role: "SPES Beneficiary",
    company: "Barangay Sun Valley Parañaque City",
    period: "Batch 2018 and 2019"
  }
];

export const EDUCATION: EducationItem[] = [
  {
    level: "Tertiary",
    school: "Rizal Technological University",
    degree: "Bachelor of Secondary Education major in Social Studies",
    year: "2022 - 2023"
  },
  {
    level: "Senior High School",
    school: "Manila Tytana Colleges",
    degree: "Humanities and Social Sciences Strand",
    year: "2017 - 2019"
  },
  {
    level: "Junior High School",
    school: "Sun Valley National High School",
    degree: "",
    year: "2013 - 2017"
  },
  {
    level: "Elementary School",
    school: "F. Serrano Sr. Elementary School",
    degree: "",
    year: "2007 - 2013"
  }
];

export const RESEARCH_WORK = "The Experiences of the Graduates of the Alternative Learning System Program";

export const SKILLS: SkillCategory[] = [
  {
    category: "Educational Admin",
    items: ["Program Planning", "School Coordination", "Faculty Supervision", "PEAC-ESC Accreditation Process"]
  },
  {
    category: "Instructional",
    items: ["Curriculum Design (K-12/MELCs)", "Student Leadership Development", "Classroom Management", "Student Assessment"]
  },
  {
    category: "Technical",
    items: ["Microsoft Office Suite", "Google Workspace", "Records Management", "Social Media Management"]
  },
  {
    category: "Soft Skills",
    items: ["Leadership", "Critical Thinking", "Time Management", "Professional Communication", "Integrity"]
  }
];

export const LEADERSHIP: LeadershipRole[] = [
  { role: "Secretary, Professional Learning Community (PLC) Team", organization: "PEAC-ESC Accreditation", year: "2024-2025" },
  { role: "Head", organization: "Marketing Promotion Head Committee", year: "2024-2025" },
  { role: "Head", organization: "DRRR Officer Committee", year: "2024-2025" },
  { role: "Member", organization: "Rotarac Club of Mandaluyong", year: "2019-2020" },
  { role: "Member", organization: "Couples for Christ - Missionary Family of Christ", year: "2018" },
  { role: "Member", organization: "Our Lady of the Most Holy Rosary Parish - Ministry of Altar Server", year: "2012-2023" },
  { role: "Member", organization: "Chiro Sun Valley", year: "2012-2018" },
];