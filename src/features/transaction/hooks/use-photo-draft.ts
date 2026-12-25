import { createContext, useContext } from 'react';

// Keep local file URIs out of deep links and navigation history.
export const PhotoDraft = createContext<{
    uri: string | null;
    setUri: (uri: string | null) => void;
} | null>(null);

export function usePhotoDraft() {
    const draft = useContext(PhotoDraft);
    if (!draft) throw new Error('Missing transaction photo provider');
    return draft;
}
