import Map "mo:core/Map";
import Set "mo:core/Set";
import List "mo:core/List";
import Principal "mo:core/Principal";
import Nat "mo:core/Nat";
import UserTypes "types/user";
import AssessmentTypes "types/assessment";
import CareerTypes "types/career";
import InterviewTypes "types/interview";
import Common "types/common";
import CareerLib "lib/career";
import InterviewLib "lib/interview";
import UserMixin "mixins/user-api";
import AssessmentMixin "mixins/assessment-api";
import InterviewMixin "mixins/interview-api";

actor {
  // ── Persistent state ───────────────────────────────────────────────────────
  let userProfiles      = Map.empty<Principal, UserTypes.UserProfile>();
  let assessmentResults = Map.empty<Principal, AssessmentTypes.AssessmentResult>();
  let bookmarks         = Map.empty<Principal, Set.Set<Common.QuestionId>>();
  let moduleProgress    = Map.empty<Text, Bool>();

  // Seeded once — career paths and interview questions live here
  let careerPaths       = CareerLib.seedCareerPaths();
  let interviewQuestions = InterviewLib.seedQuestions();

  // ── Mixin composition ──────────────────────────────────────────────────────
  include UserMixin(userProfiles);
  include AssessmentMixin(userProfiles, assessmentResults, careerPaths);
  include InterviewMixin(interviewQuestions, bookmarks, moduleProgress);
};
