import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  Platform,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { StatusBar } from 'expo-status-bar';
import { GlassCard, NeonButton, NeonInput, ModeToggle, MonthPicker } from '../components';
import { COLORS, SPACING, FONT_SIZES, FONT_WEIGHTS, BORDER_RADIUS } from '../constants/theme';
import { CalculationMode, PriceInputMethod } from '../types';
import { calculateLifeCost, getPreviousMonth } from '../utils/calculations';
import { extractPriceFromURL, isValidURL } from '../services/priceExtractor';
import { extractPriceFromImage } from '../services/ocrService';
import { saveSalaryConfig, loadSalaryConfig, addHistoryItem } from '../utils/storage';

export const HomeScreen: React.FC<{ onNavigateHistory: () => void }> = ({
  onNavigateHistory,
}) => {
  // Salary configuration
  const [netSalary, setNetSalary] = useState('');
  const [selectedMonth, setSelectedMonth] = useState(getPreviousMonth());
  const [calculationMode, setCalculationMode] = useState<CalculationMode>('life');
  const [workHoursPerDay, setWorkHoursPerDay] = useState('8');

  // Product input
  const [priceInputMethod, setPriceInputMethod] = useState<PriceInputMethod>('manual');
  const [productPrice, setProductPrice] = useState('');
  const [productTitle, setProductTitle] = useState('');
  const [productUrl, setProductUrl] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Results
  const [showResults, setShowResults] = useState(false);
  const [calculationResult, setCalculationResult] = useState<any>(null);

  // Load saved config on mount
  useEffect(() => {
    loadSavedConfig();
  }, []);

  const loadSavedConfig = async () => {
    const config = await loadSalaryConfig();
    if (config) {
      setNetSalary(config.netSalary.toString());
      setSelectedMonth(config.selectedMonth);
      setCalculationMode(config.calculationMode);
      setWorkHoursPerDay(config.workHoursPerDay.toString());
    }
  };

  const handleCalculate = async () => {
    const salary = parseFloat(netSalary);
    const price = parseFloat(productPrice);
    const workHours = parseFloat(workHoursPerDay);

    // Validation
    if (!salary || salary <= 0) {
      Alert.alert('Invalid Salary', 'Please enter a valid net salary amount.');
      return;
    }

    if (!price || price <= 0) {
      Alert.alert('Invalid Price', 'Please enter a valid product price.');
      return;
    }

    if (calculationMode === 'work' && (!workHours || workHours <= 0 || workHours > 24)) {
      Alert.alert('Invalid Hours', 'Please enter valid work hours per day (1-24).');
      return;
    }

    // Save config
    await saveSalaryConfig({
      netSalary: salary,
      selectedMonth,
      calculationMode,
      workHoursPerDay: workHours,
    });

    // Calculate
    const result = calculateLifeCost(
      salary,
      price,
      selectedMonth,
      calculationMode,
      workHours
    );

    setCalculationResult(result);
    setShowResults(true);

    // Save to history
    await addHistoryItem({
      id: Date.now().toString(),
      productTitle: productTitle || 'Unnamed Product',
      price,
      hoursNeeded: result.hoursNeeded,
      workHoursNeeded: result.workdays,
      calculationMode,
      timestamp: Date.now(),
      salary,
      month: selectedMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
    });
  };

  const handleExtractFromUrl = async () => {
    if (!productUrl || !isValidURL(productUrl)) {
      Alert.alert('Invalid URL', 'Please enter a valid product URL.');
      return;
    }

    setIsLoading(true);
    try {
      const result = await extractPriceFromURL(productUrl);
      if (result.success) {
        setProductPrice(result.price.toString());
        if (result.title) {
          setProductTitle(result.title);
        }
        Alert.alert('Success', `Price extracted: $${result.price}`);
      } else {
        Alert.alert('Error', result.error || 'Could not extract price from URL.');
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to fetch product information.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleExtractFromPhoto = async () => {
    // Request permissions
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission Denied', 'Camera roll permissions are required.');
      return;
    }

    // Pick image
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
    });

    if (!result.canceled && result.assets[0]) {
      setIsLoading(true);
      try {
        const ocrResult = await extractPriceFromImage(result.assets[0].uri);
        if (ocrResult.success) {
          setProductPrice(ocrResult.price.toString());
          Alert.alert(
            'Success',
            `Price extracted: $${ocrResult.price}\nConfidence: ${(
              ocrResult.confidence * 100
            ).toFixed(0)}%`
          );
        } else {
          Alert.alert('Error', ocrResult.error || 'Could not extract price from image.');
        }
      } catch (error) {
        Alert.alert('Error', 'Failed to process image.');
      } finally {
        setIsLoading(false);
      }
    }
  };

  const handleModeChange = (mode: CalculationMode) => {
    setCalculationMode(mode);
    if (calculationResult) {
      // Recalculate with new mode
      const salary = parseFloat(netSalary);
      const price = parseFloat(productPrice);
      const workHours = parseFloat(workHoursPerDay);
      const result = calculateLifeCost(salary, price, selectedMonth, mode, workHours);
      setCalculationResult(result);
    }
  };

  const renderPriceInput = () => {
    return (
      <GlassCard style={styles.section}>
        <Text style={styles.sectionTitle}>Product Price</Text>

        <View style={styles.methodSelector}>
          {(['manual', 'url', 'photo'] as PriceInputMethod[]).map((method) => (
            <TouchableOpacity
              key={method}
              style={[
                styles.methodButton,
                priceInputMethod === method && styles.methodButtonActive,
              ]}
              onPress={() => setPriceInputMethod(method)}
            >
              <Text
                style={[
                  styles.methodText,
                  priceInputMethod === method && styles.methodTextActive,
                ]}
              >
                {method === 'manual' ? '✏️' : method === 'url' ? '🔗' : '📷'}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {priceInputMethod === 'manual' && (
          <>
            <NeonInput
              label="Price"
              value={productPrice}
              onChangeText={setProductPrice}
              keyboardType="decimal-pad"
              placeholder="0.00"
              prefix="$"
            />
            <NeonInput
              label="Product Name (Optional)"
              value={productTitle}
              onChangeText={setProductTitle}
              placeholder="e.g., Laptop, Phone, etc."
            />
          </>
        )}

        {priceInputMethod === 'url' && (
          <>
            <NeonInput
              label="Product URL"
              value={productUrl}
              onChangeText={setProductUrl}
              placeholder="https://..."
              autoCapitalize="none"
              keyboardType="url"
            />
            <NeonButton
              title="Extract Price"
              onPress={handleExtractFromUrl}
              loading={isLoading}
              variant="secondary"
              size="small"
            />
            {productPrice && (
              <NeonInput
                label="Extracted Price"
                value={productPrice}
                onChangeText={setProductPrice}
                keyboardType="decimal-pad"
                prefix="$"
                containerStyle={styles.marginTop}
              />
            )}
          </>
        )}

        {priceInputMethod === 'photo' && (
          <>
            <NeonButton
              title="📷 Upload Photo"
              onPress={handleExtractFromPhoto}
              loading={isLoading}
              variant="secondary"
            />
            {productPrice && (
              <NeonInput
                label="Extracted Price"
                value={productPrice}
                onChangeText={setProductPrice}
                keyboardType="decimal-pad"
                prefix="$"
                containerStyle={styles.marginTop}
              />
            )}
          </>
        )}
      </GlassCard>
    );
  };

  const renderResults = () => {
    if (!showResults || !calculationResult) return null;

    return (
      <GlassCard style={styles.resultsCard} borderColor={COLORS.neonGreen}>
        <Text style={styles.resultsTitle}>Cost of Purchase</Text>

        <View style={styles.resultItem}>
          <Text style={styles.resultValue}>{calculationResult.hoursNeeded}</Text>
          <Text style={styles.resultLabel}>hours of your life</Text>
          <Text style={styles.resultSubtext}>{calculationResult.hoursMinutes}</Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.resultItem}>
          <Text style={styles.resultValue}>{calculationResult.daysOfLife}</Text>
          <Text style={styles.resultLabel}>
            {calculationMode === 'life' ? 'days of life' : 'work days'}
          </Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.resultItem}>
          <Text style={styles.resultValue}>{calculationResult.percentOfSalary}%</Text>
          <Text style={styles.resultLabel}>of your monthly salary</Text>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>Hourly Rate</Text>
            <Text style={styles.statValue}>${calculationResult.hourlyRate}</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>Total Hours</Text>
            <Text style={styles.statValue}>{calculationResult.totalHours}h</Text>
          </View>
        </View>
      </GlassCard>
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.title}>Life Time Buys</Text>
          <Text style={styles.subtitle}>What does it really cost?</Text>
        </View>

        <GlassCard style={styles.section}>
          <Text style={styles.sectionTitle}>Salary Configuration</Text>

          <NeonInput
            label="Net Monthly Salary"
            value={netSalary}
            onChangeText={setNetSalary}
            keyboardType="decimal-pad"
            placeholder="0.00"
            prefix="$"
          />

          <MonthPicker
            label="Month"
            selectedMonth={selectedMonth}
            onMonthChange={setSelectedMonth}
          />

          <Text style={styles.label}>Calculation Mode</Text>
          <ModeToggle mode={calculationMode} onModeChange={handleModeChange} />

          {calculationMode === 'work' && (
            <NeonInput
              label="Work Hours Per Day"
              value={workHoursPerDay}
              onChangeText={setWorkHoursPerDay}
              keyboardType="decimal-pad"
              placeholder="8"
              suffix="hours"
              containerStyle={styles.marginTop}
            />
          )}
        </GlassCard>

        {renderPriceInput()}

        {renderResults()}

        <NeonButton
          title="Calculate Life Cost"
          onPress={handleCalculate}
          variant="primary"
          size="large"
          style={styles.calculateButton}
        />

        <NeonButton
          title="View History"
          onPress={onNavigateHistory}
          variant="outline"
          size="medium"
          style={styles.historyButton}
        />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: SPACING.lg,
    paddingBottom: SPACING.xxl,
  },
  header: {
    marginBottom: SPACING.xl,
    alignItems: 'center',
  },
  title: {
    fontSize: FONT_SIZES.huge,
    fontWeight: FONT_WEIGHTS.black,
    color: COLORS.neonGreen,
    textAlign: 'center',
    marginBottom: SPACING.xs,
  },
  subtitle: {
    fontSize: FONT_SIZES.md,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
  section: {
    marginBottom: SPACING.lg,
  },
  sectionTitle: {
    fontSize: FONT_SIZES.lg,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.text,
    marginBottom: SPACING.md,
  },
  label: {
    color: COLORS.textSecondary,
    fontSize: FONT_SIZES.sm,
    fontWeight: FONT_WEIGHTS.medium,
    marginBottom: SPACING.xs,
    marginTop: SPACING.md,
  },
  marginTop: {
    marginTop: SPACING.md,
  },
  methodSelector: {
    flexDirection: 'row',
    gap: SPACING.sm,
    marginBottom: SPACING.md,
  },
  methodButton: {
    flex: 1,
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    backgroundColor: COLORS.backgroundCard,
  },
  methodButtonActive: {
    borderColor: COLORS.neonGreen,
    backgroundColor: 'rgba(0, 255, 163, 0.1)',
  },
  methodText: {
    fontSize: FONT_SIZES.xl,
  },
  methodTextActive: {
    transform: [{ scale: 1.2 }],
  },
  resultsCard: {
    marginBottom: SPACING.lg,
  },
  resultsTitle: {
    fontSize: FONT_SIZES.xl,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.neonGreen,
    textAlign: 'center',
    marginBottom: SPACING.lg,
  },
  resultItem: {
    alignItems: 'center',
    paddingVertical: SPACING.md,
  },
  resultValue: {
    fontSize: FONT_SIZES.massive,
    fontWeight: FONT_WEIGHTS.black,
    color: COLORS.neonGreen,
    marginBottom: SPACING.xs,
  },
  resultLabel: {
    fontSize: FONT_SIZES.md,
    color: COLORS.textSecondary,
    fontWeight: FONT_WEIGHTS.medium,
  },
  resultSubtext: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textMuted,
    marginTop: SPACING.xs,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: SPACING.md,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: SPACING.md,
  },
  statItem: {
    alignItems: 'center',
  },
  statLabel: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.textMuted,
    marginBottom: SPACING.xs,
  },
  statValue: {
    fontSize: FONT_SIZES.lg,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.text,
  },
  calculateButton: {
    marginBottom: SPACING.md,
  },
  historyButton: {
    marginBottom: SPACING.lg,
  },
});
