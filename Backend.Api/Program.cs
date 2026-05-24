using backend.api.Data;
using Microsoft.EntityFrameworkCore;
using backend.api.Models;
using Microsoft.AspNetCore.Identity;

var builder = WebApplication.CreateBuilder(args);

// Configurer CORS pour autoriser Angular (localhost:4202)
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowFrontend", policy =>
    {
        policy.AllowAnyOrigin()
              .AllowAnyHeader()
              .AllowAnyMethod();
    });
});

// Add MySQL Database Context
var connectionString = builder.Configuration.GetConnectionString("DefaultConnection");
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseMySql(connectionString, ServerVersion.AutoDetect(connectionString)));

// Add services to the container.
builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();
builder.Services.AddScoped<backend.api.Services.IEmailService, backend.api.Services.EmailService>();

// Register Gemini AI Service
builder.Services.AddHttpClient<backend.api.Services.IAIService, backend.api.Services.GeminiService>();
builder.Services.AddScoped<backend.api.Services.IAIService, backend.api.Services.GeminiService>();

// Register Content Service
builder.Services.AddScoped<backend.api.Services.IContentService, backend.api.Services.ContentService>();

// Register Social Posting Service
builder.Services.AddHttpClient<backend.api.Services.ISocialPostService, backend.api.Services.SocialPostService>();
builder.Services.AddScoped<backend.api.Services.ISocialPostService, backend.api.Services.SocialPostService>();

// Register Gamification Service
builder.Services.AddScoped<backend.api.Services.IGamificationService, backend.api.Services.GamificationService>();

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();
app.UseCors("AllowFrontend");
app.UseAuthorization();
app.MapControllers();

// Ensure the database is created
using (var scope = app.Services.CreateScope())
{
    var context = scope.ServiceProvider.GetRequiredService<AppDbContext>();
    context.Database.EnsureCreated();

    // Fix: Add Role column if it doesn't exist (since EnsureCreated doesn't handle migrations)
    try {
        context.Database.ExecuteSqlRaw("ALTER TABLE Users ADD COLUMN Role VARCHAR(50) DEFAULT 'User' NOT NULL;");
    } catch { }

    try {
        context.Database.ExecuteSqlRaw("ALTER TABLE Users ADD COLUMN Industry VARCHAR(100);");
    } catch { }

    try {
        context.Database.ExecuteSqlRaw("ALTER TABLE Users ADD COLUMN TargetAge VARCHAR(50);");
    } catch { }

    try {
        context.Database.ExecuteSqlRaw("ALTER TABLE Users ADD COLUMN Objectives TEXT;");
    } catch { }

    try {
        context.Database.ExecuteSqlRaw("ALTER TABLE Users ADD COLUMN OnboardingCompleted BOOLEAN DEFAULT FALSE NOT NULL;");
    } catch { }

    try {
        context.Database.ExecuteSqlRaw("ALTER TABLE Users ADD COLUMN PreferencesJson TEXT;");
    } catch { }

    try {
        context.Database.ExecuteSqlRaw("ALTER TABLE Users ADD COLUMN PasswordStrength VARCHAR(50);");
    } catch { }

    try {
        context.Database.ExecuteSqlRaw("ALTER TABLE Users ADD COLUMN ExperiencePoints INT DEFAULT 0 NOT NULL;");
    } catch { }

    try {
        context.Database.ExecuteSqlRaw("ALTER TABLE Users ADD COLUMN Level INT DEFAULT 1 NOT NULL;");
    } catch { }

    try {
        context.Database.ExecuteSqlRaw("ALTER TABLE Users ADD COLUMN Phone VARCHAR(50);");
    } catch { }

    try {
        context.Database.ExecuteSqlRaw("ALTER TABLE Users ADD COLUMN Location VARCHAR(255);");
    } catch { }

    try {
        context.Database.ExecuteSqlRaw("ALTER TABLE Users ADD COLUMN AvatarUrl LONGTEXT;");
    } catch { }

    try {
        context.Database.ExecuteSqlRaw("ALTER TABLE Users DROP COLUMN Bio;");
    } catch { }

    try {
        context.Database.ExecuteSqlRaw("ALTER TABLE Users DROP COLUMN Website;");
    } catch { }

    try {
        context.Database.ExecuteSqlRaw("ALTER TABLE Users DROP COLUMN SocialLinkedIn;");
    } catch { }

    try {
        context.Database.ExecuteSqlRaw("ALTER TABLE Users DROP COLUMN SocialTwitter;");
    } catch { }

    try {
        context.Database.ExecuteSqlRaw("ALTER TABLE Users DROP COLUMN SocialInstagram;");
    } catch { }

    // Fix: Create Administrators table if it doesn't exist
    try {
        context.Database.ExecuteSqlRaw(@"
            CREATE TABLE IF NOT EXISTS Administrators (
                Id INT AUTO_INCREMENT PRIMARY KEY,
                Email VARCHAR(255) NOT NULL,
                PasswordHash TEXT NOT NULL,
                FirstName VARCHAR(100) NOT NULL,
                LastName VARCHAR(100) NOT NULL,
                CreatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
            );");
    } catch { }

    // Seed Admin User
    var adminEmail = "admin@onesmartclick.com";
    if (!context.Administrators.Any(u => u.Email == adminEmail))
    {
        var adminUser = new Administrator
        {
            Email = adminEmail,
            PasswordHash = BCrypt.Net.BCrypt.HashPassword("Admin123!"),
            FirstName = "Admin",
            LastName = "System"
        };
        context.Administrators.Add(adminUser);
        context.SaveChanges();
    }
}

app.Run();
