import { Routes } from '@angular/router';
import { roleGuard } from './core/guards/role-guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./core/public-layout/public-layout').then(m => m.PublicLayout),
    children: [
      { path: '', pathMatch: 'full', loadComponent: () => import('./features/public/home/home').then(m => m.Home) },
      { path: 'services', loadComponent: () => import('./features/public/services/services').then(m => m.Services) },
      { path: 'about', loadComponent: () => import('./features/public/about/about').then(m => m.About) },
      { path: 'doctors', loadComponent: () => import('./features/public/doctors/doctors').then(m => m.Doctors) },
      { path: 'articles', loadComponent: () => import('./features/public/articles/articles').then(m => m.Articles) },
      { path: 'faq', loadComponent: () => import('./features/public/faq/faq').then(m => m.Faq) },
      { path: 'contact', loadComponent: () => import('./features/public/contact/contact').then(m => m.Contact) },
    ],
  },
  { path: 'login', loadComponent: () => import('./features/login/login').then(m => m.Login) },
  { path: 'register', loadComponent: () => import('./features/register/register').then(m => m.Register) },
  { path: 'forgot-password', loadComponent: () => import('./features/forgot-password/forgot-password').then(m => m.ForgotPassword) },
  {
    path: '',
    canActivate: [roleGuard('admin')],
    loadComponent: () => import('./core/layout/layout').then(m => m.Layout),
    children: [
      { path: 'dashboard', loadComponent: () => import('./features/dashboard/dashboard').then(m => m.Dashboard) },
      { path: 'patients', loadComponent: () => import('./features/patients/patients').then(m => m.Patients) },
      { path: 'patients/new', loadComponent: () => import('./features/add-patient/add-patient').then(m => m.AddPatient) },
      { path: 'patients/:id', loadComponent: () => import('./features/patient-file/patient-file').then(m => m.PatientFile) },
      { path: 'booking', loadComponent: () => import('./features/booking/booking').then(m => m.Booking) },
      { path: 'visit/:id', loadComponent: () => import('./features/visit/visit').then(m => m.Visit) },
      { path: 'prescription/:id', loadComponent: () => import('./features/prescription/prescription').then(m => m.Prescription) },
      { path: 'invoice/:id', loadComponent: () => import('./features/invoice/invoice').then(m => m.Invoice) },
      { path: 'staff', loadComponent: () => import('./features/staff/staff').then(m => m.Staff) },
      { path: 'settings', loadComponent: () => import('./features/settings/settings').then(m => m.Settings) },
    ],
  },
  {
    path: 'user',
    canActivate: [roleGuard('user')],
    loadComponent: () => import('./core/user-layout/user-layout').then(m => m.UserLayout),
    children: [
      { path: '', redirectTo: 'appointments', pathMatch: 'full' },
      { path: 'appointments', loadComponent: () => import('./features/user/my-appointments/my-appointments').then(m => m.MyAppointments) },
      { path: 'record', loadComponent: () => import('./features/user/medical-record/medical-record').then(m => m.MedicalRecord) },
      { path: 'invoices', loadComponent: () => import('./features/user/my-invoices/my-invoices').then(m => m.MyInvoices) },
      { path: 'account', loadComponent: () => import('./features/user/account/account').then(m => m.Account) },
      { path: 'requests', loadComponent: () => import('./features/user/requests/requests').then(m => m.Requests) },
    ],
  },
  { path: '**', redirectTo: '' },
];