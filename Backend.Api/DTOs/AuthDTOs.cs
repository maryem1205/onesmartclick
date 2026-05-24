namespace backend.api.DTOs
{
    public class LoginRequest
    {
        public required string Email { get; set; }
        public required string Password { get; set; }
    }

    public class RegisterRequest
    {
        public required string Email { get; set; }
        public required string Password { get; set; }
        public required string FirstName { get; set; }
        public required string LastName { get; set; }
    }

    public class AuthResponse
    {
        public required string Token { get; set; }
        public required UserDto User { get; set; }
    }

    public class UserDto
    {
        public required string Id { get; set; }
        public required string Email { get; set; }
        public required string FirstName { get; set; }
        public required string LastName { get; set; }
        public string? Phone { get; set; }
        public string? Location { get; set; }
        public string? AvatarUrl { get; set; }

        public string? Industry { get; set; }
        public string? TargetAge { get; set; }
        public string? Objectives { get; set; }
        public bool OnboardingCompleted { get; set; }
        public required string Role { get; set; }
        public string? PreferencesJson { get; set; }
    }

    public class OnboardingRequest
    {
        public required string Domain { get; set; }
        public required string TargetAge { get; set; }
        public required List<string> Objectives { get; set; }
    }

    public class UpdateRoleRequest
    {
        public required string Role { get; set; }
    }
}
