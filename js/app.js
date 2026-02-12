// ==================== VERIFICACIÓN DE AUTENTICACIÓN ====================
// NOTA: Se verifica en DOMContentLoaded para evitar conflictos con redireccionamientos

// ==================== VARIABLES Y CONSTANTES ====================
let modalConfirmar;
let registroAEliminar = null;
let tipoRegistroAEliminar = null;
let usuarioActual;
let db;

// ==================== ALMACENAMIENTO EN localStorage ====================
class HospitalDatabase {
    constructor() {
        this.initializeData();
    }

    // Inicializar datos
    initializeData() {
        if (!localStorage.getItem('pacientes')) {
            localStorage.setItem('pacientes', JSON.stringify([]));
        }
        if (!localStorage.getItem('doctores')) {
            localStorage.setItem('doctores', JSON.stringify([]));
        }
        if (!localStorage.getItem('citas')) {
            localStorage.setItem('citas', JSON.stringify([]));
        }
    }

    // Pacientes
    getPacientes() {
        return JSON.parse(localStorage.getItem('pacientes')) || [];
    }

    getPacienteId(id) {
        return this.getPacientes().find(p => p.id === id);
    }

    savePaciente(paciente) {
        let pacientes = this.getPacientes();
        if (paciente.id) {
            const index = pacientes.findIndex(p => p.id === paciente.id);
            if (index !== -1) {
                pacientes[index] = paciente;
            }
        } else {
            paciente.id = Date.now();
            pacientes.push(paciente);
        }
        localStorage.setItem('pacientes', JSON.stringify(pacientes));
        return paciente;
    }

    deletePaciente(id) {
        const pacientes = this.getPacientes().filter(p => p.id !== id);
        localStorage.setItem('pacientes', JSON.stringify(pacientes));
        // Eliminar citas asociadas
        this.deleteCitasByPaciente(id);
    }

    // Doctores
    getDoctores() {
        return JSON.parse(localStorage.getItem('doctores')) || [];
    }

    getDoctorId(id) {
        return this.getDoctores().find(d => d.id === id);
    }

    saveDoctor(doctor) {
        let doctores = this.getDoctores();
        if (doctor.id) {
            const index = doctores.findIndex(d => d.id === doctor.id);
            if (index !== -1) {
                doctores[index] = doctor;
            }
        } else {
            doctor.id = Date.now();
            doctores.push(doctor);
        }
        localStorage.setItem('doctores', JSON.stringify(doctores));
        return doctor;
    }

    deleteDoctor(id) {
        const doctores = this.getDoctores().filter(d => d.id !== id);
        localStorage.setItem('doctores', JSON.stringify(doctores));
        // Eliminar citas asociadas
        this.deleteCitasByDoctor(id);
    }

    // Citas
    getCitas() {
        return JSON.parse(localStorage.getItem('citas')) || [];
    }

    getCitaId(id) {
        return this.getCitas().find(c => c.id === id);
    }

    saveCita(cita) {
        let citas = this.getCitas();
        if (cita.id) {
            const index = citas.findIndex(c => c.id === cita.id);
            if (index !== -1) {
                citas[index] = cita;
            }
        } else {
            cita.id = Date.now();
            citas.push(cita);
        }
        localStorage.setItem('citas', JSON.stringify(citas));
        return cita;
    }

    deleteCita(id) {
        const citas = this.getCitas().filter(c => c.id !== id);
        localStorage.setItem('citas', JSON.stringify(citas));
    }

    deleteCitasByPaciente(pacienteId) {
        const citas = this.getCitas().filter(c => c.pacienteId !== pacienteId);
        localStorage.setItem('citas', JSON.stringify(citas));
    }

    deleteCitasByDoctor(doctorId) {
        const citas = this.getCitas().filter(c => c.doctorId !== doctorId);
        localStorage.setItem('citas', JSON.stringify(citas));
    }
}

// La instancia db se crea en DOMContentLoaded
// const db = new HospitalDatabase();

