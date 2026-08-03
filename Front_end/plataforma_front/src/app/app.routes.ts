import { Routes } from '@angular/router';

// 1. Ajustado para o padrão 'LoginComponent' (assumindo que você também padronizou os outros)
import { LoginComponent } from './pages/login/login'; 

// 2. CORRIGIDO: O caminho agora aponta para o arquivo .component e a classe é RegisterComponent
import { RegisterComponent } from './pages/register/register.component';

// 3. Ajustado para o padrão 'AdminComponent'
import { AdminComponent } from './pages/admin/admin';

export const routes: Routes = [
  // Mapeia a rota 'login' para o componente LoginComponent
  { path: 'login', component: LoginComponent },
  
  // Mapeia a rota 'admin' para o componente AdminComponent
  { path: 'admin', component: AdminComponent },

  // Mapeia a rota 'register' para o componente RegisterComponent (que acabamos de configurar)
  { path: 'register', component: RegisterComponent },

  // Rota padrão: se ninguém digitar nada, redireciona para '/login'
  { path: '', redirectTo: '/login', pathMatch: 'full' }
];