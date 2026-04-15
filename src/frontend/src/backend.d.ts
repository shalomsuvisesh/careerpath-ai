import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type CareerPathId = bigint;
export type ModuleId = bigint;
export type Timestamp = bigint;
export type PhaseId = bigint;
export interface InterviewQuestion {
    id: QuestionId;
    title: string;
    tips: Array<string>;
    category: QuestionCategory;
    followUps: Array<string>;
}
export type QuestionId = bigint;
export interface AssessmentQuestion {
    id: bigint;
    text: string;
    options: Array<string>;
}
export interface Phase {
    id: PhaseId;
    title: string;
    description: string;
    modules: Array<Module>;
}
export interface UserProfilePublic {
    principal: UserId;
    selectedCareerPathId?: CareerPathId;
    name: string;
    email: string;
    completedAssessment: boolean;
}
export interface RecommendedPath {
    fitScore: bigint;
    careerPathId: CareerPathId;
    reasoning: string;
}
export type UserId = Principal;
export interface AssessmentAnswer {
    questionIndex: bigint;
    selectedOption: bigint;
}
export interface AssessmentResult {
    completedAt: Timestamp;
    userId: UserId;
    answers: Array<AssessmentAnswer>;
    recommendedPaths: Array<RecommendedPath>;
}
export interface Resource {
    url: string;
    title: string;
    resourceType: string;
}
export interface CareerPath {
    id: CareerPathId;
    title: string;
    description: string;
    salaryRange: string;
    requiredSkills: Array<string>;
    phases: Array<Phase>;
}
export interface Module {
    id: ModuleId;
    title: string;
    duration: string;
    resources: Array<Resource>;
    description: string;
}
export enum QuestionCategory {
    situational = "situational",
    technical = "technical",
    behavioral = "behavioral"
}
export interface backendInterface {
    bookmarkQuestion(questionId: QuestionId): Promise<boolean>;
    getAssessmentQuestions(): Promise<Array<AssessmentQuestion>>;
    getAssessmentResult(): Promise<AssessmentResult | null>;
    getBookmarkedQuestions(): Promise<Array<InterviewQuestion>>;
    getCareerPath(id: CareerPathId): Promise<CareerPath | null>;
    getCareerPaths(): Promise<Array<CareerPath>>;
    getInterviewQuestions(category: QuestionCategory | null): Promise<Array<InterviewQuestion>>;
    getModuleProgress(careerPathId: CareerPathId): Promise<Array<ModuleId>>;
    getUserProfile(): Promise<UserProfilePublic | null>;
    saveAssessmentResult(answers: Array<AssessmentAnswer>): Promise<AssessmentResult>;
    saveUserProfile(name: string, email: string): Promise<void>;
    selectCareerPath(careerPathId: CareerPathId): Promise<void>;
    updateModuleProgress(careerPathId: CareerPathId, moduleId: ModuleId, completed: boolean): Promise<void>;
}
