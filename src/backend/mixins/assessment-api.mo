import Map "mo:core/Map";
import List "mo:core/List";
import Array "mo:core/Array";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import UserTypes "../types/user";
import UserLib "../lib/user";
import AssessmentTypes "../types/assessment";
import CareerTypes "../types/career";
import CareerLib "../lib/career";
import Common "../types/common";

mixin (
  userProfiles : Map.Map<Principal, UserTypes.UserProfile>,
  assessmentResults : Map.Map<Principal, AssessmentTypes.AssessmentResult>,
  careerPaths : List.List<CareerTypes.CareerPath>,
) {
  // Get static assessment questions (no auth required — used on landing/onboarding)
  public query func getAssessmentQuestions() : async [AssessmentTypes.AssessmentQuestion] {
    [
      {
        id = 0;
        text = "What excites you most about working with AI?";
        options = [
          "Building and optimizing production ML systems",
          "Driving business outcomes with AI products",
          "Discovering insights hidden in data",
          "Understanding and generating human language",
          "Designing enterprise-scale AI architectures"
        ]
      },
      {
        id = 1;
        text = "How would you describe your programming background?";
        options = [
          "Expert — Python/R and ML frameworks daily",
          "Intermediate — comfortable scripting and automation",
          "Basic — can read and modify scripts",
          "Minimal — prefer no-code / low-code tools"
        ]
      },
      {
        id = 2;
        text = "Which best describes your ideal work style?";
        options = [
          "Deep technical focus — I love solving hard problems in code",
          "Cross-functional leadership — I connect technical and business teams",
          "Research and analysis — I explore data to find answers",
          "Client-facing consulting — I advise organizations on strategy"
        ]
      },
      {
        id = 3;
        text = "What type of output do you most want to create?";
        options = [
          "Trained models and ML pipelines",
          "Product features and roadmaps",
          "Dashboards and analytical reports",
          "NLP or conversational AI applications",
          "Architecture diagrams and technical proposals"
        ]
      },
      {
        id = 4;
        text = "Which industry are you most excited to work in?";
        options = [
          "Technology (SaaS, platforms, infrastructure)",
          "Finance (fintech, trading, risk)",
          "Healthcare (diagnostics, clinical AI, biotech)",
          "Media and Content (entertainment, recommendation)",
          "Enterprise / Consulting"
        ]
      }
    ]
  };

  // Save assessment answers and compute recommendations
  public shared ({ caller }) func saveAssessmentResult(answers : [AssessmentTypes.AssessmentAnswer]) : async AssessmentTypes.AssessmentResult {
    if (caller.isAnonymous()) Runtime.trap("Unauthorized: login required");
    let recommended = CareerLib.computeRecommendations(answers);
    let result : AssessmentTypes.AssessmentResult = {
      userId = caller;
      answers;
      recommendedPaths = recommended;
      completedAt = Time.now();
    };
    assessmentResults.add(caller, result);
    // Mark profile as completed
    switch (userProfiles.get(caller)) {
      case (?profile) { profile.completedAssessment := true };
      case null {
        let newProfile = UserLib.newProfile(caller);
        newProfile.completedAssessment := true;
        userProfiles.add(caller, newProfile);
      };
    };
    result
  };

  // Get the caller's latest assessment result
  public query ({ caller }) func getAssessmentResult() : async ?AssessmentTypes.AssessmentResult {
    if (caller.isAnonymous()) Runtime.trap("Unauthorized: login required");
    assessmentResults.get(caller)
  };

  // Get all career paths (with user-specific module completion injected)
  public query ({ caller }) func getCareerPaths() : async [CareerTypes.CareerPath] {
    careerPaths.toArray()
  };

  // Get a single career path by id
  public query ({ caller }) func getCareerPath(id : Common.CareerPathId) : async ?CareerTypes.CareerPath {
    careerPaths.find(func(p) { p.id == id })
  };
};
