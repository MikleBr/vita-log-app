import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Share,
  Alert,
} from 'react-native';
import QRCode from 'react-native-qrcode-svg';
import { Share as ShareIcon, Copy } from 'lucide-react-native';
import { setStringAsync } from 'expo-clipboard';
import BaseModal from './BaseModal';

type ShareQRModalProps = {
  isVisible: boolean;
  onClose: () => void;
  url?: string;
  title?: string;
  description?: string;
  modalHeight?: number;
};

export default function ShareQRModal({
  isVisible,
  onClose,
  url = 'https://google.com',
  title = 'Поделиться',
  description = 'Отсканируйте QR-код для быстрого доступа',
  modalHeight = 450,
}: ShareQRModalProps) {
  const handleCopyToClipboard = async () => {
    try {
      await setStringAsync(url);
      Alert.alert('Скопировано', 'Ссылка скопирована в буфер обмена');
    } catch {
      Alert.alert('Ошибка', 'Не удалось скопировать ссылку');
    }
  };

  const handleShare = async () => {
    try {
      await Share.share({
        message: `${title}\n${url}`,
        url: url,
        title: title,
      });
    } catch {
      Alert.alert('Ошибка', 'Не удалось поделиться');
    }
  };

  return (
    <BaseModal
      isVisible={isVisible}
      onClose={onClose}
      modalHeight={modalHeight}
      backgroundColor="#f3f4f6"
    >
      <View style={styles.content}>
        <Text style={styles.description}>{description}</Text>

        <View style={styles.qrContainer}>
          <QRCode
            value={url}
            size={200}
            color="#000000"
            backgroundColor="#FFFFFF"
            logo={undefined}
            logoSize={30}
            logoBackgroundColor="transparent"
          />
        </View>

        <View style={styles.actionsContainer}>
          <Pressable style={styles.actionButton} onPress={handleCopyToClipboard}>
            <View style={styles.actionButtonIcon}>
              <Copy color="#007AFF" size={20} />
            </View>
            <Text style={styles.actionButtonText}>Копировать</Text>
          </Pressable>

          <Pressable style={styles.actionButton} onPress={handleShare}>
            <View style={styles.actionButtonIcon}>
              <ShareIcon color="#34C759" size={20} />
            </View>
            <Text style={styles.actionButtonText}>Поделиться</Text>
          </Pressable>
        </View>
      </View>
    </BaseModal>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: '#2C2C2E',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
  closeButton: {
    padding: 4,
  },
  content: {
    padding: 20,
    alignItems: 'center',
  },
  description: {
    color: '#8E8E93',
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 30,
    lineHeight: 22,
  },
  qrContainer: {
    padding: 20,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  urlContainer: {
    backgroundColor: '#2C2C2E',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    marginBottom: 20,
    maxWidth: '100%',
  },
  urlText: {
    color: '#8E8E93',
    fontSize: 14,
    textAlign: 'center',
    fontFamily: 'monospace',
  },
  actionsContainer: {
    flexDirection: 'row',
    gap: 16,
    width: '100%',
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    paddingHorizontal: 16,
    backgroundColor: '#2C2C2E',
    borderRadius: 12,
    gap: 8,
  },
  actionButtonIcon: {
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '500',
  },
});
