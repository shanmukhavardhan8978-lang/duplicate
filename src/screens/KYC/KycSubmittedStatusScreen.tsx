import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { FileBadge, ArrowRight, ShieldCheck, Clock } from 'lucide-react-native';

const C = {
  bg: '#F5F6FA',
  white: '#FFFFFF',
  primary: '#1D232E',
  secondary: '#64748B',
  gold: '#D4AF37',
  goldDark: '#B8960C',
  goldLight: '#FEF9C3',
  green: '#10B981',
  greenLight: '#D1FAE5',
  border: '#EAECF0',
};

interface Props {
  onNavigate?: (screen: string) => void;
}

export default function KycSubmittedStatusScreen({ onNavigate }: Props) {
  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={C.bg} />
      
      {/* Intentionally no back button Header to prevent reversing the submission */}
      <View style={styles.header}>
        <View style={{ width: 38 }} />
        <Text style={styles.headerTitle}>Status</Text>
        <View style={{ width: 38 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.iconWrap}>
          <FileBadge size={48} color={C.goldDark} strokeWidth={1.5} />
        </View>

        <Text style={styles.title}>Verification Submitted</Text>
        <Text style={styles.subtitle}>
          Your documents are now under review. This usually takes between 5 to 15 minutes during business hours.
        </Text>

        <View style={styles.timelineCard}>
          <View style={styles.timelineItem}>
            <View style={styles.nodeActive}>
              <View style={styles.nodeInnerActive} />
            </View>
            <View style={styles.timelineLine} />
            <View style={styles.timelineContent}>
              <Text style={styles.timelineTitleActive}>Documents Submitted</Text>
              <Text style={styles.timelineSub}>Successfully uploaded</Text>
            </View>
          </View>

          <View style={styles.timelineItem}>
            <View style={styles.nodeInProgress}>
              <Clock size={12} color={C.white} strokeWidth={3} />
            </View>
            <View style={[styles.timelineLine, styles.timelineLinePending]} />
            <View style={styles.timelineContent}>
              <Text style={styles.timelineTitleActive}>Under Review</Text>
              <Text style={styles.timelineSub}>Our compliance team is verifying</Text>
            </View>
          </View>

          <View style={styles.timelineItem}>
            <View style={styles.nodePending} />
            <View style={styles.timelineContent}>
              <Text style={styles.timelineTitlePending}>Final Approval</Text>
              <Text style={styles.timelineSub}>Identity verified securely</Text>
            </View>
          </View>
        </View>

        <View style={styles.secureInfoCard}>
          <ShieldCheck size={20} color={C.green} />
          <Text style={styles.secureInfoText}>
            Your assets limits will be unlocked automatically upon approval. You'll receive a push notification.
          </Text>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity 
          style={styles.goldBtn} 
          activeOpacity={0.85}
          onPress={() => onNavigate?.('Profile')}
        >
          <Text style={styles.goldBtnText}>Back to Dashboard</Text>
          <ArrowRight size={18} color={C.primary} strokeWidth={2.5} style={{ marginLeft: 6 }} />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.bg },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: C.white,
    borderBottomWidth: 1,
    borderBottomColor: C.border,
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: C.primary,
  },

  content: { padding: 24, paddingBottom: 60, alignItems: 'center' },
  
  iconWrap: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: C.goldLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
    marginTop: 10,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: C.primary,
    letterSpacing: -0.5,
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 15,
    color: C.secondary,
    lineHeight: 22,
    marginBottom: 36,
    textAlign: 'center',
  },

  timelineCard: {
    width: '100%',
    backgroundColor: C.white,
    borderRadius: 16,
    padding: 24,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
    marginBottom: 32,
  },
  timelineItem: {
    flexDirection: 'row',
    marginBottom: 0,
    position: 'relative',
  },
  nodeActive: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: C.greenLight,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
  },
  nodeInnerActive: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: C.green,
  },
  nodeInProgress: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: C.gold,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
  },
  nodePending: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#E2E8F0',
    zIndex: 2,
  },
  timelineLine: {
    position: 'absolute',
    top: 20,
    left: 9,
    width: 2,
    height: 48, // approximate height between nodes
    backgroundColor: C.green,
    zIndex: 1,
  },
  timelineLinePending: {
    backgroundColor: '#E2E8F0',
  },
  timelineContent: {
    flex: 1,
    paddingLeft: 16,
    paddingBottom: 28,
  },
  timelineTitleActive: {
    fontSize: 15,
    fontWeight: '700',
    color: C.primary,
    marginBottom: 2,
  },
  timelineTitlePending: {
    fontSize: 15,
    fontWeight: '600',
    color: C.secondary,
    marginBottom: 2,
  },
  timelineSub: {
    fontSize: 13,
    color: C.secondary,
  },

  secureInfoCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#F0FDF4', // soft green
    padding: 16,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#bbf7d0',
    gap: 12,
  },
  secureInfoText: {
    flex: 1,
    fontSize: 13,
    color: '#166534',
    lineHeight: 18,
    fontWeight: '500',
  },

  footer: {
    paddingHorizontal: 20,
    paddingBottom: 34,
    paddingTop: 16,
    backgroundColor: C.bg,
  },
  goldBtn: {
    flexDirection: 'row',
    backgroundColor: C.gold,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: C.gold,
    shadowOpacity: 0.25,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 5,
  },
  goldBtnText: {
    fontSize: 16,
    fontWeight: '700',
    color: C.primary,
  },
});
