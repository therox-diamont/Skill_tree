import type { DomainSeed } from '../../types/skill';

export const DATA_AI_DOMAIN: DomainSeed = {
  domainId: 'data-ai',
  gateway: {
    id: 'ai-gateway',
    name: 'Mathematical & Data Foundations',
    shortName: 'Data & Math',
    description:
      'Linear algebra, multivariable calculus, probability distributions, vectorized numerical computing, and exploratory data analysis.',
    competencies: [
      'Formulate optimization problems using matrix calculus and gradients',
      'Clean, inspect, and visualize real-world messy datasets rigorously',
      'Avoid data leakage, survivorship bias, and spurious correlations',
    ],
    tags: ['linear-algebra', 'probability', 'numpy', 'python', 'statistics'],
  },
  branches: [
    {
      id: 'ai-ml-stats',
      name: 'Machine Learning & Statistics',
      pillar: {
        id: 'ai-classical-ml',
        name: 'Classical Supervised & Unsupervised ML',
        shortName: 'Classical ML',
        description:
          'Regression, classification, regularization, bias-variance trade-off, SVMs, clustering, PCA, and rigorous cross-validation.',
        competencies: [
          'Implement core ML algorithms from scratch and with scikit-learn',
          'Select proper evaluation metrics (PR-AUC, calibration, Brier score)',
        ],
        tags: ['ml', 'scikit-learn', 'regression', 'clustering', 'pca'],
      },
      foundations: [
        {
          id: 'ai-bayesian-stats',
          name: 'Bayesian Inference & Statistical Modeling',
          shortName: 'Bayesian Stats',
          description:
            'Priors, posteriors, MCMC sampling, variational inference, hypothesis testing, and hierarchical probabilistic models.',
          competencies: [
            'Quantify predictive uncertainty instead of outputting bare point estimates',
            'Build probabilistic graphical or Bayesian hierarchical models',
          ],
          tags: ['bayesian', 'mcmc', 'statistics', 'uncertainty'],
        },
        {
          id: 'ai-feature-eng',
          name: 'Feature Engineering & Data Pipelines',
          shortName: 'Feature Eng',
          description:
            'Leak-free feature transforms, target encoding, missingness patterns, imbalanced sampling, and reproducible data pipelines.',
          competencies: [
            'Design deterministic, versioned feature pipelines shared by train and serve',
            'Detect covariate shift and label drift automatically',
          ],
          tags: ['feature-engineering', 'polars', 'pandas', 'pipelines'],
        },
      ],
      notable: {
        id: 'ai-ensembles',
        name: 'Gradient Boosting & Tabular Mastery',
        shortName: 'GBDTs',
        description:
          'Decision trees, XGBoost, LightGBM, CatBoost, hyperparameter optimization (Optuna), and SHAP model explainability.',
        competencies: [
          'Train calibrated, top-tier tabular models with strict temporal splits',
          'Explain global and per-instance predictions with SHAP values',
        ],
        tags: ['xgboost', 'lightgbm', 'catboost', 'shap', 'tabular'],
      },
      specializations: [
        {
          id: 'ai-timeseries',
          name: 'Time-Series & Forecasting',
          shortName: 'Time-Series',
          description:
            'Seasonality decomposition, state-space models, ARIMA, Prophet, temporal transformers, anomaly detection, and backtesting.',
          competencies: [
            'Build leak-free rolling-origin forecasting benchmarks',
            'Produce calibrated prediction intervals for demand/telemetry series',
          ],
          tags: ['forecasting', 'time-series', 'anomaly-detection'],
        },
        {
          id: 'ai-causal',
          name: 'Causal Inference & Experimentation',
          shortName: 'Causal & A/B',
          description:
            'A/B testing power analysis, sequential testing, CUPED variance reduction, propensity scoring, DAGs, and uplift modeling.',
          competencies: [
            'Design statistically valid experiments avoiding peeking bias',
            'Estimate treatment effects from observational data via DiD or IV',
          ],
          tags: ['causal-inference', 'ab-testing', 'experimentation', 'uplift'],
        },
        {
          id: 'ai-recsys',
          name: 'Search, Ranking & Recommenders',
          shortName: 'RecSys & Rank',
          description:
            'Candidate retrieval, two-tower embeddings, learning-to-rank (LambdaMART), collaborative filtering, and multi-armed bandits.',
          competencies: [
            'Architect multi-stage retrieve-score-rerank recommendation pipelines',
            'Balance exploration vs exploitation with contextual bandits',
          ],
          tags: ['recsys', 'ranking', 'search', 'bandits', 'embeddings'],
        },
      ],
      mastery: [
        {
          id: 'ai-opt-theory',
          name: 'Convex & Stochastic Optimization',
          shortName: 'Optimization',
          description:
            'Convex duality, L-BFGS, AdamW dynamics, second-order methods, constrained optimization, and operations research solvers.',
          competencies: [
            'Formulate and solve linear, quadratic, or mixed-integer programs',
            'Diagnose convergence pathologies in non-convex landscapes',
          ],
          tags: ['optimization', 'convex', 'milp', 'solvers'],
        },
        {
          id: 'ai-graph-ml',
          name: 'Graph Machine Learning (GNNs)',
          shortName: 'Graph ML',
          description:
            'Message passing neural networks, node/link prediction, knowledge graph embeddings, and molecular/fraud graph modeling.',
          competencies: [
            'Train scalable GNNs with neighbor sampling on large relational graphs',
            'Detect fraud rings or structural patterns via graph representations',
          ],
          tags: ['gnn', 'graphs', 'knowledge-graphs', 'pyg'],
        },
        {
          id: 'ai-auto-decision',
          name: 'Sequential Decision & Pricing Systems',
          shortName: 'Decision Sci',
          description:
            'Dynamic pricing, inventory optimization, auction mechanisms, and closed-loop online learning systems.',
          competencies: [
            'Combine causal elasticity models with constrained optimization',
            'Evaluate policies safely using counterfactual off-policy estimators',
          ],
          tags: ['decision-science', 'off-policy', 'pricing', 'operations'],
        },
      ],
      apex: {
        id: 'ai-apex-ml',
        name: 'Machine Learning & Statistics',
        shortName: 'Machine Learning & Statistics',
        description:
          'Capstone mastery in statistical modeling, causal experimentation, ranking systems, and mathematical optimization for real-world decisions.',
        competencies: [
          'Ship measurably high-impact statistical & ML systems grounded in rigorous validation',
          'Bridge theoretical statistics with production business metrics',
        ],
        tags: ['machine-learning', 'statistics', 'capstone'],
      },
    },
    {
      id: 'ai-dl-vision',
      name: 'Deep Learning & Vision',
      pillar: {
        id: 'ai-neural-foundations',
        name: 'Neural Networks & Autograd',
        shortName: 'Autograd & NN',
        description:
          'Backpropagation, automatic differentiation engines, initialization schemes, normalization layers, residual connections, and PyTorch/JAX.',
        competencies: [
          'Implement a reverse-mode autograd engine from scratch',
          'Debug vanishing/exploding gradients and training instabilities',
        ],
        tags: ['pytorch', 'jax', 'autograd', 'backprop', 'deep-learning'],
      },
      foundations: [
        {
          id: 'ai-cv-cnns',
          name: 'Computer Vision & CNNs',
          shortName: 'Vision & CNNs',
          description:
            'Convolutions, ResNets, Vision Transformers (ViT), object detection (YOLO/DETR), semantic segmentation, and augmentation pipelines.',
          competencies: [
            'Train custom detection and segmentation models end-to-end',
            'Evaluate vision models with mAP, IoU, and failure-slice analysis',
          ],
          tags: ['computer-vision', 'cnn', 'vit', 'yolo', 'segmentation'],
        },
        {
          id: 'ai-sequence-attention',
          name: 'Transformers & Attention Mechanics',
          shortName: 'Transformers',
          description:
            'Scaled dot-product attention, RoPE positional encodings, FlashAttention, KV-caching, and Mixture-of-Experts (MoE) routing.',
          competencies: [
            'Implement a clean GPT/Transformer architecture from scratch in PyTorch',
            'Analyze memory complexity of attention and KV caches',
          ],
          tags: ['transformers', 'attention', 'rope', 'moe', 'flash-attention'],
        },
      ],
      notable: {
        id: 'ai-multimodal',
        name: 'Multimodal & Representation Learning',
        shortName: 'Multimodal',
        description:
          'Contrastive learning (CLIP/SigLIP), self-supervised pretraining (MAE/DINO), vision-language alignment, and audio-text encoders.',
        competencies: [
          'Train contrastive cross-modal encoders for zero-shot retrieval',
          'Build unified multimodal embedding spaces across text, image, and audio',
        ],
        tags: ['clip', 'multimodal', 'self-supervised', 'contrastive'],
      },
      specializations: [
        {
          id: 'ai-diffusion',
          name: 'Diffusion & Flow-Matching Models',
          shortName: 'Diffusion',
          description:
            'DDPM/DDIM, score-based SDEs, latent diffusion, flow matching, classifier-free guidance, ControlNet, and video generation.',
          competencies: [
            'Implement a working diffusion or flow-matching sampler from scratch',
            'Condition generative models with spatial/semantic control adapters',
          ],
          tags: ['diffusion', 'flow-matching', 'generative', 'image-gen'],
        },
        {
          id: 'ai-rl',
          name: 'Reinforcement Learning & Control',
          shortName: 'Reinforcement',
          description:
            'MDPs, Q-learning, policy gradients (PPO/GRPO), actor-critic (SAC), Monte Carlo Tree Search, and model-based world models.',
          competencies: [
            'Train RL agents cleanly with PPO/SAC and reproducible reward shaping',
            'Combine neural value/policy networks with tree search (AlphaZero style)',
          ],
          tags: ['rl', 'ppo', 'mcts', 'world-models', 'control'],
        },
        {
          id: 'ai-3d-vision',
          name: '3D Vision, NeRFs & Gaussian Splatting',
          shortName: '3D Vision',
          description:
            'Multi-view geometry, camera calibration, SLAM, PointNet, Neural Radiance Fields, and real-time 3D Gaussian Splatting.',
          competencies: [
            'Reconstruct 3D scenes from monocular/multi-view RGB imagery',
            'Process LiDAR/depth point clouds for spatial perception',
          ],
          tags: ['3d-vision', 'nerf', 'gaussian-splatting', 'slam', 'point-cloud'],
        },
      ],
      mastery: [
        {
          id: 'ai-speech-audio',
          name: 'Speech & Audio Neural Models',
          shortName: 'Speech AI',
          description:
            'ASR (Whisper), neural audio codecs (EnCodec), expressive TTS, voice cloning, and low-latency streaming audio transformers.',
          competencies: [
            'Build real-time speech-to-text and neural synthesis pipelines',
            'Work directly with mel-spectrograms and discrete audio tokens',
          ],
          tags: ['asr', 'tts', 'whisper', 'audio-codecs'],
        },
        {
          id: 'ai-custom-kernels',
          name: 'Custom ML Kernels (Triton/CUDA)',
          shortName: 'Triton Kernels',
          description:
            'Writing fused GPU kernels for FlashAttention, LayerNorm, quantized matmuls, and custom autograd ops in Triton or CUTLASS.',
          competencies: [
            'Accelerate PyTorch bottlenecks with custom fused Triton kernels',
            'Verify numerical stability in FP16/BF16/FP8 precision regimes',
          ],
          tags: ['triton', 'cuda', 'cutlass', 'fp8', 'fused-kernels'],
        },
        {
          id: 'ai-science-ai',
          name: 'AI for Science & Simulation',
          shortName: 'AI4Science',
          description:
            'Physics-informed neural networks (PINNs), equivariant geometric networks, protein folding/diffusion, and neural PDE surrogates.',
          competencies: [
            'Encode physical symmetries (SE(3) equivariance) into neural architectures',
            'Accelerate scientific simulations with learned surrogate models',
          ],
          tags: ['pinns', 'equivariant', 'ai4science', 'simulation'],
        },
      ],
      apex: {
        id: 'ai-apex-dl',
        name: 'Deep Learning & Vision 3D',
        shortName: 'Deep Learning & Vision 3D',
        description:
          'Capstone mastery in designing, training, and accelerating neural architectures across vision, 3D perception, diffusion, and reinforcement learning.',
        competencies: [
          'Reproduce and extend state-of-the-art research papers cleanly in code',
          'Optimize architectures from mathematical formulation down to GPU kernels',
        ],
        tags: ['deep-learning', 'vision', 'research', 'capstone'],
      },
    },
    {
      id: 'ai-llm-mlops',
      name: 'LLMs, Agents & MLOps',
      pillar: {
        id: 'ai-llm-engineering',
        name: 'LLM Systems & Structured Prompting',
        shortName: 'LLM Systems',
        description:
          'Tokenization, context engineering, constrained/structured JSON decoding, function calling, caching, and latency/cost optimization.',
        competencies: [
          'Design deterministic structured-output pipelines with strict schema validation',
          'Measure token economics, prompt cache hit rates, and tail latency',
        ],
        tags: ['llm', 'prompting', 'structured-output', 'tokenization'],
      },
      foundations: [
        {
          id: 'ai-rag-vectors',
          name: 'RAG & Hybrid Vector Retrieval',
          shortName: 'RAG & Vectors',
          description:
            'Semantic chunking, dense/sparse hybrid search (BM25 + HNSW), cross-encoder reranking, citation grounding, and retrieval evaluation.',
          competencies: [
            'Build hybrid retrieval systems with measurable recall@k and faithfulness',
            'Tune HNSW/IVF vector index recall vs memory trade-offs',
          ],
          tags: ['rag', 'vector-db', 'hnsw', 'reranking', 'hybrid-search'],
        },
        {
          id: 'ai-evals',
          name: 'AI Evaluations & Benchmarking',
          shortName: 'AI Evals',
          description:
            'Golden datasets, deterministic graders, calibrated LLM-as-a-judge rubrics, regression CI gates, and error taxonomy clustering.',
          competencies: [
            'Build automated eval harnesses that catch regressions before shipping',
            'Calibrate judge models against human-annotated ground truth',
          ],
          tags: ['evals', 'benchmarks', 'llm-judge', 'quality'],
        },
      ],
      notable: {
        id: 'ai-agents',
        name: 'Agentic Workflows & Tool Use',
        shortName: 'AI Agents',
        description:
          'Planning loops, sandboxed code execution, MCP tool protocols, episodic/semantic memory, multi-agent orchestration, and guardrails.',
        competencies: [
          'Build reliable tool-using agents with bounded budgets and recovery loops',
          'Trace multi-step trajectories to diagnose failure modes systematically',
        ],
        tags: ['agents', 'mcp', 'tool-use', 'orchestration'],
      },
      specializations: [
        {
          id: 'ai-finetuning',
          name: 'Post-Training, LoRA & Alignment',
          shortName: 'Fine-Tuning',
          description:
            'Supervised fine-tuning (SFT), LoRA/QLoRA, DPO, RLHF, GRPO reasoning training, synthetic data curation, and catastrophic forgetting.',
          competencies: [
            'Fine-tune open-weights models with LoRA/DPO on curated preference data',
            'Design synthetic data generation and quality filtering pipelines',
          ],
          tags: ['lora', 'sft', 'dpo', 'rlhf', 'alignment'],
        },
        {
          id: 'ai-inference-opt',
          name: 'Inference Optimization & Quantization',
          shortName: 'Inference Opt',
          description:
            'Continuous batching, PagedAttention (vLLM), speculative decoding, AWQ/GPTQ/GGUF quantization (INT4/FP8), and TensorRT-LLM.',
          competencies: [
            'Serve quantized LLMs at high tokens/sec with minimal accuracy degradation',
            'Tune KV-cache memory budgets and prefix caching under concurrent load',
          ],
          tags: ['vllm', 'quantization', 'gguf', 'speculative-decoding'],
        },
        {
          id: 'ai-mlops-infra',
          name: 'MLOps, Registries & Serving',
          shortName: 'MLOps',
          description:
            'Experiment tracking, model registries, shadow deployments, canary rollouts, GPU autoscaling, and reproducible training pipelines.',
          competencies: [
            'Automate continuous training, evaluation, and rollback-safe deployment',
            'Monitor online prediction drift, latency, and GPU utilization',
          ],
          tags: ['mlops', 'model-serving', 'mlflow', 'gpu-serving'],
        },
      ],
      mastery: [
        {
          id: 'ai-distributed-training',
          name: 'Distributed Pre-Training at Scale',
          shortName: 'Dist. Training',
          description:
            'DDP, FSDP/ZeRO, tensor & pipeline parallelism, activation checkpointing, NCCL collectives, and fault-tolerant multi-node runs.',
          competencies: [
            'Configure multi-GPU FSDP/DeepSpeed runs maximizing Model FLOPs Utilization',
            'Profile NCCL communication bottlenecks and overlapping all-reduce',
          ],
          tags: ['fsdp', 'deepspeed', 'nccl', 'distributed-training'],
        },
        {
          id: 'ai-safety-redteam',
          name: 'AI Safety, Red-Teaming & Mech Interp',
          shortName: 'AI Safety',
          description:
            'Prompt injection defenses, jailbreak red-teaming, constitutional guardrails, sparse autoencoders, and mechanistic interpretability.',
          competencies: [
            'Harden agentic systems against indirect prompt injection and exfiltration',
            'Probe internal model circuits and activation steering vectors',
          ],
          tags: ['ai-safety', 'red-teaming', 'interpretability', 'guardrails'],
        },
        {
          id: 'ai-edge-slms',
          name: 'On-Device SLMs & Local AI',
          shortName: 'On-Device AI',
          description:
            'Distilling compact models for phones, laptops, and browsers using llama.cpp, MLX, ONNX Runtime, and WebGPU inference.',
          competencies: [
            'Distill and quantize task-specific small models beating frontier latency/cost',
            'Run private local inference directly on Apple Silicon or browser WebGPU',
          ],
          tags: ['slm', 'mlx', 'llama-cpp', 'onnx', 'distillation'],
        },
      ],
      apex: {
        id: 'ai-apex-llm',
        name: 'LLMs, Generative AI & MLOps',
        shortName: 'LLMs, GenAI & MLOps',
        description:
          'Capstone mastery in building, aligning, evaluating, and serving production generative AI and autonomous agentic systems at scale.',
        competencies: [
          'Architect end-to-end LLM applications backed by rigorous evals and fast inference',
          'Master the full lifecycle from post-training to safe multi-agent deployment',
        ],
        tags: ['llm', 'genai', 'mlops', 'capstone'],
      },
    },
  ],
};
