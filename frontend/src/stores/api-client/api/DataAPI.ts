import Request from '../Request.utils'
export interface ISetConfigRequestBody {
  menu?: any;
  tables?: any;
}


class DataAPI {
  setConfig = async (body: ISetConfigRequestBody) => {
    const res = await Request.call('/api/generate-data/set-config', 'POST', undefined, undefined, body, );
    return res;
  }
  getConfig = async () => {
    const res = await Request.call('/api/general-data/restaurant-config', 'GET', undefined, undefined, undefined, );
    return res;
  }
}
export default new DataAPI()