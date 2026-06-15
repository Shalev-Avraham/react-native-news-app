import { View, Text, StyleSheet } from 'react-native';
import { COLORS, FONTS, SPACING } from '../../styles/Theme';

export default function Bookmarks() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Your Bookmarked Articles</Text>
      <Text style={styles.subtext}>Saved stories will appear here.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
    padding: SPACING.xl,
  },
  text: {
    fontSize: FONTS.large,
    fontWeight: FONTS.bold,
    color: COLORS.primary,
    marginBottom: 5,
  },
  subtext: {
    fontSize: FONTS.standard,
    color: COLORS.secondary,
  },
});