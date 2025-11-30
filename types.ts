export interface Option {
  label: string;
  score: number;
}

export interface Question {
  id: number;
  text: string;
  options: Option[];
}

export interface ResultType {
  type: string;
  title: string;
  description: string;
  colorFrom: string;
  colorTo: string;
  textColor: string;
  tags: string[];
}

export enum AppScreen {
  GATE = 'GATE',
  QUIZ = 'QUIZ',
  RESULT = 'RESULT',
}
