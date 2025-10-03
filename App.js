import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  Button,
  FlatList,
  ActivityIndicator,
} from "react-native";
import * as Contacts from "expo-contacts";

export default function App() {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(false);

  const getContacts = async () => {
    setLoading(true);
    try {
      const { status } = await Contacts.requestPermissionsAsync();
      if (status !== "granted") {
        alert("Permission denied");
        setLoading(false);
        return;
      }
      const { data } = await Contacts.getContactsAsync({
        fields: [Contacts.Fields.PhoneNumbers],
      });
      if (data.length > 0) {
        setContacts(data);
      } else {
        setContacts([]);
      }
    } catch (e) {
      console.error(e);
      alert("Error fetching contacts");
    } finally {
      setLoading(false);
    }
  };
  const renderItem = ({ item }) => {
  const first = item.phoneNumbers?.[0];
  const raw = first?.number ?? first?.digits ?? '';
  const phone = raw.trim() !== '' ? raw : 'No number';

  return (
    <View style={styles.row}>
      <Text style={styles.name}>{item.name ?? '(No name)'}</Text>
      <Text style={styles.phone}>{phone}</Text>
    </View>
  );
};
  return (
    <View style={styles.container}>
      <Button title="Get contacts" onPress={getContacts} />

      {loading && <ActivityIndicator size="large" style={{ marginTop: 16 }} />}

      <FlatList
        style={styles.list}
        data={contacts}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        listEmptyComponent={
          <Text style={{ marginTop: 20 }}>No contacts loaded.</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50,
    backgroundColor: "#fff",
    alignItems: "center",
  },
  list: { marginTop: 20, wifth: "100%", paddingHorizontal: 20 },
  row: {
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#ccc",
  },
  name: { fontSize: 16, fontWeight: "500" },
  phone: { fontSize: 13, color: "#555" },
});
