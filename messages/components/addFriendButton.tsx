import { View, Pressable, StyleSheet } from 'react-native';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

type Props = {
  onPress: () => void;
};

export default function AddFriendButton({ onPress }: Props) {
  return (
    <View style={styles.circleButtonContainer}>
      <Pressable onPress={onPress}>
        <MaterialIcons name="person-add" color="" size={26} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  circleButtonContainer: {
    alignSelf: 'flex-end',
    flex: 1,
    borderRadius: 50,
    padding: 10,
  },
  circleButton: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 50,
    backgroundColor: '#fff',
  },
});
