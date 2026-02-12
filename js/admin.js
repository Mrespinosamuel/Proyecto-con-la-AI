// ==================== VARIABLES ====================
const modalConfirmar = new bootstrap.Modal(document.getElementById('modalConfirmar'));
let operacionEnCurso = null;

// ==================== UTILIDADES ====================
function mostrarAlerta(mensaje, tipo) {
    const contenedores = {
        'importacion': 'mensajeImportacion',
        'exportacion': 'mensajeExportacion'
    };

    const contenedor = document.getElementById(contenedores[operacionEnCurso] || 'mensajeImportacion');
    const alerta = document.createElement('div');
    alerta.className = `alert alert-${tipo} alert-dismissible fade show mt-3`;
    alerta.innerHTML = `
        ${mensaje}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    contenedor.innerHTML = '';
    contenedor.appendChild(alerta);
}

function obtenerDatos() {
    return {
        pacientes: JSON.parse(localStorage.getItem('pacientes') || '[]'),
        doctores: JSON.parse(localStorage.getItem('doctores') || '[]'),
        citas: JSON.parse(localStorage.getItem('citas') || '[]')
    };
}

function guardarDatos(datos) {
    localStorage.setItem('pacientes', JSON.stringify(datos.pacientes || []));
    localStorage.setItem('doctores', JSON.stringify(datos.doctores || []));
    localStorage.setItem('citas', JSON.stringify(datos.citas || []));
}

// ==================== IMPORTACIÓN DE DATOS ====================
document.getElementById('btnCargarEjemplos').addEventListener('click', function () {
    operacionEnCurso = 'importacion';

    // Datos de ejemplo
    const datosEjemplo = {
        pacientes: [
            {
                id: 1707600000001,
                nombre: "Juan Carlos López",
                cedulla: "1234567890",
                edad: 35,
                genero: "Masculino",
                telefono: "3015551234",
                email: "juan@email.com",
                direccion: "Calle 5 #123, Apt 401",
                fechaRegistro: "2025-02-10T10:00:00.000Z"
            },
            {
                id: 1707600000002,
                nombre: "María Alejandra Rodríguez",
                cedulla: "1234567891",
                edad: 28,
                genero: "Femenino",
                telefono: "3015551235",
                email: "maria@email.com",
                direccion: "Carrera 7 #456",
                fechaRegistro: "2025-02-10T10:15:00.000Z"
            },
            {
                id: 1707600000003,
                nombre: "Carlos Eduardo García",
                cedulla: "1234567892",
                edad: 52,
                genero: "Masculino",
                telefono: "3015551236",
                email: "carlos@email.com",
                direccion: "Avenida 9 #789",
                fechaRegistro: "2025-02-10T10:30:00.000Z"
            },
            {
                id: 1707600000004,
                nombre: "Lucia Fernández Martínez",
                cedulla: "1234567893",
                edad: 41,
                genero: "Femenino",
                telefono: "3015551237",
                email: "lucia@email.com",
                direccion: "Calle 10 #345",
                fechaRegistro: "2025-02-10T10:45:00.000Z"
            },
            {
                id: 1707600000005,
                nombre: "Andrés Felipe Moreno",
                cedulla: "1234567894",
                edad: 33,
                genero: "Masculino",
                telefono: "3015551238",
                email: "andres@email.com",
                direccion: "Carrera 15 #567",
                fechaRegistro: "2025-02-10T11:00:00.000Z"
            }
        ],
        doctores: [
            {
                id: 1707600100001,
                nombre: "Dra. María García Silva",
                cedulla: "9876543210",
                especialidad: "Cardiología",
                licencia: "MED-2024-001",
                telefono: "3005552345",
                email: "maria.garcia@hospital.com",
                horario: "Lunes a Viernes 08:00-16:00",
                fechaRegistro: "2025-02-10T09:00:00.000Z"
            },
            {
                id: 1707600100002,
                nombre: "Dr. Roberto Jerez Pérez",
                cedulla: "9876543211",
                especialidad: "Neurología",
                licencia: "MED-2024-002",
                telefono: "3005552346",
                email: "roberto.jerez@hospital.com",
                horario: "Martes a Sábado 09:00-17:00",
                fechaRegistro: "2025-02-10T09:15:00.000Z"
            },
            {
                id: 1707600100003,
                nombre: "Dra. Catalina Ospina López",
                cedulla: "9876543212",
                especialidad: "Pediatría",
                licencia: "MED-2024-003",
                telefono: "3005552347",
                email: "catalina.ospina@hospital.com",
                horario: "Lunes a Viernes 07:00-15:00",
                fechaRegistro: "2025-02-10T09:30:00.000Z"
            },
            {
                id: 1707600100004,
                nombre: "Dr. Felipe Martínez Ruiz",
                cedulla: "9876543213",
                especialidad: "Traumatología",
                licencia: "MED-2024-004",
                telefono: "3005552348",
                email: "felipe.martinez@hospital.com",
                horario: "Miércoles a Domingo 10:00-18:00",
                fechaRegistro: "2025-02-10T09:45:00.000Z"
            },
            {
                id: 1707600100005,
                nombre: "Dra. Sofia Herrera Campos",
                cedulla: "9876543214",
                especialidad: "Dermatología",
                licencia: "MED-2024-005",
                telefono: "3005552349",
                email: "sofia.herrera@hospital.com",
                horario: "Lunes a Viernes 10:00-18:00",
                fechaRegistro: "2025-02-10T10:00:00.000Z"
            },
            {
                id: 1707600100006,
                nombre: "Dr. Gustavo Morales García",
                cedulla: "9876543215",
                especialidad: "Oftalmología",
                licencia: "MED-2024-006",
                telefono: "3005552350",
                email: "gustavo.morales@hospital.com",
                horario: "Martes a Viernes 08:00-16:00",
                fechaRegistro: "2025-02-10T10:15:00.000Z"
            }
        ],
        citas: [
            {
                id: 1707600200001,
                pacienteId: 1707600000001,
                doctorId: 1707600100001,
                fecha: "2026-02-15",
                hora: "10:00",
                motivo: "Revisión cardiovascular periódica",
                estado: "Programada",
                fechaRegistro: "2025-02-10T11:00:00.000Z"
            },
            {
                id: 1707600200002,
                pacienteId: 1707600000002,
                doctorId: 1707600100002,
                fecha: "2026-02-16",
                hora: "14:30",
                motivo: "Evaluación neurológica",
                estado: "Programada",
                fechaRegistro: "2025-02-10T11:15:00.000Z"
            },
            {
                id: 1707600200003,
                pacienteId: 1707600000003,
                doctorId: 1707600100003,
                fecha: "2026-02-17",
                hora: "09:00",
                motivo: "Examen pediátrico anual",
                estado: "Programada",
                fechaRegistro: "2025-02-10T11:30:00.000Z"
            },
            {
                id: 1707600200004,
                pacienteId: 1707600000004,
                doctorId: 1707600100004,
                fecha: "2026-02-18",
                hora: "15:00",
                motivo: "Evaluación de lesión en rodilla",
                estado: "Completada",
                fechaRegistro: "2025-02-10T11:45:00.000Z"
            }
        ]
    };

    guardarDatos(datosEjemplo);
    mostrarAlerta('✓ Datos de ejemplo cargados exitosamente. Recarga la página principal para verlos.', 'success');
});

document.getElementById('archivoImportar').addEventListener('change', function (e) {
    const archivo = e.target.files[0];
    if (!archivo) return;

    operacionEnCurso = 'importacion';

    const lector = new FileReader();
    lector.onload = function (evento) {
        try {
            const datos = JSON.parse(evento.target.result);

            // Validar estructura
            if (!datos.pacientes || !datos.doctores || !datos.citas) {
                throw new Error('El archivo JSON no tiene la estructura correcta');
            }

            guardarDatos(datos);
            mostrarAlerta('✓ Datos importados exitosamente. Recarga la página principal para verlos.', 'success');
            document.getElementById('archivoImportar').value = '';
        } catch (error) {
            mostrarAlerta('✗ Error al importar: ' + error.message, 'danger');
        }
    };

    lector.readAsText(archivo);
});

// ==================== EXPORTACIÓN DE DATOS ====================
document.getElementById('btnExportarJSON').addEventListener('click', function () {
    const datos = obtenerDatos();
    const json = JSON.stringify(datos, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const enlace = document.createElement('a');
    enlace.href = url;
    enlace.download = `hospital_datos_${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(enlace);
    enlace.click();
    document.body.removeChild(enlace);
    URL.revokeObjectURL(url);

    operacionEnCurso = 'exportacion';
    mostrarAlerta('✓ Datos descargados exitosamente', 'success');
});

