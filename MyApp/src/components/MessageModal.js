import React, { useState } from 'react';
import {
  Modal,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Feather, Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';

export default function MessageModal({ visible, onClose, organizer }) {
  const { messages, sendMessage, organizers } = useApp();
  const targetOrg = organizer || organizers[0];
  const [draft, setDraft] = useState('');

  const threadMessages = messages.filter(
    (m) => m.organizerId === targetOrg.id
  );

  const handleSend = () => {
    if (!draft.trim()) return;
    sendMessage(targetOrg.id, draft);
    setDraft('');
  };

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.backdrop}
      >
        <View style={styles.sheet}>
          <View style={styles.header}>
            <View>
              <Text style={styles.title}>{targetOrg.name}</Text>
              <Text style={styles.subtitle}>{targetOrg.role} • Active now</Text>
            </View>
            <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
              <Feather name="x" size={22} color="#120D26" />
            </TouchableOpacity>
          </View>

          <ScrollView
            style={styles.chatList}
            contentContainerStyle={{ paddingVertical: 12, gap: 10 }}
            showsVerticalScrollIndicator={false}
          >
            {threadMessages.length === 0 ? (
              <Text style={styles.emptyText}>
                Start a conversation with {targetOrg.name} about upcoming events!
              </Text>
            ) : (
              threadMessages.map((msg) => (
                <View
                  key={msg.id}
                  style={[
                    styles.bubble,
                    msg.isMe ? styles.bubbleMe : styles.bubbleOther,
                  ]}
                >
                  <Text
                    style={[
                      styles.bubbleText,
                      msg.isMe && styles.bubbleTextMe,
                    ]}
                  >
                    {msg.text}
                  </Text>
                  <Text
                    style={[
                      styles.bubbleTime,
                      msg.isMe && styles.bubbleTimeMe,
                    ]}
                  >
                    {msg.time}
                  </Text>
                </View>
              ))
            )}
          </ScrollView>

          <View style={styles.inputRow}>
            <TextInput
              style={styles.input}
              placeholder="Write a message..."
              placeholderTextColor="#9CA3AF"
              value={draft}
              onChangeText={setDraft}
              onSubmitEditing={handleSend}
            />
            <TouchableOpacity style={styles.sendBtn} onPress={handleSend}>
              <Ionicons name="send" size={18} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(18, 13, 38, 0.45)',
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 24,
    maxHeight: '78%',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F2F6',
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: '#120D26',
  },
  subtitle: {
    fontSize: 12,
    color: '#29D697',
    fontWeight: '600',
    marginTop: 2,
  },
  closeBtn: {
    padding: 6,
  },
  chatList: {
    minHeight: 220,
    maxHeight: 340,
  },
  emptyText: {
    textAlign: 'center',
    color: '#747688',
    fontSize: 13,
    marginTop: 40,
  },
  bubble: {
    maxWidth: '80%',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 16,
  },
  bubbleOther: {
    alignSelf: 'flex-start',
    backgroundColor: '#F3F4F8',
    borderBottomLeftRadius: 4,
  },
  bubbleMe: {
    alignSelf: 'flex-end',
    backgroundColor: '#5669FF',
    borderBottomRightRadius: 4,
  },
  bubbleText: {
    fontSize: 14,
    color: '#120D26',
    lineHeight: 20,
  },
  bubbleTextMe: {
    color: '#FFFFFF',
  },
  bubbleTime: {
    fontSize: 10,
    color: '#747688',
    marginTop: 4,
    alignSelf: 'flex-end',
  },
  bubbleTimeMe: {
    color: 'rgba(255,255,255,0.75)',
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#F0F2F6',
  },
  input: {
    flex: 1,
    height: 46,
    backgroundColor: '#F6F7FB',
    borderRadius: 23,
    paddingHorizontal: 16,
    fontSize: 14,
    color: '#120D26',
  },
  sendBtn: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: '#5669FF',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
