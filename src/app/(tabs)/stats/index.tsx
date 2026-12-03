import { StyleSheet, Text } from 'react-native';

import { ShelfScreen } from '@/components/shelf-screen';
import { FontSize } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export default function StatsScreen() {
  const theme = useTheme();

  return (
    <ShelfScreen>
      <Text style={[styles.title, { color: theme.text }]}>
        Reading Statistics
      </Text>
    </ShelfScreen>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: FontSize.hero,
    fontWeight: '700',
  },
});