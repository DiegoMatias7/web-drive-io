$ErrorActionPreference = 'Stop'

$possibleRoots = @(
    'C:\Program Files\Eclipse Adoptium',
    'C:\Program Files\Java'
)

$jdkDir = $null
foreach ($root in $possibleRoots) {
    if (Test-Path $root) {
        $candidate = Get-ChildItem $root -Directory |
            Where-Object { $_.Name -match '^jdk-' } |
            Sort-Object Name -Descending |
            Select-Object -First 1

        if ($candidate) {
            $jdkDir = $candidate.FullName
            break
        }
    }
}

if (-not $jdkDir) {
    throw "JDK nao encontrado. Instale o JDK (17+) e tente novamente."
}

$env:JAVA_HOME = $jdkDir
if ($env:Path -notlike "*$jdkDir\bin*") {
    $env:Path = "$jdkDir\bin;$env:Path"
}

Write-Host "JAVA_HOME=$env:JAVA_HOME"
java -version

allure serve reports/allure-results
