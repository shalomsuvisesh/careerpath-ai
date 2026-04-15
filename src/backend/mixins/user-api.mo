import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import UserTypes "../types/user";
import UserLib "../lib/user";
import Common "../types/common";

mixin (
  userProfiles : Map.Map<Principal, UserTypes.UserProfile>,
) {
  // Get caller's own profile (returns null if not yet created)
  public query ({ caller }) func getUserProfile() : async ?UserTypes.UserProfilePublic {
    if (caller.isAnonymous()) Runtime.trap("Unauthorized: login required");
    switch (userProfiles.get(caller)) {
      case (?p) ?p.toPublic();
      case null null;
    }
  };

  // Save or update the caller's profile
  public shared ({ caller }) func saveUserProfile(name : Text, email : Text) : async () {
    if (caller.isAnonymous()) Runtime.trap("Unauthorized: login required");
    switch (userProfiles.get(caller)) {
      case (?profile) {
        profile.name := name;
        profile.email := email;
      };
      case null {
        let newProfile = UserLib.newProfile(caller);
        newProfile.name := name;
        newProfile.email := email;
        userProfiles.add(caller, newProfile);
      };
    };
  };

  // Update selected career path
  public shared ({ caller }) func selectCareerPath(careerPathId : Common.CareerPathId) : async () {
    if (caller.isAnonymous()) Runtime.trap("Unauthorized: login required");
    switch (userProfiles.get(caller)) {
      case (?profile) {
        profile.selectedCareerPathId := ?careerPathId;
      };
      case null {
        let newProfile = UserLib.newProfile(caller);
        newProfile.selectedCareerPathId := ?careerPathId;
        userProfiles.add(caller, newProfile);
      };
    };
  };
};
