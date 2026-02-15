import { ConnectedSocket, MessageBody, SubscribeMessage, WebSocketGateway, WebSocketServer } from "@nestjs/websockets";
import { Server, Socket } from 'socket.io';
import { ChatQueueRequest, ChatQueueResponse } from "src/dto/chatQueue.dto";
import { ChatMessageRequest, ChatMessageResponse } from "src/dto/chatMessage.dto";

@WebSocketGateway(80, { namespace: 'chat' })
export class ChatGateway {

    @WebSocketServer()
    server: Server;

    @SubscribeMessage('queue')
    handleQueue(
        @MessageBody() data: ChatQueueRequest,
        @ConnectedSocket() client: Socket
    ): ChatQueueResponse {
        let queueData: ChatQueueResponse = {
            status: '',
            roomId: ''
        }
        //create a service to match users
        return queueData; 
    }

    @SubscribeMessage('join')
    handleJoinRoom(
        @MessageBody() data: { roomId: string },
        @ConnectedSocket() client: Socket
    ) {
        client.join(data.roomId);
    }

    @SubscribeMessage('chit')
    handleMessage(
        @MessageBody() data: ChatMessageRequest,
        @ConnectedSocket() client: Socket
    ) {
        let date = new Date();
        let messageData: ChatMessageResponse = {
            messageId: date.getSeconds().toString() + date.getMilliseconds().toString(),
            message: data.message,
            senderId: data.senderId,
            dateTime: date.toDateString()
        }
        this.server.to(data.roomId).emit("chat", messageData);
    }

}