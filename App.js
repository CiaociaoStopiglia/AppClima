import { useState } from "react";
import{
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
  Alert,
} from "react-native";

export default function App() {
  const [latitude, setLatitude] = useState("");
  const [longitude, setLongitude] = useState("");
  const [clima, setClima] = useState(null);
  const [loading, setLoading] = useState(false);

  async function buscarClima() {
    if (!latitude || !longitude) {
      Alert.alert("Erro", "Preencha latitude e longitude.");
      return;
    }

    setClima(null);
    setLoading(true);

  try {
    const resposta = await fetch(
     `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`

      );

      const dados = await resposta.json();

      if (!dados.current_weather) {
        Alert.alert("Erro", "Não foi possível obter os dados.");
        return;
      }

      setClima(dados.current_weather);
  } catch (erro) {
    Alert.alert("Erro", "Não foi possível conectar. Verifique sua internet.");

    } finally {

      setLoading(false);

    }

  }

    return (

    <View style={styles.container}>

      <Text style={styles.titulo}>🌤️ Clima Atual</Text>

      <TextInput
  style={styles.input}
  placeholder="Latitude (ex: -23.55)"
  value={latitude}
  onChangeText={setLatitude}
/>

<TextInput
  style={styles.input}
  placeholder="Longitude (ex: -46.63)"
  value={longitude}
  onChangeText={setLongitude}
/>

      <TouchableOpacity style={styles.botao} onPress={buscarClima}>
        <Text style={styles.botaoTexto}>Buscar</Text>
      </TouchableOpacity>
      {loading && <ActivityIndicator size="large" color="#1565C0" />}
      {clima && (
        <View style={styles.card}>
          <Text style={styles.texto}>🌡️ Temperatura: {clima.temperature}°C</Text>
          <Text style={styles.texto}>💨 Vento: {clima.windspeed} km/h</Text>
          <Text style={styles.texto}>🧭 Direção do vento: {clima.winddirection}°</Text>
          <Text style={styles.texto}>🕐 Horário: {clima.time}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    paddingTop: 80,
    backgroundColor: '#f0f4ff',
  },

  titulo: {
    fontSize: 28,
    FontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 32,
    color: '#1565C0',
  },

  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#fff',
    marginBottom: 12,
  },

  botao: {
    backgroundColor: "#1565C0",
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 24,
  },

  botaoTexto: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },

  card: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#1565C0',
    gap: 8,
  },

  texto: {
    fontSize: 16,
    color: '#333',
  },
});