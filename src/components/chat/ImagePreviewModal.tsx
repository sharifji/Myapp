import React from 'react';
import {
  Modal,
  View,
  Image,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  SafeAreaView,
  Text,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
//import { colors } from '../../utils/colors';

import colors from '../../utils/colors';

interface ImagePreviewModalProps {
  visible: boolean;
  imageUrl: string | null;
  onClose: () => void;
  onDownload?: () => void;
  onShare?: () => void;
}

const { width, height } = Dimensions.get('window');

const ImagePreviewModal: React.FC<ImagePreviewModalProps> = ({
  visible,
  imageUrl,
  onClose,
  onDownload,
  onShare,
}) => {
  if (!imageUrl) return null;

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.container}>
        <SafeAreaView style={styles.safeArea}>
          <View style={styles.header}>
            <TouchableOpacity onPress={onClose} style={styles.closeButton}>
              <Icon name="close" size={28} color={colors.white} />
            </TouchableOpacity>

            <View style={styles.headerActions}>
              {onShare && (
                <TouchableOpacity onPress={onShare} style={styles.headerButton}>
                  <Icon name="share" size={24} color={colors.white} />
                </TouchableOpacity>
              )}
              {onDownload && (
                <TouchableOpacity onPress={onDownload} style={styles.headerButton}>
                  <Icon name="download" size={24} color={colors.white} />
                </TouchableOpacity>
              )}
            </View>
          </View>

          <View style={styles.imageContainer}>
            <Image
              source={{ uri: imageUrl }}
              style={styles.image}
              resizeMode="contain"
            />
          </View>

          <View style={styles.footer}>
            <TouchableOpacity style={styles.footerButton}>
              <Icon name="info-outline" size={20} color={colors.white} />
              <Text style={styles.footerText}>Info</Text>
            </TouchableOpacity>
          </View>
        </SafeAreaView>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.95)',
  },
  safeArea: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  closeButton: {
    padding: 8,
  },
  headerActions: {
    flexDirection: 'row',
  },
  headerButton: {
    padding: 8,
    marginLeft: 16,
  },
  imageContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: width,
    height: height * 0.7,
  },
  footer: {
    paddingVertical: 20,
    alignItems: 'center',
  },
  footerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 30,
  },
  footerText: {
    color: colors.white,
    marginLeft: 8,
    fontSize: 14,
  },
});

export default ImagePreviewModal;