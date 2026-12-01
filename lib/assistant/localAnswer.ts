/**
 * Built-in answer engine for the "Ask about Mark" chat.
 * Works with no API key: matches the question to a topic and answers from lib/data.ts.
 * (When ANTHROPIC_API_KEY is set, the API route uses Claude instead and falls back to this.)
 */
import { certifications, education, experience, iskolarshipModels, profile, projects, skills } from '@/lib/data';

type Intent = { id: string; patterns: RegExp[]; weight?: number; answer: () => string };

const job = (needle: string) => experience.find((j) => j.company.toLowerCase().includes(needle))!;
const project = (id: string) => projects.find((p) => p.id === id)!;
const fmt = (s: { value: number; prefix?: string; suffix?: string; decimals?: number; label: string }) =>
  `${s.prefix ?? ''}${s.value.toLocaleString('en-US', { minimumFractionDigits: s.decimals ?? 0 })}${s.suffix ?? ''} ${s.label}`;

const describeJob = (needle: string) => {
  const j = job(needle);
  return [`**${j.role}** at **${j.company}** (${j.location}, ${j.period}).`, ...j.bullets.map((b) => `• ${b}`)].join('\n');
};

const describeProject = (id: string) => {
  const p = project(id);
  const stats = p.stats.length ? `\nKey numbers: ${p.stats.map(fmt).join(', ')}.` : '';
  return [
    `**${p.name}**: ${p.description}`,
    ...p.highlights.map((h) => `• **${h.title}**: ${h.text}`),
    `Stack: ${p.stack.join(', ')}.${stats}`,
    `Live at ${p.url}`,
  ].join('\n');
};

const FALLBACK = `I don't have that detail. I can tell you about Mark's experience, projects (AI Brain, AI Punch List, KalingaLink, ISKOlarship), skills, education, or how to reach him. For anything else, email him at ${profile.email}.`;

