import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
  Platform,
  PermissionsAndroid,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import AudioRecord from 'react-native-audio-record';
import  colors  from '../../utils/colors';

interface VoiceRecorderProps {
  onSendAudio: (audioUri: string, duration: number) => void;
  onCancel: () => void;
  maxDuration?: number; // in seconds
}

const VoiceRecorder: React.FC<VoiceRecorderProps> = ({
  onSendAudio,
  onCancel,
  maxDuration = 60,
}) => {
  const [isRecording, setIsRecording] = useState(false);
  const [duration, setDuration] = useState(0);
  const [permissionGranted, setPermissionGranted] = useState(false);

  const recordingAnimation = useRef(new Animated.Value(0)).current;
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    requestPermissions();
    initAudioRecord();

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
      stopRecording();
    };
  }, []);

  useEffect(() => {
    if (isRecording) {
      startTimer();
      startAnimation();
    } else {
      stopTimer();
      stopAnimation();
    }
  }, [isRecording]);

  const requestPermissions = async () => {
    if (Platform.OS === 'android') {
      try {
        const grants = await PermissionsAndroid.requestMultiple([
          PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
          PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
          PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE,
        ]);

        const granted =
          grants['android.permission.RECORD_AUDIO'] ===
            PermissionsAndroid.RESULTS.GRANTED &&
          grants['android.permission.WRITE_EXTERNAL_STORAGE'] ===
            PermissionsAndroid.RESULTS.GRANTED;

        setPermissionGranted(granted);
      } catch (err) {
        console.warn(err);
        setPermissionGranted(false);
      }
    } else {
      setPermissionGranted(true);
    }
  };

  const initAudioRecord = () => {
    AudioRecord.init({
      sampleRate: 16000,
      channels: 1,
      bitsPerSample: 16,
      audioSource: 6, // Voice recognition
      wavFile: 'true', // fixed type: string
    });
  };

  const startRecording = async () => {
    if (!permissionGranted) {
      await requestPermissions();
    }

    AudioRecord.start();
    setIsRecording(true);
  };

  const stopRecording = () => {
    AudioRecord.stop().then((audioUri: string) => {
      if (duration >= 1) {
        onSendAudio(audioUri, duration);
      }
      setIsRecording(false);
      setDuration(0);
    });
  };

  const cancelRecording = () => {
    if (isRecording) {
      AudioRecord.stop();
    }
    setIsRecording(false);
    setDuration(0);
    onCancel();
  };

  const startTimer = () => {
    timerRef.current = setInterval(() => {
      setDuration(prev => {
        if (prev >= maxDuration) {
          stopRecording();
          return prev;
        }
        return prev + 1;
      });
    }, 1000);
  };

  const stopTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  const startAnimation = () => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(recordingAnimation, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }),
        Animated.timing(recordingAnimation, {
          toValue: 0,
          duration: 500,
          useNativeDriver: true,
        }),
      ])
    ).start();
  };

  const stopAnimation = () => {
    recordingAnimation.stopAnimation();
    recordingAnimation.setValue(0);
  };

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs
      .toString()
      .padStart(2, '0')}`;
  };

  const backgroundColor = recordingAnimation.interpolate({
    inputRange: [0, 1],
    outputRange: [colors.gray100, colors.error + '20'],
  });

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={cancelRecording} style={styles.cancelButton}>
        <Icon name="close" size={24} color={colors.gray600} />
      </TouchableOpacity>

      <Animated.View style={[styles.recordingIndicator, { backgroundColor }]}>
        <Icon name="mic" size={20} color={colors.error} />
        <Text style={styles.duration}>{formatDuration(duration)}</Text>
        <View style={styles.waveform}>
          {[...Array(5)].map((_, i) => (
            <Animated.View
              key={i}
              style={[
                styles.waveBar,
                {
                  height: 20 + Math.random() * 20,
                  opacity: recordingAnimation.interpolate({
                    inputRange: [0, 1],
                    outputRange: [0.5, 1],
                  }),
                },
              ]}
            />
          ))}
        </View>
      </Animated.View>

      {!isRecording ? (
        <TouchableOpacity onPress={startRecording} style={styles.recordButton}>
          <Icon name="mic" size={28} color={colors.white} />
        </TouchableOpacity>
      ) : (
        <TouchableOpacity onPress={stopRecording} style={styles.stopButton}>
          <Icon name="stop" size={28} color={colors.white} />
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: colors.gray200,
  },
  cancelButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.gray100,
    marginRight: 8,
  },
  recordingIndicator: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
  },
  duration: {
    fontSize: 14,
    color: colors.text,
    fontWeight: '500',
    marginLeft: 8,
  },
  waveform: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 12,
    gap: 2,
  },
  waveBar: {
    width: 3,
    backgroundColor: colors.primary,
    borderRadius: 2,
  },
  recordButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.error,
    justifyContent: 'center',
    alignItems: 'center',
  },
  stopButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default VoiceRecorder;