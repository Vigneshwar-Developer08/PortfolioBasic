import roomifyImg from './assets/roomify.png';
import agentsImg from './assets/mult-agent.png';

// portfolioData.js — Centralized source of truth for developer details, projects, skills, and history.
// Empty optional URLs (e.g. linkedin, twitter, githubUrl, liveUrl) automatically hide their UI links.

export const portfolioData = {
  developer: {
    firstName: import.meta.env.VITE_FIRST_NAME || 'Vigneshwar',
    lastName: import.meta.env.VITE_LAST_NAME || 'M',
    fullName: import.meta.env.VITE_FULL_NAME || 'Vigneshwar M',
    role: 'Full Stack Developer',
    email: import.meta.env.VITE_EMAIL || 'vignesh10804@gmail.com',
    contactLocation: 'TamilNadu, India',
    availabilityNote: 'Open to software development roles and collaborative builds.',
    education: {
      degree: 'B.E. Computer Science',
      school: 'Anna University',
      period: '2022 - 2026',
      gpa: '8.26/10',
      courses: ['MERN Stack', 'Gen AI', 'Ollama', 'Claude Code', 'MongoDB'],
    },
    socials: {
      github: import.meta.env.VITE_GITHUB_URL || 'https://github.com/Vignesh-Developer08',
      // Add verified profile URLs here when available; empty values stay hidden.
      linkedin: import.meta.env.VITE_LINKEDIN_URL || '',
      twitter: '',
    },
    cvFilename: 'VIGNESHWAR_CV.pdf',
  },
  meta: {
    siteTitle: 'Vigneshwar M',
    heroHeadline: 'Building ideas into meaningful digital experiences.',
    siteDescription:
      'I build web applications focused on clear interfaces, reliable backend APIs, and maintainable architecture across modern frontend and server technologies.',
    aboutLead:
      'I am a Full Stack Developer focused on creating dependable, readable, and user-centered web applications.',
    aboutText:
      'I enjoy breaking down complex problems into calm, maintainable systems—from clean component hierarchies and responsive layouts on the frontend to structured APIs, authentication, and data layers on the backend. I value steady iteration, clear technical decisions, and software that works reliably in everyday use.',
  },
  areasOfInterest: [
    {
      id: 'web-apps',
      title: 'Web Application Development',
      description: 'End-to-end interfaces and workflows engineered for clarity and reliability.',
      icon: 'layout',
    },
    {
      id: 'apis',
      title: 'Backend APIs & Data Layers',
      description: 'Structured REST routes, authentication middleware, and predictable query design.',
      icon: 'server',
    },
    {
      id: 'ui-systems',
      title: 'Design Systems & UI Craft',
      description: 'Consistent typography, restrained motion, accessible controls, and responsive layouts.',
      icon: 'layers',
    },
    {
      id: 'ai-tooling',
      title: 'AI-Assisted Developer Tools',
      description: 'Exploring collaborative multi-agent workflows and local model integrations.',
      icon: 'terminal',
    },
  ],
  // Unsupported / contradictory experience statistics intentionally removed.
  stats: [],
  skills: {
    categories: [
      {
        id: 'frontend',
        title: 'Frontend Systems',
        summary: 'Component-driven interfaces, type safety, and responsive layout architecture.',
        skills: [
          {
            name: 'React',
            desc: 'Building reusable UI patterns, structured state management, and responsive layouts across device sizes.',
          },
          {
            name: 'Next.js',
            desc: 'Developing fast, structured web applications with modern routing and rendering patterns.',
          },
          {
            name: 'TailwindCSS',
            desc: 'Using utility-first tokens to maintain consistent spacing, typography, and component styles.',
          },
          {
            name: 'TypeScript',
            desc: 'Adding strict typing across components, API contracts, and shared modules for safer refactoring.',
          },
        ],
      },
      {
        id: 'backend',
        title: 'Backend Systems',
        summary: 'API architecture, middleware hygiene, and database modeling.',
        skills: [
          {
            name: 'Node.js',
            desc: 'Writing maintainable server-side services with clear boundaries and async flow control.',
          },
          {
            name: 'Express',
            desc: 'Authoring lightweight HTTP routes and middleware for validation, auth, and error handling.',
          },
          {
            name: 'MongoDB',
            desc: 'Working with schema design, indexing, and aggregation pipelines for document-backed apps.',
          },
          {
            name: 'REST / APIs',
            desc: 'Designing predictable client-server contracts and structured JSON endpoints.',
          },
        ],
      },
      {
        id: 'deployment',
        title: 'Deployment & Hosting',
        summary: 'Shipping and maintaining frontend and backend environments.',
        skills: [
          {
            name: 'Netlify',
            desc: 'Deploying frontend builds with continuous delivery workflows and clean redirect rules.',
          },
          {
            name: 'Vercel',
            desc: 'Hosting modern React and Next.js applications with preview deployments.',
          },
          {
            name: 'Render',
            desc: 'Running backend services and full-stack deployments with straightforward release management.',
          },
        ],
      },
    ],
  },
  // Three verified real projects preserved from the existing portfolio.
  projects: [
    {
      id: 'mern',
      title: 'MERN E-Commerce',
      category: 'E-Commerce · Full Stack Web App',
      filterGroup: 'Full Stack',
      status: 'Project preview',
      featured: true,
      description:
        'A full-scale marketplace with live inventory syncing, flexible user states, and secure Stripe payment flows. Includes layered cart management, order tracking, and responsive merchandising dashboards engineered for high throughput and rapid UI feedback.',
      image: '',
      imageAlt: 'MERN E-Commerce interface placeholder illustration',
      tags: ['Next.js', 'Redux', 'Netlify'],
      highlights: [
        'Layered cart state management and flexible user flows',
        'Stripe payment intent integration for checkout handling',
        'Live inventory syncing and order tracking views',
        'Responsive merchandising dashboards',
      ],
      approach:
        'Separates client cart state via Redux from server-side Stripe session initialization so payment credentials remain isolated on the backend.',
      githubUrl: '',
      liveUrl: '',
      codeSnippet: `// Stripe Route Payment Proxy
import express from 'express';
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
const paymentRouter = express.Router();

paymentRouter.post('/charge', async (req, res) => {
  const { amount, currency } = req.body;
  try {
    const paymentIntent = await stripe.paymentIntents.create({
      amount,
      currency,
      metadata: { integration: 'ecommerce_checkout' },
    });
    res.json({ clientSecret: paymentIntent.client_secret });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});`,
    },
    {
      id: 'agents',
      title: 'Multi-agent Coding Assistant',
      category: 'AI Tooling · Backend & WebSockets',
      filterGroup: 'AI & Agents',
      status: 'Screenshot available',
      featured: false,
      description:
        'Collaborative AI agent clusters that communicate over stateful WebSockets, analyze developer intent, and draft/test Express/Node logic in real time. Designed with resilient channel recovery, custom scoring, and modular integration points for iterative workflow automation.',
      image: agentsImg,
      imageAlt: 'Multi-agent Coding Assistant application screenshot',
      tags: ['Google API', 'Node.js', 'Ollama'],
      highlights: [
        'Multi-agent collaboration over stateful WebSocket channels',
        'Integrates Google API and local Ollama model workflows',
        'Drafts and evaluates Express / Node.js code changes in real time',
        'Resilient channel recovery and modular task scoring hooks',
      ],
      approach:
        'Coordinates specialized agents behind a Node.js WebSocket layer so each proposal can be broadcast, scored, and reviewed step by step.',
      githubUrl: '',
      liveUrl: '',
      codeSnippet: `// WebSocket Agent Stream Channel
import { Server } from 'socket.io';

export function setupAgentSyncChannels(httpServer) {
  const io = new Server(httpServer, { cors: { origin: '*' } });

  io.on('connection', (socket) => {
    socket.on('agent:propose_diff', (proposal) => {
      // Run agent scoring logic before broadcast
      socket.broadcast.emit('agent:review_diff', {
        id: proposal.id,
        diff: proposal.diff,
        status: 'pending_eval',
      });
    });
  });
}`,
    },
    {
      id: 'roomify',
      title: 'Roomify',
      category: 'Spatial Utility · Web Application',
      filterGroup: 'Web App',
      status: 'Screenshot available',
      featured: false,
      description:
        'A room dimension utility that visualizes 2D floor plans and 3D maps with precision. Built for intuitive navigation, spatial filtering, and seamless layout previews across desktop and mobile.',
      image: roomifyImg,
      imageAlt: 'Roomify floor plan and 3D visualization application screenshot',
      tags: ['React.js', 'Express', 'Puter.js'],
      highlights: [
        'Visualizes 2D floor plans alongside 3D spatial previews',
        'Intuitive navigation and spatial filtering utilities',
        'Backed by Express endpoints and Puter.js integration',
        'Responsive viewing experience on desktop and mobile',
      ],
      approach:
        'Pairs a responsive React.js interface with Express coordinate filtering routes and Puter.js services for smooth layout previews.',
      githubUrl: '',
      liveUrl: '',
      codeSnippet: `// 2D filter proxy coordinates calculation
import express from 'express';
const router = express.Router();

router.get('/explore', async (req, res) => {
  const { nw_lat, nw_lng, se_lat, se_lng } = req.query;
  const matchFilter = {
    location: {
      $geoWithin: {
        $box: [
          [parseFloat(nw_lng), parseFloat(nw_lat)],
          [parseFloat(se_lng), parseFloat(se_lat)],
        ],
      },
    },
  };
  res.json({ filter: 'geolocation_matched', query: matchFilter });
});`,
    },
  ],
  experiences: [
    {
      id: 'fullstack-learning',
      role: 'Full Stack Developer',
      company: 'Self-Directed Learning (YouTube & Projects)',
      period: '2026 - Present',
      type: 'Practice',
      description: 'Building modular full-stack web applications and strengthening backend and frontend engineering fundamentals.',
      techUsed: ['React', 'Next.js', 'Express', 'Tailwind CSS', 'PostgreSQL', 'REST APIs', 'Docker'],
    },
    {
      id: 'inetz-intern',
      role: 'Frontend Intern',
      company: 'inetz technology',
      period: '2025 - 2026',
      type: 'Internship',
      description: 'Assisted in refining stateful telemetry streams, optimized JWT authorization middleware, and built testing hooks.',
      techUsed: ['Node.js', 'Express', 'JWT', 'MongoDB', 'Docker', 'Git'],
    },
  ],
  education: [
    {
      id: 'anna-university',
      degree: 'B.E. Computer Science',
      institution: 'Anna University',
      period: '2022 - 2026',
      gpa: '8.26 / 10',
      description: 'Focused on core computer science foundations including data structures, distributed systems, computer networks, algorithms, and relational databases.',
      coursework: ['Data Structures', 'Distributed Systems', 'Computer Networks', 'Algorithms', 'Relational DBs'],
    },
  ],
};
