import type { Question } from "./Question";

export type Form = {
  id: string;
  title: string;
  description: string;
  questions: [Question];
};

export type FormResponse = {
  data: {
    forms: Form[];
  };
};
