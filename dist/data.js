// Edit this file to update the portfolio. Add image paths when photos are ready.
const profileData = {
  profilePhoto: null,
  projects: [{
    id: 'procrastination-deterrent',
    title: 'Procrastination Deterrent',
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
      { videoId: '4QHpOPoJ-Qw', alt: 'Wet Reminder project demo video', style: 'water-cover', label: 'Demo', title: 'A water gun for doomscrolling', detail: 'Watch the project in action.' }
    ]
  }],
  experience: [
    {
      company: 'Microsoft', period: 'May–August 2026', role: 'Software Engineer Intern',
      team: 'IDEAS Experimentation Team', art: 'microsoft',
      summary: 'Built A/B testing scorecards, data pipelines, release guardrails, and analytics for Microsoft 365 and Copilot experiments.',
      result: 'Actionable verdicts rose from 4% to at least 81% across 40,000+ experiments; decision windows fell from 7+ days to under 3 days.'
    },
    {
      company: 'Geotab', period: 'May 2025–April 2026', role: 'Software Development Intern',
      team: 'Quasar Team', art: 'geotab',
      summary: 'Built React and TypeScript telematics interfaces and improved geospatial search for accident investigations.',
      result: 'Cut worst-case cold-cache search time for a three-day window from 8+ minutes to 69 seconds.'
    }
  ],
  skills: [
    { name: 'Languages', items: ['Python', 'TypeScript', 'JavaScript', 'C#', 'Java', 'C++', 'SQL', 'R', 'DrRacket'] },
    { name: 'Web & APIs', items: ['React', 'Next.js', 'Angular', 'Express.js', 'Flask', 'Electron', 'GraphQL', 'Bootstrap', 'CSS'] },
    { name: 'Databases & data', items: ['PostgreSQL', 'MongoDB', 'Supabase', 'Microsoft Fabric', 'PySpark', 'Spark SQL'] },
    { name: 'ML & libraries', items: ['TensorFlow', 'Keras', 'OpenCV', 'MediaPipe', 'Scikit-learn', 'NumPy', 'Pandas'] },
    { name: 'Testing', items: ['JUnit', 'xUnit', 'Selenium', 'Pytest', 'Playwright', 'Mocha', 'Chai'] },
    { name: 'Developer tools', items: ['Git', 'GitHub', 'Linux', 'Docker', 'Postman', 'Jupyter Notebook'] }
  ],
  highlights: [
    { id: 'intro', label: 'Start here', symbol: '✦', target: 'about', slides: [
      { eyebrow: 'Hello', title: "I'm Raymond Li.", body: 'Computer Science student at UBC. I build useful systems and occasionally surprising ones.', theme: 'intro' },
      { eyebrow: 'A little more', title: 'Across the stack.', body: 'Interfaces, data systems, computer vision, and the moments where they meet.', theme: 'intro-two' }
    ] },
    { id: 'microsoft', label: 'Microsoft', symbol: 'M', target: 'experience', slides: [
      { eyebrow: 'Work / 2026', title: 'Microsoft', body: 'Software Engineer Intern on the IDEAS Experimentation Team.', theme: 'microsoft' },
      { eyebrow: 'A result', title: '4% → 81%+', body: 'Actionable verdicts across 40,000+ experiments after building scorecards and decision guardrails.', theme: 'microsoft-two' }
    ] },
    { id: 'geotab', label: 'Geotab', symbol: 'G', target: 'experience', slides: [
      { eyebrow: 'Work / 2025–26', title: 'Geotab', body: 'Software Development Intern on the Quasar Team in Vancouver.', theme: 'geotab' },
      { eyebrow: 'A result', title: '8+ min → 69 sec', body: 'Worst-case cold-cache time for a three-day accident-investigation search.', theme: 'geotab-two' }
    ] },
    { id: 'builds', label: 'My build', symbol: '◇', target: 'projects', slides: [
      { eyebrow: 'Project / nwHacks 2026', title: 'Procrastination Deterrent', body: 'Computer vision meets an Arduino-powered consequence.', theme: 'builds' },
      { eyebrow: 'Watch the demo', title: 'Wet Reminder', body: 'Open the project post to see the demo video and how we built it.', theme: 'builds-two' }
    ] },
    { id: 'toolkit', label: 'Toolkit', symbol: '{ }', target: 'skills', slides: [
      { eyebrow: 'Skills', title: 'Tools for the idea.', body: 'React, TypeScript, Python, data systems, and machine learning libraries.', theme: 'toolkit' },
      { eyebrow: 'How I use them', title: 'From model to interface.', body: 'I like connecting technical pieces into something a person can actually use.', theme: 'toolkit-two' }
    ] }
  ]
};
