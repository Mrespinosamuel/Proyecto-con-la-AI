# Guía Rápida de Uso - Sistema de Gestión Hospitalaria

## 🚀 Inicio Rápido

### Paso 1: Abrir la Aplicación
1. Abre el archivo `index.html` con tu navegador favorito
2. Verás la interfaz principal con tres secciones en el menú

### Paso 2: Agregar Datos de Prueba (Opcional)

Para probar rápidamente la aplicación, sigue estos pasos:

#### Agregar Pacientes:
1. Haz clic en "Pacientes" en el menú
2. Completa el formulario con los siguientes datos de ejemplo:
   - **Nombre**: Juan Carlos López
   - **Cédula**: 1234567890
   - **Edad**: 35
   - **Género**: Masculino
   - **Teléfono**: 3015551234
   - **Email**: juan@email.com
   - **Dirección**: Calle 5 #123
3. Haz clic en "Guardar Paciente"
4. Repite el proceso con más pacientes

#### Agregar Doctores:
1. Haz clic en "Doctores" en el menú
2. Completa el formulario:
   - **Nombre**: Dra. María García
   - **Cédula**: 9876543210
   - **Especialidad**: Cardiología
   - **Licencia**: MED-2024-001
   - **Teléfono**: 3005552345
   - **Email**: maria@hospital.com
   - **Horario**: Lunes a Viernes 8:00-16:00
3. Haz clic en "Guardar Doctor"
4. Agrega más doctores con diferentes especialidades

#### Agendar Citas:
1. Haz clic en "Citas" en el menú
2. Completa el formulario:
   - **Paciente**: Selecciona del dropdown
   - **Doctor**: Selecciona del dropdown
   - **Fecha**: Selecciona una fecha futura
   - **Hora**: Selecciona una hora (ej: 10:30)
   - **Motivo**: Describe el motivo de la consulta
   - **Estado**: Programada
3. Haz clic en "Guardar Cita"

## 📋 Operaciones Comunes

### Editar un Registro
1. Localiza el registro en la lista
2. Haz clic en el botón ✏️ (editar)
3. Modifica los datos en el formulario superior izquierdo
4. Haz clic en "Guardar"

### Eliminar un Registro
1. Localiza el registro en la lista
2. Haz clic en el botón 🗑️ (eliminar)
3. Confirma la eliminación en el modal
4. El registro será eliminado permanentemente

### Búsqueda o Filtrado
**Nota**: La aplicación actualmente muestra todos los registros. Puedes usar Ctrl+F en tu navegador para buscar en la lista.

## ⚙️ Configuración del Navegador

### Habilitar localStorage
localStorage está habilitado por defecto en todos los navegadores modernos. Si experimentas problemas:

1. **Chrome/Edge**: Comprueba que no estés en modo incógnito
2. **Firefox**: Verifica que el almacenamiento del sitio esté habilitado
3. **Safari**: Ve a Preferencias → Privacidad → Mantenimiento del sitio web

## 🐛 Solución de Problemas

### Los datos no se guardan
- Verifica que localStorage esté habilitado
- Comprueba que no estés en modo incógnito/privado
- Intenta recargar la página (F5)
- Si el problema persiste, abre la consola (F12) para ver errores

### Los datos no aparecen después de recargar
- Verifica que localStorage esté habilitado
- Intenta borrar el caché del navegador
- Abre las Herramientas del Desarrollador (F12) → Pestaña "Storage" o "Application" para verificar los datos en localStorage

### Problema con fechas pasadas en citas
- La aplicación no permite agendar citas con fechas anteriores a hoy
- Selecciona una fecha en el futuro

## 💡 Consejos de Uso

### Para Trabajar Eficientemente:
1. Registra primero todos los pacientes y doctores
2. Luego agenda las citas según sea necesario
3. Usa estados de cita para organizar:
   - **Programada**: Citas futuras
   - **Completada**: Citas ya realizadas
   - **Cancelada**: Citas que no se realizarán

### Datos en localStorage:
Los datos se guardan automáticamente en tres variables:
- `pacientes`: Array de pacientes registrados
- `doctores`: Array de doctores registrados
- `citas`: Array de citas agendadas

Para ver los datos en localhost, abre la consola (F12) y escribe:
```javascript
console.log(JSON.parse(localStorage.getItem('pacientes')));
console.log(JSON.parse(localStorage.getItem('doctores')));
console.log(JSON.parse(localStorage.getItem('citas')));
```

## 🔄 Respaldar y Restaurar Datos

### Respaldar:
1. Abre la consola del navegador (F12)
2. Copia el siguiente comando:
```javascript
let backup = {
    pacientes: localStorage.getItem('pacientes'),
    doctores: localStorage.getItem('doctores'),
    citas: localStorage.getItem('citas')
};
console.log(JSON.stringify(backup));
```
3. Guarda el resultado en un archivo de texto

### Restaurar:
1. Abre la consola del navegador
2. Ejecuta:
```javascript
let backup = {/* pega aquí los datos respaldados */};
localStorage.setItem('pacientes', backup.pacientes);
localStorage.setItem('doctores', backup.doctores);
localStorage.setItem('citas', backup.citas);
location.reload();
```

## 📞 Campos Requeridos por Sección

### Paciente
- Nombre Completo *
- Cédula/ID *
- Edad *
- Género *
- Teléfono *
- Email *
- Dirección *

### Doctor
- Nombre Completo *
- Cédula/ID *
- Especialidad *
- Número de Licencia *
- Teléfono *
- Email *
- Horario de Atención *

### Cita
- Paciente *
- Doctor *
- Fecha *
- Hora *
- Motivo de la Cita *
- Estado *

*Campos obligatorios

---

¿Preguntas o sugerencias? ¡Consulta el archivo README.md para más información!
