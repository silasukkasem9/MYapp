
import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  Image,
  Button,
  SafeAreaView,
  ScrollView
} from 'react-native';
import { useAudioPlayer } from 'expo-audio';

export default function App() {

  const airhorn = useAudioPlayer(require('./assets/sounds/airhorn.mp3'));

  const [crashed, setCrashed] = useState(false);

  // FAKE CRASH SCREEN
  if (crashed) {
    return (
      <SafeAreaView style={styles.crashScreen}>

        <Text style={styles.errorIcon}>☠</Text>

        <Text style={styles.errorTitle}>
          FATAL ERROR
        </Text>

        <Text style={styles.errorSubtitle}>
          SILA.EXE HAS STOPPED RESPONDING
        </Text>

        <View style={styles.errorBox}>

          <Text style={styles.errorText}>
            SYSTEM FAILURE DETECTED
          </Text>

          <Text style={styles.errorDetails}>
            ERROR CODE: 0x0000003RD
          </Text>

          <Text style={styles.errorDetails}>
            BRAIN CELLS: NOT FOUND
          </Text>

          <Text style={styles.errorDetails}>
            PRODUCTIVITY: NEGATIVE
          </Text>

          <Text style={styles.errorDetails}>
            REALITY STATUS: UNSTABLE
          </Text>

        </View>

        <Text style={styles.crashMessage}>
          A critical amount of brain cells could not be located.
        </Text>

        <Text style={styles.loading}>
          ATTEMPTING TO RESTORE HUMAN CONSCIOUSNESS...
        </Text>

        <Text style={styles.loading}>
          PLEASE DO NOT TURN OFF YOUR BRAIN.
        </Text>

        <View style={styles.rebootButton}>
          <Button
            title="REBOOT SILA.EXE"
            color="#7952C8"
            onPress={() => setCrashed(false)}
          />
        </View>

        <Text style={styles.crashFooter}>
          THIS CRASH WAS 100% AI-GENERATED.
        </Text>

      </SafeAreaView>
    );
  }

  // MAIN PROFILE SCREEN
  return (
    <SafeAreaView style={styles.safeArea}>

      <ScrollView contentContainerStyle={styles.container}>

        <Text style={styles.top}>
          ✦ ARTIFICIAL INTELLIGENCE SYSTEM ✦
        </Text>

        <Text style={styles.title}>
          SILA.EXE
        </Text>

        <Text style={styles.subtitle}>
          THE FUTURE OF DOING ABSOLUTELY NOTHING
        </Text>

        <View style={styles.card}>

          <Text style={styles.label}>
            ◈ DIGITAL HUMAN PROFILE // 0003
          </Text>

          <Image
            source={require('./assets/images/deep-fried.jpg')}
            style={styles.photo}
          />

          <Text style={styles.name}>
            SILA SUKKASEM
          </Text>

          <Text style={styles.nickname}>
            3RD // HUMAN USER
          </Text>

          <Text style={styles.department}>
            INFORMATION TECHNOLOGY DEPARTMENT
          </Text>

          <View style={styles.line} />

          <Text style={styles.heading}>
            AI-GENERATED PERSONALITY REPORT
          </Text>

          <Text style={styles.hobby}>
            ◈ 99.9% Deep-fried meme observation
          </Text>

          <Text style={styles.hobby}>
            ◈ 100% Staring into the blue
          </Text>

          <Text style={styles.hobby}>
            ◈ 1000% Doing absolutely nothing
          </Text>

          <View style={styles.line} />

          <Text style={styles.heading}>
            ARTIFICIAL INTELLIGENCE ANALYSIS
          </Text>

          <Text style={styles.description}>
            Subject demonstrates an extraordinary
            ability to waste time with remarkable
            consistency.
          </Text>

          <Text style={styles.heading}>
            PRODUCTIVITY SCORE
          </Text>

          <Text style={styles.percentage}>
            0.0001%
          </Text>

          <Text style={styles.warning}>
            ⚠ CRITICAL HUMAN EFFICIENCY FAILURE
          </Text>

          <View style={styles.line} />

          <Text style={styles.disclaimer}>
            THIS APPLICATION IS 100% AI-GENERATED.
          </Text>

          <Text style={styles.small}>
            Source: trust me bro.
          </Text>

          <Text style={styles.small}>
            This statement has not been independently verified.
          </Text>

        </View>

        <Text style={styles.visitor}>
          ✦ YOU ARE VISITOR NUMBER 0003 ✦
        </Text>

        <View style={styles.button}>
          <Button
            title="✦ ACTIVATE CHAOS"
            color="#7952C8"
            onPress={() => {
              airhorn.seekTo(0);
              airhorn.play();
              setCrashed(true);
            }}
          />
        </View>

        <View style={styles.button}>
          <Button
            title="⚠ QUESTION THE AI"
            color="#B23A69"
            onPress={() => {
              alert(
                'ARTIFICIAL INTELLIGENCE\n\nI have analyzed your existence.\n\nConclusion: Go touch grass.'
              );
            }}
          />
        </View>

        <Text style={styles.footer}>
          DESIGNED BY AN INTELLIGENCE OF QUESTIONABLE ORIGIN
        </Text>

        <Text style={styles.footer2}>
          © 2026 SILA.EXE // ALL MEMES RESERVED
        </Text>

      </ScrollView>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

  safeArea: {
    flex: 1,
    backgroundColor: '#100B1B',
  },

  container: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'flex-start',
    padding: 18,
    paddingTop: 25,
    paddingBottom: 40,
    gap: 10,
  },

  top: {
    color: '#C9A7FF',
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 2,
    textAlign: 'center',
  },

  title: {
    color: '#E6D4FF',
    fontSize: 36,
    fontWeight: 'bold',
    letterSpacing: 4,
  },

  subtitle: {
    color: '#A88ACF',
    fontSize: 9,
    textAlign: 'center',
  },

  card: {
    width: '100%',
    backgroundColor: '#211630',
    borderWidth: 2,
    borderColor: '#9568CE',
    borderRadius: 14,
    padding: 17,
    alignItems: 'center',
    gap: 10,
  },

  label: {
    color: '#D2B6FF',
    fontSize: 10,
    fontWeight: 'bold',
    textAlign: 'center',
  },

  photo: {
    width: 125,
    height: 125,
    borderRadius: 15,
    borderWidth: 3,
    borderColor: '#B58AFF',
  },

  name: {
    color: '#FFFFFF',
    fontSize: 23,
    fontWeight: 'bold',
    textAlign: 'center',
  },

  nickname: {
    color: '#D2B6FF',
    fontSize: 14,
    fontWeight: 'bold',
    letterSpacing: 2,
  },

  department: {
    color: '#B8A7C9',
    fontSize: 10,
    textAlign: 'center',
  },

  line: {
    width: '100%',
    height: 1,
    backgroundColor: '#60477D',
    marginVertical: 7,
  },

  heading: {
    color: '#D2B6FF',
    fontSize: 11,
    fontWeight: 'bold',
    alignSelf: 'flex-start',
  },

  hobby: {
    color: '#F1E9FF',
    fontSize: 11,
    alignSelf: 'flex-start',
  },

  description: {
    color: '#C8B9D8',
    fontSize: 11,
    lineHeight: 18,
    textAlign: 'left',
  },

  percentage: {
    color: '#FF83B5',
    fontSize: 30,
    fontWeight: 'bold',
  },

  warning: {
    color: '#FF83B5',
    fontSize: 10,
    fontWeight: 'bold',
  },

  disclaimer: {
    color: '#E5CFFF',
    fontSize: 10,
    fontWeight: 'bold',
    textAlign: 'center',
  },

  small: {
    color: '#A88ACF',
    fontSize: 9,
    textAlign: 'center',
  },

  visitor: {
    color: '#D2B6FF',
    fontSize: 10,
    fontWeight: 'bold',
  },

  button: {
    width: '100%',
  },

  footer: {
    color: '#C9A7FF',
    fontSize: 8,
    textAlign: 'center',
    marginTop: 5,
  },

  footer2: {
    color: '#806B98',
    fontSize: 8,
  },

  // FAKE CRASH SCREEN STYLES

  crashScreen: {
    flex: 1,
    backgroundColor: '#050505',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 25,
    gap: 18,
  },

  errorIcon: {
    color: '#FF3333',
    fontSize: 65,
  },

  errorTitle: {
    color: '#FF3333',
    fontSize: 30,
    fontWeight: 'bold',
    letterSpacing: 3,
  },

  errorSubtitle: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: 'bold',
    textAlign: 'center',
  },

  errorBox: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#FF3333',
    backgroundColor: '#160707',
    padding: 18,
    gap: 12,
  },

  errorText: {
    color: '#FF3333',
    fontWeight: 'bold',
    fontSize: 14,
  },

  errorDetails: {
    color: '#CCCCCC',
    fontSize: 11,
  },

  crashMessage: {
    color: '#FFFFFF',
    fontSize: 12,
    textAlign: 'center',
  },

  loading: {
    color: '#FF5555',
    fontSize: 9,
    textAlign: 'center',
  },

  rebootButton: {
    width: '100%',
    marginTop: 15,
  },

  crashFooter: {
    color: '#666666',
    fontSize: 9,
    textAlign: 'center',
    marginTop: 15,
  },

});
