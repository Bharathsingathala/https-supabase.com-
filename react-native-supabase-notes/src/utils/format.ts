export const formatTimestamp = (timestamp: string): string => {
    const date = new Date(timestamp);
    return date.toLocaleString(); // Format the date as needed
};

export const formatNoteContent = (content: string): string => {
    return content.trim(); // Trim whitespace from note content
};