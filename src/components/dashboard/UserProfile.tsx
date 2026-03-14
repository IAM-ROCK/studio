
'use client';

import { useUser } from '@/contexts/UserContext';
import { auth, db } from '@/lib/firebase/firebase';
import { signOut } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { LogOut, User } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export function UserProfile() {
  const { user, userProfile } = useUser();
  const router = useRouter();
  const [agencyName, setAgencyName] = useState('');

  useEffect(() => {
    const fetchAgencyName = async () => {
      if (userProfile) {
        const agencyDocRef = doc(db, 'agencies', userProfile.agencyId);
        const agencyDoc = await getDoc(agencyDocRef);
        if (agencyDoc.exists()) {
          setAgencyName(agencyDoc.data().name);
        }
      }
    };

    fetchAgencyName();
  }, [userProfile]);

  const handleSignOut = async () => {
    try {
      await signOut(auth);
      router.push('/'); // Redirect to homepage after sign out
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  return (
    <div className="p-4 border-t">
      <div className="flex items-center gap-3 px-3 py-2 rounded-lg bg-muted/50">
        <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center">
          <User className="w-4 h-4 text-accent-foreground" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium truncate">{agencyName || 'Loading...'}</p>
          <p className="text-xs text-muted-foreground truncate">{user?.email}</p>
        </div>
        <button onClick={handleSignOut} className="ml-auto p-2 rounded-md hover:bg-muted">
          <LogOut className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
