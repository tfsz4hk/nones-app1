import * as Location from "expo-location";
import { useState } from "react";
import { Button, StyleSheet, Text, View } from "react-native";

export default function App() {
  const [location, setLocation] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);

  const getLocation = async () => {
    let { status } = await Location.requestForegroundPermissionsAsync();

    if (status !== "granted") {
      setErrorMsg("Permission denied");
      return;
    }

    let loc = await Location.getCurrentPositionAsync({
      accuracy: Location.Accuracy.High
    });

    setLocation(loc.coords);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Expo Location Example</Text>

      <Button title="Get My Location" onPress={getLocation} />

      {errorMsg && <Text>{errorMsg}</Text>}

      {location && (
        <Text>
          Latitude: {location.latitude}{"\n"}
          Longitude: {location.longitude}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 22,
    marginBottom: 20,
  },
});