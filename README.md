# Sistema de Gestión Hospitalaria

Una aplicación web moderna para la gestión integral de pacientes, doctores y citas médicas en una institución hospitalaria, con sistema de autenticación basado en roles.

## 🚀 Características

### Autenticación y Autorización
- ✅ Sistema de login/registro de usuarios
- ✅ Dos tipos de usuarios: Doctores y Pacientes
- ✅ Control de permisos basado en roles
- ✅ Sesiones seguras en el navegador

### Gestión de Pacientes (Solo Doctores)
- ✅ Agregar nuevos pacientes con datos personales completos
- ✅ Editar información de pacientes existentes
- ✅ Eliminar pacientes (con eliminación automática de citas asociadas)
- ✅ Visualizar lista de pacientes registrados
- ✅ Campos: Nombre, Cédula, Edad, Género, Teléfono, Email, Dirección

### Gestión de Doctores (Solo Doctores)
- ✅ Agregar nuevos doctores con especialidades
- ✅ Editar información de doctores
- ✅ Eliminar doctores (con eliminación automática de citas asociadas)
- ✅ Visualizar lista de doctores disponibles
- ✅ Campos: Nombre, Cédula, Especialidad, Licencia, Teléfono, Email, Horario

### Gestión de Citas
- ✅ Doctores: Agendar citas para cualquier paciente
- ✅ Pacientes: Solo pueden agendar citas para sí mismos
- ✅ Validación de fechas (no permite fechas pasadas)
- ✅ Estados de cita: Programada, Completada, Cancelada
- ✅ Editar y eliminar citas existentes
- ✅ Visualizar todas las citas agendadas

### Persistencia de Datos
- ✅ Uso de **localStorage** para almacenamiento en el navegador
- ✅ Los datos persisten incluso después de cerrar el navegador
- ✅ Sincronización automática entre todas las secciones

## 📋 Requisitos

- Navegador web moderno (Chrome, Firefox, Safari, Edge)
- No requiere instalación de dependencias adicionales
- Acceso a Internet para cargar Bootstrap desde CDN

## 🛠️ Instalación

1. Descarga o clona el repositorio
2. Asegúrate de tener los siguientes archivos:
   ```
   /AplicativoHospitalario
   ├── login.html          ← Comienza aquí
   ├── index.html
   ├── admin.html
   ├── css/
   │   └── styles.css
   └── js/
       ├── auth.js
       ├── app.js
       └── admin.js
   ```

3. Abre `login.html` en tu navegador web preferido

## 💻 Uso

### Acceso Inicial

1. Abre `login.html`
2. Usa las credenciales de demostración o crea una cuenta:
   - **Email**: `doctor@hospital.com`
   - **Contraseña**: `123456`

### Registrar Nueva Cuenta

1. En login.html, haz clic en "Crear Cuenta"
2. Selecciona tu tipo: Doctor o Paciente
3. Completa el formulario
4. Haz clic en "Crear Cuenta"

### Como Doctor

1. **Gestionar Pacientes**:
   - Ve a la sección "Pacientes"
   - Agrega pacientes con todos sus datos
   - Edita o elimina registros según sea necesario

2. **Gestionar Doctores**:
   - Ve a la sección "Doctores"
   - Registra doctores con especialidades
   - Completa todos los campos requeridos

3. **Agendar Citas**:
   - Ve a la sección "Citas"
   - Selecciona un paciente y un doctor
   - Elige fecha, hora y motivo
   - Guarda la cita

4. **Acceso Administrativo**:
   - Ve a admin.html
   - Importa/Exporta datos en JSON
   - Ver estadísticas

### Como Paciente

1. **Agendar Cita**:
   - Inicia sesión como paciente
   - Solo tendrás acceso a la sección de citas
   - Selecciona un doctor disponible
   - Elige fecha, hora y motivo
   - Haz clic en "Guardar Cita"

2. **Eso es todo**:
   - Los pacientes solo pueden agendar citas
   - Los datos del paciente se rellenan automáticamente

## 🎨 Diseño y Estilo

- **Framework CSS**: Bootstrap 5.3
- **Iconos**: Bootstrap Icons
- **Colores**:
  - Azul Primario: Pacientes
  - Verde: Doctores
  - Cyan: Citas
- **Diseño Responsivo**: Compatible con dispositivos móviles y de escritorio

## 📦 Estructura de Datos

### Usuario
```javascript
{
    id: number,
    nombre: string,
    email: string,        // Único
    password: string,
    rol: "doctor" | "paciente",
    activo: boolean,
    fechaRegistro: string (ISO)
}
```

