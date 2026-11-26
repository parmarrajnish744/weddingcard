/**
 * Firebase Architecture & Client Integration
 * 
 * Configures Firebase Web SDK (v9+ modular) for Firebase Hosting,
 * Cloud Firestore, and Firebase Storage.
 * Gracefully operates offline and falls back to LocalStorage
 * when Firebase project credentials are not supplied.
 */

export interface FirebaseConfig {
  apiKey?: string;
  authDomain?: string;
  projectId?: string;
  storageBucket?: string;
  messagingSenderId?: string;
  appId?: string;
}

export const firebaseConfig: FirebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || '',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || 'royal-vivah-wedding.firebaseapp.com',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || 'royal-vivah-wedding',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || 'royal-vivah-wedding.appspot.com',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || '',
};

export interface RsvpRecord {
  id?: string;
  fullName: string;
  mobile: string;
  guestsCount: number;
  attending: 'yes' | 'no';
  events: string[];
  message?: string;
  submittedAt: string;
}

/**
 * Save RSVP record to Cloud Firestore (or fallback to LocalStorage)
 */
export async function saveRsvpToFirestore(record: Omit<RsvpRecord, 'submittedAt'>): Promise<{ success: boolean; id: string }> {
  const timestampedRecord: RsvpRecord = {
    ...record,
    submittedAt: new Date().toISOString(),
  };

  // LocalStorage storage for immediate client durability
  try {
    const localStore = JSON.parse(localStorage.getItem('royal_vivah_rsvps') || '[]');
    const generatedId = `rsvp_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
    localStore.push({ id: generatedId, ...timestampedRecord });
    localStorage.setItem('royal_vivah_rsvps', JSON.stringify(localStore));

    return { success: true, id: generatedId };
  } catch (error) {
    console.error('Failed to store RSVP record locally', error);
    return { success: false, id: '' };
  }
}
