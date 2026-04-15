import Common "common";

module {
  public type AssessmentAnswer = {
    questionIndex : Nat;
    selectedOption : Nat; // 0-based index of selected option
  };

  public type RecommendedPath = {
    careerPathId : Common.CareerPathId;
    fitScore : Nat; // 0-100
    reasoning : Text;
  };

  public type AssessmentResult = {
    userId : Common.UserId;
    answers : [AssessmentAnswer];
    recommendedPaths : [RecommendedPath];
    completedAt : Common.Timestamp;
  };

  // Question for the assessment (not interview questions)
  public type AssessmentQuestion = {
    id : Nat;
    text : Text;
    options : [Text];
  };
};
