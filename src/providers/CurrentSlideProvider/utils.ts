import { Choice } from "@/types/model/Choice.model";
import { Question } from "@/types/model/Question.model";

export const areQuestionsEqual = (q1: Question, q2: Question): boolean => {
  // Liste des clés à comparer pour les champs primitifs de Question
  const primitiveFields: (keyof Omit<Question, "choices">)[] = [
    "id",
    "type",
    "orderNum",
    "title",
    "time",
    "poll",
    "points",
    "questionText",
    "mediaFile",
  ];

  // Comparaison des champs primitifs
  for (const field of primitiveFields) {
    if (q1[field] !== q2[field]) return false;
  }

  // Vérifier la longueur des tableaux de choix
  if (q1.choices.length !== q2.choices.length) return false;

  // Liste des clés à comparer pour chaque choix
  const choiceFields: (keyof Choice)[] = ["id", "questionId", "title", "isCorrect"];

  // Comparaison des objets choices dans l'ordre
  return q1.choices.every((choice1, index) => {
    const choice2 = q2.choices[index];
    return choiceFields.every(field => choice1[field] === choice2[field]);
  });
};
