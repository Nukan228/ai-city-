import React from 'react';
import { StyleSheet, Text, View, FlatList } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useIncidents } from '@/hooks/use-incident-store';
import { COLORS } from '@/constants/colors';
import { Card } from '@/components/Card';
import { AlertTriangle, Calendar, MapPin } from 'lucide-react-native';

export default function HistoryScreen() {
  const { incidents } = useIncidents();
  const insets = useSafeAreaInsets();

  const getIconForIssueType = (issueType: string) => {
    // In a real app, you would have different icons for different issue types
    return <AlertTriangle size={24} color={COLORS.secondary} />;
  };

  const renderIncidentItem = ({ item }: { item: typeof incidents[0] }) => (
    <Card style={styles.incidentCard}>
      <View style={styles.incidentHeader}>
        <View style={styles.incidentIcon}>
          {getIconForIssueType(item.issueType)}
        </View>
        <View style={styles.incidentHeaderContent}>
          <Text style={styles.incidentType}>
            {item.issueType.replace(/_/g, ' ')}
          </Text>
          <View style={styles.incidentMeta}>
            <View style={styles.metaItem}>
              <Calendar size={14} color={COLORS.gray} />
              <Text style={styles.metaText}>
                {item.createdAt.toLocaleDateString()}
              </Text>
            </View>
            {item.location.address && (
              <View style={styles.metaItem}>
                <MapPin size={14} color={COLORS.gray} />
                <Text style={styles.metaText} numberOfLines={1}>
                  {item.location.address}
                </Text>
              </View>
            )}
          </View>
        </View>
        <View style={[
          styles.statusBadge,
          item.status === 'submitted' ? styles.submittedBadge : 
          item.status === 'processing' ? styles.processingBadge : 
          item.status === 'resolved' ? styles.resolvedBadge : 
          styles.draftBadge
        ]}>
          <Text style={styles.statusText}>
            {item.status ? item.status.charAt(0).toUpperCase() + item.status.slice(1) : 'Draft'}
          </Text>
        </View>
      </View>
      
      <Text style={styles.incidentDescription} numberOfLines={3}>
        {item.description || 'No description provided'}
      </Text>
      
      {item.photos.length > 0 && (
        <View style={styles.photoIndicator}>
          <Text style={styles.photoIndicatorText}>
            {item.photos.length} photo{item.photos.length > 1 ? 's' : ''}
          </Text>
        </View>
      )}
    </Card>
  );

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <Text style={styles.title}>My Reports</Text>
        <Text style={styles.subtitle}>
          {incidents.length} report{incidents.length !== 1 ? 's' : ''} submitted
        </Text>
      </View>
      
      {incidents.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyTitle}>No Reports Yet</Text>
          <Text style={styles.emptyText}>
            Your submitted incident reports will appear here.
          </Text>
        </View>
      ) : (
        <FlatList
          data={incidents.slice().reverse()}
          renderItem={renderIncidentItem}
          keyExtractor={(item) => item.id || ''}
          contentContainerStyle={styles.listContent}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    backgroundColor: COLORS.white,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  subtitle: {
    fontSize: 14,
    color: COLORS.gray,
    marginTop: 4,
  },
  listContent: {
    padding: 16,
  },
  incidentCard: {
    marginBottom: 16,
  },
  incidentHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  incidentIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.lightGray,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  incidentHeaderContent: {
    flex: 1,
  },
  incidentType: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text,
    textTransform: 'capitalize',
  },
  incidentMeta: {
    marginTop: 4,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 2,
  },
  metaText: {
    fontSize: 12,
    color: COLORS.gray,
    marginLeft: 4,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginLeft: 8,
  },
  draftBadge: {
    backgroundColor: COLORS.lightGray,
  },
  submittedBadge: {
    backgroundColor: COLORS.info,
  },
  processingBadge: {
    backgroundColor: COLORS.warning,
  },
  resolvedBadge: {
    backgroundColor: COLORS.success,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '500',
    color: COLORS.white,
  },
  incidentDescription: {
    fontSize: 14,
    color: COLORS.darkGray,
    lineHeight: 20,
    marginBottom: 12,
  },
  photoIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  photoIndicatorText: {
    fontSize: 12,
    color: COLORS.primary,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 14,
    color: COLORS.gray,
    textAlign: 'center',
  },
});