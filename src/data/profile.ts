// Single source of truth for the website (/) and the printable CV (/cv).
// Empty strings are hidden automatically: fill them in when ready.

export const site = 'https://haranboy.github.io';

export const profile = {
  name: 'Harish Chandran',
  headline: 'Decision Scientist & AI-Enabled Analytics Lead',
  tagline:
    '12+ years turning insurance, finance and operations data into reporting that runs itself. Now shipping AI products end to end with Claude.',
  location: 'Bangalore, India',
  relocation: 'Open to relocate to Dubai / UAE',
  email: 'harish.chan2188@gmail.com',
  phone: '+91 97422 44369', // shown on the CV only, never on the website
  linkedin: '', // e.g. https://www.linkedin.com/in/your-handle
  github: 'https://github.com/haranboy',
  portfolio: 'haranboy.github.io',
  photo: '/photo.jpg', // e.g. /photo.jpg: Gulf CVs usually carry a professional headshot
  // Gulf CV personal line: leave blank to hide
  nationality: '',
  visa: '',
  notice: '',
  languages: ['English', 'Hindi', 'Tamil', 'Malayalam', 'Kannada'],
};

export const summary = [
  'Data analytics leader with 12+ years across WNS, Vodafone, Tesco and Oracle, currently Group Manager leading financial-analytics and reporting programmes for multiple insurance clients, including the Lloyd’s market.',
  'Builds Power BI, Cognos and Google Analytics dashboards, SQL and Firebase data models, and VBA/Python automation that has removed 9,800+ manual hours a year.',
  'Hands-on with GenAI: fine-tuned Mistral 7B with QLoRA, built a Whisper + Gemini transcription app, and designed and shipped Sous-e, a full iOS/Android product, using Claude Code as an engineering partner.',
];

export const heroSkills = [
  { icon: 'chart', title: 'BI & dashboards', text: 'Interactive reporting for insurance and finance leadership, plus product analytics for app usage.', tags: ['Power BI', 'Google Analytics', 'Cognos', 'Excel'] },
  { icon: 'spark', title: 'GenAI & LLMs', text: 'Fine-tuned Mistral 7B with QLoRA, and built Whisper and Gemini pipelines.', tags: ['QLoRA', 'Gemini', 'Claude Code'] },
  { icon: 'db', title: 'Databases', text: 'SQL for enterprise reporting, and Firebase / Firestore with security rules for live apps.', tags: ['SQL', 'Firebase', 'Firestore'] },
  { icon: 'code', title: 'Automation', text: 'Python, SQL and VBA tooling that saves 9,800+ hours a year.', tags: ['Python', 'VBA', 'SQL'] },
  { icon: 'shield', title: 'Insurance domain', text: 'Lloyd’s market, Tax BDX processing and financial-analytics transitions.', tags: ['Lloyd’s', 'BDX', 'Finance'] },
  { icon: 'people', title: 'Team leadership', text: 'Group Manager for multi-client delivery and stakeholder management.', tags: ['Transition', 'Stakeholders'] },
];

export const heroProjects = [
  { icon: 'phone', title: 'Sous-e', text: 'AI cooking app for iOS and Android: meal plans, calories from a plate photo, grocery ordering.', tags: ['React Native', 'Firebase', 'Gemini'], href: '#sous-e' },
  { icon: 'chip', title: 'Mistral 7B fine-tune', text: 'Taught an open LLM to write cooking steps, using 4-bit QLoRA training.', tags: ['QLoRA', 'PEFT', 'Hugging Face'], href: '#projects' },
  { icon: 'mic', title: 'Recipe Transcriber', text: 'Turns a YouTube cooking video into ingredients and numbered steps.', tags: ['Whisper', 'Gemini', 'Streamlit'], href: '#projects' },
  { icon: 'pulse', title: 'Lung cancer predictor', text: 'Random-forest risk model with 90.4% accuracy on held-out data.', tags: ['scikit-learn', 'Streamlit'], href: '#projects' },
  { icon: 'shield', title: 'Lloyd’s Tax BDX tool', text: 'Technical lead on a tool that processes tax bordereaux for the Lloyd’s market.', tags: ['Insurance', 'Automation'], href: '#experience' },
  { icon: 'chart', title: 'Sous-e analytics console', text: 'Owner dashboard for users, subscriptions and installs, with feature usage from Google Analytics.', tags: ['Firebase', 'Google Analytics', 'React'], href: '#sous-e' },
];

