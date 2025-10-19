import React from 'react';
import { 
  StyleSheet, 
  View, 
  Text, 
  TouchableOpacity, 
  FlatList
} from 'react-native';
import { 
  Bold, 
  TrafficCone, 
  Lamp, 
  Trash2, 
  Droplets, 
  Bike, 
  Computer, 
  Snowflake, 
  Brush, 
  VolumeX, 
  Ban, 
  MoreHorizontal 
} from 'lucide-react-native';
import { COLORS, ISSUE_TYPES } from '@/constants/colors';

interface IssueTypePickerProps {
  selectedType: string;
  onSelectType: (type: string) => void;
}

export function IssueTypePicker({ selectedType, onSelectType }: IssueTypePickerProps) {
  const getIconForType = (type: string) => {
    const iconProps = { 
      size: 24, 
      color: selectedType === type ? COLORS.white : COLORS.primary 
    };
    
    switch (type) {
      case 'road_pothole':
        return <Bold {...iconProps} />;
      case 'traffic_light':
        return <TrafficCone {...iconProps} />;
      case 'street_light':
        return <Lamp {...iconProps} />;
      case 'garbage':
        return <Trash2 {...iconProps} />;
      case 'water_leak':
        return <Droplets {...iconProps} />;
      case 'sewage':
        return <Bike {...iconProps} />;
      case 'illegal_dumping':
        return <Computer {...iconProps} />;
      case 'snow_ice':
        return <Snowflake {...iconProps} />;
      case 'graffiti':
        return <Brush {...iconProps} />;
      case 'noise':
        return <VolumeX {...iconProps} />;
      case 'animal_control':
        return <Ban {...iconProps} />;
      case 'other':
      default:
        return <MoreHorizontal {...iconProps} />;
    }
  };

  const renderIssueType = ({ item }: { item: typeof ISSUE_TYPES[0] }) => (
    <TouchableOpacity
      style={[
        styles.issueTypeButton,
        selectedType === item.id && { backgroundColor: COLORS.primary },
      ]}
      onPress={() => onSelectType(item.id)}
    >
      {getIconForType(item.id)}
      <Text
        style={[
          styles.issueTypeText,
          selectedType === item.id && { color: COLORS.white },
        ]}
        numberOfLines={2}
      >
        {item.label}
      </Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Issue Type</Text>
      
      <FlatList
        data={ISSUE_TYPES}
        renderItem={renderIssueType}
        keyExtractor={(item) => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.issueTypeList}
      />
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
  issueTypeList: {
    paddingVertical: 8,
  },
  issueTypeButton: {
    width: 100,
    height: 100,
    borderRadius: 12,
    padding: 12,
    marginRight: 12,
    backgroundColor: COLORS.lightGray,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  issueTypeText: {
    marginTop: 8,
    fontSize: 12,
    textAlign: 'center',
    color: COLORS.text,
  },
});