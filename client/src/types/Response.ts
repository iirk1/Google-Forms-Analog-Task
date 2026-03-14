import type { Question } from "./Question";

export type Answer = {
  questionId: string;
  value: string;
};

export type Response = {
  id: string;
  formId: string;
  answers: Answer[];
};

export type UserResponse = {
  id: string;
  answers: Answer[];
};

export type GetFormResponsesServerResponse = {
  data: {
    form: {
      id: string;
      title: string;
      questions: Question[];
    };
    answers: UserResponse[];
  };
};

export type TransformedFormResponses = {
  title: string;
  questions: Question[];
  responses: UserResponse[];
};
