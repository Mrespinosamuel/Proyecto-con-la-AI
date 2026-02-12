========================================
GUÍA DE DIAGNÓSTICO - Instituto Hospitalario
========================================

Si estás viendo esta página es porque hay un problema con la carga de login.html.
Sigue estos pasos para diagnosticar el problema:

PASO 1: Abre el archivo de diagnóstico
═══════════════════════════════════════
1. Abre el archivo "diagnostico.html" en tu navegador
2. Este archivo verificará que todos los componentes funcionen correctamente
3. Toma nota de si hay algún "ERROR" o "WARNING"

PASO 2: Abre la Consola del Navegador
═════════════════════════════════════
1. En el navegador, presiona F12 o Ctrl+Shift+J (Windows) o Cmd+Option+J (Mac)
2. Haz clic en la pestaña "Console" (Consola)
3. Busca mensajes de error en ROJO
4. Copia exactamente qué error ves

PASO 3: Intenta acceder a login.html
════════════════════════════════════
1. Abre login.html directamente en el navegador
2. Si no ves nada, abre la consola (F12) y reporta qué error aparece
3. Si ves la página, intenta hacer login con:
   - Email: doctor@hospital.com
   - Contraseña: 123456

PASO 4: Reporta el problema
═══════════════════════════
Si ves errores, por favor reporta EXACTAMENTE:
- El URL/ruta que intentaste (ej: file:///C:/.../ o http://localhost/...)
- El mensaje de error exacto que ves en la consola
- Si ves la página de login o no ves nada
- Qué navegador usas (Chrome, Firefox, Edge, Safari)

ERRORES COMUNES Y SOLUCIONES
════════════════════════════

❌ "CORS error" o "Mixed Content"
✓ Solución: Usa un servidor local en lugar de abrir el archivo directamente
           Descarga servidor Python: python -m http.server 8000
           Luego abre: http://localhost:8000/

❌ "localStorage no está disponible"
✓ Solución: El navegador está en modo private/incógnito
           O necesitas usar un servidor local
           
❌ "document.getElementById is null"
✓ Solución: Falta cargar un archivo o los IDs están mal
           Verifica que los scripts se cargan en el orden correcto

❌ "Mensaje: Error de sintaxis en JavaScript"
✓ Solución: La consola te dirá la línea exacta del error
           Abre ese archivo y revisa esa línea

ARCHIVOS IMPORTANTES
═══════════════════
- login.html ............. Página de autenticación
- js/auth.js ............. Lógica de autenticación
- index.html ............. Aplicación principal
- js/app.js .............. Lógica de la aplicación
- diagnostico.html ....... Verificación automática (ABIERTO AHORA)

Si el diagnostico.html carga correctamente, significa que:
✓ Bootstrap funciona
✓ localStorage funciona
✓ auth.js carga correctamente
✓ Todos los IDs existen

En ese caso, el problema es algo específico de login.html.

========================================
Última opción: Borra caché y reinicia
========================================
1. Presiona Ctrl+Shift+Del (Windows) o Cmd+Shift+Del (Mac)
2. Selecciona "Borrar todo"
3. Cierra el navegador
4. Abre diagnóstico.html de nuevo

¿Todavía tienes problemas? Reporta exactamente qué ves en la consola (F12).
