export interface Course {
  _id?: string;
  title: string;
  instructor: string;
  category: string;
  level: string;
  duration: number;
  price: number;
  students: number;
  description: string;
  status: string;
  createdAt?: string;
}