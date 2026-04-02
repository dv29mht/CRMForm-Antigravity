$ErrorActionPreference = 'Stop'

New-Item -ItemType Directory -Force -Path "Backend"
Set-Location -Path "Backend"

dotnet new sln -n Crm
dotnet new classlib -n Crm.Domain -f net8.0
dotnet new classlib -n Crm.Application -f net8.0
dotnet new classlib -n Crm.Infrastructure -f net8.0
dotnet new webapi -n Crm.Api -f net8.0

dotnet sln add Crm.Domain/Crm.Domain.csproj
dotnet sln add Crm.Application/Crm.Application.csproj
dotnet sln add Crm.Infrastructure/Crm.Infrastructure.csproj
dotnet sln add Crm.Api/Crm.Api.csproj

dotnet add Crm.Application/Crm.Application.csproj reference Crm.Domain/Crm.Domain.csproj
dotnet add Crm.Infrastructure/Crm.Infrastructure.csproj reference Crm.Application/Crm.Application.csproj
dotnet add Crm.Api/Crm.Api.csproj reference Crm.Application/Crm.Application.csproj
dotnet add Crm.Api/Crm.Api.csproj reference Crm.Infrastructure/Crm.Infrastructure.csproj
