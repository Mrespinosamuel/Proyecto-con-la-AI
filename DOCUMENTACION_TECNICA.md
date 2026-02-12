# Documentación Técnica - Sistema de Gestión Hospitalaria

## 📚 Índice
1. [Arquitectura](#arquitectura)
2. [Estructura de Archivos](#estructura-de-archivos)
3. [Modelos de Datos](#modelos-de-datos)
4. [APIs y Métodos](#apis-y-métodos)
5. [Flujo de Datos](#flujo-de-datos)
6. [localStorage](#localstorage)
7. [Validaciones](#validaciones)
8. [Guía de Extensión](#guía-de-extensión)

## Arquitectura

La aplicación sigue una arquitectura de tres capas:

```
┌─────────────────────────────────────────┐
│         PRESENTACIÓN (HTML/CSS)         │
│  ├── index.html (Interfaz Principal)   │
│  ├── admin.html (Panel de Admin)        │
│  └── css/styles.css (Estilos)          │
├─────────────────────────────────────────┤
│         LÓGICA (JavaScript)              │
│  ├── js/app.js (Aplicación Principal)   │
│  └── js/admin.js (Panel de Admin)       │
├─────────────────────────────────────────┤
│      PERSISTENCIA (localStorage)         │
│  ├── pacientes (Array JSON)             │
│  ├── doctores (Array JSON)              │
│  └── citas (Array JSON)                 │
└─────────────────────────────────────────┘
```

### Características de la Arquitectura

- **No dependencias externas de backend**: Todo funciona en el cliente
- **Datos locales**: Uso de localStorage para persistencia
- **Interfaz reactiva**: Las secciones se actualizan automáticamente
- **Sin base de datos**: Datos almacenados en JSON serializado

## Estructura de Archivos

```
AplicativoHospitalario/
├── index.html                    # Página principal de la aplicación
├── admin.html                    # Panel de administración
├── README.md                     # Documentación principal
├── GUIA_RAPIDA.md               # Guía para usuarios
├── DOCUMENTACION_TECNICA.md      # Este archivo
├── datos_ejemplo.json            # Datos de ejemplo en formato JSON
├── css/
│   └── styles.css               # Estilos personalizados
└── js/
    ├── app.js                   # Lógica principal de la aplicación
    └── admin.js                 # Lógica del panel de administración
```

## Modelos de Datos

### Paciente
```javascript
{
    id: number,                          // ID único (timestamp)
    nombre: string,                      // Nombre completo
    cedulla: string,                     // Número de cédula
    edad: number,                        // Edad en años
    genero: string,                      // "Masculino", "Femenino", "Otro"
    telefono: string,                    // Teléfono de contacto
    email: string,                       // Correo electrónico
    direccion: string,                   // Dirección del domicilio
    fechaRegistro: string (ISO 8601)    // Fecha de creación
}
```

### Doctor
```javascript
{
    id: number,                          // ID único (timestamp)
    nombre: string,                      // Nombre completo
    cedulla: string,                     // Número de cédula
    especialidad: string,                // Área de especialización
    licencia: string,                    // Número de licencia profesional
    telefono: string,                    // Teléfono de contacto
    email: string,                       // Correo electrónico
    horario: string,                     // Horario de atención
    fechaRegistro: string (ISO 8601)    // Fecha de creación
}
```

### Cita
```javascript
{
    id: number,                          // ID único (timestamp)
    pacienteId: number,                  // Referencia a paciente
    doctorId: number,                    // Referencia a doctor
    fecha: string (YYYY-MM-DD),          // Fecha de la cita
    hora: string (HH:MM),                // Hora de la cita
    motivo: string,                      // Motivo de la consulta
    estado: string,                      // "Programada", "Completada", "Cancelada"
    fechaRegistro: string (ISO 8601)    // Fecha de creación
}
```

## APIs y Métodos

### Clase HospitalDatabase

Clase principal para gestionar los datos en localStorage.

#### Métodos de Pacientes

```javascript
// Obtener todos los pacientes
getPacientes(): Array<Paciente>

// Obtener un paciente por ID
getPacienteId(id: number): Paciente | undefined

// Guardar o actualizar un paciente
savePaciente(paciente: Paciente): Paciente

// Eliminar un paciente y sus citas
deletePaciente(id: number): void
```

#### Métodos de Doctores

```javascript
// Obtener todos los doctores
getDoctores(): Array<Doctor>

// Obtener un doctor por ID
getDoctorId(id: number): Doctor | undefined

// Guardar o actualizar un doctor
saveDoctor(doctor: Doctor): Doctor

// Eliminar un doctor y sus citas
deleteDoctor(id: number): void
```

#### Métodos de Citas

```javascript
// Obtener todas las citas
getCitas(): Array<Cita>

// Obtener una cita por ID
getCitaId(id: number): Cita | undefined

// Guardar o actualizar una cita
saveCita(cita: Cita): Cita

// Eliminar una cita
deleteCita(id: number): void

// Eliminar todas las citas de un paciente
deleteCitasByPaciente(pacienteId: number): void

// Eliminar todas las citas de un doctor
deleteCitasByDoctor(doctorId: number): void
```

### Funciones Principales (app.js)

```javascript
// Gestión de Pacientes
cargarPacientes(): void             // Renderiza la lista de pacientes
editarPaciente(id: number): void    // Carga un paciente en el formulario
confirmarEliminarPaciente(id: number): void  // Muestra modal de confirmación

// Gestión de Doctores
cargarDoctores(): void              // Renderiza la lista de doctores
editarDoctor(id: number): void      // Carga un doctor en el formulario
confirmarEliminarDoctor(id: number): void   // Muestra modal de confirmación

// Gestión de Citas
cargarCitas(): void                 // Renderiza la lista de citas
cargarOpcionesPacientes(): void     // Llena el dropdown de pacientes
cargarOpcionesDoctores(): void      // Llena el dropdown de doctores
editarCita(id: number): void        // Carga una cita en el formulario
confirmarEliminarCita(id: number): void    // Muestra modal de confirmación

// Utilidades
mostrarAlerta(mensaje: string, tipo: string): void
mostrarSeccion(seccion: string): void
```

## Flujo de Datos

### Creación de un Paciente

```
Usuario llena formulario
         ↓
Evento submit capturado
         ↓
Validación HTML5
         ↓
Objeto Paciente creado
         ↓
db.savePaciente() ejecutado
         ↓
localStorage.setItem() actualizado
         ↓
cargarPacientes() actualiza tabla
         ↓
mostrarAlerta() muestra confirmación
         ↓
Formulario limpiado y reseteado
```

### Eliminación de un Paciente

```
Usuario hace click en botón eliminar
         ↓
confirmarEliminarPaciente() ejecutado
         ↓
Modal de confirmación mostrado
         ↓
Usuario confirma eliminación
         ↓
db.deletePaciente() ejecutado
         ↓
localStorage actualizado
         ↓
Citas asociadas eliminadas automáticamente
         ↓
cargarPacientes() y cargarCitas() actualizadas
```

## localStorage

### Estructura

```javascript
localStorage = {
    pacientes: "[{...}, {...}]",     // Array JSON de pacientes
    doctores: "[{...}, {...}]",      // Array JSON de doctores
    citas: "[{...}, {...}]"          // Array JSON de citas
}
```

### Métodos de Acceso

```javascript
// Obtener datos
let pacientes = JSON.parse(localStorage.getItem('pacientes') || '[]');

// Guardar datos
localStorage.setItem('pacientes', JSON.stringify(pacientes));

// Limpiar todo
localStorage.clear();
```

### Límites de localStorage

- **Capacidad**: ~5-10 MB por dominio
- **Duración**: Permanente hasta que se limpie manualmente
- **Acceso**: Solo desde JavaScript del mismo dominio

## Validaciones

### Validaciones en HTML

```html
<input type="email" required>        <!-- Valida formato de email -->
<input type="number" required>       <!-- Solo números -->
<input type="tel" required>          <!-- Teléfono -->
<input type="date" min="{{ hoy }}">  <!-- No permite fechas pasadas -->
<select required>                    <!-- Campo obligatorio -->
<textarea required> </textarea>      <!-- Campo obligatorio -->
```

### Validaciones en JavaScript

```javascript
// Validación de fecha no pasada
const fechaCita = new Date(document.getElementById('fechaCita').value);
const hoy = new Date();
if (fechaCita < hoy) {
    mostrarAlerta('La fecha no puede ser en el pasado', 'danger');
    return;
}

// Validación de selección de dropdown
if (!pacienteId || !doctorId) {
    mostrarAlerta('Por favor, seleccione un paciente y un doctor', 'danger');
    return;
}

// Validación de estructura JSON en importación
if (!datos.pacientes || !datos.doctores || !datos.citas) {
    throw new Error('Estructura JSON inválida');
}
```

## Guía de Extensión

### Agregar un nuevo campo a Paciente

1. **Modificar el HTML** (index.html):
```html
<div class="mb-3">
    <label for="nuevoCampo" class="form-label">Nueva Propiedad</label>
    <input type="text" class="form-control" id="nuevoCampo" required>
</div>
```

2. **Actualizar el formulario submit** (app.js):
```javascript
const paciente = {
    // ... campos existentes
    nuevoCampo: document.getElementById('nuevoCampo').value
};
```

3. **Actualizar la función de edición** (app.js):
```javascript
function editarPaciente(id) {
    const paciente = db.getPacienteId(id);
    if (paciente) {
        // ... campos existentes
        document.getElementById('nuevoCampo').value = paciente.nuevoCampo;
    }
}
```

4. **Actualizar la tabla de visualización** (app.js):
```javascript
row.innerHTML = `
    <td><strong>${paciente.nombre}</strong></td>
    <td>${paciente.nuevoCampo}</td>
    <!-- ... más campos -->
`;
```

### Agregar una nueva especialidad de Doctor

Simplemente agregar un `<option>` en el select de especialidades:

```html
<select id="especialidadDoctor" required>
    <!-- ... opciones existentes -->
    <option value="Nueva Especialidad">Nueva Especialidad</option>
</select>
```

### Agregar un nuevo estado de Cita

1. Agregar opción en HTML:
```html
<select id="estadoCita" required>
    <option value="Nuevo Estado">Nuevo Estado</option>
</select>
```

2. Agregar estilos en CSS:
```css
.estado-nuevo-estado {
    background-color: #color;
    color: #textcolor;
    padding: 5px 10px;
    border-radius: 4px;
    font-weight: 500;
}
```

### Agregar Búsqueda/Filtrado

```javascript
function buscarPacientes(termino) {
    const pacientes = db.getPacientes();
    return pacientes.filter(p => 
        p.nombre.toLowerCase().includes(termino.toLowerCase()) ||
        p.cedulla.includes(termino) ||
        p.email.toLowerCase().includes(termino.toLowerCase())
    );
}

// Luego renderizar solo los resultados en la tabla
```

## Eventos del Navegador

```javascript
// Cuando se cargan todos los recursos
document.addEventListener('DOMContentLoaded', function() {
    cargarPacientes();
    cargarDoctores();
    cargarCitas();
    cargarOpcionesPacientes();
    cargarOpcionesDoctores();
});

// Cuando se envía un formulario
document.getElementById('formPaciente').addEventListener('submit', function(e) {
    e.preventDefault();
    // lógica
});

// Cuando se hace clic en navegación
document.getElementById('navPacientes').addEventListener('click', function(e) {
    e.preventDefault();
    mostrarSeccion('pacientes');
});
```

## Performance y Optimización

### Consideraciones Actuales

- **localStorage**: Adecuado para aplicaciones pequeño-medianas (<1000 registros)
- **Rendering**: Se recarga toda la tabla en cada cambio
- **Búsqueda**: O(n) - lineal

### Mejoras Futuras

- Implementar IndexedDB para mejor rendimiento con datos grandes
- Agregar índices de búsqueda
- Implementar paginación en tablas
- Optimizar renderizado con virtual scrolling
- Caché de búsquedas frecuentes

## Compatibilidad

- **Navegadores**: Chrome, Firefox, Safari, Edge (versiones modernas)
- **HTML5**: Requerido
- **CSS3**: Requerido (Flexbox, Grid)
- **ES6 JavaScript**: Requerido

## Seguridad

### Consideraciones Actuales

- **localStorage**: Los datos están accesibles a cualquier script en el mismo origen
- **No hay autenticación**: Cualquiera con acceso al navegador puede ver los datos
- **No hay validación de servidor**: Todas las validaciones son en cliente

### Recomendaciones de Seguridad

Para implementar en producción:
1. Agregar autenticación de usuario
2. Implementar backend con base de datos
3. Encriptar datos sensibles
4. Agregar autorización basada en roles
5. Implementar auditoría de cambios

## Debugging

### Ver datos en consola

```javascript
// En la consola del navegador (F12)
console.log(JSON.parse(localStorage.getItem('pacientes')));
console.log(JSON.parse(localStorage.getItem('doctores')));
console.log(JSON.parse(localStorage.getItem('citas')));
```

### Limpiar datos

```javascript
// En la consola del navegador
localStorage.clear();
location.reload();
```

### Ver storage del navegador

- Chrome/Edge: DevTools → Application → Local Storage
- Firefox: Inspector → Storage → Local Storage
- Safari: Develop → Show Web Inspector → Storage

---

**Última actualización**: Febrero 2026  
**Versión**: 1.0
