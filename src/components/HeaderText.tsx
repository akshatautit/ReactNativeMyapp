import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const HeaderText = () => {
    return (
        <View style={ styles.headercontainer}>
            <Text style={styles.texts}>Hello All2</Text>
            <Text style={styles.texts}>What Are You Looking For?</Text>
        </View>
    )
}

export default HeaderText

const styles = StyleSheet.create({
    texts: {
        fontSize: 20,
        fontWeight: 'bold',
        paddingLeft: 10,
        marginTop: 10,
        backgroundColor:'#d89797'
    },
   headercontainer : {
    marginBottom:20,
    backgroundColor: '#d89797',
    borderRadius:10
}
})