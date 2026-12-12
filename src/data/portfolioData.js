export const profile = {
  name: 'Adiel Emilson',
  user: 'adiel',
  host: 'ufpb-ai-lab',
  tagline: 'Designing intelligent models and high-performance data systems.',
  role: 'AI & Data Systems Researcher @ UFPB',
  location: 'João Pessoa, Brazil (UTC-3)',
  education: 'B.S. in Data Science & Artificial Intelligence — UFPB',
  status: 'Available for R&D and Software Engineering',
  photo: 'images/profile.webp',
  careerStart: '2025-06-01',
  affiliations: ['UFPB', 'TAIL', 'Cortechx League', 'LASER Lab'],
  focusAreas: [
    'Machine Learning & Audio DSP',
    'Combinatorial Optimization',
    'C++/Python Systems',
  ],
  bio: [
    'I research and engineer machine learning architectures, combinatorial optimization solvers, and high-performance data systems at the Federal University of Paraíba (UFPB).',
    'My work bridges applied ML models and low-level execution—combining PyTorch neural networks, semantic embeddings, LightGBM tabular pipelines, and C++17 computational kernels via pybind11.',
  ],
};

export const socials = [
  {
    id: 'github',
    label: 'GitHub',
    url: 'https://github.com/adiells',
    handle: 'github.com/adiells',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    url: 'https://linkedin.com/in/adielemilson',
    handle: 'linkedin.com/in/adielemilson',
  },
  {
    id: 'email',
    label: 'Email',
    url: 'mailto:adielenilson@gmail.com',
    handle: 'adielenilson@gmail.com',
  },
];

export const system = {
  os: 'R&D Systems Environment',
  host: 'Portfolio Architecture v3.0',
  shell: 'Command Palette (⌘K)',
  de: 'Precision Engineering UI',
  wm: 'React 19 + Vite 7',
  theme: 'Dark Mineral / Light Industrial',
  font: 'Space Grotesk · Plus Jakarta Sans · JetBrains Mono',
  editor: 'PyTorch · C++17 · Python 3.12',
  cpu: 'Data Science & AI @ UFPB',
  gpu: 'PyTorch · LightGBM · Optimization · C++17',
  memory: 'C++17 / pybind11 / Python Runtime',
  locale: 'João Pessoa, Brazil (UTC-3)',
};

export const skills = [
  {
    layer: '01',
    icon: 'Brain',
    slug: 'ml-and-ai',
    title: 'Machine Learning & AI',
    subtitle: 'Deep Learning · Statistical Modeling · Representations',
    description:
      'End-to-end training and inference pipelines spanning deep neural networks, supervised and ensemble learning, representation learning, and signal processing.',
    items: [
      'Supervised & Ensemble Learning',
      'Deep Learning & Neural Networks',
      'Representation Learning & Embeddings',
      'PyTorch & Scikit-learn',
      'Model Evaluation & Validation',
      'Audio Signal Processing (DSP)',
    ],
  },
  {
    layer: '02',
    icon: 'Cpu',
    slug: 'optimization-cpp-systems',
    title: 'Optimization & C++ Systems',
    subtitle: 'Metaheuristics · Evolutionary Search · Native Execution',
    description:
      'Low-latency native computation, Python/C++ interoperability, and metaheuristic solvers engineered for combinatorial and evolutionary optimization.',
    items: [
      'C++17 & pybind11',
      'Combinatorial Optimization',
      'Metaheuristics & Local Search',
      'Evolutionary Computation',
      'Algorithms & Data Structures',
      'Complexity Analysis & Benchmarking',
    ],
  },
  {
    layer: '03',
    icon: 'ChartLineUp',
    slug: 'data-engineering-backend',
    title: 'Data Engineering & Backend Systems',
    subtitle: 'Analytical Pipelines · Storage · Model Serving',
    description:
      'Structured data ingestion, feature engineering, columnar analytics, and production APIs built for large-scale tabular and transactional workloads.',
    items: [
      'Python',
      'SQL & Analytical Engines',
      'Data Wrangling & Feature Engineering',
      'Columnar Storage & Pipelines',
      'REST APIs & Model Serving',
      'Docker & Linux',
    ],
  },
];

