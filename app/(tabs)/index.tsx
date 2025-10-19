import React from 'react';
import { StyleSheet, Text, View, ScrollView, Image } from 'react-native';
import { router } from 'expo-router';
import { AlertTriangle, ArrowRight } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS } from '@/constants/colors';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { useIncidents } from '@/hooks/use-incident-store';
export default function HomeScreen() {
  const { incidents, createIncident } = useIncidents();
  const insets = useSafeAreaInsets();
  
  const handleReportIncident = () => {
    createIncident();
    router.push('/report');
  };
  
  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Image 
            source={{ uri: 'https://images.unsplash.com/photo-1518156677180-95a2893f3e9f?q=80&w=1000' }} 
            style={styles.headerImage} 
          />
          <View style={styles.headerOverlay}>
            <Text style={styles.title}>City Incident Router</Text>
            <Text style={styles.subtitle}>Report issues in your community</Text>
          </View>
        </View>
        
        <View style={styles.content}>
          <Button 
            title="Report New Incident" 
            onPress={handleReportIncident}
            icon={<AlertTriangle color={COLORS.white} size={20} />}
            style={styles.reportButton}
          />
          
          <Text style={styles.sectionTitle}>How It Works</Text>
          
          <Card>
            <View style={styles.stepContainer}>
              <View style={styles.stepNumber}>
                <Text style={styles.stepNumberText}>1</Text>
              </View>
              <View style={styles.stepContent}>
                <Text style={styles.stepTitle}>Report an Issue</Text>
                <Text style={styles.stepDescription}>
                  Take photos, describe the problem, and share your location.
                </Text>
              </View>
            </View>
            
            <View style={styles.divider} />
            
            <View style={styles.stepContainer}>
              <View style={styles.stepNumber}>
                <Text style={styles.stepNumberText}>2</Text>
              </View>
              <View style={styles.stepContent}>
                <Text style={styles.stepTitle}>AI Analysis</Text>
                <Text style={styles.stepDescription}>
                  Our system categorizes the issue and determines its severity.
                </Text>
              </View>
            </View>
            
            <View style={styles.divider} />
            
            <View style={styles.stepContainer}>
              <View style={styles.stepNumber}>
                <Text style={styles.stepNumberText}>3</Text>
              </View>
              <View style={styles.stepContent}>
                <Text style={styles.stepTitle}>Proper Routing</Text>
                <Text style={styles.stepDescription}>
                  Your report is sent to the right department for quick resolution.
                </Text>
              </View>
            </View>
          </Card>
          
          {incidents.length > 0 && (
            <>
              <View style={styles.recentHeader}>
                <Text style={styles.sectionTitle}>Recent Reports</Text>
                <Button 
                  title="View All" 
                  variant="outline" 
                  onPress={() => router.push('/history')}
                  icon={<ArrowRight color={COLORS.primary} size={16} />}
                  style={styles.viewAllButton}
                  textStyle={styles.viewAllButtonText}
                />
              </View>
              
              <Card>
                <View style={styles.recentIncident}>
                  <View style={styles.recentIncidentIcon}>
                    <AlertTriangle color={COLORS.secondary} size={24} />
                  </View>
                  <View style={styles.recentIncidentDetails}>
                    <Text style={styles.recentIncidentTitle}>
                      {incidents[incidents.length - 1].issueType.replace('_', ' ')}
                    </Text>
                    <Text style={styles.recentIncidentDate}>
                      {incidents[incidents.length - 1].createdAt.toLocaleDateString()}
                    </Text>
                    <Text numberOfLines={2} style={styles.recentIncidentDescription}>
                      {incidents[incidents.length - 1].description || 'No description provided'}
                    </Text>
                  </View>
                </View>
              </Card>
            </>
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    flexGrow: 1,
  },
  header: {
    height: 200,
    position: 'relative',
  },
  headerImage: {
    width: '100%',
    height: '100%',
  },
  headerOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.white,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: COLORS.white,
    marginTop: 8,
    textAlign: 'center',
  },
  content: {
    padding: 16,
  },
  reportButton: {
    marginVertical: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
    color: COLORS.text,
  },
  stepContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  stepNumber: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  stepNumberText: {
    color: COLORS.white,
    fontWeight: 'bold',
    fontSize: 16,
  },
  stepContent: {
    flex: 1,
  },
  stepTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
    color: COLORS.text,
  },
  stepDescription: {
    fontSize: 14,
    color: COLORS.darkGray,
    lineHeight: 20,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 12,
    marginLeft: 52,
  },
  recentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 24,
    marginBottom: 12,
  },
  viewAllButton: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    minWidth: 0,
  },
  viewAllButtonText: {
    fontSize: 14,
  },
  recentIncident: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  recentIncidentIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.lightGray,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  recentIncidentDetails: {
    flex: 1,
  },
  recentIncidentTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text,
    textTransform: 'capitalize',
  },
  recentIncidentDate: {
    fontSize: 12,
    color: COLORS.gray,
    marginBottom: 4,
  },
  recentIncidentDescription: {
    fontSize: 14,
    color: COLORS.darkGray,
    lineHeight: 20,
  },
});