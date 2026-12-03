import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  Platform,
  Modal,
} from 'react-native';
import { Feather, Ionicons } from '@expo/vector-icons';
import PrimaryButton from '../components/PrimaryButton';
import { useApp } from '../context/AppContext';

export default function EventDetailsScreen({
  onBack,
  onBuyTicket,
  onPressOrganizer,
  onPressInvite,
  onPressShare,
}) {
  const {
    selectedEvent,
    organizers,
    bookmarkedIds,
    toggleBookmark,
    followingOrgIds,
    toggleFollowOrganizer,
    setSelectedOrganizerId,
    buyTicket,
  } = useApp();

  const [isAboutExpanded, setIsAboutExpanded] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const [ticketTier, setTicketTier] = useState('Standard');
  const [quantity, setQuantity] = useState(1);
  const [lastBooking, setLastBooking] = useState(null);

  const event = selectedEvent;
  const organizer =
    organizers.find((o) => o.id === event.organizerId) || organizers[0];
  const isBookmarked = bookmarkedIds.includes(event.id);
  const isFollowing = followingOrgIds.includes(organizer.id);

  const unitPrice =
    ticketTier === 'VIP' ? Math.round(event.price * 1.5) : event.price;
  const totalPrice = unitPrice * quantity;

  const heroSource = event.useLocalHero
    ? require('../../assets/concert.jpg')
    : { uri: event.imageUrl };

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        bounces={false}
      >
        {/* Hero Image Section */}
        <View style={styles.heroWrapper}>
          <Image
            source={heroSource}
            style={styles.heroImage}
            resizeMode="cover"
          />

          {/* Top Bar Overlay */}
          <SafeAreaView style={styles.topBarSafe}>
            <View style={styles.topBar}>
              <TouchableOpacity
                onPress={onBack}
                activeOpacity={0.7}
                style={styles.navBtn}
              >
                <Feather name="arrow-left" size={24} color="#FFFFFF" />
              </TouchableOpacity>

              <Text style={styles.screenTitle}>Event Details</Text>

              <View style={{ flexDirection: 'row', gap: 8 }}>
                {onPressShare && (
                  <TouchableOpacity
                    onPress={onPressShare}
                    activeOpacity={0.7}
                    style={styles.bookmarkBtn}
                  >
                    <Feather name="share-2" size={18} color="#FFFFFF" />
                  </TouchableOpacity>
                )}

                <TouchableOpacity
                  onPress={() => toggleBookmark(event.id)}
                  activeOpacity={0.7}
                  style={styles.bookmarkBtn}
                >
                  <Ionicons
                    name={isBookmarked ? 'bookmark' : 'bookmark-outline'}
                    size={19}
                    color="#FFFFFF"
                  />
                </TouchableOpacity>
              </View>
            </View>
          </SafeAreaView>

          {/* Overlapping Floating Attendees Card */}
          <View style={styles.attendeesCard}>
            <View style={styles.avatarsRow}>
              <Image
                source={require('../../assets/user_avatar.png')}
                style={[styles.miniAvatar, { zIndex: 3 }]}
              />
              <Image
                source={{
                  uri: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100',
                }}
                style={[styles.miniAvatar, { marginLeft: -10, zIndex: 2 }]}
              />
              <Image
                source={{
                  uri: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100',
                }}
                style={[styles.miniAvatar, { marginLeft: -10, zIndex: 1 }]}
              />
              <Text style={styles.goingText}>+{event.goingCount} Going</Text>
            </View>

            <TouchableOpacity
              activeOpacity={0.8}
              style={styles.inviteBtn}
              onPress={onPressInvite}
            >
              <Text style={styles.inviteBtnText}>Invite</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Content Details Body */}
        <View style={styles.bodyContent}>
          {/* Big Title */}
          <Text style={styles.eventTitle}>{event.title}</Text>

          {/* Info Row 1: Date & Time */}
          <View style={styles.infoRow}>
            <View style={styles.iconBox}>
              <Feather name="calendar" size={22} color="#5669FF" />
            </View>
            <View style={styles.infoTexts}>
              <Text style={styles.infoTitle}>{event.dateLabel}</Text>
              <Text style={styles.infoSubtitle}>{event.timeRange}</Text>
            </View>
          </View>

          {/* Info Row 2: Location */}
          <View style={styles.infoRow}>
            <View style={styles.iconBox}>
              <Feather name="map-pin" size={22} color="#5669FF" />
            </View>
            <View style={styles.infoTexts}>
              <Text style={styles.infoTitle}>{event.venue}</Text>
              <Text style={styles.infoSubtitle}>{event.location}</Text>
            </View>
          </View>

          {/* Info Row 3: Organizer */}
          <View style={styles.organizerRow}>
            <TouchableOpacity
              style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}
              activeOpacity={0.7}
              onPress={() => {
                setSelectedOrganizerId(organizer.id);
                if (onPressOrganizer) onPressOrganizer();
              }}
            >
              <Image
                source={require('../../assets/user_avatar.png')}
                style={styles.organizerAvatar}
              />
              <View style={styles.infoTexts}>
                <Text style={styles.infoTitle}>{organizer.name}</Text>
                <Text style={styles.infoSubtitle}>{organizer.role}</Text>
              </View>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => toggleFollowOrganizer(organizer.id)}
              activeOpacity={0.8}
              style={[
                styles.followBtn,
                isFollowing && styles.followingBtn,
              ]}
            >
              <Text
                style={[
                  styles.followBtnText,
                  isFollowing && styles.followingBtnText,
                ]}
              >
                {isFollowing ? 'Following' : 'Follow'}
              </Text>
            </TouchableOpacity>
          </View>

          {/* Section: About Event */}
          <View style={styles.aboutSection}>
            <Text style={styles.aboutHeading}>About Event</Text>
            <Text
              style={styles.aboutText}
              numberOfLines={isAboutExpanded ? undefined : 3}
            >
              {event.description}
            </Text>
            <TouchableOpacity
              onPress={() => setIsAboutExpanded(!isAboutExpanded)}
              activeOpacity={0.7}
              style={{ marginTop: 4 }}
            >
              <Text style={styles.readMoreText}>
                {isAboutExpanded ? 'Read Less ˄' : 'Read More... ˅'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Sticky Action Bar */}
      <View style={styles.bottomBar}>
        <PrimaryButton
          title={`BUY TICKET $${event.price}`}
          onPress={() => {
            setLastBooking(null);
            setQuantity(1);
            setTicketTier('Standard');
            setShowCheckout(true);
          }}
          style={styles.buyButton}
        />
      </View>

      {/* Ticket Checkout Modal */}
      <Modal
        visible={showCheckout}
        transparent
        animationType="slide"
        onRequestClose={() => setShowCheckout(false)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalSheet}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>
                {lastBooking ? 'Ticket Confirmed!' : 'Checkout Ticket'}
              </Text>
              <TouchableOpacity onPress={() => setShowCheckout(false)}>
                <Feather name="x" size={22} color="#120D26" />
              </TouchableOpacity>
            </View>

            {lastBooking ? (
              <View style={styles.confirmBox}>
                <View style={styles.confirmBadge}>
                  <Ionicons name="checkmark-circle" size={44} color="#16A34A" />
                </View>
                <Text style={styles.confirmEvent}>{lastBooking.eventTitle}</Text>
                <Text style={styles.confirmMeta}>
                  {lastBooking.quantity}x {lastBooking.tier} Pass • ${lastBooking.total}
                </Text>
                <View style={styles.ticketCodeBox}>
                  <Text style={styles.ticketCodeLabel}>E-TICKET CODE</Text>
                  <Text style={styles.ticketCodeValue}>{lastBooking.ticketCode}</Text>
                </View>
                <PrimaryButton
                  title="DONE"
                  onPress={() => {
                    setShowCheckout(false);
                    if (onBuyTicket) onBuyTicket(lastBooking);
                  }}
                />
              </View>
            ) : (
              <View>
                <Text style={styles.checkoutEventName} numberOfLines={2}>
                  {event.title}
                </Text>
                <Text style={styles.checkoutMeta}>
                  {event.shortDate} • {event.venue}
                </Text>

                <Text style={styles.checkoutLabel}>Select Pass Tier</Text>
                <View style={styles.tierRow}>
                  {['Standard', 'VIP'].map((tier) => {
                    const active = ticketTier === tier;
                    const price =
                      tier === 'VIP' ? Math.round(event.price * 1.5) : event.price;
                    return (
                      <TouchableOpacity
                        key={tier}
                        style={[styles.tierBtn, active && styles.tierBtnActive]}
                        onPress={() => setTicketTier(tier)}
                      >
                        <Text
                          style={[styles.tierName, active && styles.tierTextActive]}
                        >
                          {tier}
                        </Text>
                        <Text
                          style={[styles.tierPrice, active && styles.tierTextActive]}
                        >
                          ${price}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>

                <View style={styles.qtyRow}>
                  <Text style={styles.checkoutLabel}>Quantity</Text>
                  <View style={styles.qtyControls}>
                    <TouchableOpacity
                      style={styles.qtyBtn}
                      onPress={() => setQuantity((q) => Math.max(1, q - 1))}
                    >
                      <Feather name="minus" size={16} color="#5669FF" />
                    </TouchableOpacity>
                    <Text style={styles.qtyValue}>{quantity}</Text>
                    <TouchableOpacity
                      style={styles.qtyBtn}
                      onPress={() => setQuantity((q) => Math.min(5, q + 1))}
                    >
                      <Feather name="plus" size={16} color="#5669FF" />
                    </TouchableOpacity>
                  </View>
                </View>

                <View style={styles.totalRow}>
                  <Text style={styles.totalLabel}>Total Payment</Text>
                  <Text style={styles.totalPrice}>${totalPrice}</Text>
                </View>

                <PrimaryButton
                  title={`CONFIRM & PAY $${totalPrice}`}
                  onPress={() => {
                    const booking = buyTicket(event, quantity, ticketTier);
                    setLastBooking(booking);
                  }}
                />
              </View>
            )}
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  scrollContent: {
    paddingBottom: 110,
  },
  heroWrapper: {
    position: 'relative',
    height: 270,
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  topBarSafe: {
    position: 'absolute',
    top: Platform.OS === 'android' ? 36 : 10,
    left: 0,
    right: 0,
    zIndex: 10,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  navBtn: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  screenTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '700',
  },
  bookmarkBtn: {
    backgroundColor: 'rgba(255, 255, 255, 0.28)',
    width: 38,
    height: 38,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  attendeesCard: {
    position: 'absolute',
    bottom: -22,
    left: 28,
    right: 28,
    backgroundColor: '#FFFFFF',
    borderRadius: 30,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 14,
    elevation: 6,
  },
  avatarsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  miniAvatar: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  goingText: {
    marginLeft: 8,
    fontSize: 14,
    fontWeight: '600',
    color: '#5669FF',
  },
  inviteBtn: {
    backgroundColor: '#5669FF',
    paddingHorizontal: 16,
    paddingVertical: 7,
    borderRadius: 10,
  },
  inviteBtnText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  bodyContent: {
    paddingHorizontal: 24,
    paddingTop: 42,
  },
  eventTitle: {
    fontSize: 30,
    fontWeight: '700',
    color: '#120D26',
    lineHeight: 38,
    marginBottom: 24,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  iconBox: {
    width: 50,
    height: 50,
    borderRadius: 14,
    backgroundColor: 'rgba(86, 105, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  infoTexts: {
    flex: 1,
  },
  infoTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#120D26',
    marginBottom: 3,
  },
  infoSubtitle: {
    fontSize: 12,
    color: '#747688',
  },
  organizerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 26,
  },
  organizerAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    marginRight: 14,
  },
  followBtn: {
    backgroundColor: 'rgba(86, 105, 255, 0.1)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 10,
  },
  followingBtn: {
    backgroundColor: '#5669FF',
  },
  followBtnText: {
    color: '#5669FF',
    fontSize: 12,
    fontWeight: '600',
  },
  followingBtnText: {
    color: '#FFFFFF',
  },
  aboutSection: {
    marginTop: 6,
  },
  aboutHeading: {
    fontSize: 18,
    fontWeight: '700',
    color: '#120D26',
    marginBottom: 10,
  },
  aboutText: {
    fontSize: 15,
    lineHeight: 25,
    color: '#747688',
  },
  readMoreText: {
    color: '#5669FF',
    fontWeight: '600',
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 36,
    paddingTop: 12,
    paddingBottom: Platform.OS === 'ios' ? 28 : 16,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
  },
  buyButton: {
    shadowColor: '#5669FF',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 10,
    elevation: 8,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(18, 13, 38, 0.5)',
    justifyContent: 'flex-end',
  },
  modalSheet: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingHorizontal: 22,
    paddingTop: 20,
    paddingBottom: 28,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#120D26',
  },
  checkoutEventName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#120D26',
  },
  checkoutMeta: {
    fontSize: 13,
    color: '#747688',
    marginTop: 4,
    marginBottom: 16,
  },
  checkoutLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: '#120D26',
    marginBottom: 8,
  },
  tierRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 18,
  },
  tierBtn: {
    flex: 1,
    borderWidth: 1.5,
    borderColor: '#E4DFDF',
    borderRadius: 14,
    paddingVertical: 12,
    paddingHorizontal: 14,
    alignItems: 'center',
  },
  tierBtnActive: {
    borderColor: '#5669FF',
    backgroundColor: '#EEF0FF',
  },
  tierName: {
    fontSize: 14,
    fontWeight: '700',
    color: '#120D26',
  },
  tierPrice: {
    fontSize: 13,
    color: '#747688',
    marginTop: 2,
    fontWeight: '600',
  },
  tierTextActive: {
    color: '#5669FF',
  },
  qtyRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  qtyControls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  qtyBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#EEF0FF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  qtyValue: {
    fontSize: 16,
    fontWeight: '700',
    color: '#120D26',
    minWidth: 20,
    textAlign: 'center',
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#F0F2F6',
    marginBottom: 6,
  },
  totalLabel: {
    fontSize: 15,
    color: '#747688',
    fontWeight: '600',
  },
  totalPrice: {
    fontSize: 22,
    fontWeight: '700',
    color: '#5669FF',
  },
  confirmBox: {
    alignItems: 'center',
    paddingTop: 8,
  },
  confirmBadge: {
    marginBottom: 10,
  },
  confirmEvent: {
    fontSize: 17,
    fontWeight: '700',
    color: '#120D26',
    textAlign: 'center',
  },
  confirmMeta: {
    fontSize: 14,
    color: '#747688',
    marginTop: 4,
    marginBottom: 14,
  },
  ticketCodeBox: {
    backgroundColor: '#F4F6FF',
    borderRadius: 14,
    paddingHorizontal: 22,
    paddingVertical: 12,
    alignItems: 'center',
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#DCE2FF',
  },
  ticketCodeLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: '#747688',
    letterSpacing: 1,
  },
  ticketCodeValue: {
    fontSize: 20,
    fontWeight: '800',
    color: '#5669FF',
    marginTop: 4,
    letterSpacing: 1.5,
  },
});
