import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Card from "../components/Card"
import Cards from "../components/Cards.json"
import { SafeAreaView } from 'react-native-safe-area-context';

const HomeScreen = () => {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.texts}>Hello All </Text>
      <Text style={styles.texts}>What Are You Loking For?</Text>
      <View style={styles.Innerview}>
        {Cards.map((item) => (
          <Card
            key={item.id}
            img={item.img}
            title={item.title}
            desc={item.desc}
          />
        ))}
      </View>
    </SafeAreaView>
  );
};
export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    padding: 16,
   backgroundColor: "rgba(134, 243, 243, 0.4)"
  },

  Innerview: {
    flexDirection: "row",
    alignItems: "center",
    flexWrap: "wrap",
    justifyContent: "space-evenly",
    
  },
  texts: {
    fontSize: 20,
    fontWeight: "bold",
    fontFamily: "",
    paddingLeft:10
  }
});


