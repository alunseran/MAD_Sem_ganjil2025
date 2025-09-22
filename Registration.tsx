import React, {useState} from 'react';
import {ScrollView, StyleSheet} from 'react-native';
import Title from './components/Title';
import TextInput from './components/TextInput';
import Button from './components/Button';

const Registration = () => {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Title>Registration</Title>
      <TextInput label="Name" placeholder="Masukan nama lengkap anda" />
      <TextInput label="Username" placeholder="Masukan username anda" />
      <TextInput
        label="Email"
        placeholder="Masukan email anda"
        keyboardType="email-address"
      />
      <TextInput label="Address" placeholder="Masukan alamat anda" />
      <TextInput
        label="Phone Number"
        placeholder="Masukan Nomor telepon anda"
        keyboardType="phone-pad"
      />
      <Button label="Register" color="#C43DE9" colorText="#fff" />
    </ScrollView>
  );
};

export default Registration;

const styles = StyleSheet.create({
  container: {
    paddingTop: 40,
    paddingHorizontal: 20,
    backgroundColor: '#fff',
    flexGrow: 1,
  },
});
