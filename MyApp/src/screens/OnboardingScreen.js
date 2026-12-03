import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  SafeAreaView,
} from 'react-native';
import {
  OnboardingIllustration1,
  OnboardingIllustration2,
  OnboardingIllustration3,
} from '../components/OnboardingIllustrations';

const { width } = Dimensions.get('window');

const slides = [
  {
    id: 1,
    title: 'Explore Upcoming and\nNearby Events',
    subtitle: 'In publishing and graphic design, Lorem is a placeholder text commonly',
    Component: OnboardingIllustration1,
  },
  {
    id: 2,
    title: 'Web Have Modern Events\nCalendar Feature',
    subtitle: 'In publishing and graphic design, Lorem is a placeholder text commonly',
    Component: OnboardingIllustration2,
  },
  {
    id: 3,
    title: 'To Look Up More Events or\nActivities Nearby By Map',
    subtitle: 'In publishing and graphic design, Lorem is a placeholder text commonly',
    Component: OnboardingIllustration3,
  },
];

export default function OnboardingScreen({ initialIndex = 0, onComplete }) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);

  useEffect(() => {
    setCurrentIndex(initialIndex);
  }, [initialIndex]);

  const handleNext = () => {
    if (currentIndex < slides.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      onComplete?.();
    }
  };

  const handleSkip = () => {
    onComplete?.();
  };

  const currentSlide = slides[currentIndex];
  const CurrentGraphic = currentSlide.Component;

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Top Graphic Container */}
        <View style={styles.graphicContainer}>
          <CurrentGraphic />
        </View>

        {/* Bottom Blue Card with large rounded top */}
        <View style={styles.blueCard}>
          <Text style={styles.title}>{currentSlide.title}</Text>
          <Text style={styles.subtitle}>{currentSlide.subtitle}</Text>

          {/* Navigation Bar */}
          <View style={styles.navBar}>
            <TouchableOpacity onPress={handleSkip} activeOpacity={0.7} style={styles.navButton}>
              <Text style={styles.skipText}>Skip</Text>
            </TouchableOpacity>

            {/* Dots Indicator */}
            <View style={styles.dotsContainer}>
              {slides.map((_, index) => {
                const isActive = index === currentIndex;
                return (
                  <TouchableOpacity
                    key={index}
                    onPress={() => setCurrentIndex(index)}
                    activeOpacity={0.8}
                    style={[styles.dot, isActive ? styles.activeDot : styles.inactiveDot]}
                  />
                );
              })}
            </View>

            <TouchableOpacity onPress={handleNext} activeOpacity={0.7} style={styles.navButton}>
              <Text style={styles.nextText}>
                {currentIndex === slides.length - 1 ? 'Next' : 'Next'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  graphicContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 10,
    paddingBottom: 10,
  },
  blueCard: {
    backgroundColor: '#5669FF',
    borderTopLeftRadius: 48,
    borderTopRightRadius: 48,
    paddingTop: 36,
    paddingHorizontal: 32,
    paddingBottom: 28,
    alignItems: 'center',
  },
  title: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '700',
    textAlign: 'center',
    lineHeight: 30,
  },
  subtitle: {
    color: 'rgba(255, 255, 255, 0.82)',
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 22,
    marginTop: 14,
    paddingHorizontal: 8,
  },
  navBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    marginTop: 36,
    marginBottom: 4,
  },
  navButton: {
    paddingVertical: 8,
    paddingHorizontal: 6,
    minWidth: 50,
  },
  skipText: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 16,
    fontWeight: '500',
  },
  nextText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'right',
  },
  dotsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  dot: {
    height: 7,
    borderRadius: 4,
  },
  activeDot: {
    width: 20,
    backgroundColor: '#FFFFFF',
  },
  inactiveDot: {
    width: 7,
    backgroundColor: 'rgba(255, 255, 255, 0.35)',
  },
});
