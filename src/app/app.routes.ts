import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Register } from './pages/register/register';
import { ForgotPassword } from './pages/forgot-password/forgot-password';
import { Dashboard } from './pages/dashboard/dashboard';
import { Patients } from './pages/patients/patients';
import { AddPatient } from './pages/add-patient/add-patient';
import { PatientFile } from './pages/patient-file/patient-file';
import { Booking } from './pages/booking/booking';
import { Visit } from './pages/visit/visit';
import { Prescription } from './pages/prescription/prescription';
import { Invoice } from './pages/invoice/invoice';
import { Staff } from './pages/staff/staff';
import { Settings } from './pages/settings/settings';
import { Layout } from './layout/layout';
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