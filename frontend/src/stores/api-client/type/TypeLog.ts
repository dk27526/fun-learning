export interface TLog {
  id: string;
  message: string;
  type: string;
  body?: any;
  otherData?: any;
  userId?: string;
  createdAt?: Date;
}
