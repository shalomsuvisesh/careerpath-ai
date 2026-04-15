import Common "common";

module {
  public type QuestionCategory = {
    #behavioral;
    #technical;
    #situational;
  };

  public type InterviewQuestion = {
    id : Common.QuestionId;
    category : QuestionCategory;
    title : Text;
    tips : [Text];
    followUps : [Text];
  };
};
