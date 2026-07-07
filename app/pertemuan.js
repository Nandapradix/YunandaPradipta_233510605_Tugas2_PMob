import { FlatList, Text, View } from "react-native";
import { pertemuan } from "../data/data";

export default function Pertemuan() {
  return (
    <FlatList
      data={pertemuan}
      keyExtractor={(item) => item.id}
      ListHeaderComponent={() => (
        <Text
          style={{
            fontSize: 24,
            fontWeight: "bold",
            padding: 20
          }}
        >
          Daftar Pertemuan
        </Text>
      )}
      ItemSeparatorComponent={() => (
        <View
          style={{
            height: 1,
            backgroundColor: "#ccc"
          }}
        />
      )}
      ListEmptyComponent={() => (
        <Text style={{ textAlign: "center", marginTop: 20 }}>
          Data kosong
        </Text>
      )}
      renderItem={({ item }) => (
        <View style={{ padding: 20 }}>
          <Text>{item.matkul}</Text>
          <Text>Pertemuan {item.pertemuan}</Text>
          <Text>{item.topik}</Text>
          <Text>{item.tanggal}</Text>
        </View>
      )}
    />
  );
}