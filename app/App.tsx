import React, { useState } from "react";
import {View, Text, TextInput, StyleSheet, StatusBar} from "react-native";

export default function App() {
    const [ageInput, setAgeInput] = useState("");

    const age = parseInt(ageInput);

    const maxHr = age > 0 ? 220 - age : 0;
    const lowerLimit = maxHr * 0.65;
    const upperLimit = maxHr * 0.85;

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" />

            <Text style={styles.title}>Heart Rate Limits Calculator</Text>
            <Text style={styles.label}>Enter your age:</Text>

            <TextInput
                style={styles.input}
                value={ageInput}
                onChangeText={setAgeInput}
                keyboardType="numeric"
            />

            <Text style={styles.result}>
                Lower limit: {lowerLimit.toFixed(2)} bpm
            </Text>
            <Text style={styles.result}>
                Upper limit: {upperLimit.toFixed(2)} bpm
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#393939",
    },
    title: {
        fontSize: 24,
        color: 'white',
        fontWeight: "bold",
        marginBottom: 20,
    },
    label: {
        fontSize: 16,
        marginBottom: 8,
        color: 'white',
    },
    input: {
        borderWidth: 1,
        borderColor: "#999",
        borderRadius: 5,
        padding: 10,
        width: 100,
        fontSize: 16,
        color: 'white',
    },
    result: {
        fontSize: 16,
        marginTop: 5,
        color: 'white',
    },
});
