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
              source={{ uri: "c:\Users\Ribka Lubis\Downloads\IMG-20260105-WA0036.jpg.jpeg" }} 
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
    backgroundColor: '#030712', // Obsidian Black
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
    // Blur effect di React Native murni pakai shadowRadius tinggi
    shadowColor: '#fff',
    shadowRadius: 100,
    elevation: 20,
  },
  glassCard: {
    width: '100%',
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    borderRadius: 40,
    padding: 30,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    alignItems: 'center',
    // Styling Mastery: Shadow as Glow
    shadowColor: '#7c3aed',
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.1,
    shadowRadius: 30,
    elevation: 15,
  },
  profileWrapper: {
    marginBottom: 20,
  },
  ringOuter: {
    padding: 6,
    borderRadius: 100,
    borderWidth: 2,
    borderColor: '#06b6d4',
    borderStyle: 'solid',
    shadowColor: '#06b6d4',
    shadowRadius: 15,
    shadowOpacity: 0.5,
  },
  profilePic: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#1f2937',
  },
  infoContainer: {
    alignItems: 'center',
    marginBottom: 30,
  },
  name: {
    fontSize: 28,
    fontWeight: '900',
    color: '#f8fafc',
    textAlign: 'center',
    letterSpacing: -0.5,
  },
  nim: {
    fontSize: 16,
    color: '#94a3b8',
    fontWeight: '500',
    marginTop: 4,
    letterSpacing: 2,
  },
  badge: {
    marginTop: 15,
    backgroundColor: '#7c3aed',
    paddingHorizontal: 20,
    paddingVertical: 6,
    borderRadius: 12,
    // Styling Mastery: Hex color
    shadowColor: '#7c3aed',
    shadowRadius: 10,
    shadowOpacity: 0.4,
  },
  badgeText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 1.5,
  },
  quoteBox: {
    width: '100%',
    paddingTop: 20,
    borderTopWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
  },
  quoteLine: {
    width: 30,
    height: 3,
    backgroundColor: '#06b6d4',
    borderRadius: 2,
    marginBottom: 10,
  },
  quoteText: {
    color: '#cbd5e1',
    textAlign: 'center',
    fontStyle: 'italic',
    fontSize: 16,
    lineHeight: 26,
    paddingHorizontal: 10,
  },
});