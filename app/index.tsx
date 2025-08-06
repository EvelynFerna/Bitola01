import { useState } from "react";
import {
  Text,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

export default function Index() {
  const [distanciaMetros, setDistanciaMetros] = useState("");
  const [correnteAmperes, setCorrenteAmperes] = useState("");
  const [bitola110, setBitola110] = useState<number | null>(null);
  const [bitola220, setBitola220] = useState<number | null>(null);

  function calcular() {
    const distancia = parseFloat(distanciaMetros);
    const corrente = parseFloat(correnteAmperes);

    if (isNaN(distancia) || isNaN(corrente) || distancia <= 0 || corrente <= 0) {
      setBitola110(null);
      setBitola220(null);
      return;
    }

    const b110 = (2 * corrente * distancia) / 294.64;
    const b220 = (2 * corrente * distancia) / 510.4;

    setBitola110(b110);
    setBitola220(b220);
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <Text style={styles.title}>Calculadora de bitola (mm²)</Text>

      <Text style={styles.subtitle}>Elétrica residencial cabos de cobre:</Text>

      <Text style={styles.subtitle}>Distância em metros:</Text>
      <TextInput
        style={styles.input}
        placeholder="Digite a distância"
        keyboardType="numeric"
        value={distanciaMetros}
        onChangeText={setDistanciaMetros}
      />

      <Text style={styles.subtitle}>Corrente:</Text>
      <TextInput
        style={styles.input}
        placeholder="Digite a corrente em amperes"
        keyboardType="numeric"
        value={correnteAmperes}
        onChangeText={setCorrenteAmperes}
      />

      <TouchableOpacity style={styles.button} onPress={calcular}>
        <Text style={styles.buttonText}>Calcular</Text>
      </TouchableOpacity>

      {bitola110 !== null && (
        <Text style={styles.result}>
          A bitola recomendada para Tensão 127V é: {bitola110.toFixed(2)} mm²
        </Text>
      )}
      {bitola220 !== null && (
        <Text style={styles.result}>
          A bitola recomendada para Tensão 220V é: {bitola220.toFixed(2)} mm²
        </Text>
      )}
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#bbe0f5ff", 
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 30,
    color: "#49c2f1ff", 
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 10,
    color: "#49c2f1ff", 
    textAlign: "center",
  },
  input: {
    borderColor: "#aaa",
    borderWidth: 1,
    width: "100%",
    maxWidth: 300,
    marginBottom: 15,
    padding: 12,
    borderRadius: 8,
    fontSize: 16,
    backgroundColor: "#fff",
  },
  button: {
    backgroundColor: "#6892c8ff", 
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 20,
    marginTop: 10,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
  result: {
    marginTop: 20,
    fontSize: 16,
    textAlign: "center",
    color: "#333",
    paddingHorizontal: 10,
  },
});
