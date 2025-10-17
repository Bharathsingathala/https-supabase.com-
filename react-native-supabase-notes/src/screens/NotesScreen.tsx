import React, { useEffect, useState } from 'react';
import { View, FlatList, Text, StyleSheet } from 'react-native';
import { supabase } from '../services/supabase';
import NoteItem from '../components/NoteItem';
import NoteInput from '../components/NoteInput';

const NotesScreen = () => {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchNotes = async () => {
    const user = supabase.auth.user();
    if (user) {
      const { data, error } = await supabase
        .from('notes')
        .select('*')
        .eq('user_id', user.id);

      if (error) {
        console.error('Error fetching notes:', error);
      } else {
        setNotes(data);
      }
    }
    setLoading(false);
  };

  const addNote = async (noteContent) => {
    const user = supabase.auth.user();
    if (user) {
      const { data, error } = await supabase
        .from('notes')
        .insert([{ content: noteContent, user_id: user.id }]);

      if (error) {
        console.error('Error adding note:', error);
      } else {
        setNotes((prevNotes) => [...prevNotes, ...data]);
      }
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  if (loading) {
    return <Text>Loading...</Text>;
  }

  return (
    <View style={styles.container}>
      <NoteInput onAddNote={addNote} />
      <FlatList
        data={notes}
        renderItem={({ item }) => <NoteItem note={item} />}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.list}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  list: {
    paddingBottom: 16,
  },
});

export default NotesScreen;