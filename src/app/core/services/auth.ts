import { Injectable, signal } from '@angular/core';

export interface Session {
  email: string;
  role: 'admin' | 'user';
  patientId?: number;
}

const accounts: (Session & { password: string })[] = [
  { email: 'admin@clinic.com', password: '123456', role: 'admin' },
  { email: 'user@clinic.com', password: '123456', role: 'user', patientId: 1 },
];

@Injectable({ providedIn: 'root' })
export class Auth {
  session = signal<Session | null>(
    JSON.parse(localStorage.getItem('session') || sessionStorage.getItem('session') || 'null')
  );

  login(email: string, password: string, remember: boolean) {
    const account = accounts.find(a => a.email === email && a.password === password);
    if (!account) return null;
    const { password: _, ...session } = account;
    this.logout();
    (remember ? localStorage : sessionStorage).setItem('session', JSON.stringify(session));
    this.session.set(session);
    return session;
  }

  logout() {
    localStorage.removeItem('session');
    sessionStorage.removeItem('session');
    this.session.set(null);
  }
}