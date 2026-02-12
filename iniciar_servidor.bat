@echo off
REM Este archivo inicia un servidor local para la aplicación hospitalaria

echo.
echo ========================================
echo  Iniciando Servidor Local...
echo ========================================
echo.

REM Verifica si Python está instalado
python --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Python no está instalado o no está en PATH
    echo.
    echo Descarga Python desde: https://www.python.org/downloads/
    echo Asegúrate de marcar "Add Python to PATH" durante la instalación
    echo.
    pause
    exit /b 1
)

echo ✓ Python encontrado
echo.
echo Iniciando servidor en puerto 8000...
echo.
echo ═══════════════════════════════════════
echo  SERVIDOR LISTO - Accede en:
echo  http://localhost:8000
echo ═══════════════════════════════════════
echo.
echo Presiona Ctrl+C para detener el servidor
echo.

REM Inicia el servidor
python -m http.server 8000

pause
