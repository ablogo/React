import React, { useState } from 'react'
import { Text, StyleSheet, View } from 'react-native'

import Background from '../components/background';
import Button from '../components/button';
import theme from '@/styles/theme';
import { colors } from '@/styles/colors';
import { TextIn as TextInput } from '@/components/textInput';
import { emailValidator, nameValidator } from '@/utils/validators';
import { addFriend } from '@/utils/user';

type Props = {
    count: number;
    setCounterFriends: (n: number) => void;
    onCloseModal: () => void;
};

export default function AddFriendScreen({ count, setCounterFriends, onCloseModal }: Props) {
    const [email, setEmail] = useState('');
    const [name, setName] = useState('');
    const [error_email, setErrorEmail] = useState('');
    const [error_name, setErrorName] = useState('');
    const [error_saving, setErrorSaving] = useState('');
    const [isDisabled, setIsDisabled] = useState(false);

    const onSavePressed = async () => {
        setIsDisabled(true);
        const [e1, e2] = emailValidator(email);
        const [p1, p2] = nameValidator(name);

        setErrorEmail('');
        setErrorName('');
        setErrorSaving('');

        if (!e1 || !p1) {
            setErrorEmail(e2);
            setErrorName(p2);
            setIsDisabled(false);
            return;
        }

        let result = await addFriend(email, name);
        console.log('add friend result: ' + result);

        if (result) {
            setCounterFriends(count + 1);
            onCloseModal();
        }
        else {
            setErrorSaving('It was not possible save the information, try again later.')
        }

        setIsDisabled(false);
    }

    return (
        <View style={styles.container}>
            <Background>
                <Text style={styles.error}>{error_saving}</Text>
                <TextInput
                    placeholder="Email"
                    returnKeyType="next"
                    value={email}
                    onChangeText={(text) => setEmail(text)}
                    autoCapitalize="none"
                    textContentType="emailAddress"
                    keyboardType="email-address"
                    error={error_email}
                />
                <TextInput
                    placeholder="Name"
                    returnKeyType="done"
                    value={name}
                    onChangeText={(text) => setName(text)}
                    error={error_name}
                />
                <Button text='Save' onPress={onSavePressed} disabled={isDisabled}></Button>
            </Background>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f0f2f5',
    },
    error: {
        fontSize: 13,
        color: colors.error,
        paddingTop: 8,
        fontWeight: 'bold'
    },
});