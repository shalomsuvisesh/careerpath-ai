import Common "common";

module {
  public type UserProfile = {
    principal : Common.UserId;
    var name : Text;
    var email : Text;
    var completedAssessment : Bool;
    var selectedCareerPathId : ?Common.CareerPathId;
  };

  // Shared (immutable) version for API boundary
  public type UserProfilePublic = {
    principal : Common.UserId;
    name : Text;
    email : Text;
    completedAssessment : Bool;
    selectedCareerPathId : ?Common.CareerPathId;
  };
};