### Paciente
```javascript
{
    id: number,
    nombre: string,
    cedulla: string,
    edad: number,
    genero: string,
    telefono: string,
    email: string,
    direccion: string,
    fechaRegistro: string (ISO)
}
```

### Doctor
```javascript
{
    id: number,
    nombre: string,
    cedulla: string,
    especialidad: string,
    licencia: string,
    telefono: string,
    email: string,
    horario: string,
    fechaRegistro: string (ISO)
}
```

### Cita
```javascript
{
    id: number,
    pacienteId: number,
    doctorId: number,
    fecha: string (YYYY-MM-DD),
    hora: string (HH:MM),
    motivo: string,
    estado: string ("Programada", "Completada", "Cancelada"),
    fechaRegistro: string (ISO)
}
```

## 🔐 Autenticación

El sistema utiliza un AuthManager para manejar:
- Registro de nuevos usuarios
- Login y logout
- Gestión de sesiones
- Control de permisos

### Métodos Principales

```javascript
auth.registrar(nombre, email, password, rol)
auth.login(email, password)
auth.logout()
auth.isAuthenticated()
auth.isDoctor()
auth.isPaciente()
```

## 📚 Documentación Adicional

- **AUTENTICACION.md**: Guía completa del sistema de autenticación
- **GUIA_RAPIDA.md**: Pasos para usuarios nuevos
- **DOCUMENTACION_TECNICA.md**: Datos técnicos para desarrolladores
- **INSTALACION.txt**: Instrucciones de inicio

## ✨ Características Principales

✓ Sistema de autenticación seguro
✓ Control de acceso basado en roles
✓ Interfaz intuitiva y moderna
✓ Datos persistentes en localStorage
✓ Importar/Exportar información
✓ Responsivo en todos los dispositivos
✓ Sin dependencias de backend
✓ Código limpio y bien documentado

## 🌐 Navegadores Soportados

- Google Chrome (versión 90+)
- Mozilla Firefox (versión 88+)
- Safari (versión 14+)
- Microsoft Edge (versión 90+)
- Opera (versión 76+)

## 🐛 Solución de Problemas

**P: No puedo iniciar sesión**
R: Verifica que el email y contraseña sean correctos. El email debe coincidir exactamente con el registro.

**P: No veo todas las secciones siendo paciente**
R: Esto es correcto. Los pacientes solo ven la sección de citas.

**P: Quiero acceder al panel administrativo**
R: Solo los doctores pueden acceder a admin.html. Inicia sesión como doctor.

**P: Los datos se perdieron**
R: Verifica que localStorage esté habilitado en tu navegador y no estés en modo incógnito.

## 📝 Notas

- Los datos se guardan automáticamente en localStorage
- Para usar en producción, implementar un servidor backend
- Las contraseñas deberían estar encriptadas
- Considerar agregar autenticación de dos factores

## 👨‍💻 Tecnologías Utilizadas

- **HTML5**: Estructura semántica
- **CSS3**: Estilos modernos y responsive
- **JavaScript Vanilla**: Lógica de aplicación (sin dependencias)
- **Bootstrap 5.3**: Framework CSS
- **Bootstrap Icons**: Conjunto de iconos
- **localStorage API**: Almacenamiento en navegador

## 📄 Licencia

Este proyecto está disponible para uso educativo y comercial.

---

**Versión**: 2.0 (Con autenticación)  
**Última actualización**: Febrero 2026  
**Estado**: Completado y funcional


## 📋 Requisitos

- Navegador web moderno (Chrome, Firefox, Safari, Edge)
- No requiere instalación de dependencias adicionales
- Acceso a Internet para cargar Bootstrap desde CDN

## 🛠️ Instalación

1. Descarga o clona el repositorio
2. Asegúrate de tener los siguientes archivos:
   ```
   /AplicativoHospitalario
   ├── index.html
   ├── css/
   │   └── styles.css
   └── js/
       └── app.js
   ```

3. Abre `index.html` en tu navegador web preferido

## 💻 Uso

### Agregar un Paciente
1. Ve a la sección "Pacientes" en el menú superior
2. Completa el formulario con los datos del paciente
3. Haz clic en "Guardar Paciente"
4. El paciente aparecerá en la lista

### Agregar un Doctor
1. Ve a la sección "Doctores"
2. Selecciona la especialidad del doctor
3. Completa todos los campos requeridos
4. Haz clic en "Guardar Doctor"
5. El doctor aparecerá en la lista

