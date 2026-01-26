import Request from '../Request.utils'


class TrafficAPI {
  list = async () => {
    const res = await Request.call('/api/traffic-access/list', 'GET', undefined, undefined, undefined, );
    return res;
  }
}
export default new TrafficAPI()