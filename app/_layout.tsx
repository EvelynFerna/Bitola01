import { Stack } from "expo-router";

export default function RootLayout() {
  return <Stack>
  <Stack.Screen 
  name="index" 
  options={{ title: "Calculo de Bitola (mm²)" }}
  />
  </Stack> 
}