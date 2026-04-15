import Map "mo:core/Map";
import List "mo:core/List";
import Set "mo:core/Set";
import Iter "mo:core/Iter";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import Nat "mo:core/Nat";
import InterviewTypes "../types/interview";
import Common "../types/common";

mixin (
  interviewQuestions : List.List<InterviewTypes.InterviewQuestion>,
  bookmarks : Map.Map<Principal, Set.Set<Common.QuestionId>>,
  moduleProgress : Map.Map<Text, Bool>,
) {
  // Get all interview questions (optionally filtered by category)
  public query func getInterviewQuestions(category : ?InterviewTypes.QuestionCategory) : async [InterviewTypes.InterviewQuestion] {
    switch (category) {
      case (?cat) {
        interviewQuestions.filter(func(q) {
          switch (q.category, cat) {
            case (#behavioral, #behavioral) true;
            case (#technical, #technical) true;
            case (#situational, #situational) true;
            case _ false;
          }
        }).toArray()
      };
      case null interviewQuestions.toArray();
    }
  };

  // Bookmark or un-bookmark a question; returns true if now bookmarked
  public shared ({ caller }) func bookmarkQuestion(questionId : Common.QuestionId) : async Bool {
    if (caller.isAnonymous()) Runtime.trap("Unauthorized: login required");
    let userSet = switch (bookmarks.get(caller)) {
      case (?s) s;
      case null {
        let s = Set.empty<Nat>();
        bookmarks.add(caller, s);
        s
      };
    };
    if (userSet.contains(questionId)) {
      userSet.remove(questionId);
      false // removed
    } else {
      userSet.add(questionId);
      true // added
    }
  };

  // Get caller's bookmarked questions
  public query ({ caller }) func getBookmarkedQuestions() : async [InterviewTypes.InterviewQuestion] {
    if (caller.isAnonymous()) Runtime.trap("Unauthorized: login required");
    switch (bookmarks.get(caller)) {
      case (?userSet) {
        interviewQuestions.filter(func(q) {
          userSet.contains(q.id)
        }).toArray()
      };
      case null [];
    }
  };

  // Update module completion progress
  public shared ({ caller }) func updateModuleProgress(careerPathId : Common.CareerPathId, moduleId : Common.ModuleId, completed : Bool) : async () {
    if (caller.isAnonymous()) Runtime.trap("Unauthorized: login required");
    let key = caller.toText() # ":" # careerPathId.toText() # ":" # moduleId.toText();
    moduleProgress.add(key, completed);
  };

  // Get progress for a career path (returns array of completed module ids)
  public query ({ caller }) func getModuleProgress(careerPathId : Common.CareerPathId) : async [Common.ModuleId] {
    if (caller.isAnonymous()) Runtime.trap("Unauthorized: login required");
    let prefix = caller.toText() # ":" # careerPathId.toText() # ":";
    var completed = List.empty<Common.ModuleId>();
    for ((key, isDone) in moduleProgress.entries()) {
      if (isDone and key.startsWith(#text prefix)) {
        // key format: "<principal>:<careerPathId>:<moduleId>"
        let parts = key.split(#char ':').toArray();
        if (parts.size() == 3) {
          switch (Nat.fromText(parts[2])) {
            case (?mid) completed.add(mid);
            case null {};
          };
        };
      };
    };
    completed.toArray()
  };
};
