# Sistema de Autenticación y Control de Permisos

## 🔐 Descripción General

La aplicación ahora incluye un robusto sistema de autenticación que requiere que los usuarios se registren y inicien sesión. El sistema diferencia entre dos tipos de usuarios: **Doctores** y **Pacientes**, cada uno con permisos diferentes.

## 👥 Tipos de Usuarios

### Doctor
- ✅ Acceso completo a la aplicación
- ✅ Gestionar pacientes (crear, editar, eliminar)
- ✅ Gestionar doctores (crear, editar, eliminar)
- ✅ Gestionar citas (crear, editar, eliminar)
- ✅ Acceso al Panel Administrativo
- ✅ Importar/Exportar datos

### Paciente
- ⚠️ Acceso limitado
- ✅ Solo puede agendar citas médicas
- ✅ Solo ve la sección de citas
- ❌ NO puede gestionar pacientes
- ❌ NO puede gestionar doctores
- ❌ NO puede acceder al panel administrativo
- ❌ NO puede importar/exportar datos

## 📋 Flujo de Acceso

```
┌─────────────────────┐
│   Abrir aplicación  │
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│¿Está autenticado?   │
└──────────┬──────────┘
           │
    ┌──────┴──────┐
    │             │
   SÍ            NO
    │             │
    │      ┌──────▼──────────┐
    │      │  login.html     │
    │      │ (Login/Registro)│
    │      └──────┬──────────┘
    │             │
    │      ┌──────▼──────────┐
    │      │ Verificar Rol   │
    │      └──────┬──────────┘
    │             │
    └──────┬──────┘
           │
           ▼
    ┌─────────────────┐
    │   index.html    │
    │  (Aplicación)   │
    └─────────────────┘
```

## 🚀 Primeros Pasos

### 1️⃣ Usuario de Demostración

Para probar rápidamente, usa estas credenciales:
- **Email**: `doctor@hospital.com`
- **Contraseña**: `123456`
- **Rol**: Doctor

### 2️⃣ Crear Nueva Cuenta

1. Abre `login.html` (o cualquier página de la aplicación te redirigirá)
2. Haz clic en la pestaña "Crear Cuenta"
3. Selecciona tu tipo de usuario:
   - **Doctor**: Acceso completo
   - **Paciente**: Solo agendamiento de citas
4. Completa el formulario:
   - Nombre completo
   - Email (debe ser único)
   - Contraseña (mínimo 6 caracteres)
   - Confirmar contraseña
5. Haz clic en "Crear Cuenta"
6. Serás redirigido a la aplicación automáticamente

### 3️⃣ Iniciar Sesión

1. En la pantalla de login, ingresa tu email y contraseña
2. Haz clic en "Iniciar Sesión"
3. Serás redirigido a la aplicación según tu rol

## 🔑 Gestión de Sesión

### Ver Información del Usuario

En la esquina superior derecha de la aplicación, verás un dropdown con:
- Tu nombre
- Tu rol (Doctor o Paciente)
- Botón para cerrar sesión

### Cerrar Sesión

1. Haz clic en tu nombre en la esquina superior derecha
2. Selecciona "Cerrar Sesión"
3. Serás redirigido a la pantalla de login

## 📝 Ejemplo de Uso Completo

### Como Doctor:

1. **Registrate como Doctor**:
   - login.html → Crear Cuenta → Selecciona "Doctor"
   - Completa el formulario y crea tu cuenta

2. **Registra Pacientes**:
   - En index.html → Sección "Pacientes"
   - Agrega pacientes con su información

3. **Registra Doctores** (si eres admin):
   - En index.html → Sección "Doctores"
   - Puedes registrarte a ti mismo y a otros doctores

4. **Agenda Citas**:
   - En index.html → Sección "Citas"
   - Selecciona paciente, doctor, fecha y hora
   - Guarda la cita

5. **Panel Administrativo** (opcional):
   - Accede a admin.html
   - Importa/Exporta datos
   - Ver estadísticas

### Como Paciente:

1. **Registrate como Paciente**:
   - login.html → Crear Cuenta → Selecciona "Paciente"
   - Tu email será tu identificador único

2. **Agenda una Cita**:
   - Al iniciar sesión, solo verás la sección de citas
   - Selecciona un doctor disponible
   - Elige fecha, hora y motivo
   - Haz clic en "Guardar Cita"

