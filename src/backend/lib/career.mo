import List "mo:core/List";
import Nat "mo:core/Nat";
import CareerTypes "../types/career";
import AssessmentTypes "../types/assessment";

module {
  // Career paths seed data
  public func seedCareerPaths() : List.List<CareerTypes.CareerPath> {
    let paths = List.empty<CareerTypes.CareerPath>();
    paths.add(mlEngineer());
    paths.add(aiProductManager());
    paths.add(dataScientist());
    paths.add(nlpEngineer());
    paths.add(aiSolutionsArchitect());
    paths
  };

  func mlEngineer() : CareerTypes.CareerPath {
    {
      id = 1;
      title = "ML Engineer";
      description = "Design, build, and deploy machine learning systems at scale. You'll bridge the gap between research and production, creating robust pipelines that power AI-driven products.";
      salaryRange = "$130k - $210k";
      requiredSkills = ["Python", "TensorFlow/PyTorch", "MLOps", "Kubernetes", "SQL", "Statistics", "System Design"];
      phases = [
        {
          id = 1;
          title = "Foundations";
          description = "Build a strong mathematical and programming foundation for ML.";
          modules = [
            {
              id = 101;
              title = "Python for ML";
              description = "Master Python libraries: NumPy, Pandas, Matplotlib, and Scikit-learn.";
              duration = "3 weeks";
              resources = [
                { title = "Python Data Science Handbook"; url = "https://jakevdp.github.io/PythonDataScienceHandbook/"; resourceType = "book" },
                { title = "Fast.ai Practical ML"; url = "https://course.fast.ai/"; resourceType = "course" }
              ]
            },
            {
              id = 102;
              title = "Mathematics for ML";
              description = "Linear algebra, calculus, probability and statistics essentials.";
              duration = "4 weeks";
              resources = [
                { title = "Mathematics for ML (Coursera)"; url = "https://www.coursera.org/specializations/mathematics-machine-learning"; resourceType = "course" },
                { title = "3Blue1Brown Linear Algebra"; url = "https://www.3blue1brown.com/topics/linear-algebra"; resourceType = "video" }
              ]
            }
          ]
        },
        {
          id = 2;
          title = "Core ML";
          description = "Learn classical and modern machine learning algorithms.";
          modules = [
            {
              id = 103;
              title = "Supervised Learning";
              description = "Regression, classification, decision trees, and ensemble methods.";
              duration = "3 weeks";
              resources = [
                { title = "Hands-On ML with Scikit-Learn"; url = "https://www.oreilly.com/library/view/hands-on-machine-learning/9781492032632/"; resourceType = "book" }
              ]
            },
            {
              id = 104;
              title = "Deep Learning";
              description = "Neural networks, CNNs, RNNs, and Transformers.";
              duration = "5 weeks";
              resources = [
                { title = "Deep Learning Specialization"; url = "https://www.deeplearning.ai/courses/deep-learning-specialization/"; resourceType = "course" },
                { title = "PyTorch Tutorials"; url = "https://pytorch.org/tutorials/"; resourceType = "article" }
              ]
            }
          ]
        },
        {
          id = 3;
          title = "MLOps & Production";
          description = "Deploy models at scale with robust infrastructure.";
          modules = [
            {
              id = 105;
              title = "ML Pipelines & Monitoring";
              description = "Kubeflow, MLflow, data drift detection, and A/B testing.";
              duration = "3 weeks";
              resources = [
                { title = "MLOps with MLflow"; url = "https://mlflow.org/docs/latest/index.html"; resourceType = "article" }
              ]
            }
          ]
        }
      ]
    }
  };

  func aiProductManager() : CareerTypes.CareerPath {
    {
      id = 2;
      title = "AI Product Manager";
      description = "Lead the strategy and execution of AI-powered products. You'll define the vision, work with engineering and data science teams, and drive measurable business outcomes.";
      salaryRange = "$120k - $180k";
      requiredSkills = ["Product Strategy", "Data Analysis", "Stakeholder Management", "AI/ML Literacy", "Agile", "UX Research"];
      phases = [
        {
          id = 4;
          title = "PM Fundamentals";
          description = "Core product management skills and frameworks.";
          modules = [
            {
              id = 201;
              title = "Product Thinking";
              description = "User research, problem framing, and defining success metrics.";
              duration = "2 weeks";
              resources = [
                { title = "Inspired by Marty Cagan"; url = "https://www.svpg.com/books/inspired/"; resourceType = "book" },
                { title = "PM School"; url = "https://thepmschool.com/"; resourceType = "course" }
              ]
            },
            {
              id = 202;
              title = "Data-Driven Decisions";
              description = "SQL, dashboards, experimentation design, and analytics.";
              duration = "3 weeks";
              resources = [
                { title = "Mode Analytics SQL Tutorial"; url = "https://mode.com/sql-tutorial/"; resourceType = "course" }
              ]
            }
          ]
        },
        {
          id = 5;
          title = "AI Product Specifics";
          description = "Building, launching, and iterating on AI products.";
          modules = [
            {
              id = 203;
              title = "AI/ML for PMs";
              description = "Understanding model capabilities, limitations, and responsible AI.";
              duration = "2 weeks";
              resources = [
                { title = "AI for Everyone (Coursera)"; url = "https://www.coursera.org/learn/ai-for-everyone"; resourceType = "course" }
              ]
            },
            {
              id = 204;
              title = "LLM Product Development";
              description = "Prompt engineering, RAG patterns, and evaluating LLM-based features.";
              duration = "3 weeks";
              resources = [
                { title = "Building LLM Apps"; url = "https://www.deeplearning.ai/short-courses/"; resourceType = "course" }
              ]
            }
          ]
        }
      ]
    }
  };

  func dataScientist() : CareerTypes.CareerPath {
    {
      id = 3;
      title = "Data Scientist";
      description = "Extract insights from complex data using statistical modeling and ML. You'll drive business decisions through rigorous experimentation and storytelling with data.";
      salaryRange = "$110k - $175k";
      requiredSkills = ["Python/R", "Statistics", "SQL", "Machine Learning", "Data Visualization", "Experimentation"];
      phases = [
        {
          id = 6;
          title = "Data Foundations";
          description = "Mastering data wrangling and exploratory analysis.";
          modules = [
            {
              id = 301;
              title = "SQL & Data Wrangling";
              description = "Advanced SQL, Pandas, and data cleaning techniques.";
              duration = "3 weeks";
              resources = [
                { title = "SQL for Data Analysis"; url = "https://mode.com/sql-tutorial/"; resourceType = "course" },
                { title = "Pandas Documentation"; url = "https://pandas.pydata.org/docs/"; resourceType = "article" }
              ]
            },
            {
              id = 302;
              title = "Statistical Analysis";
              description = "Hypothesis testing, regression, Bayesian methods.";
              duration = "4 weeks";
              resources = [
                { title = "Statistics for Data Scientists"; url = "https://www.amazon.com/Statistics-Data-Scientists-Peter-Bruce/dp/149207686X"; resourceType = "book" }
              ]
            }
          ]
        },
        {
          id = 7;
          title = "Advanced Analytics";
          description = "ML modeling and business impact measurement.";
          modules = [
            {
              id = 303;
              title = "Predictive Modeling";
              description = "Feature engineering, model selection, and validation strategies.";
              duration = "4 weeks";
              resources = [
                { title = "Kaggle Learn"; url = "https://www.kaggle.com/learn"; resourceType = "course" }
              ]
            },
            {
              id = 304;
              title = "Data Storytelling";
              description = "Tableau, Power BI, and communicating insights to stakeholders.";
              duration = "2 weeks";
              resources = [
                { title = "Storytelling with Data"; url = "https://www.storytellingwithdata.com/"; resourceType = "book" }
              ]
            }
          ]
        }
      ]
    }
  };

  func nlpEngineer() : CareerTypes.CareerPath {
    {
      id = 4;
      title = "NLP Engineer";
      description = "Build systems that understand, generate, and reason over human language. You'll work with transformer models, build pipelines, and deploy large language models.";
      salaryRange = "$140k - $220k";
      requiredSkills = ["Python", "Transformers", "HuggingFace", "PyTorch", "Text Processing", "Deployment"];
      phases = [
        {
          id = 8;
          title = "NLP Basics";
          description = "Text processing and classical NLP techniques.";
          modules = [
            {
              id = 401;
              title = "Text Preprocessing";
              description = "Tokenization, stemming, embeddings, and feature extraction.";
              duration = "2 weeks";
              resources = [
                { title = "Natural Language Processing with Python"; url = "https://www.nltk.org/book/"; resourceType = "book" }
              ]
            },
            {
              id = 402;
              title = "Transformer Architecture";
              description = "Attention mechanisms, BERT, GPT family, and fine-tuning.";
              duration = "5 weeks";
              resources = [
                { title = "The Illustrated Transformer"; url = "https://jalammar.github.io/illustrated-transformer/"; resourceType = "article" },
                { title = "HuggingFace NLP Course"; url = "https://huggingface.co/learn/nlp-course/"; resourceType = "course" }
              ]
            }
          ]
        },
        {
          id = 9;
          title = "LLMs & Production";
          description = "Working with large language models and deploying NLP systems.";
          modules = [
            {
              id = 403;
              title = "LLM Fine-tuning & RLHF";
              description = "LoRA, PEFT, instruction tuning, and alignment techniques.";
              duration = "4 weeks";
              resources = [
                { title = "Efficient Fine-tuning Guide"; url = "https://huggingface.co/docs/peft/index"; resourceType = "article" }
              ]
            },
            {
              id = 404;
              title = "RAG & Semantic Search";
              description = "Vector databases, embeddings, retrieval-augmented generation.";
              duration = "3 weeks";
              resources = [
                { title = "LangChain Docs"; url = "https://docs.langchain.com/docs/"; resourceType = "article" }
              ]
            }
          ]
        }
      ]
    }
  };

  func aiSolutionsArchitect() : CareerTypes.CareerPath {
    {
      id = 5;
      title = "AI Solutions Architect";
      description = "Design enterprise-grade AI system architectures. You'll advise clients, define technical strategies, and ensure AI solutions are scalable, secure, and aligned with business goals.";
      salaryRange = "$150k - $230k";
      requiredSkills = ["Cloud Platforms", "System Design", "ML Fundamentals", "APIs", "Security", "Communication"];
      phases = [
        {
          id = 10;
          title = "Architecture Foundations";
          description = "Core cloud and system design for AI workloads.";
          modules = [
            {
              id = 501;
              title = "Cloud AI Services";
              description = "AWS SageMaker, GCP Vertex AI, Azure ML, and managed AI services.";
              duration = "3 weeks";
              resources = [
                { title = "AWS ML Specialty Exam Guide"; url = "https://aws.amazon.com/certification/certified-machine-learning-specialty/"; resourceType = "course" }
              ]
            },
            {
              id = 502;
              title = "System Design for AI";
              description = "Designing low-latency inference systems, caching, and data pipelines.";
              duration = "4 weeks";
              resources = [
                { title = "Designing Data-Intensive Applications"; url = "https://dataintensive.net/"; resourceType = "book" }
              ]
            }
          ]
        },
        {
          id = 11;
          title = "Enterprise AI";
          description = "Governance, security, and delivering AI value at enterprise scale.";
          modules = [
            {
              id = 503;
              title = "Responsible AI & Governance";
              description = "Bias detection, model cards, compliance, and AI ethics frameworks.";
              duration = "2 weeks";
              resources = [
                { title = "Google Responsible AI Practices"; url = "https://ai.google/responsibility/responsible-ai-practices/"; resourceType = "article" }
              ]
            },
            {
              id = 504;
              title = "Client Engagement & ROI";
              description = "Building business cases, running workshops, and measuring AI impact.";
              duration = "2 weeks";
              resources = [
                { title = "AI Business Strategy"; url = "https://executive.mit.edu/course/artificial-intelligence-implications-for-business-strategy/a056g00000URaa3AAD.html"; resourceType = "course" }
              ]
            }
          ]
        }
      ]
    }
  };

  // Compute fit scores for career paths given assessment answers
  // Uses a deterministic mock scoring algorithm:
  // Each answer option maps to skill affinities, which sum to path scores
  public func computeRecommendations(answers : [AssessmentTypes.AssessmentAnswer]) : [AssessmentTypes.RecommendedPath] {
    // Scoring matrix: answers[questionIndex].selectedOption -> [mlE, aiPM, dataSci, nlpE, archit]
    // Each row sums to 100 across paths (relative weighting)
    let matrix : [[Nat]] = [
      // Q0: What excites you most about AI?
      [30, 10, 20, 30, 10], // opt0: Building systems
      [10, 30, 20, 10, 30], // opt1: Business impact
      [20, 10, 40, 10, 20], // opt2: Finding insights in data
      [15, 15, 10, 45, 15], // opt3: Language & text
      [10, 20, 10, 10, 50], // opt4: Enterprise strategy
      // Q1: What's your programming background?
      [40, 5, 25, 40, 15], // opt0: Expert (Python/R)
      [30, 15, 30, 30, 20], // opt1: Intermediate
      [15, 25, 20, 15, 30], // opt2: Basic scripting
      [5, 35, 10, 5, 40],  // opt3: No-code / minimal
      // Q2: Which describes your ideal work style?
      [35, 15, 20, 35, 15], // opt0: Deep technical focus
      [10, 35, 15, 10, 25], // opt1: Cross-functional leadership
      [20, 10, 40, 15, 20], // opt2: Research & analysis
      [10, 20, 10, 10, 45], // opt3: Client-facing consulting
      // Q3: What type of output do you want to create?
      [40, 10, 20, 30, 20], // opt0: Models & pipelines
      [10, 40, 15, 10, 30], // opt1: Product features & roadmaps
      [15, 10, 45, 15, 15], // opt2: Dashboards & reports
      [15, 5, 5, 50, 15],  // opt3: NLP / chat applications
      [15, 30, 10, 5, 45], // opt4: Architecture diagrams & proposals
      // Q4: What industry do you want to work in?
      [25, 20, 25, 20, 25], // opt0: Tech
      [15, 30, 25, 15, 30], // opt1: Finance
      [20, 25, 30, 20, 25], // opt2: Healthcare
      [15, 15, 20, 35, 20], // opt3: Media & Content
      [10, 20, 10, 10, 45], // opt4: Enterprise / Consulting
    ];

    var scores : [var Nat] = [var 0, 0, 0, 0, 0];

    for (answer in answers.vals()) {
      let qi = answer.questionIndex;
      let opt = answer.selectedOption;
      // Compute row offset in flattened matrix
      let rowOffset = computeRowOffset(qi, opt);
      if (rowOffset < matrix.size()) {
        let row = matrix[rowOffset];
        var i = 0;
        while (i < 5 and i < row.size()) {
          scores[i] := scores[i] + row[i];
          i += 1;
        };
      };
    };

    // Normalize to 0-100
    let pathIds : [Nat] = [1, 2, 3, 4, 5];
    let reasonings : [Text] = [
      "Your technical depth and systems-thinking align well with ML Engineering.",
      "Your product instincts and business focus make AI Product Management a great fit.",
      "Your analytical mindset and love for insights point toward Data Science.",
      "Your interest in language and text processing aligns with NLP Engineering.",
      "Your broad perspective and communication skills suit an AI Solutions Architect role."
    ];

    var result = List.empty<AssessmentTypes.RecommendedPath>();
    var idx = 0;
    while (idx < 5) {
      let totalAnswers = if (answers.size() > 0) answers.size() else 1;
      let rawScore = scores[idx];
      // Scale: max possible per answer is 50, normalize to 100
      let normalizedScore = Nat.min(100, (rawScore * 2) / (totalAnswers));
      result.add({
        careerPathId = pathIds[idx];
        fitScore = normalizedScore;
        reasoning = reasonings[idx];
      });
      idx += 1;
    };

    // Sort descending by fitScore
    let arr = result.toArray();
    arr.sort(func(a, b) {
      if (a.fitScore > b.fitScore) #less
      else if (a.fitScore < b.fitScore) #greater
      else #equal
    })
  };

  // Map (questionIndex, optionIndex) -> matrix row
  // Q0: 5 opts -> rows 0-4, Q1: 4 opts -> rows 5-8, Q2: 4 opts -> rows 9-12,
  // Q3: 5 opts -> rows 13-17, Q4: 5 opts -> rows 18-22
  func computeRowOffset(questionIndex : Nat, optionIndex : Nat) : Nat {
    let offsets : [Nat] = [0, 5, 9, 13, 18];
    if (questionIndex >= offsets.size()) return 999;
    offsets[questionIndex] + optionIndex
  };
};
