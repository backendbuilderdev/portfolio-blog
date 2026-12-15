/**
 * Single source of truth for site and author context.
 * Edit this file to update name, bio, experience, projects, links, and base URL across the portfolio.
 */

export const site = {
  name: 'Sandeep Pal',
  shortName: 'Sandeep Pal',
  description:
    'Senior Backend & Distributed Systems Engineer with 5+ years of experience architecting high-throughput trading infrastructure, event-driven pipelines, and low-latency microservices in Rust and Python.',
  baseUrl:
    process.env.NEXT_PUBLIC_SITE_URL ?? 'https://backendbuilder.dev',
}

export const author = {
  name: 'Sandeep Pal',
  tagline: 'Senior Backend & Distributed Systems Engineer · Rust · Python',
  bio: `Senior Backend & Distributed Systems Engineer with 5+ years of experience architecting high-throughput trading infrastructure, event-driven pipelines, and low-latency microservices in Rust and Python. Proven track record building production async Rust services (Tokio, Axum, rdkafka, SQLx) and concurrent gRPC engines supporting 100K+ daily active traders across global financial platforms.`,
  /** Short intro (first paragraph on home). */
  intro: `I'm a Senior Backend & Distributed Systems Engineer with 5+ years of experience architecting high-throughput trading infrastructure, event-driven pipelines, and low-latency microservices in Rust and Python.`,
  /** "My life's work" paragraph (second paragraph on home). */
  lifeWork: `I build production async Rust services (Tokio, Axum, rdkafka, SQLx) and concurrent gRPC engines supporting 100K+ daily active traders across global financial platforms—from real-time risk evaluation and multi-broker integrations to fault-tolerant payment orchestration.`,
  /** Closing line (after "Some of my favorite writing"). */
  closing: `You can read my writing or code, or follow me online. Reach out if you're building something or want to geek out over distributed systems, Rust, and APIs.`,
  /** Email for "Reach out" link (mailto). */
  email: 'hello@sandeeppal.com',
}

export const social = {
  github: 'https://github.com/backendbuilderdev',
  linkedin: 'https://www.linkedin.com/in/backendbuilder/',
  twitter: 'https://x.com/backend_builder',
  medium: "https://medium.com/@backendbuilder",
}

export const experience = [
  {
    company: 'Codesis',
    role: 'Senior Software Engineer',
    location: 'Mumbai, MH (Remote)',
    period: 'Mar 2024 – Present',
    highlights: [
      'Architected two production Rust services (Tokio, Axum, Serde, rdkafka, SQLx) consuming real-time trading WebSocket streams and partitioning order, account, and user state updates into Kafka topics for 20,000+ daily active users.',
      'Engineered a low-latency concurrent gRPC service in Go and Rust to evaluate real-time 1% balance-to-equity drawdown thresholds with deterministic breach enforcement.',
      'Scaled multi-broker integration layers for 7+ trading engines (MT5, cTrader, DXTrade, Match-Trade, TradeLocker) supporting 200,000+ registered users and 100,000+ daily active traders.',
      'Built fault-tolerant FastAPI and Django microservices with PostgreSQL, Redis, and Celery, integrating 10+ fiat and crypto payment gateways (Stripe, Coinbase, CoinPayments, Rapyd, Rise) with idempotent webhooks.',
      'Containerized services with Docker and Nginx, automated API docs via MkDocs Material CI/CD pipelines, and mentored 4 junior engineers.',
    ],
  },
  {
    company: 'Scoodel',
    role: 'Senior Software Engineer',
    location: 'Udaipur, RJ (Remote)',
    period: 'Jan 2023 – Mar 2024',
    highlights: [
      'Built a high-concurrency live delivery-tracking engine using WebSockets, Django Channels, and Redis pub/sub to stream real-time fleet coordinates and order state transitions.',
      'Integrated Google Maps, MapMyIndia, and OpenStreetMap APIs alongside multi-tier Redis caching and SQL tuning, cutting P95 API response latency by over 30%.',
      'Decomposed a monolithic backend into decoupled domain services and implemented stateless JWT and Firebase authentication across web and mobile clients.',
    ],
  },
  {
    company: 'I-Tech',
    role: 'Python Developer',
    location: 'Bikaner, RJ',
    period: 'Sep 2022 – Dec 2022',
    highlights: [
      'Developed a schema-isolated multi-tenant logistics and education SaaS platform using Django, Django-Tenants, and PostgreSQL, alongside Dockerized Nginx deployments.',
    ],
  },
]

export const projects = [
  {
    name: 'Low-Latency WebSocket Market-Data Relay & Order-Book Parser (Rust)',
    description:
      'Built an async Rust relay using Tokio, tokio-tungstenite, and zero-copy Serde deserialization to ingest tick-level exchange feeds, maintain an in-memory L2 order book, and broadcast normalized deltas over local gRPC/WebSocket streams.',
  },
  {
    name: 'Async Multi-Role CRM Backend (Rust)',
    description:
      'Developing a modular REST API in Rust (Axum, SQLx, PostgreSQL, JWT) featuring role-based access control (RBAC), connection pooling, and structured compile-time checked SQL queries.',
  },
  {
    name: 'Talk to Docs & Tippani AI',
    description:
      'Built a retrieval-augmented PDF query web app and an OpenAI-powered VS Code extension for automated Git commit generation.',
  },
  {
    name: 'Self-Hosted Network DNS Resolver',
    description:
      'Deployed a local Pi-hole DNS sinkhole to filter network-wide ads, telemetry trackers, and malicious domains.',
  },
]

export const skills = [
  {
    category: 'Languages',
    items: 'Rust, Go (Golang), Python, C++, SQL',
  },
  {
    category: 'Rust & Systems',
    items:
      'Tokio, Axum, Tonic (gRPC), Serde, SQLx, rdkafka, WebSockets, Async Concurrency, Lock-Free Patterns',
  },
  {
    category: 'Distributed Systems & Data',
    items:
      'Apache Kafka, gRPC, Redis, PostgreSQL, Multi-Tenant Architectures, Event-Driven Microservices',
  },
  {
    category: 'Backend, Cloud & DevOps',
    items:
      'FastAPI, Django, Docker, Nginx, AWS, Linux (systemd), CI/CD, Trading APIs (MT5, cTrader, DXTrade, Match-Trade, TradeLocker)',
  },
]

export const education = [
  {
    institution: 'Government Engineering College',
    location: 'Bikaner, RJ',
    degree: 'Bachelor of Computer Application (BCA); GPA: 3.66 (9.15/10.0)',
    period: 'Aug 2016 – Jul 2019',
  },
  {
    institution: 'Maharaja Ganga Singh University',
    location: 'Bikaner, RJ',
    degree: 'Graduate Coursework in Computer Science',
    period: 'Aug 2020 – Dec 2021',
  },
]

/** Medium RSS feed username (feed URL: https://medium.com/feed/@mediumUsername) */
export const mediumUsername = 'backendbuilder'

/** LinkedIn articles: add manually when you publish (no API). */
export const linkedInArticles: Array<{
  title: string
  url: string
  publishedAt?: string
}> = []

export const nav = [
  { href: '/', name: 'home' },
  { href: '/blog', name: 'writing' },
]
