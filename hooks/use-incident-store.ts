import AsyncStorage from '@react-native-async-storage/async-storage';
import createContextHook from '@nkzw/create-context-hook';
import { useEffect, useState } from 'react';
import { Alert } from 'react-native';
import { Incident, IncidentResponse, Location, Photo } from '@/types/incident';

const STORAGE_KEY = 'city_incidents';

export const [IncidentProvider, useIncidents] = createContextHook(() => {
  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [currentIncident, setCurrentIncident] = useState<Incident | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Load incidents from storage on mount
  useEffect(() => {
    loadIncidents();
  }, []);

  const loadIncidents = async () => {
    try {
      const storedIncidents = await AsyncStorage.getItem(STORAGE_KEY);
      if (storedIncidents) {
        const parsed = JSON.parse(storedIncidents);
        // Convert string dates back to Date objects
        const formattedIncidents = parsed.map((incident: any) => ({
          ...incident,
          createdAt: new Date(incident.createdAt),
        }));
        setIncidents(formattedIncidents);
      }
    } catch (err) {
      console.error('Failed to load incidents:', err);
      setError('Failed to load saved incidents');
    }
  };

  const saveIncidents = async (updatedIncidents: Incident[]) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedIncidents));
    } catch (err) {
      console.error('Failed to save incidents:', err);
      Alert.alert('Error', 'Failed to save incident data');
    }
  };

  const createIncident = () => {
    const newIncident: Incident = {
      description: '',
      photos: [],
      location: { latitude: 0, longitude: 0 },
      issueType: '',
      severity: 3, // Default medium severity
      createdAt: new Date(),
      status: 'draft',
    };
    setCurrentIncident(newIncident);
    return newIncident;
  };

  const updateCurrentIncident = (updates: Partial<Incident>) => {
    if (!currentIncident) return;
    
    const updated = { ...currentIncident, ...updates };
    setCurrentIncident(updated);
    return updated;
  };

  const addPhoto = (photo: Photo) => {
    if (!currentIncident) return;
    
    const updatedPhotos = [...currentIncident.photos, photo];
    updateCurrentIncident({ photos: updatedPhotos });
  };

  const removePhoto = (index: number) => {
    if (!currentIncident) return;
    
    const updatedPhotos = [...currentIncident.photos];
    updatedPhotos.splice(index, 1);
    updateCurrentIncident({ photos: updatedPhotos });
  };

  const updateLocation = (location: Location) => {
    if (!currentIncident) return;
    
    updateCurrentIncident({ location });
  };

  const saveIncident = async () => {
    if (!currentIncident) return;
    
    try {
      setLoading(true);
      
      // Generate a unique ID if not present
      const incidentToSave = {
        ...currentIncident,
        id: currentIncident.id || `incident_${Date.now()}`,
        status: 'submitted' as const,
      };
      
      const updatedIncidents = [...incidents, incidentToSave];
      await saveIncidents(updatedIncidents);
      setIncidents(updatedIncidents);
      setCurrentIncident(null);
      setLoading(false);
      
      return incidentToSave;
    } catch (err) {
      setLoading(false);
      setError('Failed to save incident');
      console.error('Save incident error:', err);
      throw err;
    }
  };

  const submitIncident = async (): Promise<IncidentResponse> => {
    if (!currentIncident) {
      throw new Error('No incident to submit');
    }

    setLoading(true);
    
    try {
      // This would be an actual API call in a real app
      // For now, we'll simulate a response based on the incident data
      await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate network delay
      
      // Simulate AI processing response
      const response: IncidentResponse = {
        issue_type: currentIncident.issueType,
        severity: currentIncident.severity,
        urgency: currentIncident.severity >= 4 ? 'immediate' : 
                 currentIncident.severity >= 3 ? '24h' : 
                 currentIncident.severity >= 2 ? '72h' : 'routine',
        suggested_department: getDepartmentForIssueType(currentIncident.issueType),
      };
      
      setLoading(false);
      return response;
    } catch (err) {
      setLoading(false);
      setError('Failed to submit incident');
      console.error('Submit incident error:', err);
      throw err;
    }
  };

  const getDepartmentForIssueType = (issueType: string): string => {
    // Simple mapping logic - in a real app this would be more sophisticated
    const typeToDepMap: Record<string, string> = {
      'road_pothole': 'Roads',
      'traffic_light': 'Traffic',
      'street_light': 'Lighting',
      'garbage': 'Sanitation',
      'water_leak': 'Water',
      'sewage': 'Water',
      'illegal_dumping': 'Sanitation',
      'snow_ice': 'Roads',
      'graffiti': 'Parks',
      'noise': 'Police',
      'animal_control': 'Animal',
    };
    
    return typeToDepMap[issueType] || 'General Services';
  };

  return {
    incidents,
    currentIncident,
    loading,
    error,
    createIncident,
    updateCurrentIncident,
    addPhoto,
    removePhoto,
    updateLocation,
    saveIncident,
    submitIncident,
  };
});