import { View, Text, Button } from "react-native";
import { router } from "expo-router";

export default function HomeScreen() {
  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center", gap: 12 }}>
      <Text style={{ fontSize: 24, fontWeight: "600" }}>Archive Lens</Text>
      <Text style={{ paddingHorizontal: 24, textAlign: "center" }}>
        Preserve Today for Tomorrow — explore archival stories by location.
      </Text>
      <Button title="Open Map" onPress={() => router.push("/map")} />
    </View>
  );
}