export const experiences = [
  {
    id: 'tail',
    title: 'TAIL',
    subtitle: 'Technology and Artificial Intelligence League',
    role: 'Trainee Researcher',
    date: 'June 2026 - Present',
    domain: 'Machine Learning & Applied AI Research',
    icon: 'Brain',
    description:
      'Research and evaluate machine learning architectures, semantic embeddings, hybrid recommendation pipelines, diversity re-ranking, and offline evaluation benchmarks within UFPB’s AI league.',
    image: 'images/tail.webp',
    tags: ['Machine Learning', 'Embeddings', 'Recommendation Systems', 'Applied Research'],
  },
  {
    id: 'cortechx',
    title: 'Cortechx League',
    subtitle: 'Data Systems & Applied Intelligence',
    role: 'Data Researcher',
    date: 'July 2025 - Present',
    domain: 'Data Engineering & Predictive Modeling',
    icon: 'Users',
    description:
      'Architect data engineering workflows, analytical pipelines with DuckDB/Parquet, and machine learning inference services for public and market intelligence datasets.',
    image: 'images/cortechx.webp',
    tags: ['Python', 'Data Engineering', 'LightGBM', 'FastAPI', 'DuckDB'],
  },
  {
    id: 'laser',
    title: 'LASER Lab',
    subtitle: 'Robotics Systems Engineering Lab',
    role: 'Member / Researcher',
    date: 'June 2025 - December 2025',
    domain: 'Robotics, Computer Vision & Embedded C++',
    icon: 'Cpu',
    description:
      'Implemented real-time computer vision detection with YOLO, autonomous robotic control algorithms, and embedded C++ modules over ROS.',
    image: 'images/laser.webp',
    tags: ['ROS', 'C++', 'Computer Vision', 'Robotics', 'YOLO', 'Embedded Systems'],
  },
];

const music2chartMetrics = [
  { label: 'Pipeline', value: 'Audio DSP → PyTorch → 3D' },
  { label: 'Export Formats', value: '.chart / .sng' },
  { label: 'Preview Engine', value: 'Real-Time 3D Highway' },
];

const music2chartNodes = [
  {
    id: 'm2c-input',
    stage: 'INPUT / INGESTION',
    title: 'Spectral Audio & STFT Pipeline',
    tech: 'Python · Audio DSP · Mel Spectrograms',
    detail:
      'Decodes raw audio streams and computes multi-resolution short-time Fourier transforms and onset strength envelopes for frame-accurate temporal alignment.',
  },
  {
    id: 'm2c-engine',
    stage: 'CORE ENGINE',
    title: 'PyTorch Beat & Onset Transcription Net',
    tech: 'PyTorch · Deep Neural Networks',
    detail:
      'Runs neural sequence inference to detect transient onsets, estimate tempo maps, and quantize polyphonic note patterns across difficulty tiers.',
  },
  {
    id: 'm2c-output',
    stage: 'OUTPUT / RUNTIME',
    title: 'Chart Serializer & 3D Highway Preview',
    tech: 'WebGL / 3D · .chart & .sng',
    detail:
      'Compiles quantized note events into rhythm-game packages (.chart / .sng) and streams synchronized telemetry to an interactive 3D highway visualizer.',
  },
];

const snakeMetrics = [
  { label: 'Optimization', value: 'Genetic Crossover & Mutation' },
  { label: 'Policy Network', value: 'Feedforward MLP' },
  { label: 'Simulation', value: 'Multi-Agent Pygame Loop' },
];

