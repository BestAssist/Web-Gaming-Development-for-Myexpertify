import Config from "config/index";
import { io } from "socket.io-client";

export default class SlotSocketManager {
    static _instance = null;

    socket;
    authData;

    static getInstance() {
        if (SlotSocketManager._instance === null)
            SlotSocketManager._instance = new SlotSocketManager();

        return SlotSocketManager._instance;
    }

    connect() {
        try {
            this.socket = io(Config.Root.slotSocketUrl, { 
                transports: ['websocket'],
                reconnection: true,
                reconnectionDelay: 1000,
                timeout: 5000
            });
            let self = this;

            this.socket.on('connect', function () {
                console.log('Slot socket connected');
            });

            this.socket.on('connect_error', function () {
                console.log('Slot socket connection error - check if backend is running on port 5000');
            });

            this.socket.on('betResult', function (response) {
                const message = { type: 'playzelo-Slot-BetResult', data: response };
                self.postMessage(message);
            });
        } catch (error) {
            console.log('Failed to initialize slot socket');
        }
    }

    postMessage(message) {
        window.postMessage(message, '*');
    }

    disconnect() {
        this.socket.disconnect();
    }

    joinBet(data) {
        this.socket.emit('joinBet', data)
    }
}