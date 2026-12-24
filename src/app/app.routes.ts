import { Routes } from '@angular/router';
import { Login } from './features/login/login';
import { Register } from './features/register/register';
import { ForgotPassword } from './features/forgot-password/forgot-password';
import { Dashboard } from './features/dashboard/dashboard';
import { Patients } from './features/patients/patients';
import { AddPatient } from './features/add-patient/add-patient';
import { PatientFile } from './features/patient-file/patient-file';
import { Booking } from './features/booking/booking';
import { Visit } from './features/visit/visit';
import { Prescription } from './features/prescription/prescription';
import { Invoice } from './features/invoice/invoice';
import { Staff } from './features/staff/staff';
import { Settings } from './features/settings/settings';
import { Layout } from './core/layout/layout';
export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: Login },
  { path: 'register', component: Register },
  { path: 'forgot-password', component: ForgotPassword },
  {
    path: '',
    component: Layout,
    children: [
      { path: 'dashboard', component: Dashboard },
      { path: 'patients', component: Patients },
      { path: 'patients/new', component: AddPatient },
      { path: 'patients/:id', component: PatientFile },
      { path: 'booking', component: Booking },
      { path: 'visit/:id', component: Visit },
      { path: 'prescription/:id', component: Prescription },
      { path: 'invoice/:id', component: Invoice },
      { path: 'staff', component: Staff },
      { path: 'settings', component: Settings },
    ],
  },
];