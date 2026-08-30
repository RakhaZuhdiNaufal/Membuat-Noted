import { Tabs } from "expo-router";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: "#677E61", // Menyesuaikan warna tema
          borderTopColor: "#73976A",
        },
        tabBarActiveTintColor: "#F1DEC4",
        tabBarInactiveTintColor: "#F1DEC4",
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          href: null, // Ini membuat halaman index tidak muncul di menu tab bawah
        }}
      />
      <Tabs.Screen name="explore" />
      <Tabs.Screen name="login" />
      <Tabs.Screen name="register" />
      <Tabs.Screen name="dashboard" />
    </Tabs>
  );
}
