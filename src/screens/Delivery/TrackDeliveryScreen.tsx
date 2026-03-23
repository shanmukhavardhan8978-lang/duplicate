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
import { ArrowLeft, Truck, Phone, CheckCircle2, MapPin, Copy, ShieldCheck } from 'lucide-react-native';
import { getDeliveryOrderById } from '../../services/deliveryService';
import { DeliveryOrder } from '../../types/firebase';

const COLORS = {
  background: '#F9FAFB',
  textPrimary: '#111827',
  textSecondary: '#4B5563',
  textMuted: '#9CA3AF',
  gold: '#EAB308',
  white: '#FFFFFF',
  green: '#10B981',
  border: '#F3F4F6',
};

export default function TrackDeliveryScreen({ onBack, route }: { onBack?: () => void, route?: any }) {
  const [order, setOrder] = React.useState<DeliveryOrder | null>(null);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    const fetchOrder = async () => {
      try {
        const orderId = route?.params?.orderId || 'mock_order_123';
        const res = await getDeliveryOrderById(orderId);
        setOrder(res);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchOrder();
  }, [route?.params?.orderId]);

  if (loading) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.scrollContent}>
          <Text style={styles.pageTitle}>Loading details...</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (!order) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.scrollContent}>
          <Text style={styles.pageTitle}>Order not found</Text>
          <TouchableOpacity onPress={onBack} style={styles.supportBtn}>
            <Text style={styles.supportBtnText}>GO BACK</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const timeline = order.timeline;

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />
      
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.headerIconBtn}>
          <ArrowLeft size={24} color={COLORS.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>SILVRA</Text>
        <TouchableOpacity style={styles.profileBtn}>
          <View style={styles.profileImgPlaceholder} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        <View style={styles.titleArea}>
          <Text style={styles.orderNumber}>ORDER #{order.trackingId}</Text>
          <Text style={styles.pageTitle}>Track Delivery</Text>
        </View>

        {/* STATUS CARD */}
        <View style={styles.statusCard}>
          <View style={styles.statusHeader}>
            <View style={styles.statusLabelContainer}>
              <Text style={styles.label}>STATUS</Text>
              <Text style={styles.statusText}>{order.status.replace(/_/g, ' ')}</Text>
            </View>
            <View style={styles.truckIconContainer}>
              <Truck size={24} color={COLORS.textPrimary} />
            </View>
          </View>

          <View style={styles.progressSection}>
            <View style={styles.progressRow}>
              <Text style={styles.arrivalText}>{order.estimatedArrival}</Text>
              <Text style={styles.percentText}>66%</Text>
            </View>
            <View style={styles.progressBarBg}>
              <View style={[styles.progressBarFill, { width: '66%' }]} />
            </View>
          </View>

          <Text style={styles.statusDesc}>
            Your precious metal shipment is currently with our last-mile delivery partner.
          </Text>
        </View>

        {/* JOURNEY DETAILS */}
        <View style={styles.journeySection}>
          <Text style={styles.sectionTitle}>Journey Details</Text>
          
          <View style={styles.timelineContainer}>
            {timeline.map((item, index) => {
              const isLast = index === timeline.length - 1;
              const state = item.isCurrent ? 'active' : item.isCompleted ? 'completed' : 'future';
              const isActive = state === 'active';
              const isCompleted = state === 'completed';

              return (
                <View key={index} style={styles.timelineItem}>
                  <View style={styles.leftColumn}>
                    <View style={[
                      styles.dot,
                      isCompleted && styles.dotCompleted,
                      isActive && styles.dotActive,
                    ]}>
                      {isCompleted ? (
                        <CheckCircle2 size={16} color={COLORS.white} />
                      ) : isActive ? (
                        <MapPin size={12} color={COLORS.textPrimary} fill={COLORS.textPrimary} />
                      ) : (
                        <View style={styles.dotFuture} />
                      )}
                    </View>
                    {!isLast && (
                      <View style={[
                        styles.connector,
                        isCompleted && styles.connectorCompleted
                      ]} />
                    )}
                  </View>
                  <View style={styles.rightColumn}>
                    <Text style={[
                      styles.timelineStatus,
                      !isCompleted && !isActive && styles.textMuted
                    ]}>{item.status}</Text>
                    <Text style={[
                      styles.timelineTime,
                      isActive && { color: '#B45309', fontWeight: '700' },
                      !isCompleted && !isActive && styles.textMuted
                    ]}>{item.timestamp}</Text>
                  </View>
                </View>
              );
            })}
          </View>
        </View>

        {/* LOGISTICS CARD */}
        <View style={styles.logisticsCard}>
          <View style={styles.providerInfo}>
            <View style={styles.providerIcon}>
              <ShieldCheck size={20} color={COLORS.textSecondary} />
            </View>
            <View>
              <Text style={styles.providerName}>{order.courier}</Text>
              <View style={styles.trackingRow}>
                <Text style={styles.trackingId}>{order.trackingId}</Text>
                <TouchableOpacity style={styles.copyBtn}>
                  <Copy size={12} color={COLORS.gold} />
                </TouchableOpacity>
              </View>
            </View>
          </View>
          <TouchableOpacity style={styles.phoneBtn}>
            <Phone size={20} color={COLORS.textSecondary} />
          </TouchableOpacity>
        </View>

        {/* CTA */}
        <TouchableOpacity style={styles.supportBtn}>
          <Text style={styles.supportBtnText}>CONTACT SUPPORT</Text>
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  headerIconBtn: {
    padding: 8,
    marginLeft: -8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.gold,
    letterSpacing: 2,
  },
  profileBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#FDE6D2',
    overflow: 'hidden',
  },
  profileImgPlaceholder: {
    width: '100%',
    height: '100%',
    backgroundColor: '#F7CDB1',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  titleArea: {
    marginTop: 24,
    marginBottom: 24,
  },
  orderNumber: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.textMuted,
    letterSpacing: 0.5,
    marginBottom: 8,
  },
  pageTitle: {
    fontSize: 32,
    fontWeight: '800',
    color: COLORS.textPrimary,
    letterSpacing: -0.5,
  },
  statusCard: {
    backgroundColor: '#FFFEF5',
    borderRadius: 24,
    padding: 24,
    borderWidth: 1,
    borderColor: '#FEF9C3',
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 10,
    elevation: 2,
    marginBottom: 40,
  },
  statusHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  statusLabelContainer: {
    flex: 1,
  },
  label: {
    fontSize: 10,
    fontWeight: '800',
    color: COLORS.textMuted,
    letterSpacing: 1,
    marginBottom: 6,
  },
  statusText: {
    fontSize: 24,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  truckIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: '#FEF08A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressSection: {
    marginBottom: 20,
  },
  progressRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  arrivalText: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.textSecondary,
  },
  percentText: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  progressBarBg: {
    height: 8,
    backgroundColor: '#E5E7EB',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: COLORS.gold,
    borderRadius: 4,
  },
  statusDesc: {
    fontSize: 14,
    color: COLORS.textSecondary,
    lineHeight: 20,
    fontWeight: '500',
  },
  journeySection: {
    marginBottom: 40,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.textPrimary,
    marginBottom: 24,
  },
  timelineContainer: {
    paddingLeft: 4,
  },
  timelineItem: {
    flexDirection: 'row',
    minHeight: 80,
  },
  leftColumn: {
    alignItems: 'center',
    width: 32,
    marginRight: 16,
  },
  dot: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#E5E7EB',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
  },
  dotCompleted: {
    backgroundColor: COLORS.green,
  },
  dotActive: {
    backgroundColor: '#FEF9C3',
    borderWidth: 1,
    borderColor: COLORS.gold,
  },
  dotFuture: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#F3F4F6',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  connector: {
    width: 2,
    flex: 1,
    backgroundColor: '#F3F4F6',
    marginVertical: 4,
  },
  connectorCompleted: {
    backgroundColor: COLORS.green,
  },
  rightColumn: {
    flex: 1,
    paddingTop: 4,
  },
  timelineStatus: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 4,
  },
  timelineTime: {
    fontSize: 13,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  textMuted: {
    color: COLORS.textMuted,
  },
  logisticsCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#F9FAFB',
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: '#F3F4F6',
    marginBottom: 24,
  },
  providerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  providerIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  providerName: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 2,
  },
  trackingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  trackingId: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.textSecondary,
  },
  copyBtn: {
    padding: 4,
  },
  phoneBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  supportBtn: {
    height: 52,
    borderRadius: 26,
    borderWidth: 1.5,
    borderColor: COLORS.gold,
    alignItems: 'center',
    justifyContent: 'center',
  },
  supportBtnText: {
    fontSize: 14,
    fontWeight: '800',
    color: '#B45309',
    letterSpacing: 1,
  },
});
