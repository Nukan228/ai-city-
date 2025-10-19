import React, { useState } from 'react';
import { 
  StyleSheet, 
  View, 
  Text, 
  TouchableOpacity, 
  ActivityIndicator,
  Platform
} from 'react-native';
import { MapPin, Navigation } from 'lucide-react-native';
import { COLORS } from '@/constants/colors';
import { useLocation } from '@/hooks/use-location';
import { Location } from '@/types/incident';

interface LocationPickerProps {
  location: Location | null;
  onLocationSelected: (location: Location) => void;
}

export function LocationPicker({ location, onLocationSelected }: LocationPickerProps) {
  const { 
    loading, 
    error, 
    getCurrentLocation 
  } = useLocation();
  const [showError, setShowError] = useState<string | null>(null);

  const handleGetCurrentLocation = async () => {
    setShowError(null);
    try {
      const currentLocation = await getCurrentLocation();
      if (currentLocation) {
        onLocationSelected(currentLocation);
      } else {
        setShowError('Unable to get your location');
      }
    } catch (err) {
      console.error('Location error:', err);
      setShowError('Failed to get your location');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Location</Text>
      
      {location && location.latitude !== 0 && location.longitude !== 0 ? (
        <View style={styles.locationInfo}>
          <MapPin size={20} color={COLORS.primary} />
          <View style={styles.locationTextContainer}>
            <Text style={styles.locationText}>
              {location.address || `${location.latitude.toFixed(6)}, ${location.longitude.toFixed(6)}`}
            </Text>
            <TouchableOpacity 
              onPress={handleGetCurrentLocation}
              disabled={loading}
              style={styles.updateButton}
            >
              <Text style={styles.updateButtonText}>Update</Text>
            </TouchableOpacity>
          </View>
        </View>
      ) : (
        <TouchableOpacity 
          style={styles.locationButton}
          onPress={handleGetCurrentLocation}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator size="small" color={COLORS.primary} />
          ) : (
            <>
              <Navigation size={24} color={COLORS.primary} />
              <Text style={styles.locationButtonText}>
                {Platform.OS === 'web' 
                  ? 'Location services limited on web' 
                  : 'Use my current location'}
              </Text>
            </>
          )}
        </TouchableOpacity>
      )}
      
      {(showError || error) && (
        <Text style={styles.errorText}>{showError || error}</Text>
      )}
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
  locationButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    backgroundColor: COLORS.lightGray,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  locationButtonText: {
    marginLeft: 8,
    color: COLORS.primary,
    fontWeight: '500',
  },
  locationInfo: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: 16,
    backgroundColor: COLORS.background,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  locationTextContainer: {
    flex: 1,
    marginLeft: 12,
  },
  locationText: {
    color: COLORS.text,
    fontSize: 14,
    lineHeight: 20,
  },
  updateButton: {
    marginTop: 8,
  },
  updateButtonText: {
    color: COLORS.primary,
    fontWeight: '500',
    fontSize: 14,
  },
  errorText: {
    color: COLORS.danger,
    marginTop: 8,
    fontSize: 14,
  },
});