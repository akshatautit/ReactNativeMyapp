import { Image, StyleSheet, Text, View } from "react-native";
import React from "react";

type CardProps = {
    title: string;
    desc: string;
    color?: string;
    img?: string;

};

const Card = ({ title, desc, img }: CardProps) => {
    return (
        <View style={styles.card}>


            <Image
                source={{ uri: img }}
                style={{ width: 90, height: 90, marginBottom:15, borderColor:'#e48cb2', borderWidth:3}}
            />
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.desc}>{desc}</Text>


        </View>
    );
};

export default Card;

const styles = StyleSheet.create({
    card: {
        backgroundColor: "#efdada",
        padding: 16,
        borderRadius: 10,
        width: 120,
        borderColor:'#070707', borderWidth:1
        
    },
    title: {
        fontWeight: "bold",
        marginBottom:10,
        
    },
    desc: {
        fontSize: 14,
        color: "#df1616",
    }
});











// const Card = ({ title, desc }) => {
//     return (
//         <View styles={styles.card}>
//             <Text style={styles.title}>{title}</Text>
//             <Text style={styles.desc}>{desc}</Text>
//         </View>
//     )
// }







