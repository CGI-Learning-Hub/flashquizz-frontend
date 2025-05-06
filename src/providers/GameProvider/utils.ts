import { QuestionType } from "@/core/enum/questionType";

export const mockQuestion = {
  id: 5,
  type: QuestionType.MULTIPLE,
  orderNum: 1,
  title: "Question Culture Générale",
  time: 30,
  poll: false,
  scoreable: true,
  questionText: "Quel est la couleur du petit dinosaure",
  mediaFile: null,
  mediaLink: null,
  mediaType: null,
  choices: [],
  completeMediaType: null,
};
