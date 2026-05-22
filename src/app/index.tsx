import globalStyles from "@/styles";
import { Link, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function Index() {
  const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const router = useRouter();
    const handleSubmit = () => {
      if (!username || !password) {
        Alert.alert("Error", "Semua kolom harus diisi!");
        return;
      }
      router.replace({
        pathname: "/dashboard",
        params: { username },
      });
    };
  // const router = useRouter();
  // useEffect(() => {
  //   router.replace('/login');
  // }, [router]);

  return (
    // <View style={globalStyles.container}>
    //   {/* <Text>Hello</Text> */}
    //   {/* <Link href="/contoh">Halaman Contoh</Link>
    //   <Link href="/div">Halaman Form</Link>
    //   <Text>Ini Form Nama </Text>
    //   <TextInput
    //     placeholder="Masukkan nama anda"
    //     style={{ height: 40, borderColor: "gray", borderWidth: 1, width: 200 }}
    //   /> */}
    // </View>
    <View style={globalStyles.container}>
      <View style={globalStyles.header}>
        <Text style={globalStyles.title}>Selamat Datang</Text>
        <Text style={globalStyles.subtitle}>Silakan masuk ke akun Anda</Text>
      </View>
      <View style={globalStyles.card}>
        <Text style={globalStyles.label}> Username / Email</Text>
        <TextInput
          style={globalStyles.input}
          placeholder="Email / Username"
          value={username}
          onChangeText={setUsername}
        />
        <View style={globalStyles.divider} />
        <Text style={globalStyles.label}> Password</Text>
        <TextInput
          style={globalStyles.input}
          placeholder="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />
        <View style={globalStyles.divider} />

        <TouchableOpacity style={globalStyles.button} onPress={handleSubmit}>
          <Text style={globalStyles.buttonText}>Masuk</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};
