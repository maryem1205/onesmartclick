$SmtpServer = "smtp.gmail.com"
$SmtpPort = 587
$SmtpUsername = "mariemabdennabi112@gmail.com"
$SmtpPassword = "cqmjnzkexyzvelrh"

$smtpClient = New-Object System.Net.Mail.SmtpClient($SmtpServer, $SmtpPort)
$smtpClient.EnableSsl = $true
$smtpClient.Credentials = New-Object System.Net.NetworkCredential($SmtpUsername, $SmtpPassword)

$message = New-Object System.Net.Mail.MailMessage
$message.From = $SmtpUsername
$message.To.Add($SmtpUsername)
$message.Subject = "Test"
$message.Body = "Test body"

try {
    $smtpClient.Send($message)
    Write-Host "Success!"
} catch {
    Write-Host "Error: $_"
}
