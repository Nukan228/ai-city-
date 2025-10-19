import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import { COLORS } from '@/constants/colors';

interface SeverityPickerProps {
  value: number;
  onChange: (value: number) => void;
}

export function SeverityPicker({ value, onChange }: SeverityPickerProps) {
  const severityLabels = [
    { level: 1, label: 'Low', color: COLORS.success },
    { level: 2, label: 'Moderate', color: COLORS.info },
    { level: 3, label: 'Medium', color: COLORS.info },
    { level: 4, label: 'High', color: COLORS.warning },
    { level: 5, label: 'Critical', color: COLORS.danger },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Severity</Text>
      
      <View style={styles.severityContainer}>
        {severityLabels.map((item) => (
          <TouchableOpacity
            key={item.level}
            style={[
              styles.severityButton,
              value === item.level && { backgroundColor: item.color },
            ]}
            onPress={() => onChange(item.level)}
          >
            <Text
              style={[
                styles.severityButtonText,
                value === item.level && styles.selectedSeverityText,
              ]}
            >
              {item.level}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
      
      <View style={styles.labelContainer}>
        <Text style={styles.labelText}>Not Urgent</Text>
        <Text style={styles.labelText}>Emergency</Text>
      </View>
      
      <Text style={styles.selectedLabel}>
        Selected: <Text style={{ fontWeight: '600', color: severityLabels[value - 1].color }}>
          {severityLabels[value - 1].label}
        </Text>
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 16,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
    color: COLORS.text,
  },
  severityContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  severityButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.lightGray,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  severityButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text,
  },
  selectedSeverityText: {
    color: COLORS.white,
  },
  labelContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  labelText: {
    fontSize: 12,
    color: COLORS.gray,
  },
  selectedLabel: {
    fontSize: 14,
    color: COLORS.text,
    textAlign: 'center',
  },
});