# Espera o coletor do plano 2 terminar; se a cadeia iniciar o plano 3 completo (lento, so Commons a mais),
# interrompe esse processo (so ele, pelo PID) e roda o plano 5 no lugar.
$dl = 'C:\Users\6134031\Jogos\vaelmor_cc0_dl'
while ($true) {
    $p3 = Get-CimInstance Win32_Process | Where-Object { $_.CommandLine -like '*colher.py plano_p3*' -and $_.CommandLine -notlike '*sem-commons*' }
    if ($p3) {
        foreach ($p in $p3) { Stop-Process -Id $p.ProcessId -Force }
        break
    }
    $p2 = Get-CimInstance Win32_Process | Where-Object { $_.CommandLine -like '*colher.py plano_p2*' }
    if (-not $p2 -and (Test-Path "$dl\log_p3.txt")) { break }
    Start-Sleep -Seconds 5
}
Set-Location 'C:\Users\6134031\Jogos\vaelmor\tools\cc0'
& py -3 -I -u colher.py plano_p5 *> "$dl\log_p5.txt"
'fim'
