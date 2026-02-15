

export class ChatMessageRequest {

    message: string;

    senderId: string;

    roomId: string;

}


export class ChatMessageResponse {

    messageId: string;

    message: string;

    senderId: string;

    dateTime: string;

}