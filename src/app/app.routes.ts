import { Routes } from '@angular/router';

import { roleGuard } from './core/guards/role-guard';
import { Layout } from './core/layout/layout';
import { PublicLayout } from './core/public-layout/public-layout';
import { UserLayout } from './core/user-layout/user-layout';

import { Home } from './features/public/home/home';
import { UserHome } from './features/user/user-home/user-home';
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
import { Services } from './features/public/services/services';
import { About } from './features/public/about/about';
import { Doctors } from './features/public/doctors/doctors';
import { Articles } from './features/public/articles/articles';
import { Faq } from './features/public/faq/faq';
import { Contact } from './features/public/contact/contact';
export const routes: Routes = [
   { path: '', component: PublicLayout, children: [
    { path: '', component: Home, pathMatch: 'full' },
    { path: 'services', component: Services },
    { path: 'about', component: About },
    { path: 'doctors', component: Doctors },
    { path: 'articles', component: Articles },
    { path: 'faq', component: Faq },
    { path: 'contact', component: Contact }

  ] },
  { path: 'login', component: Login },
  { path: 'register', component: Register },
  { path: 'forgot-password', component: ForgotPassword },
  {
    path: '',
    component: Layout,
    canActivate: [roleGuard('admin')],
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
{ path: 'user', component: UserLayout, canActivate: [roleGuard('user')], children: [{ path: '', component: UserHome }],

 },
  { path: '**', redirectTo: '' },
];