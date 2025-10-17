import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface NoteItemProps {
  note: {
    id: string;
    content: string;
    created_at: string;
  };
}

const NoteItem: React.FC<NoteItemProps> = ({ note }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.content}>{note.content}</Text>
      <Text style={styles.timestamp}>{new Date(note.created_at).toLocaleString()}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  content: {
    fontSize: 16,
  },
  timestamp: {
    fontSize: 12,
    color: '#888',
  },
});

export default NoteItem;