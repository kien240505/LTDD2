import React, { useState, useEffect, useRef } from 'react';
import {
  Modal,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Image,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Feather, Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';

const QUICK_REPLIES = [
  'Hi! Are tickets available?',
  "Let's go together!",
  'See you at the event 🎉',
];

export default function MessageModal({ visible, onClose, organizer }) {
  const {
    contacts,
    conversations,
    messages,
    sendMessage,
    sendToMultipleRecipients,
    ensureConversationForContact,
    showToast,
  } = useApp();

  const [viewMode, setViewMode] = useState(organizer ? 'chat' : 'list'); // 'list' | 'chat' | 'multi'
  const [activeThreadId, setActiveThreadId] = useState(
    organizer?.id || conversations[0]?.id || 'org-david'
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [draft, setDraft] = useState('');
  const [selectedMemberIds, setSelectedMemberIds] = useState([]);
  const [sendAsGroup, setSendAsGroup] = useState(true);
  const [multiDraft, setMultiDraft] = useState('');
  const scrollRef = useRef(null);

  useEffect(() => {
    if (visible) {
      if (organizer?.id) {
        ensureConversationForContact(organizer.id);
        setActiveThreadId(organizer.id);
        setViewMode('chat');
      } else {
        setViewMode('list');
      }
    }
  }, [visible, organizer?.id]);

  const activeConv =
    conversations.find((c) => c.id === activeThreadId) ||
    contacts.find((c) => c.id === activeThreadId) ||
    conversations[0];

  const threadMessages = messages.filter((m) => m.threadId === activeThreadId);

  const handleOpenThread = (threadId) => {
    ensureConversationForContact(threadId);
    setActiveThreadId(threadId);
    setViewMode('chat');
  };

  const handleSendChat = (overrideText) => {
    const content = typeof overrideText === 'string' ? overrideText : draft;
    if (!content.trim()) return;
    sendMessage(activeThreadId, content);
    if (typeof overrideText !== 'string') setDraft('');
    setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 80);
  };

  const toggleMember = (id) => {
    setSelectedMemberIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSendMulti = () => {
    if (selectedMemberIds.length === 0) {
      showToast('Please select at least 1 recipient', 'error');
      return;
    }
    if (!multiDraft.trim()) {
      showToast('Please enter a message', 'error');
      return;
    }
    const targetThread = sendToMultipleRecipients({
      memberIds: selectedMemberIds,
      text: multiDraft,
      asGroup: sendAsGroup,
    });
    setMultiDraft('');
    setSelectedMemberIds([]);
    if (targetThread) {
      setActiveThreadId(targetThread);
      setViewMode('chat');
    }
  };

  const q = searchQuery.trim().toLowerCase();
  const filteredConversations = conversations.filter(
    (c) =>
      !q ||
      c.title.toLowerCase().includes(q) ||
      (c.subtitle || '').toLowerCase().includes(q)
  );
  const filteredContacts = contacts.filter(
    (c) =>
      !q ||
      c.name.toLowerCase().includes(q) ||
      c.role.toLowerCase().includes(q)
  );

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.backdrop}
      >
        <View style={styles.sheet}>
          {/* Header */}
          <View style={styles.header}>
            <View style={styles.headerLeft}>
              {viewMode !== 'list' && (
                <TouchableOpacity
                  onPress={() => setViewMode('list')}
                  style={styles.backBtn}
                >
                  <Feather name="arrow-left" size={20} color="#120D26" />
                </TouchableOpacity>
              )}
              <View>
                <Text style={styles.title}>
                  {viewMode === 'list'
                    ? 'Messages'
                    : viewMode === 'multi'
                    ? 'Message Multiple People'
                    : activeConv?.title || activeConv?.name || 'Chat'}
                </Text>
                <Text style={styles.subtitle}>
                  {viewMode === 'list'
                    ? `${conversations.length} chats • Tap + to message group`
                    : viewMode === 'multi'
                    ? `${selectedMemberIds.length} selected`
                    : activeConv?.isGroup
                    ? activeConv.subtitle
                    : 'Active now'}
                </Text>
              </View>
            </View>

            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              {viewMode === 'list' && (
                <TouchableOpacity
                  style={styles.multiBtn}
                  onPress={() => {
                    setSelectedMemberIds([]);
                    setMultiDraft('');
                    setViewMode('multi');
                  }}
                >
                  <Ionicons name="people" size={16} color="#FFFFFF" />
                  <Text style={styles.multiBtnText}>Nhắn nhóm</Text>
                </TouchableOpacity>
              )}
              <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
                <Feather name="x" size={22} color="#120D26" />
              </TouchableOpacity>
            </View>
          </View>

          {/* MODE 1: Conversations & Contacts List */}
          {viewMode === 'list' && (
            <View style={{ flex: 1 }}>
              <View style={styles.searchWrap}>
                <Feather name="search" size={16} color="#747688" />
                <TextInput
                  style={styles.searchInput}
                  placeholder="Search people or groups..."
                  placeholderTextColor="#9CA3AF"
                  value={searchQuery}
                  onChangeText={setSearchQuery}
                />
              </View>

              <ScrollView showsVerticalScrollIndicator={false} style={{ maxHeight: 380 }}>
                <Text style={styles.sectionLabel}>RECENT CHATS</Text>
                {filteredConversations.map((conv) => {
                  const convMsgs = messages.filter((m) => m.threadId === conv.id);
                  const lastMsg = convMsgs[convMsgs.length - 1];
                  return (
                    <TouchableOpacity
                      key={conv.id}
                      style={styles.threadRow}
                      onPress={() => handleOpenThread(conv.id)}
                    >
                      <View style={styles.avatarWrap}>
                        <Image source={{ uri: conv.avatar }} style={styles.avatar} />
                        {conv.isGroup && (
                          <View style={styles.groupBadge}>
                            <Ionicons name="people" size={10} color="#FFFFFF" />
                          </View>
                        )}
                      </View>
                      <View style={{ flex: 1 }}>
                        <View style={styles.threadTop}>
                          <Text style={styles.threadName} numberOfLines={1}>
                            {conv.title}
                          </Text>
                          <Text style={styles.threadTime}>
                            {lastMsg?.time || ''}
                          </Text>
                        </View>
                        <Text style={styles.threadPreview} numberOfLines={1}>
                          {lastMsg
                            ? `${lastMsg.isMe ? 'You: ' : ''}${lastMsg.text}`
                            : conv.subtitle}
                        </Text>
                      </View>
                    </TouchableOpacity>
                  );
                })}

                <Text style={[styles.sectionLabel, { marginTop: 14 }]}>
                  START A CHAT
                </Text>
                {filteredContacts
                  .filter((c) => !conversations.some((conv) => conv.id === c.id))
                  .map((contact) => (
                    <TouchableOpacity
                      key={contact.id}
                      style={styles.threadRow}
                      onPress={() => handleOpenThread(contact.id)}
                    >
                      <View style={styles.avatarWrap}>
                        <Image source={{ uri: contact.avatar }} style={styles.avatar} />
                        {contact.online && <View style={styles.onlineDot} />}
                      </View>
                      <View style={{ flex: 1 }}>
                        <Text style={styles.threadName}>{contact.name}</Text>
                        <Text style={styles.threadPreview}>{contact.role}</Text>
                      </View>
                      <Feather name="message-circle" size={18} color="#5669FF" />
                    </TouchableOpacity>
                  ))}
              </ScrollView>
            </View>
          )}

          {/* MODE 2: Multi-Recipient Select & Send */}
          {viewMode === 'multi' && (
            <View style={{ flex: 1 }}>
              <View style={styles.modeSwitchRow}>
                <TouchableOpacity
                  style={[styles.modeChip, sendAsGroup && styles.modeChipActive]}
                  onPress={() => setSendAsGroup(true)}
                >
                  <Text
                    style={[
                      styles.modeChipText,
                      sendAsGroup && styles.modeChipTextActive,
                    ]}
                  >
                    Tạo nhóm chung
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.modeChip, !sendAsGroup && styles.modeChipActive]}
                  onPress={() => setSendAsGroup(false)}
                >
                  <Text
                    style={[
                      styles.modeChipText,
                      !sendAsGroup && styles.modeChipTextActive,
                    ]}
                  >
                    Gửi riêng từng người
                  </Text>
                </TouchableOpacity>
              </View>

              <ScrollView showsVerticalScrollIndicator={false} style={{ maxHeight: 250 }}>
                {contacts.map((person) => {
                  const checked = selectedMemberIds.includes(person.id);
                  return (
                    <TouchableOpacity
                      key={person.id}
                      style={styles.threadRow}
                      onPress={() => toggleMember(person.id)}
                    >
                      <Image source={{ uri: person.avatar }} style={styles.avatar} />
                      <View style={{ flex: 1 }}>
                        <Text style={styles.threadName}>{person.name}</Text>
                        <Text style={styles.threadPreview}>{person.role}</Text>
                      </View>
                      <View
                        style={[
                          styles.checkCircle,
                          checked && styles.checkCircleActive,
                        ]}
                      >
                        {checked && (
                          <Ionicons name="checkmark" size={14} color="#FFFFFF" />
                        )}
                      </View>
                    </TouchableOpacity>
                  );
                })}
              </ScrollView>

              <View style={styles.inputRow}>
                <TextInput
                  style={styles.input}
                  placeholder={
                    selectedMemberIds.length > 0
                      ? `Message ${selectedMemberIds.length} selected...`
                      : 'Select people above and type message...'
                  }
                  placeholderTextColor="#9CA3AF"
                  value={multiDraft}
                  onChangeText={setMultiDraft}
                  onSubmitEditing={handleSendMulti}
                />
                <TouchableOpacity style={styles.sendBtn} onPress={handleSendMulti}>
                  <Ionicons name="send" size={18} color="#FFFFFF" />
                </TouchableOpacity>
              </View>
            </View>
          )}

          {/* MODE 3: Active Chat Thread */}
          {viewMode === 'chat' && (
            <View style={{ flex: 1 }}>
              <ScrollView
                ref={scrollRef}
                style={styles.chatList}
                contentContainerStyle={{ paddingVertical: 12, gap: 10 }}
                showsVerticalScrollIndicator={false}
              >
                {threadMessages.length === 0 ? (
                  <Text style={styles.emptyText}>
                    Start a conversation! Say hello below.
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
                      {!msg.isMe && activeConv?.isGroup && (
                        <Text style={styles.senderTag}>{msg.senderName}</Text>
                      )}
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

              {/* Quick Reply Chips */}
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.quickRow}
              >
                {QUICK_REPLIES.map((qr) => (
                  <TouchableOpacity
                    key={qr}
                    style={styles.quickChip}
                    onPress={() => handleSendChat(qr)}
                  >
                    <Text style={styles.quickChipText}>{qr}</Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>

              <View style={styles.inputRow}>
                <TextInput
                  style={styles.input}
                  placeholder="Write a message..."
                  placeholderTextColor="#9CA3AF"
                  value={draft}
                  onChangeText={setDraft}
                  onSubmitEditing={() => handleSendChat()}
                />
                <TouchableOpacity
                  style={styles.sendBtn}
                  onPress={() => handleSendChat()}
                >
                  <Ionicons name="send" size={18} color="#FFFFFF" />
                </TouchableOpacity>
              </View>
            </View>
          )}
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
    height: '78%',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F2F6',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: 8,
  },
  backBtn: {
    marginRight: 10,
    padding: 4,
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
  multiBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#5669FF',
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 16,
    gap: 5,
  },
  multiBtnText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  closeBtn: {
    padding: 6,
  },
  searchWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F6FA',
    borderRadius: 14,
    paddingHorizontal: 12,
    height: 42,
    marginTop: 12,
    marginBottom: 10,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: '#120D26',
  },
  sectionLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: '#747688',
    letterSpacing: 0.7,
    marginBottom: 6,
  },
  threadRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#F4F5F8',
    gap: 12,
  },
  avatarWrap: {
    position: 'relative',
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#E8ECFF',
  },
  onlineDot: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#29D697',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  groupBadge: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: '#5669FF',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
  },
  threadTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  threadName: {
    fontSize: 14,
    fontWeight: '700',
    color: '#120D26',
  },
  threadTime: {
    fontSize: 11,
    color: '#9CA3AF',
  },
  threadPreview: {
    fontSize: 12,
    color: '#747688',
    marginTop: 2,
  },
  modeSwitchRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 12,
    marginBottom: 10,
  },
  modeChip: {
    flex: 1,
    paddingVertical: 9,
    borderRadius: 12,
    backgroundColor: '#F3F4F8',
    alignItems: 'center',
  },
  modeChipActive: {
    backgroundColor: '#5669FF',
  },
  modeChipText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#747688',
  },
  modeChipTextActive: {
    color: '#FFFFFF',
  },
  checkCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1.5,
    borderColor: '#CBD5E1',
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkCircleActive: {
    backgroundColor: '#5669FF',
    borderColor: '#5669FF',
  },
  chatList: {
    flex: 1,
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
  senderTag: {
    fontSize: 11,
    fontWeight: '700',
    color: '#5669FF',
    marginBottom: 2,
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
  quickRow: {
    gap: 8,
    paddingVertical: 8,
  },
  quickChip: {
    backgroundColor: '#EEF0FF',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 14,
  },
  quickChipText: {
    fontSize: 12,
    color: '#5669FF',
    fontWeight: '600',
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingTop: 10,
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
