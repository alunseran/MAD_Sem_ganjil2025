import React from 'react';
import {
  Text,
  View,
  StyleSheet,
  Image,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Linking,
} from 'react-native';

const App = () => {
  return (
    <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
      <View style={styles.container}>
        {/* Foto Profil */}
        <Image
          style={styles.profileImage}
          source={require('./assets/alun.jpg')}
        />

        {/* Judul */}
        <Text style={styles.university}>Universitas Klabat</Text>
        <Text style={styles.major}>Fakultas Ilmu Komputer</Text>

        {/* Form Input */}
        <TextInput style={styles.input} placeholder="Masukkan Nama" />
        <TextInput style={styles.input} placeholder="Tempat, Tanggal Lahir" />
        <TextInput style={styles.input} placeholder="Masukkan Jenis Kelamin" />
        <TextInput style={styles.input} placeholder="Masukkan Umur" />
        <TextInput style={styles.input} placeholder="Masukkan Asal" />
        <TextInput style={styles.input} placeholder="Masukkan Status" />
        <TextInput style={styles.input} placeholder="Masukkan Hobi" />

        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Simpan</Text>
        </TouchableOpacity>

        {/* Informasi Kontak */}
        <View style={styles.infoSection}>
          <Text style={styles.sectionTitle}>📞 Informasi Kontak</Text>
          <Text>📧 alunseran1@gmail.com</Text>
          <Text>📱 +62 878 6680 0080</Text>
          <Text>📍 kupang, nusa tengara timur,indonesia</Text>
          <Text
            style={styles.link}
            onPress={() =>
              Linking.openURL(
                'https://www.instagram.com/alun_seran?igsh=Mm14NzBnMXMzMDAw',
              )
            }>
            🔗 https://www.instagram.com/alun_seran?igsh=Mm14NzBnMXMzMDAw
          </Text>
        </View>

        {/* Pendidikan */}
        <View style={styles.infoSection}>
          <Text style={styles.sectionTitle}>🏫 Pendidikan</Text>
          <Text>Universitas Klabat</Text>
          <Text>Ilmu Komputer</Text>
          <Text>Program Studi Informatika (2020 - )</Text>
        </View>

        {/* Deskripsi Singkat */}
        <View style={styles.infoSection}>
          <Text style={styles.sectionTitle}>🗒 Tentang Saya</Text>
          <Text>
            Saya Alun Seran, saya mahasiswa Fakultas Ilmu Komputer, Program
            Studi Informatika semester 7, dan saya akan akan memenuhi syarat
            tugas, saya mengambil kelas MAD di semester ganjil ini dan biodata
            adalah tugas dari kelas MAD. Jadi, biodata ini akan menjelaskan
            deskripsi singkat tentang diri saya.
          </Text>
        </View>
      </View>
    </ScrollView>
  );
};

export default App;

const styles = StyleSheet.create({
  scrollView: {
    backgroundColor: '#b0f1b5ff',
  },
  container: {
    alignItems: 'center',
    padding: 20,
  },
  profileImage: {
    width: 160,
    height: 160,
    borderRadius: 80,
    borderWidth: 3,
    borderColor: '#007BFF',
    marginBottom: 15,
  },
  university: {
    fontSize: 30,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#1a47e8ff',
  },
  major: {
    fontSize: 18,
    color: '#555',
    marginBottom: 20,
  },
  input: {
    width: '90%',
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
    backgroundColor: '#fff',
  },
  button: {
    backgroundColor: '#1a73e8',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 10,
    marginTop: 10,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  infoSection: {
    width: '90%',
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 12,
    marginTop: 20,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 4,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#1a73e8',
  },
  link: {
    color: '#1a73e8',
    textDecorationLine: 'underline',
  },
});
