import { Text, View } from "react-native";



export default function HomeScreen() {
  return (
    <View
      className="w-full flex-1 items-center justify-center">
      <Text
        style={{
          color: '#0B8457'
        }}
        className="text-3xl font-bold">
        Home Screen
      </Text>
    </View>
  );
}
