export const roles = [
  {
    id: "java-backend",
    title: "Java Backend Developer",
    summary:
      "Build and maintain server-side applications, APIs, and data access with Java and the Spring ecosystem.",
    focus: "Services, APIs, and data layers",
    skills: [
      {
        name: "Java",
        weight: 18,
        category: "Language",
        expectation: 85,
        resource: {
          title: "Dev.java — Learn Java",
          provider: "Oracle",
          url: "https://dev.java/learn/",
        },
      },
      {
        name: "Spring Boot",
        weight: 16,
        category: "Framework",
        expectation: 80,
        resource: {
          title: "Building an Application with Spring Boot",
          provider: "Spring",
          url: "https://spring.io/guides/gs/spring-boot/",
        },
      },
      {
        name: "REST APIs",
        weight: 12,
        category: "API",
        expectation: 80,
        resource: {
          title: "Building a RESTful Web Service",
          provider: "Spring",
          url: "https://spring.io/guides/gs/rest-service/",
        },
      },
      {
        name: "SQL",
        weight: 12,
        category: "Database",
        expectation: 75,
        resource: {
          title: "MySQL Tutorial",
          provider: "MySQL",
          url: "https://dev.mysql.com/doc/refman/8.4/en/tutorial.html",
        },
      },
      {
        name: "Hibernate",
        weight: 10,
        category: "Framework",
        expectation: 75,
        resource: {
          title: "Hibernate ORM documentation",
          provider: "Hibernate",
          url: "https://hibernate.org/orm/documentation/6.6/",
        },
      },
      {
        name: "Git",
        weight: 8,
        category: "Tools",
        expectation: 70,
        resource: {
          title: "Git tutorial",
          provider: "Git",
          url: "https://git-scm.com/docs/gittutorial",
        },
      },
      {
        name: "Maven",
        weight: 6,
        category: "Tools",
        expectation: 70,
        resource: {
          title: "Maven in 5 Minutes",
          provider: "Apache Maven",
          url: "https://maven.apache.org/guides/getting-started/maven-in-five-minutes.html",
        },
      },
      {
        name: "Docker",
        weight: 10,
        category: "Tools",
        expectation: 70,
        resource: {
          title: "Docker Get Started",
          provider: "Docker",
          url: "https://docs.docker.com/get-started/",
        },
      },
      {
        name: "JUnit",
        weight: 8,
        category: "Testing",
        expectation: 75,
        resource: {
          title: "JUnit 5 User Guide",
          provider: "JUnit",
          url: "https://junit.org/junit5/docs/current/user-guide/",
        },
      },
    ],
  },
  {
    id: "frontend",
    title: "Frontend Developer",
    summary:
      "Design and ship responsive interfaces with semantic HTML, modern CSS, JavaScript, and React.",
    focus: "Interfaces, interaction, and accessibility",
    skills: [
      {
        name: "HTML & CSS",
        weight: 12,
        category: "Interface",
        expectation: 85,
        resource: {
          title: "Learn web development",
          provider: "MDN",
          url: "https://developer.mozilla.org/en-US/docs/Learn/HTML",
        },
      },
      {
        name: "JavaScript",
        weight: 16,
        category: "Language",
        expectation: 85,
        resource: {
          title: "JavaScript Guide",
          provider: "MDN",
          url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide",
        },
      },
      {
        name: "React",
        weight: 18,
        category: "Framework",
        expectation: 80,
        resource: {
          title: "React Quick Start",
          provider: "React",
          url: "https://react.dev/learn",
        },
      },
      {
        name: "Responsive Design",
        weight: 8,
        category: "Interface",
        expectation: 80,
        resource: {
          title: "Responsive web design basics",
          provider: "web.dev",
          url: "https://web.dev/articles/responsive-web-design-basics",
        },
      },
      {
        name: "Git",
        weight: 8,
        category: "Tools",
        expectation: 70,
        resource: {
          title: "Git tutorial",
          provider: "Git",
          url: "https://git-scm.com/docs/gittutorial",
        },
      },
      {
        name: "TypeScript",
        weight: 10,
        category: "Language",
        expectation: 75,
        resource: {
          title: "TypeScript for the new programmer",
          provider: "TypeScript",
          url: "https://www.typescriptlang.org/docs/handbook/typescript-in-5-minutes.html",
        },
      },
      {
        name: "REST APIs",
        weight: 8,
        category: "API",
        expectation: 70,
        resource: {
          title: "An overview of HTTP",
          provider: "MDN",
          url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview",
        },
      },
      {
        name: "State Management",
        weight: 10,
        category: "Framework",
        expectation: 75,
        resource: {
          title: "Managing State",
          provider: "React",
          url: "https://react.dev/learn/managing-state",
        },
      },
      {
        name: "Accessibility",
        weight: 10,
        category: "Interface",
        expectation: 75,
        resource: {
          title: "Learn accessibility",
          provider: "MDN",
          url: "https://developer.mozilla.org/en-US/docs/Learn/Accessibility",
        },
      },
    ],
  },
  {
    id: "data-analyst",
    title: "Data Analyst",
    summary:
      "Query data, analyse it with Python, and explain findings through clear visual stories.",
    focus: "Queries, analysis, and communication",
    skills: [
      {
        name: "SQL",
        weight: 18,
        category: "Database",
        expectation: 85,
        resource: {
          title: "SQLBolt lessons",
          provider: "SQLBolt",
          url: "https://sqlbolt.com/",
        },
      },
      {
        name: "Excel",
        weight: 10,
        category: "Tools",
        expectation: 75,
        resource: {
          title: "Excel help and learning",
          provider: "Microsoft",
          url: "https://support.microsoft.com/en-us/excel",
        },
      },
      {
        name: "Python",
        weight: 16,
        category: "Language",
        expectation: 80,
        resource: {
          title: "The Python Tutorial",
          provider: "Python",
          url: "https://docs.python.org/3/tutorial/",
        },
      },
      {
        name: "Statistics",
        weight: 12,
        category: "Analysis",
        expectation: 75,
        resource: {
          title: "Statistics and probability",
          provider: "Khan Academy",
          url: "https://www.khanacademy.org/math/statistics-probability",
        },
      },
      {
        name: "Data Visualization",
        weight: 12,
        category: "Analysis",
        expectation: 75,
        resource: {
          title: "Fundamentals of Data Visualization",
          provider: "Claus Wilke",
          url: "https://clauswilke.com/dataviz/",
        },
      },
      {
        name: "Pandas",
        weight: 12,
        category: "Language",
        expectation: 75,
        resource: {
          title: "Pandas getting started",
          provider: "Pandas",
          url: "https://pandas.pydata.org/docs/getting_started/index.html",
        },
      },
      {
        name: "Power BI",
        weight: 10,
        category: "Tools",
        expectation: 70,
        resource: {
          title: "Power BI overview",
          provider: "Microsoft Learn",
          url: "https://learn.microsoft.com/en-us/power-bi/fundamentals/power-bi-overview",
        },
      },
      {
        name: "Communication",
        weight: 10,
        category: "Practice",
        expectation: 75,
        resource: {
          title: "Storytelling with data",
          provider: "storytelling with data",
          url: "https://www.storytellingwithdata.com/blog",
        },
      },
    ],
  },
];

export function getRole(id) {
  return roles.find((role) => role.id === id) || null;
}
