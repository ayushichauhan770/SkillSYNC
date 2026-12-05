/** Fixed sample profile used until a parser API exists. Not read from the PDF. */
export const SAMPLE_DETECTED_SKILLS = [
  { name: "Java", category: "Language", level: 74 },
  { name: "Python", category: "Language", level: 70 },
  { name: "SQL", category: "Database", level: 66 },
  { name: "HTML & CSS", category: "Interface", level: 76 },
  { name: "JavaScript", category: "Language", level: 68 },
  { name: "Git", category: "Tools", level: 80 },
  { name: "OOP", category: "Fundamentals", level: 82 },
  { name: "Data Structures", category: "Fundamentals", level: 73 },
  { name: "Excel", category: "Tools", level: 58 },
  { name: "REST APIs", category: "API", level: 52 },
];

export const DEMO_ACCOUNT = {
  name: "Ananya Sharma",
  email: "demo@skillsync.app",
  password: "Demo1234",
};

export function createDemoWorkspace(now = Date.now()) {
  return {
    version: 1,
    resume: {
      fileName: "Ananya_Sharma_Resume.pdf",
      fileSize: 248112,
      uploadedAt: now - 1000 * 60 * 60 * 26,
    },
    analysisReady: true,
    detectedSkills: SAMPLE_DETECTED_SKILLS,
    selectedRoleId: "java-backend",
    statuses: {
      "Spring Boot": "In Progress",
      Hibernate: "Not Started",
      Maven: "Completed",
      Docker: "Not Started",
      JUnit: "Not Started",
    },
    profile: {
      college: "State College of Engineering",
      year: "3rd Year",
      branch: "Computer Science and Engineering",
    },
    activity: [
      { id: "demo-1", text: "Marked Spring Boot as In Progress", at: now - 1000 * 60 * 40 },
      { id: "demo-2", text: "Marked Maven as Completed", at: now - 1000 * 60 * 60 * 5 },
      { id: "demo-3", text: "Selected Java Backend Developer", at: now - 1000 * 60 * 60 * 20 },
      {
        id: "demo-4",
        text: "Attached the sample skill profile for Ananya_Sharma_Resume.pdf",
        at: now - 1000 * 60 * 60 * 25,
      },
    ],
  };
}

export function createEmptyWorkspace() {
  return {
    version: 1,
    resume: null,
    analysisReady: false,
    detectedSkills: [],
    selectedRoleId: null,
    statuses: {},
    profile: {
      college: "",
      year: "3rd Year",
      branch: "Computer Science and Engineering",
    },
    activity: [],
  };
}
