import { StreamInfo } from "@/types/career";

export const streams: StreamInfo[] = [
  {
    id: "pcm",
    name: "Science (PCM)",
    description: "Physics, Chemistry, Mathematics - Gateway to Engineering, Technology, Architecture, and Data Sciences",
    icon: "⚡",
    color: "from-primary to-accent",
    subjects: {
      mandatory: ["Physics", "Chemistry", "Mathematics"],
      optional: ["Computer Science", "Statistics", "Biology"],
    },
  },
  {
    id: "pcb",
    name: "Science (PCB)",
    description: "Physics, Chemistry, Biology - Path to Medicine, Healthcare, Biotechnology, and Life Sciences",
    icon: "🔬",
    color: "from-success to-primary",
    subjects: {
      mandatory: ["Physics", "Chemistry", "Biology"],
      optional: ["Mathematics", "Computer Science"],
    },
  },
  {
    id: "commerce",
    name: "Commerce",
    description: "Business, Finance, Economics - Journey to Accounting, Banking, Management, and Entrepreneurship",
    icon: "💼",
    color: "from-secondary to-accent",
    subjects: {
      mandatory: ["Accountancy", "Business Studies", "Economics"],
      optional: ["Mathematics", "Informatics Practices", "Entrepreneurship", "Physical Education"],
    },
  },
  {
    id: "arts",
    name: "Arts & Humanities",
    description: "Social Sciences, Languages, Creative Arts - Explore Law, Design, Media, Psychology, and Public Service",
    icon: "🎨",
    color: "from-accent to-secondary",
    subjects: {
      mandatory: ["English", "History", "Political Science"],
      optional: ["Sociology", "Psychology", "Geography", "Economics", "Fine Arts"],
    },
  },
  {
    id: "vocational",
    name: "Vocational & Skills",
    description: "Practical Skills Training - Quick entry to IT, Design, Hospitality, Technical trades, and more",
    icon: "🛠️",
    color: "from-primary to-success",
    subjects: {
      mandatory: ["English", "Basic Computer Skills", "Business or Trade-Specific Subjects"],
      optional: ["Entrepreneurship", "Communication Skills", "Marketing", "Accountancy"],
    },
  },
];
