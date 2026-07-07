import { View, Text } from "react-native";
import { mataKuliah } from "../data/data";

export default function Matkul() {
  return (
    <View style={{ padding: 20 }}>
      <Text
        style={{
          fontSize: 24,
          fontWeight: "bold",
          marginBottom: 15
        }}
      >
        Ringkasan Mata Kuliah
      </Text>

      {mataKuliah.map((item) => (
        <View
          key={item.id}
          style={{
            backgroundColor: "#ddd",
            padding: 15,
            borderRadius: 10,
            marginBottom: 10
          }}
        >
          <Text>Nama : {item.nama}</Text>
          <Text>Kode : {item.kode}</Text>
          <Text>SKS : {item.sks}</Text>
          <Text>Dosen : {item.dosen}</Text>
        </View>
      ))}
    </View>
  );
}