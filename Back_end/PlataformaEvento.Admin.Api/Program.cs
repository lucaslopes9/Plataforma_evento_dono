using Npgsql;

var builder = WebApplication.CreateBuilder(args);

// 1. ADICIONAR OS SERVIÇOS NO CONTAINER
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// Pegar a String de Conexão que configuramos no seu appsettings.json
var connectionString = builder.Configuration.GetConnectionString("DefaultConnection");

var app = builder.Build();

// 2. CONFIGURAR O PIPELINE DE REQUISIÇÕES HTTP (MIDDLEWARES)
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI(); // Aquela tela azul bonita para testar rotas no navegador
}

app.UseHttpsRedirection();

// 3. SUA ROTA DE TESTE DA CONEXÃO COM O POSTGRESQL
app.MapGet("/testar-banco", async () =>
{
    try
    {
        using var connection = new NpgsqlConnection(connectionString);
        await connection.OpenAsync();
        return Results.Ok(new { status = "Sucesso", mensagem = "Conexão com o PostgreSQL realizada com sucesso!" });
    }
    catch (Exception ex)
    {
        return Results.Problem($"Erro ao conectar no banco: {ex.Message}");
    }
});

// LIGA O SERVIDOR
app.Run();