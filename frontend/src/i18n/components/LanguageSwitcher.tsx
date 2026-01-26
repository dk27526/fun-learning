import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  StyleSheet,
  FlatList,
  Pressable,
} from 'react-native';
import { useI18n, useTranslation } from '../context';
import { SupportedLanguage, SUPPORTED_LANGUAGES, LANGUAGE_NAMES } from '../index';

interface LanguageSwitcherProps {
  style?: any;
  textStyle?: any;
  showFlag?: boolean;
  buttonStyle?: any;
}

const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({
  style,
  textStyle,
  showFlag = false,
  buttonStyle,
}) => {
  const { language, setLanguage } = useI18n();
  const { t } = useTranslation();
  const [modalVisible, setModalVisible] = useState(false);

  const languageFlags: Record<SupportedLanguage, string> = {
    en: '🇺🇸',
    vi: '🇻🇳',
  };

  const handleLanguageSelect = async (selectedLanguage: SupportedLanguage) => {
    try {
      await setLanguage(selectedLanguage);
      setModalVisible(false);
    } catch (error) {
      console.warn('Error changing language:', error);
    }
  };

  const renderLanguageItem = ({ item }: { item: SupportedLanguage }) => (
    <TouchableOpacity
      style={[
        styles.languageItem,
        item === language && styles.selectedLanguageItem,
      ]}
      onPress={() => handleLanguageSelect(item)}
    >
      <View style={styles.languageItemContent}>
        {showFlag && (
          <Text style={styles.flag}>{languageFlags[item]}</Text>
        )}
        <Text
          style={[
            styles.languageName,
            item === language && styles.selectedLanguageName,
          ]}
        >
          {LANGUAGE_NAMES[item]}
        </Text>
      </View>
      {item === language && (
        <Text style={styles.checkmark}>✓</Text>
      )}
    </TouchableOpacity>
  );

  return (
    <View style={style}>
      <TouchableOpacity
        style={[styles.button, buttonStyle]}
        onPress={() => setModalVisible(true)}
      >
        {showFlag && (
          <Text style={styles.buttonFlag}>{languageFlags[language]}</Text>
        )}
        <Text style={[styles.buttonText, textStyle]}>
          {LANGUAGE_NAMES[language]}
        </Text>
      </TouchableOpacity>

      <Modal
        animationType="fade"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <Pressable
          style={styles.modalOverlay}
          onPress={() => setModalVisible(false)}
        >
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>{t('selectLanguage')}</Text>
            
            <FlatList
              data={SUPPORTED_LANGUAGES}
              renderItem={renderLanguageItem}
              keyExtractor={(item) => item}
              style={styles.languageList}
            />
            
            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => setModalVisible(false)}
            >
              <Text style={styles.closeButtonText}>{t('close')}</Text>
            </TouchableOpacity>
          </View>
        </Pressable>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 8,
    backgroundColor: '#f5f5f5',
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  buttonFlag: {
    fontSize: 18,
    marginRight: 8,
  },
  buttonText: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    margin: 20,
    minWidth: 280,
    maxHeight: '70%',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#333',
  },
  languageList: {
    maxHeight: 300,
  },
  languageItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderRadius: 8,
    marginBottom: 8,
  },
  selectedLanguageItem: {
    backgroundColor: '#e3f2fd',
  },
  languageItemContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  flag: {
    fontSize: 20,
    marginRight: 12,
  },
  languageName: {
    fontSize: 16,
    color: '#333',
  },
  selectedLanguageName: {
    color: '#1976d2',
    fontWeight: '600',
  },
  checkmark: {
    fontSize: 18,
    color: '#1976d2',
    fontWeight: 'bold',
  },
  closeButton: {
    marginTop: 20,
    padding: 12,
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    alignItems: 'center',
  },
  closeButtonText: {
    fontSize: 16,
    color: '#666',
    fontWeight: '500',
  },
});

export default LanguageSwitcher;
