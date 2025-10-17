import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'YOUR_SUPABASE_URL';
const supabaseAnonKey = 'YOUR_SUPABASE_ANON_KEY';

const supabase = createClient(supabaseUrl, supabaseAnonKey);

export const signUp = async (email: string, password: string) => {
    const { user, error } = await supabase.auth.signUp({ email, password });
    return { user, error };
};

export const signIn = async (email: string, password: string) => {
    const { user, error } = await supabase.auth.signIn({ email, password });
    return { user, error };
};

export const signOut = async () => {
    const { error } = await supabase.auth.signOut();
    return { error };
};

export const fetchNotes = async (userId: string) => {
    const { data, error } = await supabase
        .from('notes')
        .select('*')
        .eq('user_id', userId);
    return { data, error };
};

export const addNote = async (userId: string, content: string) => {
    const { data, error } = await supabase
        .from('notes')
        .insert([{ user_id: userId, content }]);
    return { data, error };
};

export default supabase;