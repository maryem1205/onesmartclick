using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.Logging;
using System;
using System.Net;
using System.Net.Mail;
using System.Threading.Tasks;

namespace backend.api.Services
{
    public class EmailConfiguration
    {
        public string SmtpServer { get; set; } = "localhost";
        public int SmtpPort { get; set; } = 25;
        public string SmtpUsername { get; set; } = "";
        public string SmtpPassword { get; set; } = "";
        public string FromAddress { get; set; } = "noreply@tonsite.com";
    }

    public class EmailService : IEmailService
    {
        private readonly EmailConfiguration _config;
        private readonly ILogger<EmailService> _logger;

        public EmailService(IConfiguration config, ILogger<EmailService> logger)
        {
            _config = config.GetSection("EmailConfiguration").Get<EmailConfiguration>() ?? new EmailConfiguration();
            _logger = logger;
        }

        public async Task SendEmailAsync(string to, string subject, string body)
        {
            try
            {
                // Log the email in the console for debugging
                _logger.LogInformation("\n========== EMAIL OUTGOING ==========\nTo: {to}\nSubject: {subject}\nBody: {body}\n====================================\n", to, subject, body);
                
                using (var client = new SmtpClient(_config.SmtpServer, _config.SmtpPort))
                {
                    client.DeliveryMethod = SmtpDeliveryMethod.Network;
                    
                    if (!string.IsNullOrEmpty(_config.SmtpUsername))
                    {
                        client.UseDefaultCredentials = false;
                        client.Credentials = new NetworkCredential(_config.SmtpUsername, _config.SmtpPassword);
                        client.EnableSsl = true;
                    }

                    var mailMessage = new MailMessage
                    {
                        From = new MailAddress(_config.FromAddress, "OneSmartClick"),
                        Subject = subject,
                        Body = body,
                        IsBodyHtml = true,
                    };
                    
                    mailMessage.To.Add(to);

                    if (_config.SmtpServer != "localhost" && _config.SmtpServer != "127.0.0.1")
                    {
                        await client.SendMailAsync(mailMessage); 
                        _logger.LogInformation("✅ Email envoyé avec succès via {SmtpServer}", _config.SmtpServer);
                    }
                    else
                    {
                        _logger.LogInformation("💡 Simulation locale : L'email a été loggé mais non expédié (serveur localhost).");
                    }
                }
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "❌ Échec de l'envoi de l'email à {to}. Vérifiez vos identifiants SMTP (Mot de passe d'application requis pour Gmail).", to);
                // Ne pas relancer l'exception pour permettre les tests locaux même sans SMTP configuré.
            }
        }
    }
}
