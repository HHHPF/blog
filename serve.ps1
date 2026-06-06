# 简单的 HTTP 静态文件服务器
# 在终端中运行：powershell -ExecutionPolicy Bypass -File serve.ps1

$port = 8080
$root = Split-Path -Parent $MyInvocation.MyCommand.Path

$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:$port/")
$listener.Start()

Write-Host "=========================================" -ForegroundColor Cyan
Write-Host "  博客服务器已启动！" -ForegroundColor Green
Write-Host "  请在浏览器中打开：http://localhost:$port" -ForegroundColor Yellow
Write-Host "  按 Ctrl+C 停止服务器" -ForegroundColor Gray
Write-Host "=========================================" -ForegroundColor Cyan

$mimeTypes = @{
  ".html" = "text/html; charset=utf-8"
  ".css"  = "text/css; charset=utf-8"
  ".js"   = "application/javascript; charset=utf-8"
  ".json" = "application/json; charset=utf-8"
  ".md"   = "text/markdown; charset=utf-8"
  ".png"  = "image/png"
  ".jpg"  = "image/jpeg"
  ".svg"  = "image/svg+xml"
  ".ico"  = "image/x-icon"
}

while ($listener.IsListening) {
  try {
    $context = $listener.GetContext()
    $request = $context.Request
    $response = $context.Response

    $rawPath = $request.Url.LocalPath
    if ($rawPath -eq "/") { $rawPath = "/index.html" }

    $relativePath = $rawPath.TrimStart('/').Replace('/', '\')
    $filePath = Join-Path $root $relativePath

    if (Test-Path $filePath -PathType Leaf) {
      $ext = [System.IO.Path]::GetExtension($filePath).ToLower()
      $contentType = "application/octet-stream"
      if ($mimeTypes.ContainsKey($ext)) {
        $contentType = $mimeTypes[$ext]
      }

      $response.StatusCode = 200
      $response.ContentType = $contentType
      $bytes = [System.IO.File]::ReadAllBytes($filePath)
      $response.OutputStream.Write($bytes, 0, $bytes.Length)
    }
    else {
      $response.StatusCode = 404
      $msg = "<h1>404 - Not Found</h1>"
      $bytes = [System.Text.Encoding]::UTF8.GetBytes($msg)
      $response.OutputStream.Write($bytes, 0, $bytes.Length)
    }

    $response.Close()
  }
  catch {
    # 忽略连接中断
  }
}

$listener.Stop()
