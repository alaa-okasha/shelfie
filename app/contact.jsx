import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { Link } from "expo-router";

const contact = () => {
  return (
    <View style={styles.container}>
      <Text>contact</Text>
      <Link href="/">Back home</Link>
    </View>
  );
};

export default contact;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 40,
    alignItems: "center",
    justifyContent: "center",
  },
});
