$(document).ready(function() {
    // Array para almacenar las personas
    let personas = [];
    let contadorId = 1;

    // Función para validar solo letras (incluye espacios y acentos)
    function validarSoloLetras(texto) {
        const regex = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;
        return regex.test(texto);
    }

    // Función para validar solo números
    function validarSoloNumeros(texto) {
        const regex = /^\d+$/;
        return regex.test(texto);
    }

    // Función para validar email
    function validarEmail(email) {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    }

    // Función para validar el formulario completo
    function validarFormulario(nombre, apellido, dni, email) {
        let esValido = true;

        // Limpiar errores anteriores
        $('.error-message').text('');
        $('input').removeClass('error');

        // Validar nombre
        if (!nombre.trim()) {
            $('#errorNombre').text('El nombre es requerido');
            $('#nombre').addClass('error');
            esValido = false;
        } else if (!validarSoloLetras(nombre)) {
            $('#errorNombre').text('El nombre solo debe contener letras');
            $('#nombre').addClass('error');
            esValido = false;
        }

        // Validar apellido
        if (!apellido.trim()) {
            $('#errorApellido').text('El apellido es requerido');
            $('#apellido').addClass('error');
            esValido = false;
        } else if (!validarSoloLetras(apellido)) {
            $('#errorApellido').text('El apellido solo debe contener letras');
            $('#apellido').addClass('error');
            esValido = false;
        }

        // Validar DNI
        if (!dni.trim()) {
            $('#errorDni').text('El DNI es requerido');
            $('#dni').addClass('error');
            esValido = false;
        } else if (!validarSoloNumeros(dni)) {
            $('#errorDni').text('El DNI solo debe contener números');
            $('#dni').addClass('error');
            esValido = false;
        } else if (dni.length < 7 || dni.length > 8) {
            $('#errorDni').text('El DNI debe tener entre 7 y 8 dígitos');
            $('#dni').addClass('error');
            esValido = false;
        } else {
            // Verificar si el DNI ya existe
            const dniExistente = personas.some(persona => persona.dni === dni);
            if (dniExistente) {
                $('#errorDni').text('Este DNI ya está registrado');
                $('#dni').addClass('error');
                esValido = false;
            }
        }

        // Validar email
        if (!email.trim()) {
            $('#errorEmail').text('El correo electrónico es requerido');
            $('#email').addClass('error');
            esValido = false;
        } else if (!validarEmail(email)) {
            $('#errorEmail').text('Ingrese un correo electrónico válido');
            $('#email').addClass('error');
            esValido = false;
        }

        return esValido;
    }

    // Función para actualizar la tabla usando DOM
    function actualizarTabla() {
        const tbody = $('#tablaBody');
        tbody.empty(); // Limpiar tabla

        if (personas.length === 0) {
            // Mostrar mensaje cuando no hay datos
            tbody.append(`
                <tr class="empty-row">
                    <td colspan="6">No hay personas registradas</td>
                </tr>
            `);
        } else {
            // Recorrer el array y agregar filas
            personas.forEach((persona, index) => {
                const fila = `
                    <tr data-id="${persona.id}">
                        <td>${index + 1}</td>
                        <td>${escapeHtml(persona.nombre)}</td>
                        <td>${escapeHtml(persona.apellido)}</td>
                        <td>${persona.dni}</td>
                        <td>${escapeHtml(persona.email)}</td>
                        <td>
                            <button class="btn-eliminar" data-id="${persona.id}">Eliminar</button>
                        </td>
                    </tr>
                `;
                tbody.append(fila);
            });

            // Agregar eventos a los botones de eliminar
            $('.btn-eliminar').on('click', function() {
                const id = $(this).data('id');
                eliminarPersona(id);
            });
        }
    }

    // Función para escapar HTML y prevenir XSS
    function escapeHtml(texto) {
        const mapa = {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;'
        };
        return texto.replace(/[&<>"']/g, function(m) { return mapa[m]; });
    }

    // Función para agregar una nueva persona
    function agregarPersona(event) {
        event.preventDefault();

        // Obtener valores del formulario
        const nombre = $('#nombre').val().trim();
        const apellido = $('#apellido').val().trim();
        const dni = $('#dni').val().trim();
        const email = $('#email').val().trim();

        // Validar formulario
        if (validarFormulario(nombre, apellido, dni, email)) {
            // Crear nueva persona
            const nuevaPersona = {
                id: contadorId++,
                nombre: nombre,
                apellido: apellido,
                dni: dni,
                email: email
            };

            // Agregar al array
            personas.push(nuevaPersona);
            
            // Actualizar tabla
            actualizarTabla();
            
            // Limpiar formulario
            limpiarFormulario();
            
            // Mostrar mensaje de éxito (opcional)
            mostrarMensajeExito('Persona agregada correctamente');
        }
    }

    // Función para eliminar una persona
    function eliminarPersona(id) {
        if (confirm('¿Está seguro de eliminar este registro?')) {
            // Filtrar el array para eliminar la persona
            personas = personas.filter(persona => persona.id !== id);
            
            // Actualizar tabla
            actualizarTabla();
            
            // Mostrar mensaje de éxito
            mostrarMensajeExito('Persona eliminada correctamente');
        }
    }

    // Función para limpiar el formulario
    function limpiarFormulario() {
        $('#registroForm')[0].reset();
        $('.error-message').text('');
        $('input').removeClass('error');
    }

    // Función para mostrar mensaje de éxito
    function mostrarMensajeExito(mensaje) {
        // Crear elemento de mensaje flotante
        const mensajeDiv = $('<div>', {
            class: 'mensaje-exito',
            text: mensaje,
            css: {
                position: 'fixed',
                top: '20px',
                right: '20px',
                background: '#28a745',
                color: 'white',
                padding: '15px 20px',
                borderRadius: '5px',
                zIndex: 1000,
                boxShadow: '0 2px 10px rgba(0,0,0,0.2)',
                animation: 'slideIn 0.5s ease-out'
            }
        });

        $('body').append(mensajeDiv);

        // Eliminar mensaje después de 3 segundos
        setTimeout(() => {
            mensajeDiv.fadeOut(300, function() {
                $(this).remove();
            });
        }, 3000);
    }

    // Validación en tiempo real para el campo nombre
    $('#nombre').on('input', function() {
        const valor = $(this).val();
        if (valor && !validarSoloLetras(valor)) {
            $('#errorNombre').text('Solo se permiten letras');
            $(this).addClass('error');
        } else {
            $('#errorNombre').text('');
            $(this).removeClass('error');
        }
    });

    // Validación en tiempo real para el campo apellido
    $('#apellido').on('input', function() {
        const valor = $(this).val();
        if (valor && !validarSoloLetras(valor)) {
            $('#errorApellido').text('Solo se permiten letras');
            $(this).addClass('error');
        } else {
            $('#errorApellido').text('');
            $(this).removeClass('error');
        }
    });

    // Validación en tiempo real para el campo DNI
    $('#dni').on('input', function() {
        const valor = $(this).val();
        if (valor && !validarSoloNumeros(valor)) {
            $('#errorDni').text('Solo se permiten números');
            $(this).addClass('error');
        } else if (valor && (valor.length < 7 || valor.length > 8)) {
            $('#errorDni').text('El DNI debe tener entre 7 y 8 dígitos');
            $(this).addClass('error');
        } else {
            $('#errorDni').text('');
            $(this).removeClass('error');
        }
    });

    // Validación en tiempo real para el campo email
    $('#email').on('input', function() {
        const valor = $(this).val();
        if (valor && !validarEmail(valor)) {
            $('#errorEmail').text('Ingrese un email válido');
            $(this).addClass('error');
        } else {
            $('#errorEmail').text('');
            $(this).removeClass('error');
        }
    });

    // Evento submit del formulario
    $('#registroForm').on('submit', agregarPersona);

    // Evento del botón limpiar
    $('#btnLimpiar').on('click', limpiarFormulario);

    // Agregar estilos de animación
    $('head').append(`
        <style>
            @keyframes slideIn {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            
            .btn-eliminar {
                background: #dc3545;
                color: white;
                border: none;
                padding: 5px 10px;
                border-radius: 3px;
                cursor: pointer;
                font-size: 12px;
                transition: all 0.3s;
            }
            
            .btn-eliminar:hover {
                background: #c82333;
                transform: scale(1.05);
            }
            
            input.error {
                border-color: #dc3545;
                background-color: #fff8f8;
            }
            
            .form-group {
                position: relative;
            }
            
            .error-message {
                font-size: 12px;
                color: #dc3545;
                margin-top: 5px;
                display: block;
            }
        </style>
    `);
});
