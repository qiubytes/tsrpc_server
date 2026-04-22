import * as path from "path";
import { HttpServer, WsServer } from "tsrpc";
import { serviceProto } from "./shared/protocols/serviceProto";

// Create the Server
const server = new HttpServer(serviceProto, {
    port: 3000,
    // Remove this to use binary-only mode (remove from the client too)
    json: true,
});

// 2. 新增的 WebSocket 服务，专门用于实时消息
const wsServer = new WsServer(serviceProto, {
    port: 3001, // WebSocket 服务端口，与 HTTP 不同即可
    json: true,
    // ... 其他配置
});
// 监听客户端发来的 'Chat' 消息
// 在这里为 wsServer 添加消息监听 //第一个参数只能是已经定义了的消息名称
wsServer.listenMsg('Hello', (call) => {
    // 此时 call.msg 已经自动获得了你在 MsgChat.ts 中定义的类型
    console.log(call.conn.id);
    console.log(`收到消息: ${call.msg.username}`);
    call.logger.log(`收到消息: ${call.msg.username}`);
    wsServer.broadcastMsg('Hello', call.msg);
});
// Initialize
async function init() {
    // Auto implement APIs
    await server.autoImplementApi(path.resolve(__dirname, 'api'));

    // TODO
    // Prepare something... (e.g. connect the db)
};

// Entry
async function main() {
    await init();
    await server.start();
    await wsServer.start();
};
main();