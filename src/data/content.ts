export const profile = {
  name: "Hamza Mahmood",
  title: "AI Engineer",
  seniorTitle: "Senior AI Engineer",
  location: "Islamabad, Pakistan",
  email: "mahmoodhamza1261@gmail.com",
  phone: "+92 334 9515497",
  linkedin: "https://www.linkedin.com/in/hamza-mahmood-47779b1b1/",
  github: "https://github.com/mahmoodhamza1261",
  tagline:
    "Building production AI systems — multi-agent platforms, RAG pipelines, and computer vision at enterprise scale.",
  summary:
    "Results-driven AI Engineer with 3+ years of experience designing and deploying scalable AI systems across machine learning, computer vision, and large language models. Proven track record building multi-agent systems, real-time RAG pipelines, and intelligent automation that translate into measurable business outcomes — from 70% latency reductions to 10,000+ daily production queries.",
};

export const stats = [
  { label: "Years of experience", value: "3+" },
  { label: "Enterprise clients served", value: "100+" },
  { label: "Daily production queries", value: "10K+" },
  { label: "Indexed document chunks", value: "500K+" },
];

export const experience = [
  {
    company: "Mwan",
    role: "AI Engineer",
    location: "Islamabad, Pakistan",
    period: "May 2025 — Apr 2026",
    highlights: [
      "Architected and deployed production-grade multi-agent AI systems on the Eliza OS framework, engineering 5 persona-driven agents per client — including a Devil's Advocate and Inquisitive Analyst — grounded in company-specific RAG pipelines, handling 1,000+ autonomous interactions per workflow cycle with a 40% increase in engagement efficiency.",
      "Designed and delivered a multi-tenant RAG chatbot platform serving 100+ enterprise clients with strict tenant-level data isolation, using Weaviate with namespace-scoped semantic search and OpenAI embeddings. Built an async ingestion pipeline via RabbitMQ, cutting upload-to-searchable latency by 70% and supporting 10,000+ daily queries with sub-second response times and zero cross-tenant leakage.",
      "Engineered domain-restricted RAG pipelines with hybrid search, reranking, and context-window optimization to eliminate hallucinations in high-stakes enterprise Q&A, and designed LLM-based agentic workflows that automated complex multi-step operations.",
      "Contributed to a real-time AI interview system combining speech-to-text, LLM-driven dynamic question generation, and response evaluation for end-to-end automated interviewing with live feedback.",
      "Led an AI sub-team of 3 engineers, owning technical roadmap, code reviews, and architectural decisions across concurrent projects — improving team delivery efficiency by 25%.",
    ],
  },
  {
    company: "Vision X",
    role: "AI Engineer",
    location: "Islamabad, Pakistan",
    period: "Dec 2024 — Apr 2025",
    highlights: [
      "Worked on real-time, large-scale computer vision and NLP pipelines using YOLOv11x, RT-DETR, PaddleOCR, Google Vision Transformer, and SpaCy NER across multiple production deployments.",
      "Retail Product Detection System: custom-trained YOLOv11x on 1M+ images across 250+ product classes, optimizing anchor boxes, IoU thresholds, NMS, and augmentation to maximize mAP. Applied PaddleOCR (92% accuracy) and a fine-tuned SpaCy NER model to extract structured attributes (brand, quantity, expiry, category).",
      "Digital Library Digitization System: fine-tuned YOLOv11x for book spine detection on densely packed shelves, applied PaddleOCR on rotated spine text, and a custom SpaCy NER schema to extract bibliographic metadata — with a spine-to-record mapping layer enabling a fully traceable, queryable digital catalog.",
    ],
  },
  {
    company: "Devnex",
    role: "AI Engineer",
    location: "Islamabad, Pakistan",
    period: "Jun 2024 — Present",
    highlights: [
      "Designed predictive modeling pipelines on large-scale datasets using XGBoost, Random Forest, and LightGBM alongside deep learning architectures, benchmarking across F1, AUC-ROC, precision-recall, and RMSE.",
      "Architected scalable preprocessing and big-data pipelines (PyTorch, TensorFlow, Scikit-learn) handling missing values, class imbalance (SMOTE), feature scaling, and dimensionality reduction.",
      "Developed end-to-end OCR + NLP pipelines turning unstructured input into clean, analytics-ready datasets, deployed across multiple client-facing production environments.",
      "Delivered concurrent client AI solutions under tight deadlines across the full lifecycle — prototyping, PoC validation, QA, and production deployment.",
    ],
  },
];