const INTENTS: Intent[] = [
  {
    id: 'greeting',
    weight: 0.5,
    patterns: [/\b(hi|hello|hey|yo|hiya|kumusta|musta|good (morning|afternoon|evening))\b/],
    answer: () =>
      "Hi! I'm Mark's AI assistant. Ask me about his experience, projects, skills, education, or how to get in touch.",
  },
  {
    id: 'thanks',
    weight: 0.6,
    patterns: [/\b(thanks|thank you|salamat|ty|appreciate)\b/],
    answer: () => `You're welcome! If you'd like to talk to Mark directly, email him at ${profile.email}.`,
  },
  {
    id: 'about',
    patterns: [/\bwho\b/, /\b(tell me about|introduce|summary|summari[sz]e|background|overview|bio)\b/, /\babout (him|mark|neil)\b/],
    answer: () =>
      `**${profile.name}** is an ${profile.role} based in ${profile.location}. He turns rough business requirements into working internal tools, fast, using Claude and other AI tools daily. Most recently he was **IT Manager Lead / Software Engineer Lead at Procter & Gamble**, and before that **AI Engineer Lead at Homebuyers Bundle**. He graduated **${education.honors}** in Computer Science from the ${education.school}.`,
  },
  {
    id: 'latest',
    weight: 1.2,
    patterns: [/\b(current(ly)?|now|present|latest|recent(ly)?|these days|today)\b/, /\bwhere does (he|mark) work\b/, /\bwhat does (he|mark) do\b/],
    answer: () => `Mark's most recent role: ${describeJob('procter')}`,
  },
  {
    id: 'experience',
    patterns: [/\b(experience|career|work history|worked|companies|employers|previous|past roles?|jobs?|positions?|timeline)\b/],
    answer: () =>
      [
        'Mark has 6+ years of experience across three countries:',
        ...experience.map((j) => `• **${j.role}**, ${j.company} (${j.period})`),
        'Ask about any of these for details.',
      ].join('\n'),
  },
  {
    id: 'years',
    patterns: [/\bhow (many|long)\b/, /\byears?\b/, /\b(senior|seniority|level)\b/],
    answer: () =>
      'Mark has been shipping software since **February 2020**, so 6+ years, including lead roles at Procter & Gamble (team of 26), Homebuyers Bundle (AI Engineer Lead) and Ethos Bytes (team of 16).',
  },
  {
    id: 'pg',
    weight: 2,
    patterns: [/\b(p&g|p and g|pg|procter|gamble|sk-?ii|workforce|paycodes?|loyalty|it manager)\b/],
    answer: () => describeJob('procter'),
  },
  {
    id: 'homebuyers',
    weight: 2,
    patterns: [/\b(homebuyers|home buyers|real estate|lending|maryland|ai engineer lead)\b/],
    answer: () => describeJob('homebuyers'),
  },
  {
    id: 'ethos',
    weight: 2,
    patterns: [/\b(ethos|bytes|django|scheduling|sydney)\b/],
    answer: () => describeJob('ethos'),
  },
  {
    id: 'sentinelone',
    weight: 2,
    patterns: [/\b(sentinelone|sentinel|blockchain|tamper\w*|digital wallets?|credentials? (system|management)|document issuance)\b/],
    answer: () => describeJob('sentinelone'),
  },
  {
    id: 'projects',
    patterns: [/\b(projects?|built|portfolio|side projects?|apps?|products?|showcase|work samples?)\b/],
    answer: () =>
      [
        `Mark has ${projects.length} flagship projects, all live:`,
        ...projects.map((p) => `• **${p.name}**: ${p.tagline}. ${p.url}`),
        'Ask about any one for the details.',
      ].join('\n'),
  },
  {
    id: 'ai-brain',
    weight: 2.2,
    patterns: [/\b(ai brain|brain|dbc|aidbchomebuyers|cited|citations?|rag|retrieval|vector|insights|projections)\b/],
    answer: () => describeProject('ai-brain'),
  },
  {
    id: 'punch-list',
    weight: 2.2,
    patterns: [/\b(punch( |-)?list|computer vision|vision|videos?|walkthroughs?|defects?|hazards?|ppe|wiring|lumber|construction|frames?)\b/],
    answer: () => describeProject('punch-list'),
  },
  {
    id: 'kalinga',
    weight: 2.2,
    patterns: [/\b(kalinga\w*|volunteers?|sitio|villegas|feeding|community|malasakit|donors?)\b/],
    answer: () => describeProject('kalinga-link'),
  },
  {
    id: 'iskolarship',
    weight: 2.2,
    patterns: [/\b(iskolarship|isko|scholarships?|logistic|sigmoid|regression|osg)\b/],
    answer: () => `${describeProject('iskolarship')}\nHe benchmarked ${iskolarshipModels.join(', ')}.`,
  },
  {
    id: 'automation',
    weight: 1.6,
    patterns: [/\b(n8n|zapier|make\.com|automations?|automate\w*|workflows?|integrations?)\b/],
    answer: () =>
      `Mark builds AI automations with **${skills.ai.automation.join(', ')}**. For example, he connected AI Brain to Zapier and n8n workflows, using Claude and Gemini to summarize meetings, generate recurring deal and budget reports, and route daily requests, boosting team labor efficiency by **15–25%**.`,
  },
  {
    id: 'ai',
    weight: 1.1,
    patterns: [/\b(ai|a\.i\.|llms?|claude|gemini|openai|ollama|agents?|machine learning|ml|nlp|chatbots?|genai|gpt|anthropic|prompt\w*)\b/],
    answer: () =>
      [
        `Mark uses **${skills.ai.daily.join(', ')}** daily. His AI toolkit: ${skills.ai.items.join(', ')}.`,
        '• Built **AI Brain**, a RAG assistant with cited answers and multi-LLM routing.',
        '• Built the **AI Punch List**, computer vision that flags defects and hazards from 1,985 walkthrough videos.',
        '• Led AI engineering at **Homebuyers Bundle**, building agents that generate business insights and recommendations.',
        '• Built the Gemini-powered coordinator chatbot in **KalingaLink**.',
      ].join('\n'),
  },
  {
    id: 'skills',
    patterns: [/\b(skills?|stack|tech|technolog(y|ies)|languages?|frameworks?|tools?|good at|proficien\w*|expertise|know)\b/],
    answer: () =>
      [
        `• **AI**: ${[...skills.ai.daily, ...skills.ai.items].join(', ')}`,
        `• **Automation**: ${skills.ai.automation.join(', ')}`,
        ...skills.building.groups.map((g) => `• **${g.label}**: ${g.items.join(', ')}`),
        `• **Leadership**: ${skills.leadership.items.join(', ')}`,
      ].join('\n'),
  },
  {
    id: 'leadership',
    patterns: [/\b(lead|leader(ship)?|led|teams?|manag\w*|mentor\w*|people|agile|scrum|stakeholders?)\b/],
    answer: () =>
      [
        'Mark has led teams in several roles:',
        '• **IT Manager Lead / Software Engineer Lead** at Procter & Gamble, directing **26 developers** on the SK-II loyalty microservice.',
        '• **AI Engineer Lead** at Homebuyers Bundle.',
        '• Directed a team of **16** building AI-driven applications at Ethos Bytes.',
        `He brings ${skills.leadership.items.slice(1).join(', ').toLowerCase()}.`,
      ].join('\n'),
  },
  {
    id: 'education',
    weight: 1.3,
    patterns: [/\b(school|universit\w*|college|degree|stud(y|ied)|education|graduat\w*|cum laude|summa|honou?rs?|gpa|computer science)\b/],
    answer: () =>
      `Mark earned a **${education.degree}** from the **${education.school}** (${education.period}), graduating **${education.honors}**.`,
  },
  {
    id: 'certifications',
    patterns: [/\b(certs?|certificat\w*|meta|ibm|courses?)\b/],
    answer: () => ['Mark holds these certifications:', ...certifications.map((c) => `• ${c.issuer}: ${c.title}`)].join('\n'),
  },
  {
    id: 'security',
    weight: 1.2,
    patterns: [/\b(security|secure|auth\w*|rbac|row-level|rls|access control)\b/],
    answer: () =>
      'Mark builds security in from the start: AI Brain enforces role-based row-level security, KalingaLink uses role-based access control, and at SentinelOne he built secure authentication and blockchain-based verification for a tamper-proof credential system.',
  },
  {
    id: 'impact',
    patterns: [/\b(impact|achievements?|accomplish\w*|results?|metrics|numbers|proud|highlights?)\b/],
    answer: () =>
      [
        'A few highlights:',
        '• Workforce Management rules across **~110 plants in 35+ countries** at P&G.',
        '• **45% faster** reward processing and **30%** more repeat engagement on SK-II.',
        '• **72%** better budgeting efficiency and **39–43%** lower project costs with the AI Punch List.',
        '• **74.2%** faster volunteer response times on KalingaLink, serving 9,852 volunteers.',
        '• **15–25%** more team labor efficiency from AI Brain automations.',
      ].join('\n'),
  },
  {
    id: 'resume',
    weight: 1.5,
    patterns: [/\b(resume|cv|curriculum)\b/],
    answer: () => `You can download Mark's résumé here: ${profile.resume}`,
  },
  {
    id: 'location',
    patterns: [/\b(where|located|based|location|lives?|country|city|manila|philippines|time ?zone|remote|relocat\w*)\b/],
    answer: () =>
      `Mark is based in **${profile.location}** (GMT+8) and works independently with remote teams, having worked with companies in the US and Australia.`,
  },
  {
    id: 'contact',
    weight: 1.4,
    patterns: [
      /\b(contact|e-?mail|reach|hire|hiring|github|connect|get in touch|talk|available|availability|open to|freelance|opportunit\w*|work with|collaborat\w*|interview)\b/,
    ],
    answer: () =>
      [
        'The best way to reach Mark is by email:',
        `• Email: ${profile.email}`,
        `• GitHub: ${profile.github}`,
        'You can also use the contact form at the bottom of this page.',
      ].join('\n'),
  },
];

export function answerLocally(question: string): string {
  const q = question
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '');

  let best: Intent | null = null;
  let bestScore = 0;
  for (const intent of INTENTS) {
    const hits = intent.patterns.reduce((n, re) => n + (re.test(q) ? 1 : 0), 0);
    const score = hits * (intent.weight ?? 1);
    if (score > bestScore) {
      best = intent;
      bestScore = score;
    }
  }
  return best ? best.answer() : FALLBACK;
}
