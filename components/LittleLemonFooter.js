import * as React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function LittleLemonFooter() {
    return (
        <View
            style={styles.container}>
            <Text
                style={styles.title}>
                All rights reserved by Little Lemon, 2022{'\u00a0'}
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    title: {
        fontSize: 18,
        color: 'black',
        textAlign: 'center',
        fontStyle: 'italic',
    },
    container: {
        backgroundColor: '#EE9972',
        marginBottom: 20,
    }
});