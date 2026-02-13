import { FlatList, StyleSheet, View } from 'react-native'
import React, { useState } from 'react'
import Card from "../components/Card"
import Cards from "./Cards.json"
import SearchBox from './SearchBox'

const Search = () => {
  const [searchText, setSearchText] = useState("")

  const filteredCards = Cards.filter(
    (item) =>
      item.title.toLowerCase().includes(searchText.toLowerCase()) ||
      item.desc.toLowerCase().includes(searchText.toLowerCase())
  )

  return (
    <View style={styles.container}>
      <SearchBox
        value={searchText}
        onChange={setSearchText}
      />

      <FlatList
        data={filteredCards}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <Card title={item.title} desc={item.desc} />
        )}
      />
    </View>
  )
}

export default Search

const styles = StyleSheet.create({
  container: {
    flex: 1, 
    padding:10,
    

  },
  
  
})
