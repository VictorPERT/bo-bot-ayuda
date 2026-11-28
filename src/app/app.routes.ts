import { Routes } from '@angular/router';
import { DashboardPage } from './pages/dashboard.page';
import { ConversationsPage } from './pages/conversations.page';
import { CategoriesPage } from './pages/categories.page';
import { IncidentsPage } from './pages/incidents.page';
import { ContactsPage } from './pages/contacts.page';
import { AgentsPage } from './pages/agents.page';

export const routes: Routes = [
  { path: '', component: DashboardPage, title: 'Resumen · Ayuda' },
  { path: 'conversaciones', component: ConversationsPage, title: 'Conversaciones · Ayuda' },
  { path: 'categorias', component: CategoriesPage, title: 'Categorías · Ayuda' },
  { path: 'incidencias', component: IncidentsPage, title: 'Incidencias · Ayuda' },
  { path: 'contactos', component: ContactsPage, title: 'Contactos · Ayuda' },
  { path: 'agentes', component: AgentsPage, title: 'Agentes · Ayuda' },
  { path: '**', redirectTo: '' }
];
