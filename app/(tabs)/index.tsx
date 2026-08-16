import React from 'react';
import { StyleSheet, View, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context'; // Import từ đây
import { StudentCard } from '@/src/components/StudentCard';
import WireframeScreen from '@/src/components/WireframeScreen';
import WireframeScreen2 from '@/src/components/WireframeScreen2';
import WireframeScreen3 from '@/src/components/WireframeScreen3';
import PressStateButtons from '@/src/components/PressStateButtons';
import ResponsiveCardLab from '@/src/components/ResponsiveCardLab';
import StudentProfileForm from '@/src/components/StudentProfileForm';
import StudentProfileForm2 from '@/src/components/StudentProfileForm2';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.content}>
        {/* <StudentCard /> */}
        {/* <WireframeScreen3 /> */}
        {/* <PressStateButtons /> */}
        {/* <ResponsiveCardLab /> */}
        <StudentProfileForm2 />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F7F9',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
  },
});