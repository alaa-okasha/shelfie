import { Link } from "expo-router";
import { StyleSheet, Text, View, Image } from "react-native";
import logo from "../assets/logo-light.png";

const Home = () => {
  return (
    <View style={styles.container}>
      <Image source={logo} style={{ height: 200, width: 200 }} />
      <Text>Home</Text>
      <Text>List</Text>
      <Link href="/about">about</Link>
      <Link href="/contact">contact</Link>
    </View>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: {
    flex: 1,

    alignItems: "center",
    justifyContent: "center",
  },
});
