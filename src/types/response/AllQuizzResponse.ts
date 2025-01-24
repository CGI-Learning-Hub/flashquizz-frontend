export interface AllQuizzResponse {
  id: number;
  title: string;
  creationDate: Date;
  deleted: boolean;
  image: string;
  public: boolean;
  questions: number;
}
