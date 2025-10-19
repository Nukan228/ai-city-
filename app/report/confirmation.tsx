import React from 'react';
import { StyleSheet, View, Text } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { router, useLocalSearchParams } from 'expo-router';
import { COLORS, URGENCY_LEVELS } from '@/constants/colors';
import { Button } from '@/components/Button';
import { CheckCircle, Clock, Building2, AlertTriangle } from 'lucide-react-native';

export default function ConfirmationScreen() {
  const params = useLocalSearchParams<{
    issueType: string;
    severity: string;
    urgency: string;
    department: string;
  }>();
  const insets = useSafeAreaInsets();
  
  const getUrgencyColor = (urgency: string) => {
    const urgencyLevel = URGENCY_LEVELS.find(level => level.id === urgency);
    return urgencyLevel ? urgencyLevel.color : COLORS.info;
  };
  
  const getUrgencyLabel = (urgency: string) => {
    const urgencyLevel = URGENCY_LEVELS.find(level => level.id === urgency);
    return urgencyLevel ? urgencyLevel.label : urgency;
  };
  
  const handleDone = () => {
    router.push('/');
  };
  
  const handleViewReports = () => {
    router.push('/history');
  };
  
  return (
    <View style={[styles.container, { paddingTop: insets.top, paddingBottom: insets.bottom }]}>
      <View style={styles.content}>
        <View style={styles.successIcon}>
          <CheckCircle size={80} color={COLORS.success} />
        </View>
        
        <Text style={styles.title}>Report Submitted!</Text>
        <Text style={styles.subtitle}>
          Thank you for helping improve our city
        </Text>
        
        <View style={styles.card}>
          <Text style={styles.cardTitle}>AI Analysis Results</Text>
          
          <View style={styles.resultItem}>
            <AlertTriangle size={20} color={COLORS.secondary} />
            <View style={styles.resultContent}>
              <Text style={styles.resultLabel}>Issue Type</Text>
              <Text style={styles.resultValue}>
                {params.issueType?.replace(/_/g, ' ')}
              </Text>
            </View>
          </View>
          
          <View style={styles.divider} />
          
          <View style={styles.resultItem}>
            <Clock size={20} color={getUrgencyColor(params.urgency || 'routine')} />
            <View style={styles.resultContent}>
              <Text style={styles.resultLabel}>Response Time</Text>
              <Text style={styles.resultValue}>
                {getUrgencyLabel(params.urgency || 'routine')}
              </Text>
            </View>
          </View>
          
          <View style={styles.divider} />
          
          <View style={styles.resultItem}>
            <Building2 size={20} color={COLORS.primary} />
            <View style={styles.resultContent}>
              <Text style={styles.resultLabel}>Assigned Department</Text>
              <Text style={styles.resultValue}>
                {params.department}
              </Text>
            </View>
          </View>
        </View>
        
        <View style={styles.infoContainer}>
          <Text style={styles.infoText}>
            Your report has been processed and routed to the appropriate department.
            You can view the status of your reports in the &quot;My Reports&quot; section.
          </Text>
        </View>
      </View>
      
      <View style={styles.footer}>
        <Button
          title="View My Reports"
          onPress={handleViewReports}
          variant="outline"
          style={styles.viewReportsButton}
        />
        <Button
          title="Done"
          onPress={handleDone}
          style={styles.doneButton}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    flex: 1,
    padding: 24,
    alignItems: 'center',
  },
  successIcon: {
    marginTop: 40,
    marginBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.text,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: COLORS.darkGray,
    textAlign: 'center',
    marginBottom: 32,
  },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 20,
    width: '100%',
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 16,
  },
  resultItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
  },
  resultContent: {
    marginLeft: 16,
    flex: 1,
  },
  resultLabel: {
    fontSize: 14,
    color: COLORS.gray,
  },
  resultValue: {
    fontSize: 16,
    fontWeight: '500',
    color: COLORS.text,
    textTransform: 'capitalize',
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginLeft: 36,
  },
  infoContainer: {
    marginTop: 24,
    padding: 16,
    backgroundColor: COLORS.lightGray,
    borderRadius: 12,
    width: '100%',
  },
  infoText: {
    fontSize: 14,
    color: COLORS.darkGray,
    textAlign: 'center',
    lineHeight: 20,
  },
  footer: {
    flexDirection: 'row',
    padding: 16,
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  viewReportsButton: {
    flex: 1,
    marginRight: 8,
  },
  doneButton: {
    flex: 1,
  },
});