3. **Eso es todo**:
   - Los pacientes solo pueden agendar citas
   - No pueden gestionar otras secciones

## 🔒 Seguridad

### Validaciones de Contraseña

- Mínimo 6 caracteres
- Debe coincidir con la confirmación
- Se almacena en localStorage (en una aplicación real, se debería encriptar)

### Validaciones de Email

- Debe ser único (no puede haber dos usuarios con el mismo email)
- Formato válido de email
- Se diferencia mayúsculas de minúsculas para el login

### Protección de Rutas

- Si intentas acceder a la aplicación sin autenticarte, serás redirigido a login.html
- Si accedes como paciente a admin.html, serás redirigido a index.html
- Los datos de autenticación se guardan en localStorage

## 📊 Almacenamiento de Usuarios

Los usuarios se almacenan en localStorage en la siguiente estructura:

```javascript
{
    id: number,                    // ID único (timestamp)
    nombre: string,                // Nombre completo del usuario
    email: string,                 // Email único (lowercase)
    password: string,              // Contraseña
    rol: "doctor" | "paciente",   // Tipo de usuario
    activo: boolean,               // Estado del usuario
    fechaRegistro: string (ISO)    // Fecha de registro
}
```

### Sesión Actual

Se guarda en `usuarioActual` en localStorage:

```javascript
{
    id: number,
    nombre: string,
    email: string,
    rol: "doctor" | "paciente",
    fechaLogin: string (ISO)
}
```

## ⚙️ Funciones de AuthManager

### Métodos Principales

```javascript
// Registrar nuevo usuario
auth.registrar(nombre, email, password, rol)

// Iniciar sesión
auth.login(email, password)

// Cerrar sesión
auth.logout()

// Obtener usuario actual
auth.getUsuarioActual()

// Verificar autenticación
auth.isAuthenticated()

// Verificar si es doctor
auth.isDoctor()

// Verificar si es paciente
auth.isPaciente()

// Obtener todos los usuarios
auth.getUsuarios()
```

## 🎯 Control de Permisos en la Interfaz

La aplicación automáticamente oculta/muestra elementos según el rol:

### Para Doctores
- ✅ Menú con Pacientes, Doctores, Citas
- ✅ Todos los formularios de gestión
- ✅ Acceso a admin.html

### Para Pacientes
- ❌ Menú sin Pacientes ni Doctores
- ✅ Solo formulario de citas
- ✅ Campo de paciente automático (no editable)
- ❌ Sin acceso a admin.html

## 🔧 Modificar Permisos

Para cambiar los permisos, edita la función `mostrarSeccion()` en `app.js`:

```javascript
if (auth.isPaciente()) {
    // Ocultar secciones para pacientes
    document.getElementById('seccionPacientes').style.display = 'none';
    document.getElementById('seccionDoctores').style.display = 'none';
    // etc...
}
```

## ⚠️ Limitaciones Actuales

- Las contraseñas se almacenan en texto plano (no encriptadas)
- No hay recuperación de contraseña
- No hay tiempo de expiración de sesión
- No hay bloqueo de cuenta por intentos fallidos

## 📈 Mejoras Futuras Recomendadas

1. **Encriptación de Contraseñas**: Usar bcrypt o similar
2. **Recuperación de Contraseña**: Email recovery
3. **Tiempo de Sesión**: Auto logout después de X minutos
4. **Auditoría**: Registrar acciones de usuarios
5. **2FA**: Autenticación de dos factores
6. **Roles Granulares**: Más tipos de usuarios y permisos
7. **Backend**: Migrar a un servidor real con base de datos

## 🐛 Solución de Problemas

### No puedo iniciar sesión
- Verifica que el email y contraseña sean correctos
- Revisa que localStorage esté habilitado
- Intenta crear una nueva cuenta

### Veo todas las secciones pero soy paciente
- Recarga la página (F5)
- Cierra sesión y vuelve a iniciar
- Limpia el caché del navegador

### Se cerró mi sesión
- Puede haber un error en localStorage
- Intenta iniciar sesión nuevamente
- Verifica que el navegador no esté bloqueando localStorage

---

**Versión**: 2.0 (Con autenticación)  
**Última actualización**: Febrero 2026
