import UserTypes "../types/user";
import Common "../types/common";

module {
  public func toPublic(self : UserTypes.UserProfile) : UserTypes.UserProfilePublic {
    {
      principal = self.principal;
      name = self.name;
      email = self.email;
      completedAssessment = self.completedAssessment;
      selectedCareerPathId = self.selectedCareerPathId;
    }
  };

  public func newProfile(id : Common.UserId) : UserTypes.UserProfile {
    {
      principal = id;
      var name = "";
      var email = "";
      var completedAssessment = false;
      var selectedCareerPathId = null;
    }
  };
};
