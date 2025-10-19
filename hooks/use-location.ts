import { useState, useEffect } from 'react';
import * as Location from 'expo-location';
import { Platform } from 'react-native';
import { Location as LocationType } from '@/types/incident';

export function useLocation() {
  const [location, setLocation] = useState<LocationType | null>(null);
  const [address, setAddress] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const requestPermission = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      
      if (status !== 'granted') {
        setError('Permission to access location was denied');
        setLoading(false);
        return false;
      }
      
      return true;
    } catch (err) {
      console.error('Error requesting location permission:', err);
      setError('Failed to request location permission');
      setLoading(false);
      return false;
    }
  };

  const getCurrentLocation = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const hasPermission = await requestPermission();
      
      if (!hasPermission) {
        return null;
      }
      
      // Skip on web platform
      if (Platform.OS === 'web') {
        setError('Location services are limited on web');
        setLoading(false);
        return null;
      }
      
      const currentLocation = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });
      
      const newLocation: LocationType = {
        latitude: currentLocation.coords.latitude,
        longitude: currentLocation.coords.longitude,
      };
      
      setLocation(newLocation);
      
      // Get address from coordinates
      try {
        const addressResponse = await Location.reverseGeocodeAsync({
          latitude: newLocation.latitude,
          longitude: newLocation.longitude,
        });
        
        if (addressResponse && addressResponse.length > 0) {
          const addressObj = addressResponse[0];
          const formattedAddress = [
            addressObj.street,
            addressObj.city,
            addressObj.region,
            addressObj.postalCode,
            addressObj.country,
          ]
            .filter(Boolean)
            .join(', ');
          
          setAddress(formattedAddress);
          newLocation.address = formattedAddress;
        }
      } catch (addressErr) {
        console.warn('Error getting address:', addressErr);
        // Continue even if address lookup fails
      }
      
      setLoading(false);
      return newLocation;
    } catch (err) {
      console.error('Error getting current location:', err);
      setError('Failed to get current location');
      setLoading(false);
      return null;
    }
  };

  return {
    location,
    address,
    loading,
    error,
    getCurrentLocation,
    requestPermission,
  };
}