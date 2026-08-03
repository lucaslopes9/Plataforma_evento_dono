// Front_end/plataforma_front/src/app/services/supabase.service.ts
import { Injectable } from '@angular/core';
import { createClient, SupabaseClient, User } from '@supabase/supabase-js';
import { environment } from 'environments/environment'; // Importa as configurações

@Injectable({
  providedIn: 'root'
})
export class SupabaseService {
  
  private supabase: SupabaseClient;

  constructor() {
    // Inicializa o cliente Supabase usando as credenciais do environment
    // Certifique-se de ter configurado o environment.ts conforme conversamos
    this.supabase = createClient(environment.supabaseUrl, environment.supabaseKey);
  }

  // --- Métodos de Exemplo para usar no Componente ---

  // Getter para expor o cliente Supabase se precisar de acesso direto
  get client(): SupabaseClient {
    return this.supabase;
  }

  // Exemplo de método para buscar dados (ex: tabela 'exemplo')
  // Substitua 'exemplo' pelo nome da sua tabela real no Supabase
  async getDadosExemplo() {
    // Isso usa a chave pública e as regras de RLS que você configurar no Supabase
    const { data, error } = await this.supabase
      .from('exemplo') // Substitua pelo nome da sua tabela
      .select('*');
    
    if (error) {
      console.error('Erro ao buscar dados:', error);
      throw error;
    }
    return data;
  }
  
  // Métodos de autenticação (login, cadastro, etc) podem ser adicionados aqui
}
