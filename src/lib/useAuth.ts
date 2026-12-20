// Reactive auth state for collaboration UI: who is signed in and what is
// their role. Refreshes whenever the caller passes a changing key (e.g. the
// current route) so signing in on Settings is reflected elsewhere immediately.

import { useEffect, useState } from 'react';
import { syncEnabled, currentUserId, currentEmail } from './sync';
import { fetchRole, type Role } from './collab';

export interface AuthState {
  signedIn: boolean;
  email: string | null;
  role: Role | null;
}

const SIGNED_OUT: AuthState = { signedIn: false, email: null, role: null };

export function useAuth(refreshKey?: unknown): AuthState {
  const [state, setState] = useState<AuthState>(SIGNED_OUT);

  useEffect(() => {
    if (!syncEnabled()) {
      setState(SIGNED_OUT);
      return;
    }
    let alive = true;
    void (async () => {
      try {
        const id = await currentUserId();
        if (!id) {
          if (alive) setState(SIGNED_OUT);
          return;
        }
        const email = await currentEmail();
        let role: Role | null = null;
        try {
          role = await fetchRole();
        } catch {
          role = null;
        }
        if (alive) setState({ signedIn: true, email, role });
      } catch {
        if (alive) setState(SIGNED_OUT);
      }
    })();
    return () => {
      alive = false;
    };
  }, [refreshKey]);

  return state;
}
