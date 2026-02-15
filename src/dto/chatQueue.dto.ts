import { Expose } from "class-transformer";
import { IsArray, IsNotEmpty, IsString } from "class-validator";


export class ChatQueueRequest {

    @IsString()
    @IsNotEmpty()
    readonly userId: string;

    @IsString()
    @IsNotEmpty()
    readonly gender: string;

    @IsArray()
    readonly interests: string[]
}


export class ChatQueueResponse {

    @Expose()
    status: string;
    @Expose()
    roomId: string;
}