const snakeNodes = [
  {
    id: 'snake-input',
    stage: 'INPUT / INGESTION',
    title: 'Directional Raycast Sensor Array',
    tech: 'Python · Spatial Feature Extraction',
    detail:
      'Samples multi-axis distances to walls, body segments, and targets at every tick to form a normalized state vector for each autonomous agent.',
  },
  {
    id: 'snake-engine',
    stage: 'CORE ENGINE',
    title: 'MLP Policy & Genetic Evolution Loop',
    tech: 'Neural Networks · Elitism & Crossover',
    detail:
      'Evaluates population fitness across episodes, applying tournament selection, weight crossover, and Gaussian mutation to evolve higher-scoring policies.',
  },
  {
    id: 'snake-output',
    stage: 'OUTPUT / RUNTIME',
    title: 'Autonomous Navigation Telemetry',
    tech: 'Pygame · Real-Time Agent Visualizer',
    detail:
      'Executes deterministic argmax action selection per frame while rendering live generation statistics, survival curves, and trajectory overlays.',
  },
];

const recommenderMetrics = [
  { label: 'Core Kernel', value: 'C++17 via pybind11' },
  { label: 'Algorithm', value: 'User-Based Collaborative Filtering' },
  { label: 'Data Layer', value: 'Sparse Matrix Similarity' },
];

const recommenderNodes = [
  {
    id: 'rec-input',
    stage: 'INPUT / INGESTION',
    title: 'Transactional CSV Ingestion & Indexing',
    tech: 'Python · Structured Data Parsing',
    detail:
      'Parses raw customer purchase logs, normalizes entity identifiers, and builds contiguous index mappings for zero-copy transfer into native memory.',
  },
  {
    id: 'rec-engine',
    stage: 'CORE ENGINE',
    title: 'Native C++ Intersection & Similarity Kernel',
    tech: 'C++ · pybind11 · Matrix Algebra',
    detail:
      'Computes customer-product incidence, co-occurrence intersections, and pairwise cosine similarity matrices in compiled C++ exposed to Python via pybind11.',
  },
  {
    id: 'rec-output',
    stage: 'OUTPUT / RUNTIME',
    title: 'Top-K Unseen Product Ranker',
    tech: 'Python · Collaborative Scoring',
    detail:
      'Aggregates neighbor-weighted preference scores and filters historical purchases to emit deterministic top-k product recommendations per target user.',
  },
];

const rtvpMetrics = [
  { label: 'Metaheuristic', value: 'MS-VNS + 3-Shift VND' },
  { label: 'Core Runtime', value: 'C++17 (-O3)' },
  { label: 'Objective', value: 'Cyclic Fair Sequences' },
];

const rtvpNodes = [
  {
    id: 'rtvp-input',
    stage: 'INPUT / INGESTION',
    title: 'RTVP Instance & Demand Vector Parser',
    tech: 'C++17 · Sequence Parameters (D, n, d_i)',
    detail:
      'Parses problem instances defining total cyclic length D, symbol count n, and per-symbol demand d_i, initializing incremental variability tracking structures.',
  },
  {
    id: 'rtvp-engine',
    stage: 'CORE ENGINE',
    title: 'MS-VNS & Variable Neighborhood Descent',
    tech: 'C++17 · lotteryScheduling · VND · Perturbations',
    detail:
      'Builds weighted probabilistic initial solutions via lotteryScheduling, intensifies through three shift neighborhoods in VND, and escapes local optima with multi-level perturbations.',
  },
  {
    id: 'rtvp-output',
    stage: 'OUTPUT / RUNTIME',
    title: 'Fair Cyclic Sequence & Benchmark Runner',
    tech: 'C++17 · cat1..cat4 Benchmark Suite',
    detail:
      'Emits minimum-variability cyclic sequences and executes configurable multi-category time-bounded benchmarks with best, mean, and runtime telemetry.',
  },
];

const semearMetrics = [
  { label: 'Model', value: 'LightGBM + Encoders' },
  { label: 'Data Source', value: 'Receita Federal + PB' },
  { label: 'API Serving', value: 'FastAPI /predict' },
];

