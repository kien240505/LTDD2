import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { AppProvider, useApp } from './src/context/AppContext';
import ToastBanner from './src/components/ToastBanner';
import SplashScreen from './src/screens/SplashScreen';
import OnboardingScreen from './src/screens/OnboardingScreen';
import SignInScreen from './src/screens/SignInScreen';
import SignUpScreen from './src/screens/SignUpScreen';
import VerificationScreen from './src/screens/VerificationScreen';
import ResetPasswordScreen from './src/screens/ResetPasswordScreen';
import HomeScreen from './src/screens/HomeScreen';
import EventDetailsScreen from './src/screens/EventDetailsScreen';
import SearchScreen from './src/screens/SearchScreen';
import MapViewScreen from './src/screens/MapViewScreen';
import EventsScreen from './src/screens/EventsScreen';
import FilterScreen from './src/screens/FilterScreen';
import MyProfileScreen from './src/screens/MyProfileScreen';
import OrganizerProfileScreen from './src/screens/OrganizerProfileScreen';
import NotificationScreen from './src/screens/NotificationScreen';
import InviteFriendScreen from './src/screens/InviteFriendScreen';
import ShareScreen from './src/screens/ShareScreen';
import DemoSwitcher from './src/components/DemoSwitcher';

function AppShell() {
  const { signOutUser } = useApp();
  const [navStack, setNavStack] = useState(['splash']);
  const currentScreen = navStack[navStack.length - 1];

  const navigateTo = (screenId) => {
    setNavStack((prev) =>
      prev[prev.length - 1] === screenId ? prev : [...prev, screenId]
    );
  };

  const resetTo = (screenId) => {
    setNavStack([screenId]);
  };

  const goBack = (fallback = 'home') => {
    setNavStack((prev) => (prev.length > 1 ? prev.slice(0, -1) : [fallback]));
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'splash':
        return <SplashScreen onStart={() => navigateTo('onboard1')} />;
      case 'onboard1':
        return (
          <OnboardingScreen
            initialIndex={0}
            onComplete={() => resetTo('signin')}
          />
        );
      case 'onboard2':
        return (
          <OnboardingScreen
            initialIndex={1}
            onComplete={() => resetTo('signin')}
          />
        );
      case 'onboard3':
        return (
          <OnboardingScreen
            initialIndex={2}
            onComplete={() => resetTo('signin')}
          />
        );
      case 'signin':
        return (
          <SignInScreen
            onNavigateToSignUp={() => navigateTo('signup')}
            onNavigateToForgotPassword={() => navigateTo('resetpassword')}
            onSignInSuccess={() => resetTo('home')}
          />
        );
      case 'signup':
        return (
          <SignUpScreen
            onNavigateToSignIn={() => goBack('signin')}
            onSignUpSuccess={() => navigateTo('verification')}
          />
        );
      case 'resetpassword':
        return (
          <ResetPasswordScreen
            onBack={() => goBack('signin')}
            onSendSuccess={() => navigateTo('verification')}
          />
        );
      case 'verification':
        return (
          <VerificationScreen
            onBack={() => goBack('signin')}
            onVerifySuccess={() => resetTo('home')}
          />
        );
      case 'home':
        return (
          <HomeScreen
            onSelectEvent={() => navigateTo('eventdetails')}
            onSignOut={() => {
              signOutUser();
              resetTo('signin');
            }}
            onNavigateToSearch={() => navigateTo('search')}
            onNavigateToFilter={() => navigateTo('filter')}
            onNavigateToMap={() => navigateTo('map')}
            onNavigateToEvents={() => navigateTo('events')}
            onNavigateToBookmarks={() => navigateTo('bookmarks')}
            onNavigateToProfile={() => navigateTo('myprofile')}
            onNavigateToNotifications={() => navigateTo('notifications')}
            onNavigateToInvite={() => navigateTo('invitefriend')}
            initialDrawerOpen={false}
          />
        );
      case 'eventdetails':
        return (
          <EventDetailsScreen
            onBack={() => goBack('home')}
            onBuyTicket={() => {}}
            onPressOrganizer={() => navigateTo('organizerprofile')}
            onPressInvite={() => navigateTo('invitefriend')}
            onPressShare={() => navigateTo('share')}
          />
        );
      case 'search':
        return (
          <SearchScreen
            onBack={() => goBack('home')}
            onSelectEvent={() => navigateTo('eventdetails')}
          />
        );
      case 'map':
        return (
          <MapViewScreen
            onBack={() => goBack('home')}
            onSelectEvent={() => navigateTo('eventdetails')}
          />
        );
      case 'events':
        return (
          <EventsScreen
            onBack={() => goBack('home')}
            onSelectEvent={() => navigateTo('eventdetails')}
            onNavigateToSearch={() => navigateTo('search')}
            initialTab="upcoming"
          />
        );
      case 'bookmarks':
        return (
          <EventsScreen
            onBack={() => goBack('home')}
            onSelectEvent={() => navigateTo('eventdetails')}
            onNavigateToSearch={() => navigateTo('search')}
            initialTab="upcoming"
            initialFilter="bookmarked"
          />
        );
      case 'emptyevents':
        return (
          <EventsScreen
            onBack={() => goBack('home')}
            onSelectEvent={() => navigateTo('eventdetails')}
            onNavigateToSearch={() => navigateTo('search')}
            forceEmptyState={true}
          />
        );
      case 'filter':
        return (
          <FilterScreen
            onBack={() => goBack('home')}
            onApply={() => navigateTo('search')}
          />
        );
      case 'myprofile':
        return <MyProfileScreen onBack={() => goBack('home')} />;
      case 'organizerprofile':
        return (
          <OrganizerProfileScreen
            onBack={() => goBack('eventdetails')}
            onSelectEvent={() => navigateTo('eventdetails')}
            initialTab="about"
          />
        );
      case 'organizer_event':
        return (
          <OrganizerProfileScreen
            onBack={() => goBack('eventdetails')}
            onSelectEvent={() => navigateTo('eventdetails')}
            initialTab="event"
          />
        );
      case 'organizer_review':
        return (
          <OrganizerProfileScreen
            onBack={() => goBack('eventdetails')}
            onSelectEvent={() => navigateTo('eventdetails')}
            initialTab="reviews"
          />
        );
      case 'notifications':
        return (
          <NotificationScreen
            onBack={() => goBack('home')}
            forceEmptyState={false}
          />
        );
      case 'emptynotifications':
        return (
          <NotificationScreen
            onBack={() => goBack('home')}
            forceEmptyState={true}
          />
        );
      case 'invitefriend':
        return (
          <InviteFriendScreen
            onBack={() => goBack('home')}
            onInviteSuccess={() => goBack('home')}
          />
        );
      case 'share':
        return <ShareScreen onBack={() => goBack('eventdetails')} />;
      case 'drawermenu':
        return (
          <HomeScreen
            onSelectEvent={() => navigateTo('eventdetails')}
            onSignOut={() => {
              signOutUser();
              resetTo('signin');
            }}
            onNavigateToSearch={() => navigateTo('search')}
            onNavigateToFilter={() => navigateTo('filter')}
            onNavigateToMap={() => navigateTo('map')}
            onNavigateToEvents={() => navigateTo('events')}
            onNavigateToBookmarks={() => navigateTo('bookmarks')}
            onNavigateToProfile={() => navigateTo('myprofile')}
            onNavigateToNotifications={() => navigateTo('notifications')}
            onNavigateToInvite={() => navigateTo('invitefriend')}
            initialDrawerOpen={true}
          />
        );
      default:
        return (
          <HomeScreen
            onSelectEvent={() => navigateTo('eventdetails')}
            onSignOut={() => {
              signOutUser();
              resetTo('signin');
            }}
            onNavigateToSearch={() => navigateTo('search')}
            onNavigateToFilter={() => navigateTo('filter')}
            onNavigateToMap={() => navigateTo('map')}
            onNavigateToEvents={() => navigateTo('events')}
            onNavigateToBookmarks={() => navigateTo('bookmarks')}
            onNavigateToProfile={() => navigateTo('myprofile')}
            onNavigateToNotifications={() => navigateTo('notifications')}
            onNavigateToInvite={() => navigateTo('invitefriend')}
          />
        );
    }
  };

  const isLightStatusBar =
    currentScreen === 'home' ||
    currentScreen === 'drawermenu' ||
    currentScreen === 'eventdetails' ||
    currentScreen.startsWith('onboard');

  return (
    <SafeAreaProvider>
      <View style={styles.container}>
        <StatusBar style={isLightStatusBar ? 'light' : 'dark'} />
        {renderScreen()}
        <DemoSwitcher
          currentScreen={currentScreen}
          onSelectScreen={(screenId) => navigateTo(screenId)}
        />
        <ToastBanner />
      </View>
    </SafeAreaProvider>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
});
