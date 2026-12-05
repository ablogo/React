import { useFocusEffect, useRouter } from 'expo-router';
import { useContext, useState, useEffect } from 'react';
import { View, Text, FlatList, Image, TouchableOpacity, StyleSheet } from 'react-native';

import { WsClientContext } from '@/hooks/wsContext';
import { getContacts } from '@/utils/user';
import { Friend } from '@/types/types';
import BackButton from '@/components/backButton';
import { colors } from '@/styles/colors';
import CustomModal from '@/components/customModal';
import AddFriendButton from '@/components/addFriendButton';
import AddFriendScreen from '@/screens/addFriend';

type Props = {
    chat: Friend,
};

const ChatListPage = () => {
    const ws = useContext(WsClientContext);
    const [contacts, setContacts] = useState<Friend[]>([]);
    const [countFriends, setCounterFriends] = useState(0);
    const [count, setCounter] = useState(ws.count);
    const [isModalVisible, setIsModalVisible] = useState(false);
    const router = useRouter();

    //ws.setData = null;
    ws.setData = setCounter;

    function setNewMessage() {
        console.log("set message function start.")
        if (ws.new_message) {
            let something_change = false;
            let contacts_updated = contacts.map((value, index) => {

                console.log('chat 1: ' + value.email + '  ' + value.last_message);
                console.log('chat 2: ' + value.email + '  ' + ws.new_message?.message);

                if (value.email == ws.new_message?.sender && value.last_message_time != ws.new_message.created_at) {
                    value.last_message = ws.new_message.message;
                    value.last_message_time = ws.new_message.created_at;

                    if (!ws.new_message.already_read) {
                        value.unread_message_counter += 1;
                    }
                    
                    console.log('chat counter: ' + value.unread_message_counter);
                    something_change = true;
                }
                return value;
            });
            if (something_change) {
                setContacts(contacts_updated);
            }
        }
    };

    const resetNewMessage = (user_id: string) => {
        let contacts_updated = contacts.map((value, index) => {
            if (value.email == user_id) {
                value.unread_message_counter = 0;
                console.log('reset chat counter: ' + value.unread_message_counter);
            }
            return value;
        });
        setContacts(contacts_updated);
    };

    useEffect(() => {
        let fetchData = async () => {
            const contacts = await getContacts();
            contacts.forEach((element: Friend) => {
                element.unread_message_counter = 0;
                element.avatar_url = 'https://upload.wikimedia.org/wikipedia/en/1/1f/Pok%C3%A9mon_Charizard_art.png';
            });
            setContacts(contacts);
        }
        fetchData();
    }, [countFriends]);

    useFocusEffect(() => {
        setNewMessage();
    },);

    const onAddFriend = () => {
        setIsModalVisible(true);
    };

    const onModalClose = () => {
        setIsModalVisible(false);
    };

    const ChatListItem = (props: Props) => (
        <TouchableOpacity style={styles.chatItem} onPress={() => handleChatPress(props.chat.email, props.chat.avatar_url)}>
            <View style={styles.avatar}>
                <Image source={{ uri: props.chat.avatar_url }} style={styles.avatar} />
            </View>
            <View style={styles.msgNumber}>
                {props.chat.unread_message_counter > 0 && <Text style={styles.newMessage}>{props.chat.unread_message_counter}</Text>}
            </View>
            <View style={styles.chatDetails}>
                <Text style={styles.chatName}>{props.chat.name}</Text>
                {props.chat.last_message &&
                    <Text style={
                        (
                            props.chat.unread_message_counter == 0 ?
                                styles.lastMessage : styles.newMessage
                        )} numberOfLines={2}>{props.chat.last_message + '\n'}
                    </Text>
                }
            </View>
            <Text style={styles.timestamp}>{props.chat.last_message_time && new Date(Number(props.chat.last_message_time)).toLocaleString()}</Text>
        </TouchableOpacity>
    );

    const handleChatPress = (user_id: string, avatar_url: string) => {
        resetNewMessage(user_id);
        router.navigate({
            pathname: '/chat/[user_id]',
            params: { user_id, avatar_url }
        });
    };

    return (
        <View style={styles.container}>
            <View style={styles.container1}>
                <BackButton onPress={() => router.back} />
                <AddFriendButton onPress={onAddFriend} />
            </View>
            <FlatList
                data={contacts}
                keyExtractor={(item) => item.email}
                renderItem={({ item }) => <ChatListItem chat={item} />}
            />
            <CustomModal title='Enter the email and name of your friend' isVisible={isModalVisible} onClose={onModalClose}>
                <AddFriendScreen count={countFriends} setCounterFriends={setCounterFriends} onCloseModal={onModalClose} />
            </CustomModal>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f0f2f5',
    },
    container1: {
        height: 50,
        backgroundColor: colors.chatHeader,
    },
    chatItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 15,
        paddingHorizontal: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#e0e0e0',
        backgroundColor: '#fff',
    },
    avatarPlaceholder: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: '#ccc',
        marginRight: 15,
    },
    chatDetails: {
        flex: 1,
    },
    chatName: {
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    newMessage: {
        fontSize: 14,
        fontWeight: 'bold',
        color: 'green',
    },
    lastMessage: {
        fontSize: 14,
        color: 'gray',
    },
    timestamp: {
        fontSize: 12,
        color: '#999',
    },
    msgNumber: {
        //width: 4,
        marginRight: 10,
    },
    avatar: {
        width: 40,
        height: 40,
        borderRadius: 20,
        marginRight: 10,
    },
});

export default ChatListPage;