import Request from '../Request.utils'
export interface IGenImageS3RequestBody {
  fields?: object | null;
  images?: any[] | null;
  promptId: string;
}
export interface IGetPromptsRequestQuery {
  menu?: any;
  tables?: any;
}
export interface IListPromptsRequestQuery {
  category?: string;
  keyword?: string;
  limit?: number;
  offset?: number;
  sort_field?: string;
  sort_order?: 'ASC' | 'DESC';
}
export interface IUpsertPromptRequestBody {
  category?: string | null | '';
  data?: object | null;
  description?: string;
  descriptionVN?: string;
  fields?: {
    excludePromptValue?: string;
    id: string;
    isMultiple?: boolean;
    isRequired?: boolean;
    maxImages?: number;
    name: string;
    nameVN?: string;
    options?: {
      id: string;
      name: string;
      nameVN?: string;
    }[];
    promptField?: string;
    type: string;
  }[];
  id?: string;
  name: string;
  nameVN?: string;
  pin?: number;
  prompt: string;
  thumbnail?: string;
}
export interface IDeletePromptRequestBody {
  id: string;
}
export interface IListRequestsRequestQuery {
  deviceId?: string;
  limit?: number;
  offset?: number;
  prompt?: string;
  sortField?: string;
  sortOrder?: 'ASC' | 'DESC';
  status?: 'queued' | 'processing' | 'completed' | 'failed' | '';
  testingAll?: boolean;
  userId?: string;
}
export interface IGetRequestStatusRequestQuery {
  requestId: string;
}
export interface IDeleteRequestRequestBody {
  requestId: string;
}
export interface IRetryRequestRequestBody {
  requestId: string;
}
export interface IUpsertBannerRequestBody {
  data?: object | null;
  description?: string;
  descriptionVN?: string;
  id?: string;
  name: string;
  nameVN?: string;
  pin?: '';
  thumbnail?: string;
  url?: string;
}
export interface IDeleteBannerRequestBody {
  id: string;
}
export interface IListBannerRequestQuery {
  keyword?: string;
  limit?: number;
  offset?: number;
  sort_field?: string;
  sort_order?: 'ASC' | 'DESC';
}
export interface IUpsertCategoryRequestBody {
  id?: string;
  name: string;
  nameVN?: string;
  number?: number | null;
  orderNumber: number;
  slug: string;
}
export interface IDeleteCategoryRequestBody {
  id: string;
}
export interface IListCategoriesRequestQuery {
  keyword?: string;
  limit?: number;
  offset?: number;
  sort_field?: string;
  sort_order?: 'ASC' | 'DESC';
}
export interface IEditResultImageRequestBody {
  customPrompt: string;
  images: {
    fileName?: string;
    s3Url: string;
  }[];
  promptId: string;
}


class AiAPI {
  genImage = async () => {
    const res = await Request.call('/api/ai/gen-image', 'POST', undefined, undefined, undefined, );
    return res;
  }
  genImageS3 = async (body: IGenImageS3RequestBody) => {
    const res = await Request.call('/api/ai/gen-image-s3', 'POST', undefined, undefined, body, );
    return res;
  }
  genImageWithFiles = async (formData: FormData) => {
    const res = await Request.postMultipart('/api/ai/gen-image', formData);
    return res;
  }
  getPrompts = async (query: IGetPromptsRequestQuery) => {
    const res = await Request.call('/api/ai/get-prompts', 'GET', undefined, query, undefined, );
    return res;
  }
  listPrompts = async (query: IListPromptsRequestQuery) => {
    const res = await Request.call('/api/ai/list-prompts', 'GET', undefined, query, undefined, );
    return res;
  }
  upsertPrompt = async (body: IUpsertPromptRequestBody) => {
    const res = await Request.call('/api/ai/upsert-prompt', 'POST', undefined, undefined, body, );
    return res;
  }
  deletePrompt = async (body: IDeletePromptRequestBody) => {
    const res = await Request.call('/api/ai/delete-prompt', 'POST', undefined, undefined, body, );
    return res;
  }
  listRequests = async (query: IListRequestsRequestQuery) => {
    const res = await Request.call('/api/ai/requests', 'GET', undefined, query, undefined, );
    return res;
  }
  getRequestStatus = async (query: IGetRequestStatusRequestQuery) => {
    const res = await Request.call('/api/ai/request-status', 'GET', undefined, query, undefined, );
    return res;
  }
  deleteRequest = async (body: IDeleteRequestRequestBody) => {
    const res = await Request.call('/api/ai/delete-request', 'POST', undefined, undefined, body, );
    return res;
  }
  retryRequest = async (body: IRetryRequestRequestBody) => {
    const res = await Request.call('/api/ai/retry-request', 'POST', undefined, undefined, body, );
    return res;
  }
  upsertBanner = async (body: IUpsertBannerRequestBody) => {
    const res = await Request.call('/api/ai/upsert-banner', 'POST', undefined, undefined, body, );
    return res;
  }
  deleteBanner = async (body: IDeleteBannerRequestBody) => {
    const res = await Request.call('/api/ai/delete-banner', 'POST', undefined, undefined, body, );
    return res;
  }
  listBanner = async (query: IListBannerRequestQuery) => {
    const res = await Request.call('/api/ai/list-banners', 'GET', undefined, query, undefined, );
    return res;
  }
  upsertCategory = async (body: IUpsertCategoryRequestBody) => {
    const res = await Request.call('/api/ai/upsert-category', 'POST', undefined, undefined, body, );
    return res;
  }
  deleteCategory = async (body: IDeleteCategoryRequestBody) => {
    const res = await Request.call('/api/ai/delete-category', 'POST', undefined, undefined, body, );
    return res;
  }
  listCategories = async (query: IListCategoriesRequestQuery) => {
    const res = await Request.call('/api/ai/list-categories', 'GET', undefined, query, undefined, );
    return res;
  }
  editResultImage = async (body: IEditResultImageRequestBody) => {
    const res = await Request.call('/api/ai/edit-result-image', 'POST', undefined, undefined, body, );
    return res;
  }
}
export default new AiAPI()