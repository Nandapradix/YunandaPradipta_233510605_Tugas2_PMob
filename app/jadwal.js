import { SectionList, Text, View } from "react-native";
import { jadwal } from "../data/data";

export default function Jadwal() {
  return (
    <SectionList
      sections={jadwal}
      keyExtractor={(item, index) => item.matkul + index}
      renderSectionHeader={({ section }) => (
        <View
          style={{
            backgroundColor: "#007bff",
            padding: 10
          }}
        >
          <Text
            style={{
              color: "white",
              fontWeight: "bold",
              fontSize: 18
            }}
          >
            {section.title}
          </Text>
        </View>
      )}
      renderItem={({ item }) => (
        <View
          style={{
            padding: 15,
            backgroundColor: "#eee",
            marginBottom: 5
          }}
        >
          <Text>{item.matkul}</Text>
          <Text>Ruang : {item.ruang}</Text>
          <Text>Jam : {item.jam}</Text>
        </View>
      )}
    />
  );
}