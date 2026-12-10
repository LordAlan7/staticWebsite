<#
.SYNOPSIS
  Crea el sitio de un cliente nuevo a partir de la plantilla.

.DESCRIPTION
  Copia la carpeta plantilla/ a una carpeta nueva (fuera de este repositorio),
  usa el preset del giro elegido como config.js, quita el modo demo
  y llena el título y la descripción para la vista previa en WhatsApp y Facebook.

.EXAMPLE
  .\scripts\nuevo-cliente.ps1 -Carpeta dental-lopez -Giro dental `
      -Titulo "Dental López — Dentista en Durango" `
      -Descripcion "Limpiezas, resinas y ortodoncia en Durango. Agenda por WhatsApp."
#>
param(
  [Parameter(Mandatory = $true)]
  [ValidatePattern('^[a-z0-9-]+$')]
  [string]$Carpeta,                 # Nombre de la carpeta: minúsculas, números y guiones

  [ValidateSet('generico', 'dental', 'clinica', 'inmobiliaria')]
  [string]$Giro = 'generico',

  [string]$Titulo = '',             # Título de la pestaña y de la vista previa al compartir
  [string]$Descripcion = '',        # Descripción para Google y la vista previa al compartir
  [string]$Destino = ''             # Carpeta padre. Por defecto: ..\clientes junto a este repositorio
)

$ErrorActionPreference = 'Stop'
$repo = Split-Path $PSScriptRoot -Parent
$plantilla = Join-Path $repo 'plantilla'
if (-not $Destino) { $Destino = Join-Path (Split-Path $repo -Parent) 'clientes' }
$sitio = Join-Path $Destino $Carpeta

if (Test-Path $sitio) { throw "Ya existe la carpeta $sitio. Elige otro nombre." }

# 1. Copiar la plantilla, sin los presets
New-Item -ItemType Directory -Force $sitio | Out-Null
Get-ChildItem $plantilla | Where-Object { $_.Name -ne 'presets' } |
  Copy-Item -Destination $sitio -Recurse

$utf8 = New-Object System.Text.UTF8Encoding($false)
function Read-Utf8($path) { [IO.File]::ReadAllText($path, $utf8) }
function Write-Utf8($path, $text) { [IO.File]::WriteAllText($path, $text, $utf8) }
function Escape-Attr($s) { $s.Replace('&', '&amp;').Replace('"', '&quot;').Replace('<', '&lt;') }

# 2. Configuración del giro, sin modo demo
$config = Join-Path $sitio 'config.js'
if ($Giro -ne 'generico') { Copy-Item (Join-Path $plantilla "presets\$Giro.js") $config -Force }
$texto = Read-Utf8 $config
$texto = [regex]::Replace($texto, '(?m)^(\s*)demo:.*$', '$1demo: false,')
Write-Utf8 $config $texto

# 3. index.html: quitar el cargador de demos y llenar título y descripción
$index = Join-Path $sitio 'index.html'
$html = Read-Utf8 $index
$html = [regex]::Replace($html, '(?s)\s*<!-- demo:start.*?<!-- demo:end -->', '')
if ($Titulo) {
  $t = Escape-Attr $Titulo
  $html = [regex]::Replace($html, '(<title data-campo="titulo">)[^<]*', "`${1}$t")
  $html = [regex]::Replace($html, '(data-campo="titulo" content=")[^"]*', "`${1}$t")
}
if ($Descripcion) {
  $d = Escape-Attr $Descripcion
  $html = [regex]::Replace($html, '(data-campo="descripcion" content=")[^"]*', "`${1}$d")
}
Write-Utf8 $index $html

Write-Host ""
Write-Host "Sitio creado en: $sitio" -ForegroundColor Green
Write-Host ""
Write-Host "Siguientes pasos:"
Write-Host "  1. Edita config.js: nombre, WhatsApp, teléfono, dirección, servicios y colores."
Write-Host "     OJO: el WhatsApp y el teléfono traen el número de HOWL; cámbialos por los del cliente." -ForegroundColor Yellow
if (-not $Titulo) { Write-Host "  2. En index.html, cambia el título y la descripción (líneas con data-campo)." }
Write-Host "  3. Pon el logo y las fotos en assets/ y sus rutas en config.js."
Write-Host "  4. Pruébalo:  cd `"$sitio`"; python -m http.server 8000"
Write-Host "  5. Publícalo: git init, súbelo a un repositorio nuevo y actívalo en GitHub Pages o Netlify."