export const metrics = [
  { value: '12+', label: 'years in data & analytics' },
  { value: '9,800+', label: 'manual hours automated away each year' },
  { value: '3', label: 'employer awards at WNS, Vodafone and Tesco' },
  { value: '4', label: 'AI / ML projects built end to end' },
];

export type Role = { title: string; dates: string; points: string[] };
export type Job = { company: string; place: string; roles: Role[] };

export const experience: Job[] = [
  {
    company: 'WNS Global Services',
    place: 'Bangalore',
    roles: [
      {
        title: 'Group Manager',
        dates: 'Apr 2022 – Present',
        points: [
          'Lead reporting and analytics delivery for multiple insurance clients: requirements, report transition and steady-state service.',
          'Ran the end-to-end transition of an insurance client’s Financial Analytics process and stabilised it into a predictable reporting cycle.',
          'Introduced Azure Data Factory and Databricks pipelines to cut manual data preparation.',
        ],
      },
      {
        title: 'Deputy Manager',
        dates: 'May 2019 – Apr 2022',
        points: [
          'Led the insurance proof-of-concept programme covering reporting and automation.',
          'Technical lead for a Tax Tool that processes Tax bordereaux (BDX) in the Lloyd’s market.',
        ],
      },
      {
        title: 'Assistant Manager',
        dates: 'Mar 2018 – Apr 2019',
        points: [
          'Built interactive dashboards and automated BAU reports, saving about 8,000 hours a year.',
          'Developed IBM Cognos Analytics and Salesforce reports and dashboards for multiple stakeholders.',
        ],
      },
    ],
  },
  {
    company: 'Vodafone Global Shared Services',
    place: 'Bangalore',
    roles: [
      {
        title: 'Consultant',
        dates: 'Aug 2016 – Mar 2018',
        points: [
          'Built a Learning & Development tracker with scoring metrics and compliance checks and digitised its reports, saving about 1,800 hours a year.',
          'Ran daily to annual reporting on REMEDY and Business Objects XI.',
        ],
      },
    ],
  },
  {
    company: 'Tesco Bengaluru',
    place: 'Bangalore',
    roles: [
      {
        title: 'Officer',
        dates: 'Dec 2014 – Jul 2016',
        points: [
          'Automated EPW and audit alerts, and ran weekly and periodic Excel reporting.',
          'Verified supplier-site audits through SEDEX and managed stakeholder deliveries.',
        ],
      },
    ],
  },
  {
    company: 'Oracle India',
    place: 'Bangalore',
    roles: [
      {
        title: 'Analyst, Order Management',
        dates: 'Jan 2014 – Nov 2014',
        points: [
          'Reconciled and validated customer agreements, and prepared reconciliation reports and license schedules that sped up audits.',
        ],
      },
    ],
  },
];

export type Project = {
  name: string;
  kind: string;
  blurb: string;
  points: string[];
  stack: string[];
  link?: { href: string; text: string };
  note?: string;
};

export const flagship = {
  name: 'Sous-e',
  kind: 'AI cooking companion · iOS & Android',
  blurb:
    'A full consumer product, designed and built solo with Claude Code: recipes picked for each household, meal plans, calorie tracking from a photo of your plate, guided cooking and one-tap grocery ordering.',
  points: [
    'React Native (Expo SDK 54) app with more than 35 screens, English and Hindi, light and dark themes.',
    'Firebase back end: Auth (Google, Apple, phone OTP), Firestore with tested security rules, and Cloud Functions for meal plans, reminders, community and entitlements.',
    'Gemini vision identifies the food on a plate photo and estimates calories and macros, and the user confirms before anything is logged.',
    'Native iOS Live Activity in Swift for cooking timers on the lock screen, plus in-app subscriptions.',
    'Two web consoles built in React + Vite: owner analytics and customer support tickets.',
    '950+ commits since March 2026, and a library of 1,100+ recipe images.',
  ],
  stack: ['React Native', 'Expo', 'Firebase', 'Google Analytics', 'Cloud Functions', 'Gemini API', 'Swift', 'React', 'Vite', 'Claude Code'],
  shots: [
    { src: '/projects/sous-e-01.jpg', alt: 'Sous-e home screen with recipes picked for the user' },
    { src: '/projects/sous-e-04.jpg', alt: 'Logging a meal by photographing the plate' },
    { src: '/projects/sous-e-02.jpg', alt: 'Daily meal planner' },
    { src: '/projects/sous-e-07.jpg', alt: 'Step-by-step guided cooking' },
    { src: '/projects/sous-e-08.jpg', alt: 'Grocery list with instant ordering' },
  ],
  note: 'Source code is private. A walkthrough is available on request.',
};

