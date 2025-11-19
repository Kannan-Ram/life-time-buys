import React from 'react';
import { View, Text, StyleSheet, Platform } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import {
  COLORS,
  BORDER_RADIUS,
  SPACING,
  FONT_SIZES,
  FONT_WEIGHTS,
} from '../constants/theme';

interface MonthPickerProps {
  selectedMonth: Date;
  onMonthChange: (month: Date) => void;
  label?: string;
}

const generateMonthOptions = () => {
  const options: { label: string; value: Date }[] = [];
  const currentDate = new Date();

  // Generate last 12 months
  for (let i = 11; i >= 0; i--) {
    const date = new Date(currentDate.getFullYear(), currentDate.getMonth() - i, 1);
    const label = date.toLocaleDateString('en-US', {
      month: 'long',
      year: 'numeric',
    });
    options.push({ label, value: date });
  }

  return options;
};

export const MonthPicker: React.FC<MonthPickerProps> = ({
  selectedMonth,
  onMonthChange,
  label,
}) => {
  const monthOptions = generateMonthOptions();

  const handleChange = (itemValue: string) => {
    const newDate = new Date(itemValue);
    onMonthChange(newDate);
  };

  return (
    <View style={styles.container}>
      {label && <Text style={styles.label}>{label}</Text>}
      <View style={styles.pickerContainer}>
        <Picker
          selectedValue={selectedMonth.toISOString()}
          onValueChange={handleChange}
          style={styles.picker}
          dropdownIconColor={COLORS.neonGreen}
          itemStyle={styles.pickerItem}
        >
          {monthOptions.map((option) => (
            <Picker.Item
              key={option.value.toISOString()}
              label={option.label}
              value={option.value.toISOString()}
              color={Platform.OS === 'ios' ? COLORS.text : COLORS.text}
            />
          ))}
        </Picker>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: SPACING.md,
  },
  label: {
    color: COLORS.textSecondary,
    fontSize: FONT_SIZES.sm,
    fontWeight: FONT_WEIGHTS.medium,
    marginBottom: SPACING.xs,
  },
  pickerContainer: {
    backgroundColor: COLORS.backgroundCard,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: BORDER_RADIUS.md,
    overflow: 'hidden',
  },
  picker: {
    color: COLORS.text,
    backgroundColor: 'transparent',
  },
  pickerItem: {
    color: COLORS.text,
    fontSize: FONT_SIZES.md,
    fontWeight: FONT_WEIGHTS.medium,
  },
});
