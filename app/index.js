import { View, Button } from "react-native";
import { router } from "expo-router";

export default function Home() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        padding: 20,
        gap: 15
      }}
    >
      <Button
        title="Ringkasan Mata Kuliah"
        onPress={() => router.push("/matkul")}
      />

      <Button
        title="Daftar Pertemuan"
        onPress={() => router.push("/pertemuan")}
      />

      <Button
        title="Jadwal Per Hari"
        onPress={() => router.push("/jadwal")}
      />
    </View>
  );
}