export const projects: Project[] = [
  {
    name: 'Mistral 7B recipe fine-tune',
    kind: 'LLM fine-tuning',
    blurb: 'Taught Mistral-7B-Instruct v0.2 to write cooking steps from a recipe title and ingredient list.',
    points: [
      'QLoRA: 4-bit NF4 quantisation with LoRA adapters through PEFT and TRL’s SFTTrainer.',
      'JSONL recipe corpus formatted into instruction pairs, with an 80/20 train/eval split.',
      'Merged model published to Hugging Face and served through a Streamlit inference app.',
    ],
    stack: ['Python', 'Transformers', 'PEFT', 'TRL', 'bitsandbytes', 'Hugging Face'],
    note: 'Code private. Details on request.',
  },
  {
    name: 'Food Recipe Transcriber',
    kind: 'GenAI pipeline',
    blurb: 'Paste a YouTube cooking video and get back the ingredients and numbered steps.',
    points: [
      'yt-dlp audio extraction, then Whisper speech-to-text, then structured summarisation with Gemini.',
      'Streamlit web app with error handling for API quota and model failures.',
    ],
    stack: ['Python', 'Whisper', 'Gemini', 'Streamlit', 'FFmpeg'],
    link: { href: 'https://github.com/haranboy/FoodRecipeTranscriber', text: 'View on GitHub' },
  },
  {
    name: 'Lung cancer risk predictor',
    kind: 'Supervised ML',
    blurb: 'A random-forest classifier that predicts pulmonary-disease risk from patient and lifestyle features.',
    points: [
      '90.4% accuracy on a 1,000-record hold-out set, with an F1 of 0.92 on the negative class and 0.88 on the positive class.',
      'Deployed as an interactive Streamlit app (LCDetect).',
    ],
    stack: ['Python', 'scikit-learn', 'pandas', 'Jupyter', 'Streamlit'],
    link: { href: 'https://github.com/haranboy/LungCancer-Predictor', text: 'View on GitHub' },
  },
  {
    name: 'Enterprise analytics',
    kind: 'Insurance & finance',
    blurb: 'Client work at WNS, shown without client names.',
    points: [
      'Lloyd’s Tax BDX processing tool (technical lead).',
      'Insurance Financial Analytics transition, from first requirements to steady state.',
      'Power BI reporting, with some Azure Data Factory and Databricks pipelines behind it.',
    ],
    stack: ['Power BI', 'SQL', 'VBA', 'Azure'],
  },
];

export const claudeWorkflow = [
  { step: 'Frame', text: 'Write the problem, constraints and acceptance checks first, then let Claude plan before any code is written.' },
  { step: 'Build', text: 'Pair with Claude Code in the repo: small reviewed changes, tests beside the logic, and secrets kept out of the code.' },
  { step: 'Verify', text: 'Run the app, the tests and the emulators. Read every diff, and ask Claude to review its own work before release.' },
  { step: 'Ship', text: 'Release builds, Firebase deploys and store assets. This site and the CV were also built with Claude.' },
];

export const skills = [
  { group: 'Analytics & BI', items: ['Power BI', 'Google Analytics', 'Advanced Excel', 'Interactive dashboards', 'IBM Cognos Analytics', 'Salesforce reports', 'Business Objects'] },
  { group: 'Databases', items: ['SQL', 'Firebase / Firestore', 'Azure Data Factory (working knowledge)', 'Databricks (working knowledge)'] },
  { group: 'AI & ML', items: ['LLM fine-tuning (QLoRA)', 'Prompt design', 'Gemini & Whisper APIs', 'Supervised ML', 'Claude Code'] },
  { group: 'Programming', items: ['Python', 'SQL', 'VBA', 'JavaScript / React Native'] },
  { group: 'Domain', items: ['Insurance', 'Lloyd’s market', 'Financial analytics', 'Process transition', 'Stakeholder management'] },
];

export const education = [
  { degree: 'B.Tech, Electronics & Communication', school: 'Bir Tikendrajit University', year: '2023' },
  { degree: 'MBA', school: 'Sikkim Manipal University', year: '2016' },
  { degree: 'B.Com', school: 'Manav Bharti University', year: '2012' },
];

export const awards = [
  { title: 'League of Champions', org: 'WNS Global Services', year: '2019, 2020' },
  { title: 'Employee of the Year', org: 'Vodafone Global Shared Services', year: '2016–17' },
  { title: 'Annual Individual Recognition Award', org: 'Tesco Bengaluru', year: '2015–16' },
];
