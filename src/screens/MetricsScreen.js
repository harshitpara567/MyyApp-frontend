import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';

const MetricsDashboard = () => {
  const [selectedMetric, setSelectedMetric] = useState(null);

  // Sample data for metrics
  const metricsData = {
    steps: {
      current: 0,
      label: 'Total steps'
    },
    calories: {
      current: 2403,
      label: 'Kcal'
    },
    bmr: {
      current: 1648.20,
      label: 'Calories'
    },
    idealWeight: {
      current: 74.0,
      label: 'KG'
    },
    bmi: {
      current: 0,
      label: 'BMI'
    }
  };

  // Weight chart data
  const weightData = [
    { date: '2025-08-18', weight: 65.9 }
  ];

  const SimpleIcon = ({ emoji, size = 32, color = '#f97316' }) => (
    <View style={[styles.iconContainer, { width: size, height: size }]}>
      <Text style={[styles.iconEmoji, { fontSize: size * 0.6 }]}>{emoji}</Text>
    </View>
  );

  const TextIcon = ({ text, size = 32 }) => (
    <View style={[styles.textIconContainer, { width: size, height: size }]}>
      <Text style={[styles.textIcon, { fontSize: size * 0.3 }]}>{text}</Text>
    </View>
  );

  const ArrowIcon = () => (
    <Text style={styles.arrowIcon}>▶</Text>
  );

  const MetricCard = ({ icon, value, label, isLarge = false }) => (
    <View style={[styles.metricCard, isLarge && styles.largeMetricCard]}>
      {isLarge ? (
        <View style={styles.largeCardContent}>
          {icon}
          <View style={styles.largeCardText}>
            <Text style={styles.largeMetricValue}>
              {typeof value === 'number' && value > 0 ? value.toLocaleString() : value}
            </Text>
            <Text style={styles.largeMetricLabel}>{label}</Text>
          </View>
        </View>
      ) : (
        <>
          {icon}
          <Text style={styles.metricValue}>
            {typeof value === 'number' && value > 0 ? value.toLocaleString() : value}
          </Text>
          <Text style={styles.metricLabel}>{label}</Text>
        </>
      )}
    </View>
  );

  const SectionHeader = ({ title, onPress }) => (
    <TouchableOpacity style={styles.sectionHeader} onPress={onPress}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <ArrowIcon />
    </TouchableOpacity>
  );

  const WeightChart = () => (
    <View style={styles.chartContainer}>
      <SectionHeader title="Weight" />
      <View style={styles.chart}>
        <View style={styles.chartContent}>
          {/* Y-axis labels */}
          <View style={styles.yAxis}>
            {[80, 60, 40, 20, 0].map((value) => (
              <Text key={value} style={styles.yAxisLabel}>{value}</Text>
            ))}
          </View>
          
          {/* Chart area */}
          <View style={styles.chartArea}>
            <View style={styles.dataPoint}>
              <Text style={styles.weightValue}>65.9</Text>
              <View style={styles.dot} />
              <View style={styles.verticalLine} />
            </View>
          </View>
        </View>
        
        {/* X-axis */}
        <View style={styles.xAxis}>
          <Text style={styles.dateLabel}>2025-08-18</Text>
        </View>
      </View>
    </View>
  );

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Metrics</Text>
      </View>

      {/* Top row metrics */}
      <View style={styles.row}>
        <View style={styles.oneThird}>
          <MetricCard 
            icon={<SimpleIcon emoji="👣" />}
            value={metricsData.steps.current}
            label="Steps"
          />
        </View>
        <View style={styles.twoThirds}>
          <MetricCard 
            icon={<SimpleIcon emoji="📊" size={48} />}
            value={metricsData.steps.current}
            label={metricsData.steps.label}
            isLarge={true}
          />
        </View>
      </View>

      {/* Second row metrics */}
      <View style={styles.row}>
        <View style={styles.twoThirds}>
          <MetricCard 
            icon={<SimpleIcon emoji="🔥" size={48} />}
            value={metricsData.calories.current}
            label={metricsData.calories.label}
            isLarge={true}
          />
        </View>
        <View style={styles.oneThird}>
          <MetricCard 
            icon={<SimpleIcon emoji="⚖️" />}
            value="BMI"
            label={metricsData.bmi.current.toString()}
          />
        </View>
      </View>

      {/* Third row metrics */}
      <View style={styles.row}>
        <View style={styles.oneThird}>
          <MetricCard 
            icon={<SimpleIcon emoji="🧠" />}
            value="BMR"
            label=""
          />
        </View>
        <View style={styles.twoThirds}>
          <View style={styles.idealWeightCard}>
            <SimpleIcon emoji="⚖️" size={48} />
            <View style={styles.idealWeightText}>
              <Text style={styles.idealWeightLabel}>Ideal weight</Text>
              <Text style={styles.idealWeightValue}>{metricsData.idealWeight.current} KG</Text>
            </View>
          </View>
        </View>
      </View>

      {/* Fourth row - BMR and Ideal Weight details */}
      <View style={styles.row}>
        <View style={styles.half}>
          <View style={styles.detailCard}>
            <View style={styles.detailIconContainer}>
              <Text style={styles.detailIconText}>...</Text>
            </View>
            <Text style={styles.detailValue}>{metricsData.bmr.current}</Text>
            <Text style={styles.detailLabel}>{metricsData.bmr.label}</Text>
          </View>
        </View>
        <View style={styles.half}>
          <View style={styles.detailCard}>
            <View style={styles.detailIconContainer}>
              <Text style={styles.detailIconText}>KG</Text>
            </View>
            <Text style={styles.detailValue}>{metricsData.idealWeight.current}</Text>
            <Text style={styles.detailLabel}>KG</Text>
          </View>
        </View>
      </View>

      {/* Weight Chart */}
      <WeightChart />

      {/* Heart Rate Section */}
      <View style={styles.chartContainer}>
        <SectionHeader title="Heart Rate" />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
    padding: 16,
  },
  header: {
    paddingTop: 16,
    marginBottom: 32,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#111827',
  },
  row: {
    flexDirection: 'row',
    marginBottom: 16,
    gap: 16,
  },
  oneThird: {
    flex: 1,
  },
  twoThirds: {
    flex: 2,
  },
  half: {
    flex: 1,
  },
  metricCard: {
    backgroundColor: '#fef3e2',
    borderRadius: 24,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 120,
  },
  largeMetricCard: {
    minHeight: 120,
  },
  largeCardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
  },
  largeCardText: {
    marginLeft: 16,
    flex: 1,
  },
  iconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  iconEmoji: {
    textAlign: 'center',
  },
  textIconContainer: {
    backgroundColor: '#fed7aa',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  textIcon: {
    color: '#ea580c',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  metricValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 4,
    textAlign: 'center',
  },
  largeMetricValue: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 4,
  },
  metricLabel: {
    fontSize: 12,
    color: '#6b7280',
    textAlign: 'center',
  },
  largeMetricLabel: {
    fontSize: 14,
    color: '#6b7280',
  },
  idealWeightCard: {
    backgroundColor: '#fef3e2',
    borderRadius: 24,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 120,
  },
  idealWeightText: {
    marginLeft: 16,
    flex: 1,
  },
  idealWeightLabel: {
    fontSize: 16,
    color: '#6b7280',
    marginBottom: 4,
  },
  idealWeightValue: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#111827',
  },
  detailCard: {
    backgroundColor: '#fef3e2',
    borderRadius: 24,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 140,
  },
  detailIconContainer: {
    width: 64,
    height: 32,
    backgroundColor: '#fed7aa',
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  detailIconText: {
    color: '#ea580c',
    fontWeight: 'bold',
    fontSize: 12,
  },
  detailValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 4,
  },
  detailLabel: {
    fontSize: 12,
    color: '#6b7280',
    textAlign: 'center',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#111827',
  },
  arrowIcon: {
    color: '#f97316',
    fontSize: 16,
  },
  chartContainer: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
  },
  chart: {
    height: 220,
    marginTop: 16,
  },
  chartContent: {
    flex: 1,
    flexDirection: 'row',
  },
  yAxis: {
    width: 30,
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    paddingRight: 8,
  },
  yAxisLabel: {
    fontSize: 12,
    color: '#6b7280',
  },
  chartArea: {
    flex: 1,
    position: 'relative',
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  dataPoint: {
    alignItems: 'center',
    position: 'absolute',
    bottom: '80%', // Represents 65.9 out of 80 scale
  },
  weightValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 8,
  },
  dot: {
    width: 8,
    height: 8,
    backgroundColor: '#f97316',
    borderRadius: 4,
    marginBottom: 4,
  },
  verticalLine: {
    width: 2,
    height: 120,
    backgroundColor: '#f97316',
  },
  xAxis: {
    alignItems: 'center',
    paddingTop: 8,
  },
  dateLabel: {
    fontSize: 12,
    color: '#6b7280',
  },
});

export default MetricsDashboard;