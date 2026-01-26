export type TAPIValidationError = {
  details: Array<{
    message: string;
    path: Array<string>;
    type: string;
    context: any;
  }>;
  [otherInfo: string]: any;
};