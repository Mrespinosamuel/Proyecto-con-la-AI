// ==================== SISTEMA DE AUTENTICACIÓN ====================

class AuthManager {
    constructor() {
        this.verificarLocalStorage();
        this.initializeDatabase();
        this.loadCurrentUser();
    }

    // Verificar si localStorage está disponible
    verificarLocalStorage() {
        try {
            const test = '__localStorage_test__';
            localStorage.setItem(test, test);
            localStorage.removeItem(test);
            return true;
        } catch (e) {
            console.error('ERROR: localStorage no está disponible. Por favor usa un servidor local (http://) en lugar de abrir el archivo directamente (file://)');
            return false;
        }
    }

    // Inicializar base de datos de usuarios
    initializeDatabase() {
        try {
            if (!localStorage.getItem('usuarios')) {
                // Crear usuario de prueba
                const usuarioDemo = {
                    id: 1,
                    nombre: 'Dr. Demo',
                    email: 'doctor@hospital.com'.toLowerCase(),
                    password: '123456', // En producción, usar hash
                    rol: 'doctor',
                    activo: true,
                    fechaRegistro: new Date().toISOString()
                };
                localStorage.setItem('usuarios', JSON.stringify([usuarioDemo]));
            }
        } catch (e) {
            console.error('Error al inicializar base de datos:', e);
        }
    }

    // Cargar usuario actual de sesión
    loadCurrentUser() {
        try {
            const usuarioJSON = localStorage.getItem('usuarioActual');
            this.usuarioActual = usuarioJSON ? JSON.parse(usuarioJSON) : null;
        } catch (e) {
            console.error('Error al cargar usuario actual:', e);
            this.usuarioActual = null;
        }
    }

    // Obtener todos los usuarios
    getUsuarios() {
        try {
            return JSON.parse(localStorage.getItem('usuarios') || '[]');
        } catch (e) {
            console.error('Error al obtener usuarios:', e);
            return [];
        }
    }

    // Registrar nuevo usuario
    registrar(nombre, email, password, rol) {
        try {
            const usuarios = this.getUsuarios();
            const emailNormalizado = email.trim().toLowerCase();

            // Validar que el email no exista
            if (usuarios.some(u => u.email === emailNormalizado)) {
                throw new Error('El email ya está registrado');
            }

            // Validar contraseña
            if (password.length < 6) {
                throw new Error('La contraseña debe tener mínimo 6 caracteres');
            }

            // Validar rol
            if (!['doctor', 'paciente'].includes(rol)) {
                throw new Error('Rol inválido');
            }

            // Crear nuevo usuario
            const nuevoUsuario = {
                id: Date.now(),
                nombre: nombre.trim(),
                email: emailNormalizado,
                password: password, // En producción, encriptar
                rol: rol,
                activo: true,
                fechaRegistro: new Date().toISOString()
            };

            usuarios.push(nuevoUsuario);
            localStorage.setItem('usuarios', JSON.stringify(usuarios));

            return nuevoUsuario;
        } catch (e) {
            console.error('Error al registrar usuario:', e);
            throw e;
        }
    }

    // Iniciar sesión
    login(email, password) {
        try {
            const usuarios = this.getUsuarios();
            const emailNormalizado = email.trim().toLowerCase();
            
            const usuario = usuarios.find(u => 
                u.email === emailNormalizado && 
                u.password === password && 
                u.activo !== false
            );

            if (!usuario) {
                throw new Error('Email o contraseña incorrectos');
            }

            // Guardar sesión (sin la contraseña)
            const usuarioSesion = {
                id: usuario.id,
                nombre: usuario.nombre,
                email: usuario.email,
                rol: usuario.rol,
                fechaLogin: new Date().toISOString()
            };

            localStorage.setItem('usuarioActual', JSON.stringify(usuarioSesion));
            this.usuarioActual = usuarioSesion;

            return usuarioSesion;
        } catch (e) {
            console.error('Error al iniciar sesión:', e);
            throw e;
        }
    }

    // Cerrar sesión
    logout() {
        try {
            localStorage.removeItem('usuarioActual');
            this.usuarioActual = null;
        } catch (e) {
            console.error('Error al cerrar sesión:', e);
        }
        window.location.href = 'login.html';
    }

    // Obtener usuario actual
    getUsuarioActual() {
        return this.usuarioActual;
    }

    // Verificar si está autenticado
    isAuthenticated() {
        return this.usuarioActual !== null;
    }

    // Verificar si es doctor
    isDoctor() {
        return this.usuarioActual && this.usuarioActual.rol === 'doctor';
    }

    // Verificar si es paciente
    isPaciente() {
        return this.usuarioActual && this.usuarioActual.rol === 'paciente';
    }
}

// Instancia global
const auth = new AuthManager();

// ==================== FUNCIONES DE UI ====================

