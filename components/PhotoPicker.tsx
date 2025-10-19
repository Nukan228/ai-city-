import React from 'react';
import { 
  StyleSheet, 
  View, 
  Image, 
  TouchableOpacity, 
  Text,
  ScrollView,
  Alert,
  Platform
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { Camera, Image as ImageIcon, Trash2 } from 'lucide-react-native';
import { COLORS } from '@/constants/colors';
import { Photo } from '@/types/incident';

interface PhotoPickerProps {
  photos: Photo[];
  onAddPhoto: (photo: Photo) => void;
  onRemovePhoto: (index: number) => void;
  maxPhotos?: number;
}

export function PhotoPicker({ 
  photos, 
  onAddPhoto, 
  onRemovePhoto,
  maxPhotos = 5
}: PhotoPickerProps) {
  const requestPermission = async () => {
    if (Platform.OS !== 'web') {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert(
          'Permission Required',
          'Sorry, we need camera roll permissions to upload photos!'
        );
        return false;
      }
    }
    return true;
  };

  const pickImage = async () => {
    const hasPermission = await requestPermission();
    if (!hasPermission) return;

    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.8,
        base64: false,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        const selectedAsset = result.assets[0];
        onAddPhoto({
          uri: selectedAsset.uri,
          width: selectedAsset.width,
          height: selectedAsset.height,
        });
      }
    } catch (error) {
      console.error('Error picking image:', error);
      Alert.alert('Error', 'Failed to select image');
    }
  };

  const takePhoto = async () => {
    if (Platform.OS !== 'web') {
      const { status } = await ImagePicker.requestCameraPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert(
          'Permission Required',
          'Sorry, we need camera permissions to take photos!'
        );
        return;
      }
    } else {
      Alert.alert('Not Available', 'Camera is not available on web');
      return;
    }

    try {
      const result = await ImagePicker.launchCameraAsync({
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.8,
        base64: false,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        const selectedAsset = result.assets[0];
        onAddPhoto({
          uri: selectedAsset.uri,
          width: selectedAsset.width,
          height: selectedAsset.height,
        });
      }
    } catch (error) {
      console.error('Error taking photo:', error);
      Alert.alert('Error', 'Failed to take photo');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Photos ({photos.length}/{maxPhotos})</Text>
      
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.photoList}
      >
        {photos.map((photo, index) => (
          <View key={index} style={styles.photoContainer}>
            <Image source={{ uri: photo.uri }} style={styles.photo} />
            <TouchableOpacity 
              style={styles.removeButton}
              onPress={() => onRemovePhoto(index)}
            >
              <Trash2 size={18} color={COLORS.white} />
            </TouchableOpacity>
          </View>
        ))}
        
        {photos.length < maxPhotos && (
          <View style={styles.actionButtons}>
            <TouchableOpacity 
              style={styles.addButton}
              onPress={pickImage}
              disabled={photos.length >= maxPhotos}
            >
              <ImageIcon size={24} color={COLORS.primary} />
              <Text style={styles.addButtonText}>Gallery</Text>
            </TouchableOpacity>
            
            {Platform.OS !== 'web' && (
              <TouchableOpacity 
                style={styles.addButton}
                onPress={takePhoto}
                disabled={photos.length >= maxPhotos}
              >
                <Camera size={24} color={COLORS.primary} />
                <Text style={styles.addButtonText}>Camera</Text>
              </TouchableOpacity>
            )}
          </View>
        )}
      </ScrollView>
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
  photoList: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  photoContainer: {
    position: 'relative',
    marginRight: 12,
  },
  photo: {
    width: 100,
    height: 100,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  removeButton: {
    position: 'absolute',
    top: -8,
    right: -8,
    backgroundColor: COLORS.danger,
    borderRadius: 12,
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  actionButtons: {
    flexDirection: 'row',
  },
  addButton: {
    width: 100,
    height: 100,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderStyle: 'dashed',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.lightGray,
    marginRight: 12,
  },
  addButtonText: {
    color: COLORS.primary,
    marginTop: 4,
    fontSize: 12,
  },
});