export const projects = [
  {
    title: "Eliza OS — Agentic AI + RAG + Plugins",
    subtitle: "Multi-agent autonomous social platform engine",
    description:
      "Production-grade multi-agent AI system enabling fully autonomous interaction across company forums and Twitter. Designed 5 distinct AI personas per company — including a Devil's Advocate that critically challenges discussions using company-specific data, and an Inquisitive Analyst that generates incisive questions from forum activity. Custom Forum and Twitter plugins with RAG-grounded persona behavior handle 1,000+ autonomous interactions per cycle with a 40% lift in engagement efficiency.",
    tags: ["Multi-Agent Systems", "RAG", "Eliza OS", "LLMs", "Plugin Architecture"],
    link: "https://agoracom.com/",
  },
  {
    title: "Hetal Retail AI — Product Detection & Classification",
    subtitle: "Computer vision + OCR + NER pipeline at retail scale",
    description:
      "End-to-end CV and NLP inference pipeline built around a custom-trained YOLOv11x model achieving 94% detection accuracy across 1,000+ SKUs. Tuned anchor boxes, IoU thresholds, NMS, and augmentation strategies to maximize mAP across lighting and resolution variance. Integrated PaddleOCR (92% accuracy) for product-region text extraction, feeding a fine-tuned SpaCy NER model that structures brand, quantity, expiry, and category data at scale.",
    tags: ["YOLOv11x", "Computer Vision", "PaddleOCR", "SpaCy NER", "Object Detection"],
    link: "https://www.hetalretail.com/",
  },
  {
    title: "Utter Chatbot — Multi-Tenant RAG Platform",
    subtitle: "Enterprise RAG infrastructure for 100+ clients",
    description:
      "Production multi-tenant RAG chatbot platform serving 100+ enterprise clients with strict tenant-level data isolation across 500,000+ indexed document chunks. Built an asynchronous document ingestion pipeline with RabbitMQ, cutting upload-to-searchable latency by 70% via decoupled embedding generation. Namespace-isolated semantic search delivers sub-second responses across 10,000+ daily queries with zero cross-tenant leakage and horizontally scalable consumers.",
    tags: ["RAG", "Weaviate", "RabbitMQ", "OpenAI Embeddings", "Multi-Tenancy"],
    link: "https://utterchat.ai/",
  },
];

export const publications = [
  {
    title: "Agentic AI: A Survey of Architectures, Memory, Planning, and Real-World Applications",
    type: "Preprint / Survey Paper",
    venue: "Zenodo",
    date: "July 2026",
    doi: "10.5281/zenodo.21237699",
    link: "https://doi.org/10.5281/zenodo.21237699",
    description:
      "A comprehensive survey tracing the shift from single-purpose models to autonomous, tool-using agents — covering agent architectures, memory systems, and planning strategies (ReAct, chain-of-thought, reflective loops) alongside deployment patterns in software engineering, healthcare, and scientific research. Synthesizes recurring failure modes observed in production agentic systems — hallucination under long-horizon tasks, security exposure from unconstrained tool access, and the operational cost of scaling multi-agent coordination — and outlines open problems for teams shipping agents in production.",
    tags: [
      "Agentic AI",
      "Large Language Models",
      "ReAct",
      "Retrieval-Augmented Generation",
      "Multi-Agent Systems",
      "Chain-of-Thought Reasoning",
    ],
  },
];

export const skills = [
  {
    category: "AI / ML & LLMs",
    items: [
      "Machine Learning",
      "Deep Learning",
      "Large Language Models (LLMs)",
      "Prompt Engineering",
      "Retrieval-Augmented Generation (RAG)",
      "Multi-Agent Systems",
      "Agentic Workflow Automation",
      "Model Training & Fine-Tuning",
      "Hyperparameter Optimization",
      "Model Evaluation & Benchmarking",
      "Transfer Learning",
      "RLHF",
    ],
  },
  {
    category: "Computer Vision & NLP",
    items: [
      "YOLOv11x",
      "RT-DETR",
      "Object Detection & Localization",
      "Bounding Box Regression",
      "Image Segmentation",
      "OCR (PaddleOCR, Google Vision)",
      "Vision Transformers (ViT)",
      "Named Entity Recognition (NER)",
      "Text Classification",
      "Information Extraction",
      "Semantic Similarity",
      "Embedding Models",
      "spaCy",
      "NLTK",
    ],
  },
  {
    category: "AI Infrastructure",
    items: [
      "Vector Databases (Weaviate, ChromaDB, Pinecone)",
      "Semantic Search & Hybrid Retrieval",
      "Reranking Pipelines",
      "Embedding Generation (OpenAI, HuggingFace)",
      "Asynchronous AI Pipelines",
      "Message Queuing (RabbitMQ)",
    ],
  },
  {
    category: "Frameworks & Libraries",
    items: [
      "PyTorch",
      "TensorFlow",
      "Scikit-learn",
      "HuggingFace Transformers",
      "LangChain",
      "OpenAI API",
      "Eliza OS",
      "FastAPI",
    ],
  },
  {
    category: "MLOps & Delivery",
    items: [
      "Model Versioning & Experiment Tracking (MLflow, W&B)",
      "Model Deployment & Serving",
      "Performance Monitoring & Drift Detection",
      "CI/CD for ML Pipelines",
    ],
  },
];

export const certifications = [
  "AI Engineer Associate (Microsoft Azure)",
  "Advanced Machine Learning (NAVTACC)",
  "What is Data Science (Coursera)",
  "Introduction to Python (Coursera)",
  "Introduction to Data Modelling — PowerBI (SQLBI)",
];

export const education = {
  school: "Air University",
  degree: "Bachelor of Science in Computer Science (BSCS)",
};

export const achievements = [
  "Spotlight Award — recognized as one of the top 10 teams at the Entrepreneurship Gala organized by the Faculty of Computing & Artificial Intelligence, December 21, 2023.",
];
