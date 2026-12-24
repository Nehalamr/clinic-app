import { Injectable, signal } from '@angular/core';

export interface Patient {
  id: number;
  name: string;
  phone: string;
  age: number;
  gender: 'Male' | 'Female';
  lastVisit: string;
  nationalId?: string;
  birthDate?: string;
  bloodType?: string;
  otherPhones?: string[];
  conditions?: string[];
  allergy?: string;
  photo?: string;
}

export interface VisitRecord {
  id: number;
  patientId: number;
  date: string;
  doctor: string;
  diagnosis: string;
  prescription: string;
  bloodPressure?: string;
  temperature?: string;
  pulse?: string;
  weight?: string;
  complaint?: string;
  tests?: string;
  followUp?: string;
}

export interface Appointment {
  id: number;
  patientId: number;
  doctor: string;
  date: string;
  time: string;
  notes: string;
  status: 'Waiting' | 'Confirmed' | 'Done';
}

export const today = () => new Date().toLocaleDateString('en-CA');

@Injectable({ providedIn: 'root' })
export class PatientData {
  patients = signal<Patient[]>([
    { id: 1, name: 'Patient 1', phone: '010xxxxxxxx', age: 34, gender: 'Male', lastVisit: '2026-12-15' },
    { id: 2, name: 'Patient 2', phone: '010xxxxxxxx', age: 52, gender: 'Female', lastVisit: '2026-12-10' },
    { id: 3, name: 'Patient 3', phone: '010xxxxxxxx', age: 8, gender: 'Male', lastVisit: '2026-12-02' },
    { id: 4, name: 'Patient 4', phone: '010xxxxxxxx', age: 27, gender: 'Female', lastVisit: '2026-11-28' },
  ]);

  visits = signal<VisitRecord[]>([
    { id: 1, patientId: 1, date: '2026-12-15', doctor: 'Dr. Ahmed', diagnosis: 'Blood pressure follow-up', prescription: '' },
    { id: 2, patientId: 1, date: '2026-11-02', doctor: 'Dr. Mona', diagnosis: 'Sore throat', prescription: '' },
  ]);

  appointments = signal<Appointment[]>([
    { id: 1, patientId: 1, doctor: 'Dr. Ahmed', date: today(), time: '10:00', notes: '', status: 'Waiting' },
    { id: 2, patientId: 2, doctor: 'Dr. Mona', date: today(), time: '10:30', notes: '', status: 'Confirmed' },
  ]);

  add(patient: Omit<Patient, 'id'>) {
    this.patients.update(list => [...list, { ...patient, id: Date.now() }]);
  }

  book(appointment: Omit<Appointment, 'id' | 'status'>) {
    this.appointments.update(list => [...list, { ...appointment, id: Date.now(), status: 'Confirmed' }]);
  }

  saveVisit(visit: Omit<VisitRecord, 'id' | 'date' | 'doctor' | 'prescription'>) {
    const date = today();
    const appointment = this.appointments().find(
      a => a.patientId === visit.patientId && a.date === date && a.status !== 'Done'
    );

    this.visits.update(list => [
      { ...visit, id: Date.now(), date, doctor: appointment?.doctor ?? 'Dr. Ahmed', prescription: '' },
      ...list,
    ]);
    this.patients.update(list =>
      list.map(p => (p.id === visit.patientId ? { ...p, lastVisit: date } : p))
    );
    this.appointments.update(list =>
      list.map(a => (a.id === appointment?.id ? { ...a, status: 'Done' } : a))
    );
  }

  savePrescription(visitId: number, prescription: string) {
    this.visits.update(list =>
      list.map(v => (v.id === visitId ? { ...v, prescription } : v))
    );
  }
    invoices = signal<{ patientId: number; total: number; method: string; date: string }[]>([]);

  saveInvoice(patientId: number, total: number, method: string) {
    this.invoices.update(list => [...list, { patientId, total, method, date: today() }]);
  }
    staff = signal([
    { id: 1, name: 'Dr. Ahmed', role: 'Doctor', phone: '010xxxxxxxx', from: '10:00', to: '14:00' },
    { id: 2, name: 'Dr. Mona', role: 'Doctor', phone: '010xxxxxxxx', from: '16:00', to: '20:00' },
  ]);

  addStaff(person: { name: string; role: string; phone: string; from: string; to: string }) {
    this.staff.update(list => [...list, { ...person, id: Date.now() }]);
  }
    settings = signal({
    clinicName: 'My Clinic',
    phone: '',
    address: '',
    visitPrice: 200,
    followUpPrice: 100,
  });
}