import React, { createContext, useContext, useState, useRef, useCallback } from 'react';
import {
  INITIAL_EVENTS,
  INITIAL_ORGANIZERS,
  INITIAL_NOTIFICATIONS,
  INITIAL_MESSAGES,
  INTEREST_CATALOG,
} from '../data/mockData';

const AppContext = createContext(null);

export const DEFAULT_FILTERS = {
  category: 'all',
  time: 'all',
  priceRange: { min: 0, max: 150 },
  location: 'All Cities',
};

export function AppProvider({ children }) {
  const [accounts, setAccounts] = useState([
    {
      id: 'acc-1',
      name: 'Nguyễn Văn Kiên',
      email: 'nvk24052005@gmail.com',
      password: '123456',
      verified: true,
    },
    {
      id: 'acc-2',
      name: 'Ashfak Sayem',
      email: 'ashfak.sayem@eventhub.io',
      password: '123456',
      verified: true,
    },
  ]);

  const [user, setUser] = useState({
    name: 'Nguyễn Văn Kiên',
    email: 'nvk24052005@gmail.com',
    about:
      'Enjoy your favorite dishes with lovely friends and family and have a great time. Always excited to discover live concerts, art showcases, and community festivals.',
    following: 350,
    followers: 346,
    interests: INTEREST_CATALOG.slice(0, 6),
    isSignedIn: true,
    isPro: false,
    notificationsEnabled: true,
  });

  const [pendingEmail, setPendingEmail] = useState(null);

  const [events, setEvents] = useState(INITIAL_EVENTS);
  const [organizers, setOrganizers] = useState(INITIAL_ORGANIZERS);
  const [selectedEventId, setSelectedEventId] = useState('1');
  const [selectedOrganizerId, setSelectedOrganizerId] = useState('org-david');
  const [bookmarkedIds, setBookmarkedIds] = useState(['1', '2']);
  const [followingOrgIds, setFollowingOrgIds] = useState([]);
  const [bookedTickets, setBookedTickets] = useState([]);
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [selectedCity, setSelectedCity] = useState('New York, USA');
  const [activeFilters, setActiveFilters] = useState(DEFAULT_FILTERS);
  const [verificationTarget, setVerificationTarget] = useState('+1 2620 0323 7631');
  const [toast, setToast] = useState(null);

  const toastTimerRef = useRef(null);

  const showToast = useCallback((message, type = 'info') => {
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    setToast({ id: Date.now(), message, type });
    toastTimerRef.current = setTimeout(() => {
      setToast(null);
    }, 2800);
  }, []);

  const dismissToast = useCallback(() => {
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    setToast(null);
  }, []);

  const selectedEvent =
    events.find((e) => e.id === selectedEventId) || events[0];

  const selectedOrganizer =
    organizers.find((o) => o.id === selectedOrganizerId) || organizers[0];

  const toggleBookmark = useCallback(
    (eventId) => {
      setBookmarkedIds((prev) => {
        const exists = prev.includes(eventId);
        showToast(
          exists ? 'Removed from Bookmarks' : 'Saved to Bookmarks',
          exists ? 'info' : 'success'
        );
        return exists ? prev.filter((id) => id !== eventId) : [...prev, eventId];
      });
    },
    [showToast]
  );

  const toggleFollowOrganizer = useCallback(
    (orgId) => {
      setFollowingOrgIds((prev) => {
        const isFollowing = prev.includes(orgId);
        setOrganizers((orgs) =>
          orgs.map((o) =>
            o.id === orgId
              ? { ...o, followers: o.followers + (isFollowing ? -1 : 1) }
              : o
          )
        );
        showToast(
          isFollowing ? 'Unfollowed organizer' : 'Following organizer',
          'success'
        );
        return isFollowing
          ? prev.filter((id) => id !== orgId)
          : [...prev, orgId];
      });
    },
    [showToast]
  );

  const buyTicket = useCallback(
    (event, quantity = 1, tier = 'Standard') => {
      const unitPrice = tier === 'VIP' ? Math.round(event.price * 1.5) : event.price;
      const total = unitPrice * quantity;
      const ticketCode = `EVH-${Math.floor(100000 + Math.random() * 900000)}`;

      const booking = {
        id: `t-${Date.now()}`,
        eventId: event.id,
        eventTitle: event.title,
        date: event.shortDate,
        location: event.location,
        quantity,
        tier,
        total,
        ticketCode,
        purchasedAt: new Date().toLocaleDateString(),
      };

      setBookedTickets((prev) => [booking, ...prev]);
      setEvents((prev) =>
        prev.map((e) =>
          e.id === event.id
            ? { ...e, goingCount: e.goingCount + quantity }
            : e
        )
      );
      showToast(`Ticket booked! Code: ${ticketCode}`, 'success');
      return booking;
    },
    [showToast]
  );

  const addEvent = useCallback(
    (newEventInput) => {
      const id = String(Date.now());
      const newEvent = {
        id,
        title: newEventInput.title.trim(),
        dateLabel: newEventInput.dateLabel || '25 June, 2026',
        shortDate: newEventInput.shortDate || 'Thu, Jun 25 • 6:00 PM',
        timeRange: newEventInput.timeRange || 'Thursday, 6:00PM - 9:00PM',
        day: newEventInput.day || '25',
        month: newEventInput.month || 'JUN',
        venue: newEventInput.venue || 'City Center Hall',
        location: newEventInput.location || selectedCity,
        city: newEventInput.city || selectedCity,
        category: newEventInput.category || 'music',
        price: Number(newEventInput.price) || 40,
        goingCount: 1,
        thumbType: 'gala',
        useLocalHero: true,
        organizerId: 'org-ashfak',
        timeSlot: 'this_week',
        isPast: false,
        isNearby: true,
        description:
          newEventInput.description ||
          'Community created event on EventHub. Join us for an unforgettable evening!',
        mapCoords: { x: 165, y: 255 },
        pinColor: '#5669FF',
      };
      setEvents((prev) => [newEvent, ...prev]);
      showToast('New event published!', 'success');
      return newEvent;
    },
    [selectedCity, showToast]
  );

  const sendMessage = useCallback(
    (organizerId, text) => {
      if (!text.trim()) return;
      const msg = {
        id: `m-${Date.now()}`,
        organizerId,
        senderName: user.name,
        text: text.trim(),
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isMe: true,
      };
      setMessages((prev) => [...prev, msg]);
    },
    [user.name]
  );

  const acceptInviteNotification = useCallback(
    (notif) => {
      setNotifications((prev) => prev.filter((n) => n.id !== notif.id));
      if (notif.eventId) {
        setBookmarkedIds((prev) =>
          prev.includes(notif.eventId) ? prev : [...prev, notif.eventId]
        );
      }
      showToast(`Accepted invite from ${notif.name}`, 'success');
    },
    [showToast]
  );

  const rejectInviteNotification = useCallback(
    (notif) => {
      setNotifications((prev) => prev.filter((n) => n.id !== notif.id));
      showToast(`Declined invite from ${notif.name}`, 'info');
    },
    [showToast]
  );

  const updateUserProfile = useCallback(
    (updates) => {
      setUser((prev) => ({ ...prev, ...updates }));
      showToast('Profile updated', 'success');
    },
    [showToast]
  );

  const registerAccount = useCallback(
    ({ fullName, email, password }) => {
      const normalizedEmail = email.trim().toLowerCase();
      const exists = accounts.some(
        (acc) => acc.email.toLowerCase() === normalizedEmail
      );
      if (exists) {
        return {
          ok: false,
          error: 'This email is already registered. Please sign in instead.',
        };
      }
      const newAcc = {
        id: `acc-${Date.now()}`,
        name: fullName.trim(),
        email: normalizedEmail,
        password,
        verified: false,
      };
      setAccounts((prev) => [newAcc, ...prev]);
      setPendingEmail(normalizedEmail);
      setVerificationTarget(normalizedEmail);
      setUser((prev) => ({
        ...prev,
        name: newAcc.name,
        email: newAcc.email,
      }));
      showToast('Account created! Enter code to verify.', 'success');
      return { ok: true, account: newAcc };
    },
    [accounts, showToast]
  );

  const completeVerification = useCallback(() => {
    if (pendingEmail) {
      setAccounts((prev) =>
        prev.map((acc) =>
          acc.email.toLowerCase() === pendingEmail.toLowerCase()
            ? { ...acc, verified: true }
            : acc
        )
      );
      setPendingEmail(null);
    }
    setUser((prev) => ({ ...prev, isSignedIn: true }));
    showToast('Account verified & signed in!', 'success');
  }, [pendingEmail, showToast]);

  const authenticateUser = useCallback(
    ({ email, password }) => {
      const normalizedEmail = email.trim().toLowerCase();
      const found = accounts.find(
        (acc) => acc.email.toLowerCase() === normalizedEmail
      );
      if (!found) {
        return {
          ok: false,
          error: 'Account not found. Please sign up first.',
        };
      }
      if (found.password !== password) {
        return {
          ok: false,
          error: 'Incorrect password. Please try again.',
        };
      }
      setUser((prev) => ({
        ...prev,
        name: found.name,
        email: found.email,
        isSignedIn: true,
      }));
      showToast(`Welcome back, ${found.name}!`, 'success');
      return { ok: true, account: found };
    },
    [accounts, showToast]
  );

  const signInUser = useCallback(
    ({ email, name }) => {
      setUser((prev) => ({
        ...prev,
        email: email || prev.email,
        name: name || prev.name,
        isSignedIn: true,
      }));
      showToast('Welcome back!', 'success');
    },
    [showToast]
  );

  const signOutUser = useCallback(() => {
    setUser((prev) => ({ ...prev, isSignedIn: false }));
    showToast('Signed out', 'info');
  }, [showToast]);

  const value = {
    accounts,
    user,
    setUser,
    updateUserProfile,
    registerAccount,
    completeVerification,
    authenticateUser,
    signInUser,
    signOutUser,
    events,
    addEvent,
    organizers,
    selectedEvent,
    selectedEventId,
    setSelectedEventId,
    selectedOrganizer,
    selectedOrganizerId,
    setSelectedOrganizerId,
    bookmarkedIds,
    toggleBookmark,
    followingOrgIds,
    toggleFollowOrganizer,
    bookedTickets,
    buyTicket,
    notifications,
    setNotifications,
    acceptInviteNotification,
    rejectInviteNotification,
    messages,
    sendMessage,
    selectedCity,
    setSelectedCity,
    activeFilters,
    setActiveFilters,
    verificationTarget,
    setVerificationTarget,
    toast,
    showToast,
    dismissToast,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used inside AppProvider');
  }
  return ctx;
}
