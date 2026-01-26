export type TRequest = {
  id: string;
  deviceId: string;
  userId?: string;
  prompt: string;
  promptId?: string;
  data: any;
  images?: string;
  resultImage?: string;
  rawResult?: string;
  status?: 'queued' | 'processing' | 'completed' | 'failed';
  // db fields
  createdAt?: string;
  updatedAt?: string;
}
