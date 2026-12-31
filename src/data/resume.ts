export interface Profile {
  name: string;
  handle: string;
  title: string;
  location: string;
  bio: string[];
  socials: {
    label: string;
    url: string;
  }[];
}

export interface Education {
  institution: string;
  degree: string;
  period: string;
  currentCoursework: string[];
  completedCoursework: string[];
  honors?: string;
}

export interface Experience {
  role: string;
  company: string;
  location: string;
  period: string;
  bullets: string[];
}

export interface Project {
  name: string;
  technologies: string[];
  bullets: string[];
}

export interface Skills {
  languages: string[];
  scientificcomputing: string[];
  machinelearning: string[];
}

export const resumeData: {
  profile: Profile;
  education: Education[];
  skills: Skills;
  experience: Experience[];
  projects: Project[];
} = {
  profile: {
    name: "Noah Kang",
    handle: "noahjkang",
    title: "Math & CS @ UIUC",
    location: "Champaign, Illinois",
    bio: [
      "I am a sophomore at the University of Illinois Urbana-Champaign studying math + computer science. I'm interested in geometry and analysis and operating systems.",
    ],
    socials: [
      { label: "GitHub", url: "https://github.com/noahjkang" },
      { label: "LinkedIn", url: "https://www.linkedin.com/in/noah-j-kang/" },
    ],
  },
  education: [
    {
      institution: "University of Illinois Urbana-Champaign",
      degree: "Bachelor of Science, Mathematics and Computer Science",
      period: "Aug 2025 - May 2029",
      currentCoursework: [
        "Operating Systems",
        "Algorithms",
      ],
      completedCoursework: [
        "Distributed Systems",
        "System Programming",
        "Computer Architecture",
        "Data Structures",
        "C++ Programming",
        "Java Programming",
        "Real Analysis",
        "Complex Analysis",
        "Abstract Algebra",
        "Abstract Linear Algebra",
        "Ordinary Differential Equations",
      ],
    },
  ],  
  skills: {
    languages: ["C/C++", "Python", "MIPS Assembly", "Julia", "Latex"],
    scientificcomputing: ["SciPy", "NumPy", "Interval Arithmetic", "Taylor Models", "Numerical ODE Integration"],
    machinelearning: ["TensorFlow", "Scikit-learn", "LangGraph"],
  },
  experience: [
    {
      role: "Undergraduate Researcher",
      company: "Illinois Mathematics Lab",
      location: "Champaign, Illinois",
      period: "Aug 2026 - Present",
      bullets: [
        "Proving the existence, asymptotic stability, and geometric structure of non-compact Ricci solitons via interval arithmetic and dynamical systems",
        "Developing computer-assisted proofs in Python and Julia to verify existence and trapping regions for Ricci solitons.",
        "Building numerical simulations in Python and Julia to explore the existence and multiplicity of 4D expanding Ricci solitons",
      ],
    },
    {
      role: "Machine Learning Engineering Intern",
      company: "US Department of Energy",
      location: "Washington D.C (REMOTE)",
      period: "Jul - Oct 2026",
      bullets: [
        "Built software to flag statistical anomalies from National Energy Modeling System runs to replace manual visual graph comparisons to identify model discrepancies and validate research hypotheses.",
        "Implemented statistical metrics and unsupervised ML algorithms to identity anomalies along with agentic AI to generate reports for analysts",
      ],
    },
    {
      role: "Software Development Intern",
      company: "UIUC Department of Economics",
      location: "Champaign, Illinois",
      period: "Jan 2026 - Aug 2026",
      bullets: [
        "Built an agentic system with Microsoft Autogen to autonomously generate, validate, and translate to Arabic over 15,000 practice problem questions",
        " Built a state machine with LangGraph to organize agent orchestration and integrating Mistral OCR to manage complex data workflows and document ingestion, reducing error rate from 50% to >2%.",
        "Designed a Retrieval-Augmented Generation system to process and integrate Egyptian educational material to increase domain relevance of the existing generation system and avoid one-shot prompting.",
      ],
    },
    {
      role: "Assistant Sashimi Chef",
      company: "Tensuke",
      location: "Elk Grove Village, Illinois",
      period: "Jun 2026 - Jul 2026",
      bullets: [
        "Scaled and filleted fish, received and stored orders of fresh fish, and prepared sashimi",
      ],
    },
  ],
  projects: [
    {
      name: "Parallel Lean 4 Proof-Search Daemon",
      technologies: ["C++", "Python"],
      bullets: [
        "Built a multi-process execution engine that runs parallel Lean 4 theorem-proving workers to speed up automated proof search, isolating memory-heavy tactics with Linux Cgroups and deduplicating equivalent proof states across branches.",
      ],
    },
    {
      name: "Computer Vision Waste Classifier",
      technologies: ["Python", "TensorFlow", "FastAPI", "Scikit-learn"],
      bullets: [
        "Developed a Computer Vision pipeline with the InceptionV3 architecture to perform image classification of ecyclable items.",
      ],
    },
  ],
};
