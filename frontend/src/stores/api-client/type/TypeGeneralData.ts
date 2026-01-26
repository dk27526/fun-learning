
export type TGeneralData = {
  id: string;
  userId: string;
  type: string;
  name: string;
  field1?: string;
  field2?: string;
  data?: any;
  // db fields
  createdAt?: string;
  updatedAt?: string;
}

export type TPromptItem = {
  id?: string;
  name: string;
  description?: string;
  thumbnail?: string;
  category?: string;
  prompt: string;
  pin?: number;
  fields?: {
    id: string;
    name: string;
    type: string;
  }[];
}
