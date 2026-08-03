// Front_end/plataforma_front/src/app/pages/register/register.component.ts
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { SupabaseService } from '../../services/supabase.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './register.html',
  styleUrls: ['./register.css']
})
export class RegisterComponent {

  // Variáveis do formulário
  nome: string = '';
  email: string = '';
  senha: string = '';
  
  loading: boolean = false;
  erroMensagem: string = ''; // <--- Alterado para bater com o HTML

  constructor(
    private supabase: SupabaseService,
    private router: Router
  ) {}

  async onCadastrar() {
    this.loading = true;
    this.erroMensagem = '';

    if (!this.nome || !this.email || !this.senha) {
      this.erroMensagem = 'Por favor, preencha todos os campos.';
      this.loading = false;
      return;
    }

    try {
      // 1. Cadastro na Autenticação
      const { data: authData, error: authError } = await this.supabase.client.auth.signUp({
        email: this.email,
        password: this.senha,
      });

      if (authError) throw authError;

      // 2. Salvar dados na tabela 'organizadores_eventos'
      if (authData.user) {
        const { error: dbError } = await this.supabase.client
          .from('organizadores_eventos')
          .insert([
            { 
              id: authData.user.id,
              nome: this.nome,
              email: this.email
            }
          ]);

        if (dbError) throw dbError;
      }

      // Redireciona imediatamente para o login
      this.router.navigate(['/login']);

    } catch (error: any) {
      console.error('Erro no cadastro:', error);
      this.erroMensagem = error.message || 'Ocorreu um erro ao cadastrar.';
    } finally {
      this.loading = false;
    }
  }
}