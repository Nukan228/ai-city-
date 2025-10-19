import React, { useState } from 'react';
import { 
  StyleSheet, 
  View, 
  Text, 
  ScrollView, 
  Image
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { COLORS, ISSUE_TYPES } from '@/constants/colors';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { useIncidents } from '@/hooks/use-incident-store';
import { MapPin, AlertTriangle, ArrowLeft, CheckCircle } from 'lucide-react-native';

export default function ReviewScreen() {
  const { currentIncident, saveIncident, submitIncident } = useIncidents();
  const [loading, setLoading] = useState(false);
  const insets = useSafeAreaInsets();
  
  if (!currentIncident) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>No incident data found. Please start a new report.</Text>
        <Button 
          title="Go Back" 
          onPress={() => router.push('/')}
          variant="outline"
        />
      </View>
    );
  }
  
  const getIssueTypeLabel = (type: string) => {
    const issueType = ISSUE_TYPES.find(item => item.id === type);
    return issueType ? issueType.label : type.replace(/_/g, ' ');
  };
  
  const handleSubmit = async () => {
    try {
      setLoading(true);
      
      // First save the incident locally
      await saveIncident();
      
      // Then submit to get AI response
      const aiResponse = await submitIncident();
      
      // Navigate to confirmation screen with the response
      router.push({
        pathname: '/report/confirmation',
        params: {
          issueType: aiResponse.issue_type,
          severity: aiResponse.severity.toString(),
          urgency: aiResponse.urgency,
          department: aiResponse.suggested_department
        }
      });
    } catch (error) {
      console.error('Submit error:', error);
      setLoading(false);
    }
  };
  
  const handleEdit = () => {
    router.back();
  };
  
  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.title}>Review Your Report</Text>
        
        <Card style={styles.section}>
          <Text style={styles.sectionTitle}>Issue Details</Text>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Type:</Text>
            <Text style={styles.detailValue}>
              {getIssueTypeLabel(currentIncident.issueType)}
            </Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Severity:</Text>
            <View style={[
              styles.severityBadge,
              currentIncident.severity >= 4 ? styles.highSeverity :
              currentIncident.severity >= 3 ? styles.mediumSeverity :
              styles.lowSeverity
            ]}>
              <Text style={styles.severityText}>
                {currentIncident.severity}/5
              </Text>
            </View>
          </View>
          <View style={styles.descriptionContainer}>
            <Text style={styles.detailLabel}>Description:</Text>
            <Text style={styles.description}>
              {currentIncident.description || 'No description provided'}
            </Text>
          </View>
        </Card>
        
        {currentIncident.photos.length > 0 && (
          <Card style={styles.section}>
            <Text style={styles.sectionTitle}>Photos</Text>
            <ScrollView 
              horizontal 
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.photoList}
            >
              {currentIncident.photos.map((photo) => (
                <Image 
                  key={photo.uri}
                  source={{ uri: photo.uri }} 
                  style={styles.photo}
                />
              ))}
            </ScrollView>
          </Card>
        )}
        
        {currentIncident.location.latitude !== 0 && currentIncident.location.longitude !== 0 && (
          <Card style={styles.section}>
            <Text style={styles.sectionTitle}>Location</Text>
            <View style={styles.locationContainer}>
              <MapPin size={20} color={COLORS.primary} />
              <Text style={styles.locationText}>
                {currentIncident.location.address || 
                  `${currentIncident.location.latitude.toFixed(6)}, ${currentIncident.location.longitude.toFixed(6)}`}
              </Text>
            </View>
          </Card>
        )}
        
        <View style={styles.warningContainer}>
          <AlertTriangle size={20} color={COLORS.warning} />
          <Text style={styles.warningText}>
            Please review all information before submitting. You won&apos;t be able to edit this report after submission.
          </Text>
        </View>
      </ScrollView>
      
      <View style={styles.footer}>
        <Button
          title="Edit Report"
          onPress={handleEdit}
          variant="outline"
          icon={<ArrowLeft size={18} color={COLORS.primary} />}
          style={styles.editButton}
        />
        <Button
          title="Submit Report"
          onPress={handleSubmit}
          loading={loading}
          icon={loading ? undefined : <CheckCircle size={18} color={COLORS.white} />}
          style={styles.submitButton}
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
  scrollContent: {
    padding: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 16,
  },
  section: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 12,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  detailLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: COLORS.darkGray,
    width: 100,
  },
  detailValue: {
    fontSize: 14,
    color: COLORS.text,
    flex: 1,
  },
  severityBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  lowSeverity: {
    backgroundColor: COLORS.success,
  },
  mediumSeverity: {
    backgroundColor: COLORS.warning,
  },
  highSeverity: {
    backgroundColor: COLORS.danger,
  },
  severityText: {
    color: COLORS.white,
    fontWeight: '600',
    fontSize: 12,
  },
  descriptionContainer: {
    marginTop: 8,
  },
  description: {
    fontSize: 14,
    color: COLORS.text,
    marginTop: 4,
    lineHeight: 20,
  },
  photoList: {
    paddingVertical: 8,
  },
  photo: {
    width: 120,
    height: 120,
    borderRadius: 8,
    marginRight: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  locationText: {
    marginLeft: 12,
    fontSize: 14,
    color: COLORS.text,
    flex: 1,
    lineHeight: 20,
  },
  warningContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: COLORS.lightGray,
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
  },
  warningText: {
    marginLeft: 8,
    fontSize: 14,
    color: COLORS.darkGray,
    flex: 1,
    lineHeight: 20,
  },
  footer: {
    flexDirection: 'row',
    padding: 16,
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  editButton: {
    flex: 1,
    marginRight: 8,
  },
  submitButton: {
    flex: 2,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  errorText: {
    fontSize: 16,
    color: COLORS.darkGray,
    textAlign: 'center',
    marginBottom: 20,
  },
});