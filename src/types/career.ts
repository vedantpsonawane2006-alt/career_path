export type Stream = "pcm" | "pcb" | "commerce" | "arts" | "vocational";

export interface Salary {
  entry: string;
  mid: string;
  senior: string;
}

export interface RoadmapStep {
  stage: string;
  description: string;
  duration?: string;
}

export interface Career {
  id: string;
  title: string;
  stream: Stream;
  description: string;
  icon: string;
  eligibility: {
    stream: string;
    subjects: string[];
    optionalSubjects?: string[];
  };
  courses: string[];
  entranceExams?: string[];
  salary: Salary;
  demand: "High" | "Medium" | "Low";
  competition: "High" | "Medium" | "Low";
  roadmap: RoadmapStep[];
  skills: string[];
  pros: string[];
  cons: string[];
  alternativePaths?: string[];
}

export interface StreamInfo {
  id: Stream;
  name: string;
  description: string;
  icon: string;
  color: string;
  subjects: {
    mandatory: string[];
    optional: string[];
  };
}
