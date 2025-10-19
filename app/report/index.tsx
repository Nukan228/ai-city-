import React, { useState, useEffect } from 'react';
import { 
  StyleSheet, 
  View, 
  Text, 
  TextInput, 
  ScrollView, 
  KeyboardAvoidingView, 
  Platform
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { COLORS } from '@/constants/colors';
import { Button } from '@/components/Button';
import { PhotoPicker } from '@/components/PhotoPicker';
import { LocationPicker } from '@/components/LocationPicker';
import { IssueTypePicker } from '@/components/IssueTypePicker';
import { SeverityPicker } from '@/components/SeverityPicker';
import { useIncidents } from '@/hooks/use-incident-store';

export default function ReportScreen() {
  const { currentIncident, updateCurrentIncident, addPhoto, removePhoto } = useIncidents();
  const insets = useSafeAreaInsets();
  
  const [description, setDescription] = useState('');
  const [issueType, setIssueType] = useState('');
  const [severity, setSeverity] = useState(3);
  
  // Initialize form with current incident data if available
  useEffect(() => {
    if (currentIncident) {
      setDescription(currentIncident.description || '');
      setIssueType(currentIncident.issueType || '');
      setSeverity(currentIncident.severity || 3);
    }
  }, [currentIncident]);
  
  const handleDescriptionChange = (text: string) => {
    if (text.length > 1000) return;
    setDescription(text);
    updateCurrentIncident({ description: text });
  };
  
  const handleIssueTypeChange = (type: string) => {
    if (!type.trim()) return;
    setIssueType(type);
    updateCurrentIncident({ issueType: type });
  };
  
  const handleSeverityChange = (validatedValue: number) => {
    if (validatedValue < 1 || validatedValue > 5) return;
    setSeverity(validatedValue);
    updateCurrentIncident({ severity: validatedValue });
  };
  
  const handleContinue = () => {
    if (!currentIncident) {
      console.log('Error: No current incident');
      return;
    }
    
    if (!description.trim()) {
      console.log('Missing description');
      return;
    }
    
    if (!issueType) {
      console.log('Missing issue type');
      return;
    }
    
    router.push('/report/review');
  };
  
  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardAvoid}
      >
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <View style={styles.formSection}>
            <Text style={styles.sectionTitle}>Describe the Issue</Text>
            <TextInput
              style={styles.descriptionInput}
              placeholder="What's the problem? Please provide details..."
              placeholderTextColor={COLORS.gray}
              multiline
              numberOfLines={4}
              textAlignVertical="top"
              value={description}
              onChangeText={handleDescriptionChange}
            />
          </View>
          
          <View style={styles.formSection}>
            <PhotoPicker
              photos={currentIncident?.photos || []}
              onAddPhoto={addPhoto}
              onRemovePhoto={removePhoto}
            />
          </View>
          
          <View style={styles.formSection}>
            <LocationPicker
              location={currentIncident?.location || null}
              onLocationSelected={(location) => updateCurrentIncident({ location })}
            />
          </View>
          
          <View style={styles.formSection}>
            <IssueTypePicker
              selectedType={issueType}
              onSelectType={handleIssueTypeChange}
            />
          </View>
          
          <View style={styles.formSection}>
            <SeverityPicker
              value={severity}
              onChange={handleSeverityChange}
            />
          </View>
        </ScrollView>
        
        <View style={styles.footer}>
          <Button
            title="Continue to Review"
            onPress={handleContinue}
            style={styles.continueButton}
          />
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  keyboardAvoid: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
  },
  formSection: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
    color: COLORS.text,
  },
  descriptionInput: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 16,
    fontSize: 16,
    minHeight: 120,
    color: COLORS.text,
  },
  footer: {
    padding: 16,
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  continueButton: {
    width: '100%',
  },
});