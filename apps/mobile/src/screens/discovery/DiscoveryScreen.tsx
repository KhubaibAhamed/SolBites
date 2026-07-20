import { View, Text, FlatList } from "react-native";
// Reuses the same lib/api/chefApi hooks as web — only the presentation layer differs.

export default function DiscoveryScreen() {
  return (
    <View>
      <Text>Nearby chefs (mirrors apps/web discovery page)</Text>
      {/* <FlatList data={chefs} renderItem={...} /> */}
    </View>
  );
}
