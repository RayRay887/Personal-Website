// Edit this file to update the portfolio. Add image paths when photos are ready.
const profileData = {
  profilePhoto: 'assets/raymond.jpg',
  projects: [{
    id: 'procrastination-deterrent',
    title: 'Wet Reminder - nwHacks 2026',
    year: '2026',
    type: 'Computer vision · Hardware',
    art: 'water',
    summary: 'A focus timer that notices distraction and responds with a water gun.',
    caption: 'Built at nwHacks 2026 with Bernard Liu, Fleming Yip, and Bryan Park. We wanted to make distraction harder to ignore: when the model detects someone drifting away from their work, an Arduino-controlled water gun delivers an immediate reminder to refocus.',
    story: 'The React and Electron interface handles study timers and breaks. MediaPipe and OpenCV extract face, hand, and body keypoints from webcam footage; a TensorFlow/Keras LSTM classifies sequences in real time. A Flask service connects the prediction to the Arduino hardware.',
    result: 'The model reached 85% accuracy. We trained it using more than 60 labelled videos and over 1,600 extracted keypoints.',
    tech: ['React', 'Electron', 'Flask', 'MediaPipe', 'OpenCV', 'TensorFlow', 'Keras', 'Arduino'],
    links: [
      { label: 'View on Devpost', url: 'https://devpost.com/software/wet-reminder' },
      { label: 'Project code', url: 'https://github.com/bmpark16/nwHacks2026/tree/main' },
      { label: 'Watch on YouTube', url: 'https://www.youtube.com/watch?v=4QHpOPoJ-Qw' }
    ],
    slides: [
      { image: 'assets/wet-reminder.jpg', videoId: '4QHpOPoJ-Qw', alt: 'Wet Reminder project demo video', style: 'water-cover', label: 'Demo', title: 'A water gun for doomscrolling', detail: 'Watch the project in action.' }
    ]
  }],
  experience: [
    {
      "company": "Microsoft",
      "period": "May 2026 – August 2026",
      "role": "Software Engineer Intern",
      "team": "IDEAS Experimentation Team",
      "location": "Redmond, Washington",
      "art": "microsoft",
      "logo": "assets/logos/microsoft.png",
      "stories": [
        { file: "campus.webp", alt: "Outside the Microsoft office in Redmond." },
        { file: "coconut-water.webp", alt: "Me and my stash of coconut water." },
        { file: "market.webp", alt: "A sunny afternoon at Pike Place Market." },
        { file: "baseball.webp", alt: "A home run at the ballpark." },
        { file: "fireworks.mp4", alt: "Fireworks over the water." },
        { file: "mountain.webp", alt: "A sunny day up in the mountains." },
        { file: "flight.mp4", alt: "The skyline from the window seat." }
      ],
      "bullets": [
        "Built A/B testing scorecards with the data science team to evaluate experiment outcomes and inform release decisions across Microsoft 365 applications, Office for the web, and the Microsoft Copilot app.",
        "Developed scorecard aggregation pipelines using C#, Microsoft Fabric, PySpark, and Spark SQL to consolidate experiment results across applications, incorporating distinct processing requirements for EU and global regions.",
        "Automated data synchronization using Medallion Architecture in Microsoft Fabric, expanding A/B testing metrics from 18 to 44, simplifying scorecard onboarding, and eliminating manual scheduling.",
        "Implemented experiment guardrails to recommend or block progression through release rings and provide insights into the expected impact of full deployment.",
        "Engineered and backtested an automated decision framework that increased actionable experiment verdicts from 4% to at least 81% across 40,000+ experiments, reducing decision windows from 7+ days to under 3 days.",
        "Independently researched statistical methods with product managers and implemented decision logic using confidence intervals, BH-adjusted q-values, and MDE to detect regressions and reduce experimentation costs by 60%+.",
        "Contributed to GraphQL APIs consolidating Microsoft 365 experimentation data into a Fabric Lakehouse and a Next.js and React analytics dashboard presenting experiment results to leadership."
      ]
    },
    {
      "company": "Geotab",
      "period": "May 2025 – April 2026",
      "role": "Software Development Intern",
      "team": "Quasar Team",
      "location": "Vancouver, BC",
      "art": "geotab",
      "logo": "assets/logos/geotab.svg",
      "stories": [
        { file: "team-escape.jpg", alt: "Geotab team at an escape room." },
        { file: "team-group.jpg", alt: "Group photo with the Geotab team." }
      ],
      "bullets": [
        "Reduced worst-case cold-cache latency for 3-day accident searches from 8+ minutes with timeouts to 69 seconds using PostgreSQL optimization, Geohash filtering, date buffering, and Mercator projection adjustments.",
        "Contributed to Geohash-based backend indexing that expanded searchable telemetry records from 50,000 to millions, supporting accident investigations filtered by geographic bounding boxes and time windows.",
        "Developed React and TypeScript interfaces for configuring snow-plow and salt-spreader telematics hardware, including equipment activation and salt application rates.",
        "Investigated customer-reported issues by querying customer databases and tracing application code, implemented fixes, and personally deployed changes to production.",
        "Led feature planning for a new municipal winter operations platform, translating customer requirements into Jira epics and tickets and coordinating development across engineering teams.",
        "Presented biweekly product demos to sales teams, product managers, and municipal stakeholders, incorporating customer feedback into product updates within a Scrum team.",
        "Contributed to a public-facing road-clearance platform serving municipalities across Canada and the US; built React and TypeScript components with a C# backend and automated tests using Selenium and xUnit.",
        "Built a GitLab CI/CD pipeline from scratch for winter operations, automating builds, tests, and deployments."
      ]
    }
  ],
  skills: [
    { name: 'Languages', items: ['Python', 'TypeScript', 'JavaScript', 'C#', 'Java', 'C++', 'SQL', 'R', 'DrRacket'] },
    { name: 'Web & APIs', items: ['React', 'Next.js', 'Angular', 'Express.js', 'Flask', 'Electron', 'GraphQL', 'Bootstrap', 'CSS'] },
    { name: 'Databases & data', items: ['PostgreSQL', 'MongoDB', 'Supabase', 'Microsoft Fabric', 'PySpark', 'Spark SQL'] },
    { name: 'ML & libraries', items: ['TensorFlow', 'Keras', 'OpenCV', 'MediaPipe', 'Scikit-learn', 'NumPy', 'Pandas'] },
    { name: 'Testing', items: ['JUnit', 'xUnit', 'Selenium', 'Pytest', 'Playwright', 'Mocha', 'Chai'] },
    { name: 'Developer tools', items: ['Git', 'GitHub', 'Linux', 'Docker', 'Postman', 'Jupyter Notebook'] }
  ]
};