const semearNodes = [
  {
    id: 'semear-input',
    stage: 'INPUT / INGESTION',
    title: 'Receita Federal & Municipal Enrichment',
    tech: 'Python · Pandas · Hugging Face Datasets',
    detail:
      'Ingests public business registry records and Paraíba municipal GDP indicators, normalizing capital, company size, and economic activity features.',
  },
  {
    id: 'semear-engine',
    stage: 'CORE ENGINE',
    title: 'LightGBM Risk & Success Classifier',
    tech: 'LightGBM · Scikit-learn · Category Encoders',
    detail:
      'Applies RobustScaler, Ordinal, and Target/Rare encoding pipelines to train gradient-boosted trees predicting small-business survival and risk.',
  },
  {
    id: 'semear-output',
    stage: 'OUTPUT / RUNTIME',
    title: 'FastAPI Inference & Confidence Endpoint',
    tech: 'FastAPI · Pydantic · OpenAPI /predict',
    detail:
      'Serves low-latency JSON predictions with calibrated confidence scores via validated REST endpoints for market intelligence consumption.',
  },
];

export const projects = [
  {
    slug: 'rtvp-ms-vns',
    title: 'Fair Sequences — RTVP (MS-VNS)',
    category: 'COMBINATORIAL OPTIMIZATION & C++',
    domain: 'Metaheuristics & Scheduling Optimization',
    role: 'Algorithms & C++ Engineer',
    year: '2025',
    flagship: true,
    highlight: 'C++17 Multi-Start Variable Neighborhood Search (MS-VNS) solver generating fair cyclic sequences for the Response Time Variability Problem.',
    description:
      'Native C++17 metaheuristic solver for the Response Time Variability Problem (RTVP). Combines probabilistic lottery construction, 3-shift Variable Neighborhood Descent (VND), and multi-level perturbations to minimize cyclic spacing variability across benchmark categories.',
    tools: ['C++17', 'MS-VNS', 'VND', 'Metaheuristics', 'Combinatorial Optimization'],
    icon: 'Cpu',
    mediaType: 'video',
    media: 'videos/rtvp.webm',
    link: null,
    repo: 'https://github.com/Adiells/rtvp',
    metrics: rtvpMetrics,
    architectureNodes: rtvpNodes,
    architecture: {
      summary: 'Lottery Construction → 3-Shift VND Local Search → Multi-Level Perturbation → Fair Sequence',
      metrics: rtvpMetrics,
      nodes: rtvpNodes,
    },
  },
  {
    slug: 'music2chart',
    title: 'Music2Chart',
    category: 'AI & AUDIO DSP',
    domain: 'Deep Learning & Audio Signal Processing',
    role: 'Lead ML & Systems Engineer',
    year: '2026',
    flagship: false,
    highlight: 'End-to-end deep learning pipeline converting raw audio into playable rhythm game charts with a 3D web previewer.',
    description:
      'Deep learning system that transcribes raw audio tracks into playable Clone Hero and YARG rhythm game charts (.chart / .sng). Combines spectral audio DSP with PyTorch neural networks for beat tracking, onset detection, and note quantization, paired with a real-time 3D highway visualizer.',
    tools: ['PyTorch', 'Python', 'Audio DSP', 'Deep Learning', 'Neural Networks'],
    icon: 'Brain',
    mediaType: 'video',
    media: 'videos/music2chart.webm',
    link: 'https://music2chart.adiels.me/',
    repo: 'https://github.com/Adiells/music2chart',
    metrics: music2chartMetrics,
    architectureNodes: music2chartNodes,
    architecture: {
      summary: 'Spectral Audio DSP → PyTorch Onset & Beat Net → 3D Highway & .chart Serializer',
      metrics: music2chartMetrics,
      nodes: music2chartNodes,
    },
  },
  {
    slug: 'semear',
    title: 'SEMEAR — Market Intelligence',
    category: 'MACHINE LEARNING & DATA PIPELINES',
    domain: 'Tabular ML & Predictive Risk Modeling',
    role: 'ML & Backend Engineer',
    year: '2026',
    flagship: false,
    highlight: 'AI platform combining Receita Federal business data and LightGBM to predict risk and success for small businesses in Paraíba.',
    description:
      'Market intelligence platform that predicts business survival and risk for local companies in Paraíba using Receita Federal microdata, municipal GDP indicators, robust/target feature encoding, LightGBM classification, and a FastAPI inference service.',
    tools: ['Python', 'LightGBM', 'Scikit-learn', 'Category Encoders', 'FastAPI'],
    icon: 'ChartLineUp',
    mediaType: 'video',
    media: 'videos/semear.webm',
    link: 'https://github.com/Adiells/SEMEAR',
    repo: 'https://github.com/Adiells/SEMEAR',
    metrics: semearMetrics,
    architectureNodes: semearNodes,
    architecture: {
      summary: 'Receita Federal Ingestion → Robust/Target Encoders + LightGBM → FastAPI /predict',
      metrics: semearMetrics,
      nodes: semearNodes,
    },
  },
  {
    slug: 'neuroevolution-snake',
    title: 'Neuroevolution Snake',
    category: 'AI & GENETIC OPTIMIZATION',
    domain: 'Evolutionary Computation & Autonomous Agents',
    role: 'AI Researcher & Developer',
    year: '2026',
    flagship: false,
    highlight: 'Autonomous neural-network agents evolved via genetic selection, crossover, and mutation.',
    description:
      'Neuroevolution simulation where populations of neural-network-controlled agents learn optimal navigation and foraging policies without backpropagation, evolving weights across generations through elitism, crossover, and Gaussian mutation.',
    tools: ['Python', 'Genetic Algorithm', 'Neural Networks', 'Pygame'],
    icon: 'Brain',
    mediaType: 'video',
    media: 'videos/neuroevolution.webm',
    link: 'https://github.com/Adiells/neuro-evolution-snake',
    repo: 'https://github.com/Adiells/neuro-evolution-snake',
    metrics: snakeMetrics,
    architectureNodes: snakeNodes,
    architecture: {
      summary: 'Raycast Sensor State → Genetic Crossover & MLP Policy → Autonomous Control Loop',
      metrics: snakeMetrics,
      nodes: snakeNodes,
    },
  },
  {
    slug: 'structured-recommendation-system',
    title: 'Structured Recommendation System',
    category: 'DATA SCIENCE & C++ SYSTEMS',
    domain: 'High-Performance Collaborative Filtering',
    role: 'Systems & Data Engineer',
    year: '2025',
    flagship: false,
    highlight: 'Hybrid Python/C++ collaborative filtering engine powered by pybind11 matrix kernels.',
    description:
      'High-performance product recommendation engine combining Python data ingestion with native C++ matrix kernels via pybind11. Computes customer-product incidence, intersection, and similarity matrices to rank top-k unseen products per user.',
    tools: ['Python', 'C++', 'pybind11'],
    icon: 'ChartLineUp',
    mediaType: 'video',
    media: 'videos/recommendation-system.webm',
    link: 'https://github.com/Adiells/structured-recommendation-system',
    repo: 'https://github.com/Adiells/structured-recommendation-system',
    metrics: recommenderMetrics,
    architectureNodes: recommenderNodes,
    architecture: {
      summary: 'Python CSV Ingestion → pybind11 C++ Similarity Kernel → Top-K Ranking Output',
      metrics: recommenderMetrics,
      nodes: recommenderNodes,
    },
  },
];

export const sections = [
  { id: 'home', index: '01', label: 'Overview', title: 'Overview' },
  { id: 'projects', index: '02', label: 'Projects', title: 'Selected Projects & Systems' },
  { id: 'experience', index: '03', label: 'Research', title: 'Research Labs' },
  { id: 'skills', index: '04', label: 'Capabilities', title: 'Capabilities Matrix' },
  { id: 'contact', index: '05', label: 'Contact', title: 'Contact' },
];

export const quickCommands = [
  'overview',
  'projects',
  'experience',
  'skills',
  'contact',
];
