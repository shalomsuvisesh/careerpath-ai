import Common "common";

module {
  public type Resource = {
    title : Text;
    url : Text;
    resourceType : Text; // "article", "video", "course", "book"
  };

  public type Module = {
    id : Common.ModuleId;
    title : Text;
    description : Text;
    duration : Text; // e.g. "2 hours"
    resources : [Resource];
  };

  public type Phase = {
    id : Common.PhaseId;
    title : Text;
    description : Text;
    modules : [Module];
  };

  public type CareerPath = {
    id : Common.CareerPathId;
    title : Text;
    description : Text;
    salaryRange : Text; // e.g. "$120k - $200k"
    requiredSkills : [Text];
    phases : [Phase];
  };

  // Internal type tracking per-user module completion
  public type ModuleProgress = {
    userId : Common.UserId;
    moduleId : Common.ModuleId;
    careerPathId : Common.CareerPathId;
    completed : Bool;
    completedAt : ?Common.Timestamp;
  };
};
