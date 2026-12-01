import { router, useLocalSearchParams } from 'expo-router';
import React, { useState, useContext, useEffect, useRef } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet } from 'react-native';

import { WsClientContext } from '@/hooks/wsContext';
import { Message } from '@/types/types';
import ChatHeader from '@/components/chatHeader';

const ChatPage = () => {
    const { user_id, avatar_url } = useLocalSearchParams();
    const ws = useContext(WsClientContext);
    const [count, setCounter] = useState(0);
    const [message, setMessage] = useState<Message[]>([]);
    const [inputText, setInputText] = useState('');
    const [selectedId, setSelectedId] = useState('');
    const inputRef = useRef(null);

    const ref = React.useRef<FlatList>(null);

    console.log(user_id);

    load_messages();

    /*useEffect(() => {
        console.log('user chat page msg:', ws.messages);
        if(ws.messages != null) {
            if (Array.isArray(ws.messages)) {
                ws.messages.forEach((element: Messages) => {
                    let m = { ...element, onPress: () => setSelectedId(element.created_at) };
                    setMessage(message => [...message, m]);
                });
            }
        }
    }, []);*/

    function load_messages() {
        ws.setData = null;
        ws.setData = setCounter;
        if (message.length == 0) {
            let messages = ws.get_messages(user_id.toString());
            messages.forEach((element: Message) => {
                if (element.created_at != ws.new_message?.created_at) {
                    setMessage(p => [...p, element]);
                }
            });
        }
    }

    function selectItem(id: string){
        if (selectedId == id){
            setSelectedId('');
        }
        else {
            setSelectedId(id);
        }
    }

    useEffect(() => {
        console.log('msg length: ' + message.length);
        console.log('user chat page msg:', ws.new_message);
        
        if (ws.new_message && ws.new_message.sender === user_id) {
            ws.new_message.already_read = true;
            if (Array.isArray(ws.new_message)) {
                ws.new_message.forEach((element: Message) => {
                    setMessage([...message, element]);
                });
            }
            else {
                let r = {
                    sender: ws.new_message?.sender,
                    receiver: ws.new_message?.receiver,
                    message: ws.new_message?.message,
                    created_at: ws.new_message?.created_at,
                    sended: ws.new_message?.sended,
                    already_read: false,
                }
                setMessage([...message, r]);
            }
        }
    }, [count]);

    const handleSendMessage = () => {
        if (inputText.trim()) {
            let id = Date.now().toString();
            console.log(id);
            let new_msg = {
                sender: '',
                receiver: user_id.toString(),
                message: inputText,
                created_at: id,
                sended: false,
                already_read: false,
            };
            setMessage([...message, new_msg]);
            ws.messages.push(new_msg);
            ws?.send_message(JSON.stringify(new_msg));
            setInputText('');
        }
    };

    const renderMessage = ({ item }: { item: Message }) => {
        let backgroundColor = item.created_at === selectedId ? 'yellow' : '';
        let color = item.created_at === selectedId ? 'white' : 'black';

        return (
            <View style={[styles.messageBubble, item.sender !== user_id ? styles.myMessage : styles.otherMessage]}>
                <TouchableOpacity onPress={() => selectItem(item.created_at) } style={[{ backgroundColor }]}>
                    <Text style={styles.messageText}>{item.message}</Text>
                </TouchableOpacity>
            </View>)
    };

    return (
        <View style={styles.container}>
            <ChatHeader name={user_id.toString()} avatarUrl={avatar_url.toString()} onPress={() => router.back()} />
            <FlatList
                //ref={ref}
                data={ [...message].reverse() }
                renderItem={ renderMessage }
                keyExtractor={item => item.created_at }
                contentContainerStyle={styles.messageList}
                //initialScrollIndex={message.length}
                /*getItemLayout={(data, index) => (
                    { length: message.length, offset: message.length * index, index }
                )}*/
                //onContentSizeChange={() => { ref.current?.scrollToEnd();}}
                inverted // To display latest messages at the bottom
            />
            <View style={styles.inputContainer}>
                <TextInput
                    autoFocus={true}
                    style={styles.textInput}
                    value={inputText}
                    onChangeText={setInputText}
                    placeholder="Type a message..."
                />
                <TouchableOpacity style={styles.sendButton} onPress={handleSendMessage}>
                    <Text style={styles.sendButtonText}>Send</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5'
    },
    messageList: {
        paddingHorizontal: 10,
        paddingVertical: 10,
    },
    messageBubble: {
        padding: 10,
        borderRadius: 15,
        marginBottom: 8,
        maxWidth: '80%',
    },
    myMessage: {
        alignSelf: 'flex-end',
        backgroundColor: '#DCF8C6',
    },
    otherMessage: {
        alignSelf: 'flex-start',
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#E0E0E0',
    },
    messageText: {
        fontSize: 16,
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 10,
        paddingVertical: 8,
        backgroundColor: '#FFFFFF',
        borderTopWidth: 1,
        borderTopColor: '#E0E0E0',
    },
    textInput: {
        flex: 1,
        height: 40,
        borderWidth: 1,
        borderColor: '#E0E0E0',
        borderRadius: 20,
        paddingHorizontal: 15,
        marginRight: 10,
        fontSize: 16,
    },
    sendButton: {
        backgroundColor: '#007AFF',
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderRadius: 20,
    },
    sendButtonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: 'bold',
    },
});

export default ChatPage;