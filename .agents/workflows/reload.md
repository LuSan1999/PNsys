---
description: 重置服务器
---

// turbo-all

1. 检查端口 3000 是否被占用，如果占用则终止占用进程：
```powershell
$proc = Get-NetTCPConnection -LocalPort 3000 -ErrorAction SilentlyContinue | Select-Object -ExpandProperty OwningProcess -Unique; if ($proc) { Stop-Process -Id $proc -Force }
```

2. 在项目目录启动 Flask 后端服务器：
```powershell
python d:\PNSYS\server.py
```

3. 用浏览器打开首页：
```powershell
Start-Process "http://localhost:3000/"
```