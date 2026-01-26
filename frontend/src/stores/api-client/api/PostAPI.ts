import Request from '../Request.utils'
export interface IListPostRequestQuery {
  keyword?: string;
  limit?: number;
  offset?: number;
  promptId?: string;
  sort_field?: string;
  sort_order?: 'ASC' | 'DESC';
  userId?: string;
}
export interface IUpsertPostRequestBody {
  content: string;
  data?: object;
  id?: string;
  media?: string;
  requestId?: string;
}
export interface IDeletePostRequestBody {
  id: string;
}
export interface IDetailPostRequestQuery {
  id: string;
}


class PostAPI {
  listPost = async (query: IListPostRequestQuery) => {
    const res = await Request.call('/api/post/list', 'GET', undefined, query, undefined, );
    return res;
  }
  upsertPost = async (body: IUpsertPostRequestBody) => {
    const res = await Request.call('/api/post/upsert', 'POST', undefined, undefined, body, );
    return res;
  }
  deletePost = async (body: IDeletePostRequestBody) => {
    const res = await Request.call('/api/post/delete', 'POST', undefined, undefined, body, );
    return res;
  }
  detailPost = async (query: IDetailPostRequestQuery) => {
    const res = await Request.call('/api/community/detail-post', 'GET', undefined, query, undefined, );
    return res;
  }
}
export default new PostAPI()