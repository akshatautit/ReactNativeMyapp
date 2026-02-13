import { StyleSheet, TextInput, View } from 'react-native';
import React from 'react';

type SearchBoxProps = {
  value: string;
  onChange: (text: string) => void;
};

const SearchBox = ({ value, onChange }: SearchBoxProps) => {
  return (
    <TextInput
      placeholder="Search..."
      value={value}
      onChangeText={onChange}
      style={styles.input}
    />
  );
};


export default SearchBox

const styles = StyleSheet.create({
    
  buttonText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '600',
  },

    input:{
       padding:10,
       borderColor:"#000",
       borderWidth:1,
       backgroundColor:'#fbd3ef',
       color:"#000",
       fontWeight:'bold',
       borderRadius:10
    }
});