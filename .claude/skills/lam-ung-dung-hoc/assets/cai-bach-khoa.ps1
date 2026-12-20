# Bách khoa – tạo biểu tượng mở 7 ứng dụng học như phần mềm riêng (cửa sổ riêng, không thanh địa chỉ)
$ErrorActionPreference = 'Stop'
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
$base = 'https://tranthanhtung0112358-stack.github.io/bach-khoa/'
$apps = @(
  @{ ten = 'Bách khoa Lịch sử';   dir = 'lich-su';   icon = 'icon-192.png' },
  @{ ten = 'Bách khoa Địa lý';    dir = 'dia-ly';    icon = 'icon-192.png' },
  @{ ten = 'Bách khoa Thiên văn'; dir = 'thien-van'; icon = 'icon-192.png' },
  @{ ten = 'Bách khoa Kinh tế học'; dir = 'kinh-te'; icon = 'icon-192.png' },
  @{ ten = 'Sổ tay Y khoa';       dir = 'y-khoa';    icon = 'icon-192.png' },
  @{ ten = 'Học Khai Cuộc Cờ Vua'; dir = 'co-vua';   icon = 'icon-192-ma.png' },
  @{ ten = 'Hệ thống PAO';        dir = 'pao';       icon = 'icon-192.png' }
)
# Tìm trình duyệt: ưu tiên Edge (có sẵn trên Windows), sau đó Chrome
$cands = @(
  "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe",
  "$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe",
  "$env:ProgramFiles\Google\Chrome\Application\chrome.exe",
  "${env:ProgramFiles(x86)}\Google\Chrome\Application\chrome.exe",
  "$env:LOCALAPPDATA\Google\Chrome\Application\chrome.exe"
)
$browser = $cands | Where-Object { $_ -and (Test-Path $_) } | Select-Object -First 1
if (-not $browser) { Write-Host 'Không tìm thấy Microsoft Edge hoặc Google Chrome.' -ForegroundColor Red; exit 1 }
Write-Host "Dùng trình duyệt: $browser"
$store = Join-Path $env:LOCALAPPDATA 'BachKhoa'
New-Item -ItemType Directory -Force -Path $store | Out-Null
$desk = [Environment]::GetFolderPath('Desktop')
$start = Join-Path ([Environment]::GetFolderPath('Programs')) 'Bách khoa'
New-Item -ItemType Directory -Force -Path $start | Out-Null
$wsh = New-Object -ComObject WScript.Shell
foreach ($a in $apps) {
  $url = $base + $a.dir + '/'
  $png = Join-Path $store ($a.dir + '.png'); $ico = Join-Path $store ($a.dir + '.ico')
  try {
    Invoke-WebRequest -UseBasicParsing -Uri ($url + $a.icon) -OutFile $png
    # Tạo tệp .ico chứa ảnh PNG (Windows Vista trở lên đọc được)
    $b = [IO.File]::ReadAllBytes($png)
    $ms = New-Object IO.MemoryStream; $w = New-Object IO.BinaryWriter($ms)
    $w.Write([UInt16]0); $w.Write([UInt16]1); $w.Write([UInt16]1)
    $w.Write([Byte]0); $w.Write([Byte]0); $w.Write([Byte]0); $w.Write([Byte]0)
    $w.Write([UInt16]1); $w.Write([UInt16]32); $w.Write([UInt32]$b.Length); $w.Write([UInt32]22); $w.Write($b); $w.Flush()
    [IO.File]::WriteAllBytes($ico, $ms.ToArray())
  } catch { Write-Host "  (không tải được biểu tượng cho $($a.ten), vẫn tạo lối tắt)" }
  foreach ($folder in @($desk, $start)) {
    $lnk = $wsh.CreateShortcut((Join-Path $folder ($a.ten + '.lnk')))
    $lnk.TargetPath = $browser
    $lnk.Arguments = "--app=$url"
    $lnk.WorkingDirectory = Split-Path $browser
    if (Test-Path $ico) { $lnk.IconLocation = "$ico,0" }
    $lnk.Description = $a.ten
    $lnk.Save()
  }
  Write-Host ("Đã tạo: " + $a.ten) -ForegroundColor Green
}
Write-Host ''
Write-Host 'XONG! Có 7 biểu tượng mới trên màn hình Desktop và trong Start Menu (thư mục "Bách khoa").' -ForegroundColor Cyan
Write-Host 'Mở từng ứng dụng một lần khi có mạng để lưu về máy. Muốn ghim thanh tác vụ: mở ứng dụng, chuột phải biểu tượng dưới thanh tác vụ, chọn Ghim.'
