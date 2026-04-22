import { ApiCall } from 'tsrpc';
import { ReqLogin, ResLogin } from '../shared/protocols/PtlLogin';
/*
api为请求/响应模型
API 服务 (请求/响应模型)：协议定义放在 src/shared/protocols/Ptl{接口名}.ts，
接口实现放在 src/api/Api{接口名}.ts。
*/
export async function ApiLogin(call: ApiCall<ReqLogin, ResLogin>) {
    if (call.req.username == '1' && call.req.password == '1') {
        call.succ({ user: { id: 1, nickname: '1' } });
    } else {
        call.error('用户名或密码错误');
        call.logger.log('用户名或密码错误');
    }
}