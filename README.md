# 🪪 Digital Student ID Card - React Native

Project ini adalah aplikasi kartu identitas mahasiswa (ID Card) digital dengan estetika **Obsidian Glassmorphism**. Desain ini fokus pada tampilan futuristik menggunakan React Native murni.

## 🚀 Tampilan Utama
Aplikasi ini memiliki fitur visual:
- **Abstract Glow Decoration:** Efek cahaya neon di latar belakang.
- **Glassmorphism Card:** Kartu semi-transparan dengan border tipis.
- **Neon Ring Profile:** Frame foto profil dengan efek cahaya cyan.
- **Floating Quote:** Kata motivasi dengan pembatas garis minimalis.

## 🛠️ Tech Stack
- **Framework:** React Native (Expo)
- **Language:** JavaScript / JSX
- **Styling:** StyleSheet (Flexbox)

## 💻 Source Code

Berikut adalah kode utama yang digunakan dalam `HomeScreen.js`:

```javascript
import { View, Text, Image, StyleSheet, StatusBar, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* ELEMEN DEKORATIF: Abstract Glow */}
      <View style={[styles.glow, { top: -100, left: -50, backgroundColor: '#7c3aed' }]} />
      <View style={[styles.glow, { bottom: -100, right: -50, backgroundColor: '#06b6d4' }]} />

      <View style={styles.glassCard}>
        {/* PROFILE SECTION: Glass Ring Effect */}
        <View style={styles.profileWrapper}>
          <View style={styles.ringOuter}>
             <Image 
              source={{ uri: "[https://ui-avatars.com/api/?name=Ribka+Lubis&background=1f2937&color=fff&size=512&bold=true](https://ui-avatars.com/api/?name=Ribka+Lubis&background=1f2937&color=fff&size=512&bold=true)" }} 
              style={styles.profilePic} 
            />
          </View>
        </View>

        {/* IDENTITY SECTION */}
        <View style={styles.infoContainer}>
          <Text style={styles.name}>Ribka SM Lubis</Text>
          <Text style={styles.nim}>243303621268</Text>
          
          <View style={styles.badge}>
            <Text style={styles.badgeText}>SISTEM INFORMASI</Text>
          </View>
        </View>

        {/* QUOTE SECTION: Floating Style */}
        <View style={styles.quoteBox}>
          <View style={styles.quoteLine} />
          <Text style={styles.quoteText}>
            "Hari ini adalah kesempatan untuk membangun hari esok yang kamu inginkan."
          </Text>
          <View style={[styles.quoteLine, { alignSelf: 'flex-end' }]} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#030712', 
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  glow: {
    position: 'absolute',
    width: 300,
    height: 300,
    borderRadius: 150,
    opacity: 0.2,
  },
  glassCard: {
    width: '100%',
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    borderRadius: 40,
    padding: 30,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    alignItems: 'center',
  },
  ringOuter: {
    padding: 6,
    borderRadius: 100,
    borderWidth: 2,
    borderColor: '#06b6d4',
  },
  profilePic: {
    width: 120,
    height: 120,
    borderRadius: 60,
  },
  name: {
    fontSize: 28,
    fontWeight: '900',
    color: '#f8fafc',
  },
  badge: {
    marginTop: 15,
    backgroundColor: '#7c3aed',
    paddingHorizontal: 20,
    paddingVertical: 6,
    borderRadius: 12,
  },
  badgeText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: 'bold',
  },
  quoteText: {
    color: '#cbd5e1',
    textAlign: 'center',
    fontStyle: 'italic',
    fontSize: 16,
  },
});
