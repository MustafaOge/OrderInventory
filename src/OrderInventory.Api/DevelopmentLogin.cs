using System.Security.Cryptography;
using System.Text;
using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.IdentityModel.JsonWebTokens;
using Microsoft.IdentityModel.Tokens;

internal record LoginRequest(string Email, string Password);
internal record LoginResponse(string AccessToken);

internal static class DevelopmentLogin
{
    private const string Issuer = "OrderInventory.Development";
    private const string Audience = "OrderInventory.Api";

    // Anahtar yoksa ya da bozuksa null döner; o durumda hiçbir token kabul edilmez.
    public static SymmetricSecurityKey? GetSigningKey(IConfiguration configuration)
    {
        var key = new byte[32];

        return Convert.TryFromBase64String(configuration["DevelopmentLogin:SigningKey"] ?? "", key, out var size) &&
            size == key.Length
                ? new SymmetricSecurityKey(key)
                : null;
    }

    public static TokenValidationParameters GetValidationParameters(SecurityKey? signingKey) => new()
    {
        ValidIssuer = Issuer,
        ValidAudience = Audience,
        IssuerSigningKey = signingKey
    };

    public static Results<Ok<LoginResponse>, UnauthorizedHttpResult, ProblemHttpResult> Login(
        LoginRequest request, IConfiguration configuration, HttpResponse response)
    {
        var settings = configuration.GetSection("DevelopmentLogin");
        var email = settings["Email"];
        var password = settings["Password"];
        var signingKey = GetSigningKey(configuration);

        if (string.IsNullOrWhiteSpace(email) || string.IsNullOrWhiteSpace(password) ||
            signingKey is null)
        {
            return TypedResults.Problem(statusCode: StatusCodes.Status503ServiceUnavailable,
                title: "Development login is not configured.");
        }

        if (!email.Equals(request.Email, StringComparison.OrdinalIgnoreCase) ||
            string.IsNullOrEmpty(request.Password) ||
            !CryptographicOperations.FixedTimeEquals(
                Encoding.UTF8.GetBytes(password), Encoding.UTF8.GetBytes(request.Password)))
        {
            return TypedResults.Unauthorized();
        }

        var token = new JsonWebTokenHandler().CreateToken(new SecurityTokenDescriptor
        {
            Issuer = Issuer,
            Audience = Audience,
            Claims = new Dictionary<string, object> { [JwtRegisteredClaimNames.Sub] = "dev-user" },
            Expires = DateTime.UtcNow.AddMinutes(15),
            SigningCredentials = new SigningCredentials(signingKey, SecurityAlgorithms.HmacSha256)
        });

        response.Headers.CacheControl = "no-store";
        return TypedResults.Ok(new LoginResponse(token));
    }
}
