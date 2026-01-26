export interface TPost {
  id: string;
  userId: string;
  content: string;
  media?: any[];     
  data?: any[];  
  reactCount?: number;
  commentCount?: number;
  createdAt?: Date;
  updatedAt?: Date;
}