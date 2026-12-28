export const services = [
  {
    slug: 'custom-ai',
    title: 'Custom AI & LLM Applications',
    description:
      'Build tailored generative AI systems that understand your industry terminology, internal business logic, and proprietary customer documentation.',
    icon: 'layers',
    bullets: [
      'Private Retrieval-Augmented Generation (RAG)',
      'Custom fine-tuning on open models (Llama, Mistral)',
      'Strict JSON schema enforcement and zero-hallucination guardrails',
    ],
  },
  {
    slug: 'autonomous-agents',
    title: 'Autonomous Workflow Agents',
    description:
      'Connect AI models directly to your internal software tools, SQL databases, and ticketing platforms to safely automate repetitive back-office operations.',
    icon: 'cpu',
    bullets: [
      'Customer support resolution and triage automation',
      'ERP and financial record reconciliation',
      'Audited human-in-the-loop approval gates',
    ],
  },
  {
    slug: 'data-engineering',
    title: 'Data Engineering & Infrastructure',
    description:
      'High-performance vector search clusters, data ingestion pipelines, and inference hosting engineered for maximum throughput and predictable costs.',
    icon: 'database',
    bullets: [
      'Vector database design (Pinecone, Qdrant, pgvector)',
      'Inference server deployment (vLLM, TensorRT-LLM)',
      'GPU cost optimization and latency reduction',
    ],
  },
  {
    slug: 'technical-advisory',
    title: 'Technical AI Advisory & Audits',
    description:
      'Unbiased architectural reviews and strategic guidance. We help executive teams separate genuine AI capability from marketing hype.',
    icon: 'shield',
    bullets: [
      'Technical feasibility and architectural roadmaps',
      'Data privacy, SOC 2, and security audits',
      'Internal engineering team enablement and best practices',
    ],
  },
];

export const workflows = {
  rag: {
    name: 'Knowledge Retrieval (RAG)',
    steps: [
      {
        title: 'Private Document & Data Ingestion',
        desc: 'Proprietary PDFs, databases, and operational logs are parsed, embedded, and indexed with zero external data exposure.',
      },
      {
        title: 'Hybrid Vector & Keyword Search',
        desc: 'Combines semantic vector embeddings with dense BM25 indexing for sub-50ms factual retrieval without hallucinations.',
      },
      {
        title: 'Strict Schema Validation & API Output',
        desc: 'Responses are enforced with deterministic type-safe JSON schemas before triggering downstream business tools.',
      },
    ],
  },
  agent: {
    name: 'Autonomous Workflow Agent',
    steps: [
      {
        title: 'Trigger Event & Intent Classification',
        desc: 'Webhook or customer inquiry received from Zendesk/Stripe. Classifies intent and determines required internal tools.',
      },
      {
        title: 'Tool Execution & Database Operations',
        desc: 'Agent executes read/write SQL queries, applies credit adjustments, or updates CRM records via audited API calls.',
      },
      {
        title: 'Cryptographic Audit Trail & Notification',
        desc: 'Actions are verified against enterprise compliance limits and logged to an immutable audit ledger for human review.',
      },
    ],
  },
  pipeline: {
    name: 'Secure Data Pipeline',
    steps: [
      {
        title: 'Continuous ETL & Data Normalization',
        desc: 'Streaming events from Kafka or Postgres are cleaned, anonymized (PII scrubbed), and formatted for model consumption.',
      },
      {
        title: 'Dedicated Vector & Feature Store Sync',
        desc: 'Embeddings are updated in real-time within your private cluster (Qdrant / pgvector) with zero downtime.',
      },
      {
        title: 'High-Throughput Low-Latency Serving',
        desc: 'Served via vLLM inference instances running inside your AWS or GCP VPC with auto-scaling GPU nodes.',
      },
    ],
  },
};

export const processSteps = [
  {
    phase: 'PHASE 01',
    title: 'Discovery & Feasibility',
    desc: 'We review your existing codebase, data sources, and business bottlenecks to define clear technical metrics and architectural scope.',
  },
  {
    phase: 'PHASE 02',
    title: 'Working Prototype',
    desc: 'Within 2 to 3 weeks, we deliver a working proof of concept deployed to an isolated staging environment tested against real client data.',
  },
  {
    phase: 'PHASE 03',
    title: 'Production Hardening',
    desc: 'We implement strict guardrails, latency caching, security boundaries, error fallbacks, and telemetry dashboards.',
  },
  {
    phase: 'PHASE 04',
    title: 'Handoff & Support',
    desc: 'Complete source code transfer, infrastructure-as-code documentation, and ongoing maintenance or team training.',
  },
];

export const metrics = [
  { value: '100%', label: 'Private deployment inside your own AWS, GCP, or on-premise VPC.' },
  { value: '3–6 Wks', label: 'Typical timeline from architecture review to working production deployment.' },
  { value: 'Zero', label: 'Vendor lock-in. Full ownership of code, model weights, and data pipelines.' },
  { value: 'Senior', label: 'Direct partnership with experienced AI, data, and systems engineers.' },
];

export const domains = [
  { domain: 'mnmtechinc.com', purpose: 'Primary Corporate & Enterprise Website', status: 'Active (Owned)', statusType: 'primary', rule: 'Direct DNS A Record' },
  { domain: 'mnmtech.ai', purpose: 'AI Platform & Developer Inference Gateway', status: 'Available to Add', statusType: 'available', rule: 'High-value .AI brand extension for models & API' },
  { domain: 'mnmtech.io', purpose: 'Developer Documentation & Tools Portal', status: 'Available to Add', statusType: 'available', rule: 'CNAME to docs portal or 301 alias' },
  { domain: 'mnmtech.inc', purpose: 'Corporate Identity (Premium TLD)', status: 'Available ($1k+/yr)', statusType: 'redirect', rule: 'Optional enterprise registry tier' },
];
