import { Image, ImageBackground, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import Card from '../components/Card'
import SearchBox from '../components/SearchBox'
import Cards from '../components/Cards.json'
import HeaderText from '../components/HeaderText'
import Icon from 'react-native-vector-icons/Ionicons';

const HomeScreen = ({ navigation }: any) => {
  const [searchText, setSearchText] = useState('')

  const filteredCards = Cards.filter(
    (item) =>
      item.title.toLowerCase().includes(searchText.toLowerCase()) ||
      item.desc.toLowerCase().includes(searchText.toLowerCase())
  )

  return (

    <View style={{ flex: 1, marginTop: 20 }}>

      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.navigate('Form')}>
          <Icon name="menu" size={28} color="#000" />
        </TouchableOpacity>

        <Image
          source={{ uri: "https://reactnative.dev/img/tiny_logo.png" }}
          style={styles.logo}
          resizeMode="contain"
        />
        {/* <View style={{ width: 28 }} /> */}
      </View>

      {/* CONTENT */}
      <View style={{ flex: 1, backgroundColor: '#dfaeae' }}>

        <ScrollView contentContainerStyle={{ padding: 32 }}>
          <HeaderText />
          <SearchBox
            value={searchText}
            onChange={setSearchText}
          />

          <View style={styles.Innerview}>
            {filteredCards.map((item) => (
              <Card
                key={item.id}
                img={item.img}
                title={item.title}
                desc={item.desc}
              />
            ))}
          </View>
        </ScrollView>

      </View>

    </View>

  )

}

export default HomeScreen

const styles = StyleSheet.create({
  Innerview: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    justifyContent: 'space-evenly',
    marginVertical: 20,
    gap: 20,
    paddingBottom: 150,
  },
  header: {
    // height: 60,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    backgroundColor: '#ebabab',
    borderColor: "#0e0606",
    borderWidth: 1,
    alignItems: 'center',
    padding: 10,
    paddingTop: 5


  },
  logo: {
    width: 40,
    height: 40,


  }


})