// Mostrar alerta
function mostrarAlerta(mensaje, tipo = 'danger') {
    const contenedor = document.getElementById('mensajeAlerta');
    const alerta = document.createElement('div');
    alerta.className = `alert alert-${tipo} alert-dismissible fade show`;
    alerta.innerHTML = `
        ${mensaje}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    contenedor.innerHTML = '';
    contenedor.appendChild(alerta);

    // Auto cerrar después de 5 segundos
    setTimeout(() => {
        alerta.remove();
    }, 5000);
}

// ==================== EVENT LISTENERS ====================

document.addEventListener('DOMContentLoaded', function() {
    // Nota: La verificación de autenticación se hace en app.js
    // Aquí solo configuramos los event listeners para login.html
    // (Solo si los elementos existen - esto evita errores en otras páginas)

    // Tabs
    const btnLogin = document.getElementById('btnLogin');
    if (btnLogin) {
        btnLogin.addEventListener('click', function() {
            mostrarTab('Login');
        });
    }

    const btnRegistro = document.getElementById('btnRegistro');
    if (btnRegistro) {
        btnRegistro.addEventListener('click', function() {
            mostrarTab('Registro');
        });
    }

    // Selección de rol
    const btnRolDoctor = document.getElementById('btnRolDoctor');
    if (btnRolDoctor) {
        btnRolDoctor.addEventListener('click', function() {
            seleccionarRol('doctor');
        });
    }

    const btnRolPaciente = document.getElementById('btnRolPaciente');
    if (btnRolPaciente) {
        btnRolPaciente.addEventListener('click', function() {
            seleccionarRol('paciente');
        });
    }

    // Formulario de Login
    const formLogin = document.getElementById('formLogin');
    if (formLogin) {
        formLogin.addEventListener('submit', function(e) {
            e.preventDefault();

            const email = document.getElementById('emailLogin').value;
            const password = document.getElementById('passwordLogin').value;

            try {
                auth.login(email, password);
                mostrarAlerta('✓ Sesión iniciada correctamente', 'success');
                
                // Redirigir después de 1 segundo
                setTimeout(() => {
                    window.location.href = 'index.html';
                }, 1000);
            } catch (error) {
                mostrarAlerta('✗ ' + error.message, 'danger');
            }
        });
    }

    // Formulario de Registro
    const formRegistro = document.getElementById('formRegistro');
    if (formRegistro) {
        formRegistro.addEventListener('submit', function(e) {
            e.preventDefault();

            const nombre = document.getElementById('nombreRegistro').value;
            const email = document.getElementById('emailRegistro').value;
            const password = document.getElementById('passwordRegistro').value;
            const passwordConfirm = document.getElementById('passwordConfirm').value;
            const rol = document.getElementById('rolRegistro').value;

            // Validar que las contraseñas coincidan
            if (password !== passwordConfirm) {
                mostrarAlerta('✗ Las contraseñas no coinciden', 'danger');
                return;
            }

            try {
                const usuario = auth.registrar(nombre, email, password, rol);
                mostrarAlerta(`✓ Cuenta creada como ${rol}. Iniciando sesión...`, 'success');

                // Auto login después de registrar
                setTimeout(() => {
                    auth.login(email, password);
                    window.location.href = 'index.html';
                }, 1500);
            } catch (error) {
                mostrarAlerta('✗ ' + error.message, 'danger');
            }
        });
    }
});

// ==================== FUNCIONES AUXILIARES ====================

function mostrarTab(tab) {
    // Ocultar todos los tabs
    document.querySelectorAll('.tab-content').forEach(el => {
        el.classList.remove('active');
    });

    // Remover clase active de botones
    document.querySelectorAll('.tab-btn').forEach(el => {
        el.classList.remove('active');
    });

    // Mostrar tab seleccionado
    if (tab === 'Login') {
        document.getElementById('tabLogin').classList.add('active');
        document.getElementById('btnLogin').classList.add('active');
    } else if (tab === 'Registro') {
        document.getElementById('tabRegistro').classList.add('active');
        document.getElementById('btnRegistro').classList.add('active');
    }

    // Limpiar alertas
    document.getElementById('mensajeAlerta').innerHTML = '';
}

function seleccionarRol(rol) {
    // Remover activo de todos
    document.querySelectorAll('.btn-rol').forEach(el => {
        el.classList.remove('activo');
    });

    // Agregar activo al seleccionado
    if (rol === 'doctor') {
        document.getElementById('btnRolDoctor').classList.add('activo');
        document.getElementById('infoRolActual').innerHTML = `
            <strong><i class="bi bi-info-circle"></i> Doctor:</strong> Acceso completo a toda la aplicación (pacientes, doctores, citas)
        `;
    } else {
        document.getElementById('btnRolPaciente').classList.add('activo');
        document.getElementById('infoRolActual').innerHTML = `
            <strong><i class="bi bi-info-circle"></i> Paciente:</strong> Solo puedes agendar citas médicas con los doctores disponibles
        `;
    }

    // Actualizar input
    document.getElementById('rolRegistro').value = rol;
}
