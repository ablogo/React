import { getStorageItem } from "@/hooks/useStorageState";
import { Friend, Message } from "@/types/types";

const wsURL = process.env.EXPO_PUBLIC_WS_URL;

export default class WebSocketClient {
    is_closed: boolean = true;
    socket: WebSocket | undefined;
    messages: Message[] = [];
    new_message: Message | null = null;
    setData: any;
    count = 0;

    constructor(/*url: string*/) {
        //this.url = url;
        //this.start();
    }

    start() {
        try {
            if (this.socket?.readyState !== WebSocket.OPEN) {
                this.socket = new WebSocket(wsURL! + getStorageItem('token'));
                this.add_listeners();
                this.is_closed = false;
            }
            else {
                console.warn('WebSocket is already open.');
            }
        }
        catch (error: any) {
            console.log(error.description);
        }
    }

    on_message(event: any) {
        if (event != undefined) {
            const receivedData = JSON.parse(event.data);
            this.messages.push(receivedData);

            console.log('Parsed data:', receivedData);
            //console.log('old new message:', this.new_message);
            this.new_message = receivedData;
            
            //console.log('new new message:', this.new_message);
            if (typeof this.setData === 'function'){
                this.count += 1;
                console.log('ws internal count: ' + this.count);
                this.setData(this.count);
            }
            return receivedData;
        }
    }

    get_messages(user_id: string): Message[] {
        try {
            //console.log('user id: ' + user_id + '\n' + JSON.stringify(this.messages));
            let r = this.messages.filter((value, index) => {
                return value.sender == user_id || (value.receiver === user_id && value.sender == '') ;
            });
            //console.log('msg returned: ' + JSON.stringify(r));
            return r;
        }
        catch (error: any) {
            console.log(error.description);
            return [];
        }
    }

    add_listeners() {
        try {

            this.socket?.addEventListener('open', (event) => {
                console.log('WebSocket connection established!', event);
            });

            this.socket?.addEventListener('message', (event) => { this.on_message(event) });

            this.socket?.addEventListener('close', (event) => {
                this.is_closed = true;
                console.log('WebSocket connection closed:', event.code, event.reason);
            });

            this.socket?.addEventListener('error', (error) => {
                if (this.socket?.readyState === WebSocket.OPEN) {
                }
                console.error('WebSocket error:', error);
            });
        }
        catch (e: any) {
            console.log(e.description);
        }
    }

    send_message(message: string) {
        try {
            if (this.socket?.readyState === WebSocket.OPEN) {
                this.socket.send(message);
                console.log('Message sent:', message);
            }
            else {
                this.is_closed = true;
                console.warn('WebSocket is not open. Cannot send message.');
            }
        }
        catch (e: any) {
            console.log(e.description);
        }
    }
}