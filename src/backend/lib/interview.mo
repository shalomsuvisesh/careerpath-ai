import List "mo:core/List";
import InterviewTypes "../types/interview";

module {
  public func seedQuestions() : List.List<InterviewTypes.InterviewQuestion> {
    let qs = List.empty<InterviewTypes.InterviewQuestion>();

    // Behavioral (7 questions)
    qs.add({
      id = 1; category = #behavioral;
      title = "Tell me about a time you failed and what you learned from it.";
      tips = [
        "Use the STAR method (Situation, Task, Action, Result).",
        "Choose a real failure, not a disguised strength.",
        "Emphasize learnings and behavior change after the event."
      ];
      followUps = [
        "How did you recover from that situation?",
        "Would you do anything differently in hindsight?",
        "Have you applied that lesson since then?"
      ]
    });
    qs.add({
      id = 2; category = #behavioral;
      title = "Describe a time you had to work with incomplete data to make a decision.";
      tips = [
        "Highlight your problem framing skills.",
        "Show how you quantified uncertainty.",
        "Mention stakeholder communication under ambiguity."
      ];
      followUps = [
        "How confident were you in your final decision?",
        "What additional data would have helped most?",
        "How did the outcome compare to your expectations?"
      ]
    });
    qs.add({
      id = 3; category = #behavioral;
      title = "Give an example of leading a cross-functional initiative without formal authority.";
      tips = [
        "Focus on influence and alignment strategies.",
        "Describe how you handled conflicting priorities.",
        "Show measurable outcomes."
      ];
      followUps = [
        "What was the biggest obstacle to alignment?",
        "How did you keep everyone motivated?",
        "What would you do differently to build buy-in faster?"
      ]
    });
    qs.add({
      id = 4; category = #behavioral;
      title = "Tell me about a time you had to prioritize competing deadlines.";
      tips = [
        "Demonstrate a clear prioritization framework.",
        "Show that you communicated trade-offs transparently.",
        "Quantify impact where possible."
      ];
      followUps = [
        "How did stakeholders react to your prioritization?",
        "Were there any negative consequences?",
        "How have you improved your prioritization process since?"
      ]
    });
    qs.add({
      id = 5; category = #behavioral;
      title = "Describe a situation where you had to advocate for a controversial technical decision.";
      tips = [
        "Explain the trade-offs you weighed.",
        "Show how you built consensus.",
        "Highlight long-term thinking over short-term ease."
      ];
      followUps = [
        "How did you handle pushback?",
        "Did the decision pan out as expected?",
        "What evidence or data did you use to support your stance?"
      ]
    });
    qs.add({
      id = 6; category = #behavioral;
      title = "Tell me about a time you mentored a junior team member through a difficult challenge.";
      tips = [
        "Focus on your coaching approach.",
        "Show how you balanced guidance with independence.",
        "Describe the team member's growth."
      ];
      followUps = [
        "How did you tailor your approach to their learning style?",
        "What was the most impactful lesson you shared?",
        "Do you still stay in touch with them?"
      ]
    });
    qs.add({
      id = 7; category = #behavioral;
      title = "Give an example of a time you disagreed with your manager and how you handled it.";
      tips = [
        "Show professional respect and constructive communication.",
        "Describe your approach to presenting your perspective with evidence.",
        "Show the outcome and what you learned."
      ];
      followUps = [
        "Did your manager change their position?",
        "How did it affect your relationship?",
        "Would you approach it differently now?"
      ]
    });

    // Technical (7 questions)
    qs.add({
      id = 8; category = #technical;
      title = "Explain how you would design a real-time fraud detection system.";
      tips = [
        "Cover data ingestion, feature engineering, model serving.",
        "Discuss latency vs. accuracy trade-offs.",
        "Mention monitoring for data drift."
      ];
      followUps = [
        "How would you handle class imbalance?",
        "What ML models would you consider and why?",
        "How would you reduce false positives at scale?"
      ]
    });
    qs.add({
      id = 9; category = #technical;
      title = "How does the Transformer attention mechanism work?";
      tips = [
        "Explain queries, keys, and values intuitively.",
        "Describe scaled dot-product attention and multi-head attention.",
        "Connect theory to practical applications like BERT or GPT."
      ];
      followUps = [
        "What are the computational bottlenecks of full attention?",
        "How do sparse or linear attention variants address them?",
        "When would you choose a recurrent architecture over a Transformer?"
      ]
    });
    qs.add({
      id = 10; category = #technical;
      title = "Walk me through how you would evaluate a text classification model.";
      tips = [
        "Cover precision, recall, F1, and AUC-ROC.",
        "Discuss class imbalance handling.",
        "Include business-context metrics alongside ML metrics."
      ];
      followUps = [
        "How would your evaluation strategy change for multi-label classification?",
        "How do you measure model confidence calibration?",
        "How would you detect and handle data drift post-deployment?"
      ]
    });
    qs.add({
      id = 11; category = #technical;
      title = "Describe the bias-variance trade-off and how you manage it in practice.";
      tips = [
        "Use a concrete example — not just abstract definitions.",
        "Connect to regularization, cross-validation, and model selection.",
        "Discuss learning curves as a diagnostic tool."
      ];
      followUps = [
        "How do ensemble methods address this trade-off?",
        "When is high variance acceptable?",
        "How does dataset size affect the trade-off?"
      ]
    });
    qs.add({
      id = 12; category = #technical;
      title = "How would you build a recommendation system from scratch?";
      tips = [
        "Cover collaborative filtering, content-based, and hybrid approaches.",
        "Discuss cold-start problem strategies.",
        "Address online vs. offline evaluation."
      ];
      followUps = [
        "How would you handle the explore-exploit trade-off?",
        "How do you scale this to billions of users?",
        "What are the ethical considerations in recommendation systems?"
      ]
    });
    qs.add({
      id = 13; category = #technical;
      title = "Explain the difference between bagging, boosting, and stacking.";
      tips = [
        "Give concrete examples for each (Random Forest, XGBoost, stacked generalization).",
        "Discuss when each approach is appropriate.",
        "Highlight variance reduction vs. bias reduction strategies."
      ];
      followUps = [
        "What are the risks of overfitting in boosting?",
        "How does stacking differ from averaging?",
        "When would you not use an ensemble?"
      ]
    });
    qs.add({
      id = 14; category = #technical;
      title = "How do you approach feature engineering for a tabular dataset?";
      tips = [
        "Cover domain-driven features vs. automated FE.",
        "Discuss encoding strategies for categorical variables.",
        "Mention feature selection and importance analysis."
      ];
      followUps = [
        "How do you avoid data leakage during feature engineering?",
        "What tools do you use to automate this process?",
        "How do you handle high-cardinality features?"
      ]
    });

    // Situational (6 questions)
    qs.add({
      id = 15; category = #situational;
      title = "How would you handle a model that performs well in staging but degrades in production?";
      tips = [
        "Identify possible causes: data drift, training-serving skew, leakage.",
        "Describe a systematic debugging approach.",
        "Include rollback strategy and stakeholder communication."
      ];
      followUps = [
        "What monitoring would you put in place to catch this earlier?",
        "How would you communicate the issue to non-technical stakeholders?",
        "How do you decide whether to roll back or keep debugging?"
      ]
    });
    qs.add({
      id = 16; category = #situational;
      title = "Your stakeholders want a 99% accurate AI model in 2 weeks. How do you respond?";
      tips = [
        "Acknowledge the goal while grounding expectations.",
        "Propose an MVP approach with clear milestones.",
        "Demonstrate strategic thinking about feasibility vs. business value."
      ];
      followUps = [
        "How would you negotiate scope with the stakeholders?",
        "What would a realistic 2-week deliverable look like?",
        "How do you measure success if accuracy is the wrong metric?"
      ]
    });
    qs.add({
      id = 17; category = #situational;
      title = "A key dataset you depend on becomes unavailable. What do you do?";
      tips = [
        "Show contingency thinking and alternative data strategies.",
        "Discuss imputation, proxy features, or transfer learning.",
        "Communicate risk and impact to stakeholders proactively."
      ];
      followUps = [
        "How do you prevent this dependency from being a single point of failure?",
        "What are the model performance implications?",
        "How do you test your fallback strategy?"
      ]
    });
    qs.add({
      id = 18; category = #situational;
      title = "How do you explain a complex ML model decision to a non-technical executive?";
      tips = [
        "Lead with business outcomes, not technical mechanics.",
        "Use analogies and visualizations.",
        "Frame uncertainty and risk in business terms."
      ];
      followUps = [
        "What explainability tools (e.g., SHAP, LIME) have you used?",
        "How do you balance simplification with accuracy?",
        "What do you do if the executive still doesn't trust the model?"
      ]
    });
    qs.add({
      id = 19; category = #situational;
      title = "You discover your model has disparate impact on a protected group. What steps do you take?";
      tips = [
        "Take it seriously — show ethical grounding.",
        "Describe fairness auditing, disaggregated evaluation.",
        "Outline remediation options and stakeholder escalation."
      ];
      followUps = [
        "What fairness metrics would you use?",
        "How do you balance fairness and performance trade-offs?",
        "What policies would you recommend to prevent this in future projects?"
      ]
    });
    qs.add({
      id = 20; category = #situational;
      title = "You're asked to deploy an AI feature urgently but QA testing is incomplete. How do you proceed?";
      tips = [
        "Assess the risk level and what could go wrong.",
        "Propose a limited rollout or feature flag strategy.",
        "Document the decision and get explicit sign-off."
      ];
      followUps = [
        "Who are the key stakeholders you'd involve?",
        "What minimum testing would you insist on?",
        "How do you monitor for issues after an expedited launch?"
      ]
    });

    qs
  };
};
