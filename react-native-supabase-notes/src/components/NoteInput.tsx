import React, { useState } from 'react';
import { View, TextInput, Button, StyleSheet } from 'react-native';
import { supabase } from '../services/supabase';

const NoteInput = ({ onNoteAdded }) => {
  const [note, setNote] = useState('');

  const handleAddNote = async () => {
    if (note.trim()) {
      const { data, error } = await supabase
        .from('notes')
        .insert([{ content: note, created_at: new Date() }]);

      if (error) {
        console.error('Error adding note:', error);
      } else {
        onNoteAdded(data[0]);
        setNote('');
      }
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Add a new note"
        value={note}
        onChangeText={setNote}
      />
      <Button title="Submit" onPress={handleAddNote} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  input: {
    flex: 1,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 5,
    padding: 10,
    marginRight: 10,
  },
});

export default NoteInput;