### Agendar una Cita
1. Ve a la sección "Citas"
2. Selecciona un paciente de la lista desplegable
3. Selecciona un doctor disponible
4. Ingresa la fecha y hora de la cita
5. Escribe el motivo de la consulta
6. Selecciona el estado inicial (generalmente "Programada")
7. Haz clic en "Guardar Cita"

### Editar un Registro
1. Haz clic en el botón de lápiz ✏️ en la fila del registro
2. Modifica los datos en el formulario
3. Haz clic en "Guardar" para actualizar

### Eliminar un Registro
1. Haz clic en el botón de papelera 🗑️ en la fila del registro
2. Confirma la eliminación en el modal
3. El registro será eliminado permanentemente

## 🎨 Diseño y Estilo

- **Framework CSS**: Bootstrap 5.3
- **Iconos**: Bootstrap Icons
- **Colores**:
  - Azul Primario: Pacientes
  - Verde: Doctores
  - Cyan: Citas
- **Diseño Responsivo**: Compatible con dispositivos móviles y de escritorio

## 📦 Estructura de Datos

### Paciente
```javascript
{
    id: number,
    nombre: string,
    cedulla: string,
    edad: number,
    genero: string,
    telefono: string,
    email: string,
    direccion: string,
    fechaRegistro: string (ISO)
}
```

### Doctor
```javascript
{
    id: number,
    nombre: string,
    cedulla: string,
    especialidad: string,
    licencia: string,
    telefono: string,
    email: string,
    horario: string,
    fechaRegistro: string (ISO)
}
```

### Cita
```javascript
{
    id: number,
    pacienteId: number,
    doctorId: number,
    fecha: string (YYYY-MM-DD),
    hora: string (HH:MM),
    motivo: string,
    estado: string ("Programada", "Completada", "Cancelada"),
    fechaRegistro: string (ISO)
}
```

## 🔧 Funcionalidades Técnicas

### localStorage
- **Pacientes**: Almacenados en `pacientes`
- **Doctores**: Almacenados en `doctores`
- **Citas**: Almacenados en `citas`

### Validaciones
- ✅ Campos requeridos
- ✅ Validación de email
- ✅ No permite agendar citas con fechas pasadas
- ✅ Validación de edad (número positivo)
- ✅ Confirmación antes de eliminar registros

### Integridades
- ✅ Al eliminar un paciente, se eliminan sus citas
- ✅ Al eliminar un doctor, se eliminan sus citas
- ✅ Actualización automática de listas desplegables
- ✅ Sincronización de datos en tiempo real

## 🎯 Especialidades Disponibles

- Cardiología
- Neurología
- Pediatría
- Traumatología
- Dermatología
- Oftalmología
- Otorrinolaringología
- Oncología
- Psiquiatría
- Gastroenterología

## 🌐 Navegación

La aplicación cuenta con un menú de navegación superior que permite cambiar entre las tres secciones principales:
- **Pacientes**: Gestión de información de pacientes
- **Doctores**: Gestión de información de doctores
- **Citas**: Gestión de citas médicas

## 📱 Responsive Design

La aplicación se adapta automáticamente a diferentes tamaños de pantalla:
- **Escritorio**: Dos columnas (Formulario + Lista)
- **Tablet**: Una columna adaptada
- **Mobile**: Interfaz optimizada para pantallas pequeñas

## 🗑️ Limpieza de Datos

Para limpiar todos los datos almacenados:
1. Abre la consola del navegador (F12)
2. Ejecuta: `localStorage.clear()`
3. Recarga la página

## 📝 Notas

- Los datos se guardan automáticamente en localStorage
- No se requiere conexión a servidor
- Los datos persisten entre sesiones del navegador
- Se puede usar en múltiples pestañas del mismo navegador

## 👨‍💻 Tecnologías Utilizadas

- **HTML5**: Estructura semántica
- **CSS3**: Estilos modernos y responsive
- **JavaScript Vanilla**: Lógica de aplicación (sin dependencias)
- **Bootstrap 5.3**: Framework CSS
- **Bootstrap Icons**: conjunto de iconos
- **localStorage API**: Almacenamiento de datos en el navegador

## 📄 Licencia

Este proyecto está disponible para uso educativo y comercial.

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Si encuentras algún error o tienes sugerencias de mejora, siéntete libre de abrir un issue o enviar un pull request.

---

**Versión**: 1.0  
**Última actualización**: Febrero 2026
#   P r o y e c t o - c o n - l a - A I  
 #   P r o y e c t o - c o n - l a - A I  
 