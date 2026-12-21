// Case summaries drawn from the public portfolio. Keep projections explicit.
// Each case has search terms, a concise answer, and supporting facts.
const careerCases = [
  {
    id: 'array-hq', role: 0, title: 'Scaling Array HQ',
    terms: 'array hq multi agent platform strategy roadmap product vision scale scaling rollout locations wau waus active users arr revenue leadership cross functional built build',
    summary: 'Ariel defined the product strategy and roadmap for Array HQ, a multi-agent workforce platform, and led AI, Software, Data, and Design teams through its expansion.',
    facts: ['Within a year, the platform scaled to 25 additional locations and 5,000 weekly active users.', 'The expansion reached $1.2M in annual recurring revenue.'],
  },
  {
    id: 'array-agents', role: 0, title: 'Deploying workforce AI agents',
    terms: 'agent agents agentic talent acquisition recruiting workforce productivity reporting manual task success accuracy reliability security transaction integrity guardrails verification deployed deploy automation',
    summary: 'Ariel deployed AI agents in talent acquisition and workforce management workflows, with verified task success and controls for data accuracy, security, and transaction integrity.',
    facts: ['Workforce productivity improved by 20% and manual reporting time fell by 80%.', 'The agents achieved a 96% verified task success rate.'],
  },
  {
    id: 'array-ingestion', role: 0, title: 'Automating scheduling and POS data ingestion',
    terms: 'computer use agent integration integrations ingestion scheduling pos data pipeline standardization onboarding costs savings systems',
    summary: 'Ariel built a computer-use agent to ingest and standardize data from more than 15 scheduling and point-of-sale systems.',
    facts: ['The work contributed to $300K in annual operational savings.', 'Onboarding time fell by 50%.'],
  },
  {
    id: 'array-iot', role: 0, title: 'Measuring productivity with IoT',
    terms: 'iot throughput quality manufacturing warehouse restaurant car rental foxconn mcdonald avis shifts adoption data reliability tracking',
    summary: 'Ariel led IoT productivity tracking across warehouse, restaurant, and car rental operations, including deployments serving Foxconn, McDonald’s, and Avis.',
    facts: ['The system tracked throughput, quality, and workforce productivity across shifts.', 'It achieved 100% user adoption and 99% data reliability.'],
  },
  {
    id: 'array-rewards', role: 0, title: 'Employee rewards and payroll',
    terms: 'rewards incentives incentive payroll payments activation engagement employee',
    summary: 'Ariel built dynamic employee rewards with payroll integration to automate incentive payments.',
    facts: ['The work supported platform-wide growth in activation from 69% to 80% and in engagement from 80% to 88%.'],
  },
  {
    id: 'aws-dashboard', role: 2, title: 'Making AWS Managed Services value visible',
    terms: 'dashboard reporting analytics cloud managed services ams discovery interviews customer research segmentation go to market retention reach savings conversion projected business case',
    summary: 'Ariel led work on an AI reporting dashboard for AWS Managed Services and used 80+ customer interviews to segment users and shape a targeted go-to-market strategy.',
    facts: ['The portfolio reports a 25% improvement in conversion funnels.', 'The dashboard had a projected 20% customer retention improvement and $85M in projected annual value. Up to $24M in reporting operations savings was identified as potential.'],
  },
  {
    id: 'futronics-pilot', role: 1, title: 'Piloting robotics scheduling in healthcare',
    terms: 'robot robotics scheduling hospital healthcare elderly care pilot launch demos roadmap backlog prioritize sprint feedback',
    summary: 'Ariel defined the roadmap, prioritized the backlog, and led delivery across Robotics, IoT, AI, Software, and Design.',
    facts: ['The team piloted the AI robotics scheduling system at two hospital and elderly care sites. The portfolio also reports 20+ demos.'],
  },
  {
    id: 'futronics-wheelchair', role: 1, title: 'Developing an autonomous wheelchair',
    terms: 'wheelchair autonomous navigation obstacle avoidance safety patient healthcare robotics',
    summary: 'Ariel led development of an autonomous wheelchair with real-time navigation, obstacle avoidance, and patient safety features.',
    facts: [],
  },
  {
    id: 'skedulo-rostering', role: 3, title: 'Improving healthcare scheduling and rostering',
    terms: 'healthcare scheduling rostering design redesign user experience ux engagement sales churn retention roadmap north star team revenue',
    summary: 'Ariel led an eight-person team working on AI healthcare scheduling and rostering. She recommended north star metrics, led a user-focused redesign, and led development of a new rostering product.',
    facts: ['The redesign increased sales by 35%, and the rostering product prevented up to $1M in annual churn.', 'The roadmap raised expected revenue from $11M to $15M.'],
  },
  {
    id: 'b3-genie', role: 4, title: 'Building Genie, a customer service chatbot',
    terms: 'genie chatbot nlp support customer service response time satisfaction csat ai',
    summary: 'Ariel developed and launched Genie, an AI chatbot that streamlined customer interactions.',
    facts: ['Customer response time fell by 50%, and satisfaction rose from 88% to 95%.'],
  },
  {
    id: 'b3-product', role: 4, title: 'Growing the cloud contact center product',
    terms: 'contact center telecom cloud communications product roadmap launches gtm go to market discovery research user stories engagement features asia revenue leadership',
    summary: 'Ariel led a 10-person cross-functional team building the roadmap for a cloud contact center product in Asia. She used market research and user interviews to write 200+ user stories and refine the backlog.',
    facts: ['Revenue grew from $1M to $2M and the product’s revenue share grew from 12% to 20%.', 'The team removed 50% of underperforming features and increased engagement by 30%. Ariel also launched 15+ cloud communications products that generated $1M in annual revenue.'],
  },
  {
    id: 'b3-accounts', role: 5, title: 'Growing enterprise accounts and telecom partnerships',
    terms: 'strategic account manager accounts fortune 500 contracts partnerships telecom contribution margin arr revenue customer satisfaction csat',
    summary: 'Ariel managed multiyear contracts with six Fortune 500 clients and led five account managers in redesigning the partnership strategy for ten telecom partners in Asia.',
    facts: ['Customer satisfaction rose by 30%, annual recurring revenue grew by 15%, and contribution margin improved by 5%.'],
  },
];
