import React from 'react';
import { View, StyleSheet, SafeAreaView, StatusBar, Platform } from 'react-native';
import FilterModal from '../components/FilterModal';
import { useApp, DEFAULT_FILTERS } from '../context/AppContext';

export default function FilterScreen({ onBack, onApply }) {
  const { setActiveFilters, showToast } = useApp();

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      <View style={styles.container}>
        <FilterModal
          onClose={onBack}
          onApply={(filters) => {
            setActiveFilters(filters);
            showToast('Filters applied', 'success');
            if (onApply) {
              onApply(filters);
            } else if (onBack) {
              onBack();
            }
          }}
          onReset={() => {
            setActiveFilters(DEFAULT_FILTERS);
            showToast('Filters reset', 'info');
          }}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
});
