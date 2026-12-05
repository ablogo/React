import { View, Text, Image, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import BackButton from './backButton';

type Props = {
  name: string,
  avatarUrl: string,
  onPress: () => void
};

const ChatHeader = (props: Props) => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.headerContainer}>
        <View style={[styles.item, { flex:1 }]}>
          <BackButton onPress={props.onPress} />
        </View>
        <View style={[styles.item, { alignItems: 'center', flex:1 }]}>
          <Text style={styles.userName}>{props.name}</Text>
        </View>
        <View style={[styles.item, { alignItems: 'flex-end', flex:1 }]}>
          <Image source={{ uri: props.avatarUrl }} style={styles.avatar} />
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: '#fff',
    // Ensures the header respects the safe area on devices with notches
  },
  headerContainer: {
    flexDirection: 'row',
    flex: 1,
    justifyContent: 'flex-start',
    height: 100, // Standard header height
    paddingHorizontal: 15,
    padding: 10,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  item: {
    marginHorizontal: 1,
    padding: 1,
    color: 'white',
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 20,
  },
  userName: {
    alignSelf: 'center',
    marginTop: 10,
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default ChatHeader;