document.getElementById('btnCopiarAlPortapapeles').addEventListener('click', function () {
    const datos = obtenerDatos();
    const json = JSON.stringify(datos, null, 2);

    navigator.clipboard.writeText(json).then(() => {
        operacionEnCurso = 'exportacion';
        mostrarAlerta('✓ Datos copiados al portapapeles', 'success');
    }).catch(() => {
        operacionEnCurso = 'exportacion';
        mostrarAlerta('✗ No se pudo copiar al portapapeles', 'danger');
    });
});

// ==================== ESTADÍSTICAS ====================
document.getElementById('btnVerEstadisticas').addEventListener('click', function () {
    const datos = obtenerDatos();
    const seccion = document.getElementById('seccionEstadisticas');

    // Contar registros
    document.getElementById('totalPacientes').textContent = datos.pacientes.length;
    document.getElementById('totalDoctores').textContent = datos.doctores.length;
    document.getElementById('totalCitas').textContent = datos.citas.length;

    // Citas por estado
    const citasPorEstado = {};
    datos.citas.forEach(cita => {
        citasPorEstado[cita.estado] = (citasPorEstado[cita.estado] || 0) + 1;
    });

    const listaCitasPorEstado = document.getElementById('listaCitasPorEstado');
    listaCitasPorEstado.innerHTML = '';
    Object.entries(citasPorEstado).forEach(([estado, cantidad]) => {
        const li = document.createElement('li');
        li.innerHTML = `<strong>${estado}:</strong> ${cantidad}`;
        listaCitasPorEstado.appendChild(li);
    });

    // Especialidades
    const especialidades = {};
    datos.doctores.forEach(doctor => {
        especialidades[doctor.especialidad] = (especialidades[doctor.especialidad] || 0) + 1;
    });

    const listaEspecialidades = document.getElementById('listaEspecialidades');
    listaEspecialidades.innerHTML = '';
    Object.entries(especialidades).forEach(([esp, cantidad]) => {
        const li = document.createElement('li');
        li.innerHTML = `<strong>${esp}:</strong> ${cantidad}`;
        listaEspecialidades.appendChild(li);
    });

    seccion.style.display = 'block';
});

document.getElementById('btnVerDatos').addEventListener('click', function () {
    const datos = obtenerDatos();
    const seccion = document.getElementById('seccionVistaPrevia');
    const textarea = document.getElementById('previewJSON');

    textarea.value = JSON.stringify(datos, null, 2);
    seccion.style.display = 'block';

    // Scroll a la sección
    seccion.scrollIntoView({ behavior: 'smooth' });
});

// ==================== LIMPIAR DATOS ====================
document.getElementById('btnLimpiarTodo').addEventListener('click', function () {
    document.getElementById('mensajeConfirmacion').textContent =
        'Está a punto de eliminar TODOS los datos (pacientes, doctores y citas). Esta acción NO se puede deshacer. ¿Está seguro?';

    document.getElementById('btnConfirmar').onclick = function () {
        localStorage.clear();
        modalConfirmar.hide();

        mostrarAlerta('✓ Todos los datos han sido eliminados. Recarga la página principal.', 'warning');
    };

    modalConfirmar.show();
});

// ==================== NAVEGACIÓN ====================
document.getElementById('btnVolver').addEventListener('click', function () {
    window.location.href = 'index.html';
});