// ==================== GESTIÓN DE PACIENTES ====================
function cargarPacientes() {
    const pacientes = db.getPacientes();
    const tbody = document.getElementById('tbodyPacientes');
    tbody.innerHTML = '';

    if (pacientes.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" class="text-center text-muted py-4">No hay pacientes registrados</td></tr>';
        return;
    }

    pacientes.forEach(paciente => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><strong>${paciente.nombre}</strong></td>
            <td>${paciente.cedulla}</td>
            <td>${paciente.edad}</td>
            <td>${paciente.telefono}</td>
            <td>
                <button class="btn btn-edit btn-sm" onclick="editarPaciente(${paciente.id})" title="Editar">
                    <i class="bi bi-pencil"></i>
                </button>
                <button class="btn btn-delete btn-sm" onclick="confirmarEliminarPaciente(${paciente.id})" title="Eliminar">
                    <i class="bi bi-trash"></i>
                </button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

// Nota: Event listener de formPaciente se agrega en DOMContentLoaded

function editarPaciente(id) {
    const paciente = db.getPacienteId(id);
    if (paciente) {
        document.getElementById('idPaciente').value = paciente.id;
        document.getElementById('nombrePaciente').value = paciente.nombre;
        document.getElementById('cedullaPaciente').value = paciente.cedulla;
        document.getElementById('edadPaciente').value = paciente.edad;
        document.getElementById('generoPaciente').value = paciente.genero;
        document.getElementById('telefonoPaciente').value = paciente.telefono;
        document.getElementById('emailPaciente').value = paciente.email;
        document.getElementById('direccionPaciente').value = paciente.direccion;
        document.querySelector('[href="#"]').scrollIntoView({ behavior: 'smooth' });
    }
}

function confirmarEliminarPaciente(id) {
    registroAEliminar = id;
    tipoRegistroAEliminar = 'paciente';
    document.getElementById('mensajeConfirm').textContent = '¿Está seguro de que desea eliminar este paciente? Si lo elimina, también se eliminarán sus citas asociadas.';
    modalConfirmar.show();
}

// ==================== GESTIÓN DE DOCTORES ====================
function cargarDoctores() {
    const doctores = db.getDoctores();
    const tbody = document.getElementById('tbodyDoctores');
    tbody.innerHTML = '';

    if (doctores.length === 0) {
        tbody.innerHTML = '<tr><td colspan="4" class="text-center text-muted py-4">No hay doctores registrados</td></tr>';
        return;
    }

    doctores.forEach(doctor => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><strong>${doctor.nombre}</strong></td>
            <td>${doctor.especialidad}</td>
            <td>${doctor.telefono}</td>
            <td>
                <button class="btn btn-edit btn-sm" onclick="editarDoctor(${doctor.id})" title="Editar">
                    <i class="bi bi-pencil"></i>
                </button>
                <button class="btn btn-delete btn-sm" onclick="confirmarEliminarDoctor(${doctor.id})" title="Eliminar">
                    <i class="bi bi-trash"></i>
                </button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

// Nota: Event listener de formDoctor se agrega en DOMContentLoaded

function editarDoctor(id) {
    const doctor = db.getDoctorId(id);
    if (doctor) {
        document.getElementById('idDoctor').value = doctor.id;
        document.getElementById('nombreDoctor').value = doctor.nombre;
        document.getElementById('cedullDoctor').value = doctor.cedulla;
        document.getElementById('especialidadDoctor').value = doctor.especialidad;
        document.getElementById('licenciaDoctor').value = doctor.licencia;
        document.getElementById('telefonoDoctor').value = doctor.telefono;
        document.getElementById('emailDoctor').value = doctor.email;
        document.getElementById('horarioDoctor').value = doctor.horario;
    }
}

function confirmarEliminarDoctor(id) {
    registroAEliminar = id;
    tipoRegistroAEliminar = 'doctor';
    document.getElementById('mensajeConfirm').textContent = '¿Está seguro de que desea eliminar este doctor? Si lo elimina, también se eliminarán sus citas asociadas.';
    modalConfirmar.show();
}

// ==================== GESTIÓN DE CITAS ====================
function cargarCitas() {
    const citas = db.getCitas();
    const tbody = document.getElementById('tbodyCitas');
    tbody.innerHTML = '';

    if (citas.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" class="text-center text-muted py-4">No hay citas registradas</td></tr>';
        return;
    }

    citas.forEach(cita => {
        const paciente = db.getPacienteId(cita.pacienteId);
        const doctor = db.getDoctorId(cita.doctorId);
        const estadoClass = `estado-${cita.estado.toLowerCase().replace(/á/g, 'a')}`;

        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${paciente ? paciente.nombre : 'Paciente no encontrado'}</td>
            <td>${doctor ? doctor.nombre : 'Doctor no encontrado'}</td>
            <td>${cita.fecha}</td>
            <td>${cita.hora}</td>
            <td><span class="${estadoClass}">${cita.estado}</span></td>
            <td>
                <button class="btn btn-edit btn-sm" onclick="editarCita(${cita.id})" title="Editar">
                    <i class="bi bi-pencil"></i>
                </button>
                <button class="btn btn-delete btn-sm" onclick="confirmarEliminarCita(${cita.id})" title="Eliminar">
                    <i class="bi bi-trash"></i>
                </button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function cargarOpcionesPacientes() {
    const pacientes = db.getPacientes();
    const select = document.getElementById('pacienteCita');
    const selectedId = select.value;

    select.innerHTML = '<option value="">Seleccionar paciente...</option>';
    pacientes.forEach(paciente => {
        const option = document.createElement('option');
        option.value = paciente.id;
        option.textContent = paciente.nombre;
        select.appendChild(option);
    });

    if (selectedId) {
        select.value = selectedId;
    }
}

function cargarOpcionesDoctores() {
    const doctores = db.getDoctores();
    const select = document.getElementById('doctorCita');
    const selectedId = select.value;

    select.innerHTML = '<option value="">Seleccionar doctor...</option>';
    doctores.forEach(doctor => {
        const option = document.createElement('option');
        option.value = doctor.id;
        option.textContent = `${doctor.nombre} (${doctor.especialidad})`;
        select.appendChild(option);
    });

    if (selectedId) {
        select.value = selectedId;
    }
}

// Nota: Event listener de formCita se agrega en DOMContentLoaded

function editarCita(id) {
    const cita = db.getCitaId(id);
    if (cita) {
        document.getElementById('idCita').value = cita.id;
        document.getElementById('pacienteCita').value = cita.pacienteId;
        document.getElementById('doctorCita').value = cita.doctorId;
        document.getElementById('fechaCita').value = cita.fecha;
        document.getElementById('horaCita').value = cita.hora;
        document.getElementById('motivoCita').value = cita.motivo;
        document.getElementById('estadoCita').value = cita.estado;
    }
}

function confirmarEliminarCita(id) {
    registroAEliminar = id;
    tipoRegistroAEliminar = 'cita';
    document.getElementById('mensajeConfirm').textContent = '¿Está seguro de que desea eliminar esta cita?';
    modalConfirmar.show();
}

// Nota: Event listeners se agregan en DOMContentLoaded

// ==================== NAVEGACIÓN ====================
// Nota: Event listeners de navegación se agregan en DOMContentLoaded

function mostrarSeccion(seccion) {
    // Ocultar todas las secciones
    document.getElementById('seccionPacientes').style.display = 'none';
    document.getElementById('seccionDoctores').style.display = 'none';
    document.getElementById('seccionCitas').style.display = 'none';

    // Remover clase active de nav
    document.getElementById('navPacientes').classList.remove('active');
    document.getElementById('navDoctores').classList.remove('active');
    document.getElementById('navCitas').classList.remove('active');

    // Mostrar sección seleccionada
    if (seccion === 'pacientes') {
        document.getElementById('seccionPacientes').style.display = 'block';
        document.getElementById('navPacientes').classList.add('active');
    } else if (seccion === 'doctores') {
        document.getElementById('seccionDoctores').style.display = 'block';
        document.getElementById('navDoctores').classList.add('active');
    } else if (seccion === 'citas') {
        document.getElementById('seccionCitas').style.display = 'block';
        document.getElementById('navCitas').classList.add('active');
    }
}

// ==================== ALERTAS ====================
function mostrarAlerta(mensaje, tipo) {
    const container = document.querySelector('.container-fluid');
    const alert = document.createElement('div');
    alert.className = `alert alert-${tipo} alert-dismissible fade show`;
    alert.setAttribute('role', 'alert');
    alert.innerHTML = `
        ${mensaje}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;

    container.insertBefore(alert, container.firstChild);

    // Auto-cerrar después de 4 segundos
    setTimeout(() => {
        alert.remove();
    }, 4000);
}

// ==================== INICIALIZACIÓN ====================
document.addEventListener('DOMContentLoaded', function () {
    // ✓ VERIFICACIÓN DE AUTENTICACIÓN (ahora en DOMContentLoaded para evitar conflictos)
    if (!auth.isAuthenticated()) {
        window.location.href = 'login.html';
        return;
    }

    // ✓ Inicializar variables globales
    db = new HospitalDatabase();
    modalConfirmar = new bootstrap.Modal(document.getElementById('modalConfirmar'));
    usuarioActual = auth.getUsuarioActual();

    // Mostrar información del usuario
    document.getElementById('nombreUsuario').textContent = usuarioActual.nombre;
    document.getElementById('estadoRol').textContent = usuarioActual.rol === 'doctor' ? 'Doctor' : 'Paciente';

    // Controlar acceso según el rol
    if (auth.isPaciente()) {
        // Pacientes solo ven la sección de Citas
        document.getElementById('navPacientes').style.display = 'none';
        document.getElementById('navDoctores').style.display = 'none';
        document.getElementById('seccionPacientes').style.display = 'none';
        document.getElementById('seccionDoctores').style.display = 'none';
        document.getElementById('seccionCitas').style.display = 'block';
        document.getElementById('navCitas').classList.add('active');

        // Ocultar selector de paciente y mostrar información del paciente actual
        document.getElementById('divPacienteCita').style.display = 'none';
        document.getElementById('divPacienteActual').style.display = 'block';

        // Buscar el paciente actual
        const pacienteActual = db.getPacientes().find(p => p.email === usuarioActual.email);
        if (pacienteActual) {
            document.getElementById('pacienteActual').value = pacienteActual.nombre;
        } else {
            document.getElementById('pacienteActual').value = 'No registrado como paciente';
            mostrarAlerta('Advertencia: Tu correo no está registrado en el sistema. Contacta con un administrador.', 'warning');
        }
    }

    cargarPacientes();
    cargarDoctores();
    cargarCitas();
    cargarOpcionesPacientes();
    cargarOpcionesDoctores();

    // Establecer fecha mínima en inputs de fecha a hoy
    const hoy = new Date().toISOString().split('T')[0];
    document.getElementById('fechaCita').setAttribute('min', hoy);

    // ==================== EVENT LISTENERS ====================
    
    // Botón de cerrar sesión
    document.getElementById('btnCerrarSesion').addEventListener('click', function(e) {
        e.preventDefault();
        if (confirm('¿Deseas cerrar sesión?')) {
            auth.logout();
        }
    });

    // Formulario de Pacientes
    document.getElementById('formPaciente').addEventListener('submit', function (e) {
        e.preventDefault();

        const paciente = {
            id: document.getElementById('idPaciente').value ? parseInt(document.getElementById('idPaciente').value) : null,
            nombre: document.getElementById('nombrePaciente').value,
            cedulla: document.getElementById('cedullaPaciente').value,
            edad: parseInt(document.getElementById('edadPaciente').value),
            genero: document.getElementById('generoPaciente').value,
            telefono: document.getElementById('telefonoPaciente').value,
            email: document.getElementById('emailPaciente').value,
            direccion: document.getElementById('direccionPaciente').value,
            fechaRegistro: new Date().toISOString()
        };

        if (!paciente.id) {
            paciente.id = null;
        }

        db.savePaciente(paciente);
        mostrarAlerta('Paciente guardado exitosamente', 'success');
        document.getElementById('formPaciente').reset();
        document.getElementById('idPaciente').value = '';
        cargarPacientes();
        cargarOpcionesPacientes();
    });

    // Formulario de Doctores
    document.getElementById('formDoctor').addEventListener('submit', function (e) {
        e.preventDefault();

        const doctor = {
            id: document.getElementById('idDoctor').value ? parseInt(document.getElementById('idDoctor').value) : null,
            nombre: document.getElementById('nombreDoctor').value,
            cedulla: document.getElementById('cedullDoctor').value,
            especialidad: document.getElementById('especialidadDoctor').value,
            licencia: document.getElementById('licenciaDoctor').value,
            telefono: document.getElementById('telefonoDoctor').value,
            email: document.getElementById('emailDoctor').value,
            horario: document.getElementById('horarioDoctor').value,
            fechaRegistro: new Date().toISOString()
        };

        if (!doctor.id) {
            doctor.id = null;
        }

        db.saveDoctor(doctor);
        mostrarAlerta('Doctor guardado exitosamente', 'success');
        document.getElementById('formDoctor').reset();
        document.getElementById('idDoctor').value = '';
        cargarDoctores();
        cargarOpcionesDoctores();
    });

    // Formulario de Citas
    document.getElementById('formCita').addEventListener('submit', function (e) {
        e.preventDefault();

        let pacienteId = parseInt(document.getElementById('pacienteCita').value);
        const doctorId = parseInt(document.getElementById('doctorCita').value);

        // Si es paciente, usar su ID automáticamente
        if (auth.isPaciente()) {
            // Buscar el paciente con el email del usuario actual
            const paciente = db.getPacientes().find(p => p.email === usuarioActual.email);
            if (paciente) {
                pacienteId = paciente.id;
            } else {
                mostrarAlerta('Error: No se encontró tu registro como paciente. Contacta con un administrador.', 'danger');
                return;
            }
        }

        if (!pacienteId || !doctorId) {
            mostrarAlerta('Por favor, seleccione un paciente y un doctor', 'danger');
            return;
        }

        // Validar que la fecha no sea en el pasado
        const fechaCita = new Date(document.getElementById('fechaCita').value);
        const hoyDate = new Date();
        hoyDate.setHours(0, 0, 0, 0);

        if (fechaCita < hoyDate) {
            mostrarAlerta('La fecha de la cita no puede ser en el pasado', 'danger');
            return;
        }

        const cita = {
            id: document.getElementById('idCita').value ? parseInt(document.getElementById('idCita').value) : null,
            pacienteId: pacienteId,
            doctorId: doctorId,
            fecha: document.getElementById('fechaCita').value,
            hora: document.getElementById('horaCita').value,
            motivo: document.getElementById('motivoCita').value,
            estado: document.getElementById('estadoCita').value,
            fechaRegistro: new Date().toISOString()
        };

        if (!cita.id) {
            cita.id = null;
        }

        db.saveCita(cita);
        mostrarAlerta('Cita guardada exitosamente', 'success');
        document.getElementById('formCita').reset();
        document.getElementById('idCita').value = '';
        cargarCitas();
    });

    // Botón de confirmación (modal eliminar)
    document.getElementById('btnConfirmarEliminar').addEventListener('click', function() {
        if (tipoRegistroAEliminar === 'paciente') {
            db.deletePaciente(registroAEliminar);
            db.deleteCitasByPaciente(registroAEliminar);
            mostrarAlerta('Paciente eliminado exitosamente', 'success');
            cargarPacientes();
            cargarOpcionesPacientes();
            cargarCitas();
        } else if (tipoRegistroAEliminar === 'doctor') {
            db.deleteDoctor(registroAEliminar);
            db.deleteCitasByDoctor(registroAEliminar);
            mostrarAlerta('Doctor eliminado exitosamente', 'success');
            cargarDoctores();
            cargarOpcionesDoctores();
            cargarCitas();
        } else if (tipoRegistroAEliminar === 'cita') {
            db.deleteCita(registroAEliminar);
            mostrarAlerta('Cita eliminada exitosamente', 'success');
            cargarCitas();
        }
        modalConfirmar.hide();
    });

    // Navegación
    document.getElementById('navPacientes').addEventListener('click', function (e) {
        e.preventDefault();
        mostrarSeccion('pacientes');
    });

    document.getElementById('navDoctores').addEventListener('click', function (e) {
        e.preventDefault();
        mostrarSeccion('doctores');
    });

    document.getElementById('navCitas').addEventListener('click', function (e) {
        e.preventDefault();
        mostrarSeccion('citas');
    });
});
