import * as React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function LittleLemonHeader() {
    return (
        <View style={style.container}>
            <Text style={style.title}>
                Welcome to Little Lemon
            </Text>
        </View>
    );
}

const style = StyleSheet.create({
    container: {
        flex: 0.2,
        backgroundColor: '#EE9972',
    },
    title: {
        padding: 40,
        fontSize: 30,
        color: 'black',
        textAlign: "center",
    },
})
