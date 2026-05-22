import React, { useState, useCallback } from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';

type TabKey = 'home' | 'explore' | 'form' | 'profile';

type Props = {
  activeTab: TabKey;
  onTabPress: (key: TabKey) => void;
};

const BottomBar: React.FC<Props> = ({ activeTab, onTabPress }) => {
  const items: { key: TabKey; label: string }[] = [
    { key: 'home', label: 'Home' },
    { key: 'explore', label: 'Explore' },
    { key: 'form', label: 'Form' },
    { key: 'profile', label: 'Profile' },
  ];

  return (
    <View style={styles.container}>
      {items.map((item) => (
        <TouchableOpacity
          key={item.key}
          style={styles.tabButton}
          onPress={() => onTabPress(item.key)}
        >
          <Text style={[styles.label, activeTab === item.key && styles.labelActive]}>
            {item.label}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

export default BottomBar;

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 24,
    left: 18,
    right: 18,
    height: 70,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    backgroundColor: '#ffffff',
    borderRadius: 35,
    shadowColor: '#000',
    shadowOffset: {
        width: 0,
        height: 10,
    },
    shadowOpacity: 0.08,
    shadowRadius: 20,
    elevation: 12,
  },
  tabButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    fontSize: 12,
    color: '#666',
  },
  labelActive: {
    color: '#007BFF',
    fontWeight: 'bold',
  },
});