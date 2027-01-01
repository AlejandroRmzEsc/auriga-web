/* ==========================================================================
   1. CONTENIDO EDITABLE
   ========================================================================== */

const CONTENIDO = {
    // true: muestra las etiquetas "por confirmar" y "ejemplo"
    borrador: true,

    // CARTELERA DEL MES
    // 1. Cambia "mes" (AAAA-MM); vacío muestra el mes en curso
    // 2. Agrega un bloque { } por evento; solo se ven los de ese mes
    mes: '2027-01',

    // fecha: AAAA-MM-DD
    // plan: define el color (sabores, momentos, encuentros o experiencias)
    // texto: resumen del inicio | detalle: descripción de la página de eventos
    // imagen: opcional, por ejemplo "assets/fotos/reyes.webp"
    eventos: [
        {
            fecha: '2027-01-06',
            plan: 'momentos',
            titulo: 'Tarde de Reyes',
            texto: 'Descripción rápida del evento o dinámica del mes.',
            detalle: 'Aquí va la descripción amplia del evento: qué habrá, para quién es, si necesita registro, qué incluye y cualquier dato que ayude a planear la visita.',
            hora: '',
            lugar: '',
            imagen: '',
            ejemplo: true,
        },
        {
            fecha: '2027-01-16',
            plan: 'sabores',
            titulo: 'Música en vivo',
            texto: 'Descripción rápida del evento o dinámica del mes.',
            detalle: 'Aquí va la descripción amplia del evento: qué habrá, para quién es, si necesita registro, qué incluye y cualquier dato que ayude a planear la visita.',
            hora: '',
            lugar: '',
            imagen: '',
            ejemplo: true,
        },
        {
            fecha: '2027-01-20',
            plan: 'experiencias',
            titulo: 'Torneo de boliche',
            texto: 'Descripción rápida del evento o dinámica del mes.',
            detalle: 'Aquí va la descripción amplia del evento: qué habrá, para quién es, si necesita registro, qué incluye y cualquier dato que ayude a planear la visita.',
            hora: '',
            lugar: '',
            imagen: '',
            ejemplo: true,
        },
        {
            fecha: '2027-02-14',
            plan: 'encuentros',
            titulo: 'Plan de San Valentín',
            texto: 'Descripción rápida del evento o dinámica del mes.',
            detalle: 'Aquí va la descripción amplia del evento: qué habrá, para quién es, si necesita registro, qué incluye y cualquier dato que ayude a planear la visita.',
            hora: '',
            lugar: '',
            imagen: '',
            ejemplo: true,
        },
        {
            fecha: '2027-02-24',
            plan: 'sabores',
            titulo: 'Noche de sabores',
            texto: 'Descripción rápida del evento o dinámica del mes.',
            detalle: 'Aquí va la descripción amplia del evento: qué habrá, para quién es, si necesita registro, qué incluye y cualquier dato que ayude a planear la visita.',
            hora: '',
            lugar: '',
            imagen: '',
            ejemplo: true,
        },
        {
            fecha: '2027-03-20',
            plan: 'experiencias',
            titulo: 'Pop up de primavera',
            texto: 'Descripción rápida del evento o dinámica del mes.',
            detalle: 'Aquí va la descripción amplia del evento: qué habrá, para quién es, si necesita registro, qué incluye y cualquier dato que ayude a planear la visita.',
            hora: '',
            lugar: '',
            imagen: '',
            ejemplo: true,
        },
    ],

    // COLABORACIONES
    // Agrega un bloque { } por marca; se muestran en este orden
    // plan: define el color | imagen: opcional, igual que en los eventos
    colaboraciones: [
        {
            marca: 'Marca de ejemplo 1',
            tipo: 'Activación de marca',
            plan: 'momentos',
            texto: 'Prueba de producto con juegos y premios en el pasillo principal.',
            duracion: '3 días',
            imagen: '',
            ejemplo: true,
        },
        {
            marca: 'Marca de ejemplo 2',
            tipo: 'Pop up',
            plan: 'sabores',
            texto: 'Tienda temporal con menú especial para presentar un lanzamiento.',
            duracion: '2 semanas',
            imagen: '',
            ejemplo: true,
        },
        {
            marca: 'Marca de ejemplo 3',
            tipo: 'Takeover',
            plan: 'experiencias',
            texto: 'La plaza completa con la imagen de la marca: elevadores, mupis y pendones.',
            duracion: '1 mes',
            imagen: '',
            ejemplo: true,
        },
        {
            marca: 'Marca de ejemplo 4',
            tipo: 'Patrocinio',
            plan: 'encuentros',
            texto: 'Una clase abierta de bienestar cada sábado, con la marca como anfitriona.',
            duracion: '8 sábados',
            imagen: '',
            ejemplo: true,
        },
        {
            marca: 'Marca de ejemplo 5',
            tipo: 'Espacio publicitario',
            plan: 'momentos',
            texto: 'Campaña de temporada en tótems y tapiales de la planta baja.',
            duracion: '6 semanas',
            imagen: '',
            ejemplo: true,
        },
    ],

    // FOTOS DE "TRAE TU MARCA A LA PLAZA"
    // Ruta de cada foto, por ejemplo "assets/fotos/popup.webp"; vacío muestra el aviso
    muestras: {
        dias: '',
        renta: '',
        campana: '',
    },

    // Ruta del video, por ejemplo: "assets/video/recorrido.mp4"
    video: '',

    // Correo de destino por opción del formulario; general es el del pie de página
    correos: {
        renta: 'brenda.ramirez@espacio.com.mx',
        publicidad: 'brenda.ramirez@espacio.com.mx',
        general: 'brenda.ramirez@espacio.com.mx',
    },
    correosConfirmados: false,

    direccion: 'Av. Real San Agustín, Zona San Agustín, 66278 San Pedro Garza García, N.L.',
    // Punto exacto del pin en el mapa: latitud,longitud
    coordenadas: '25.64894,-100.33933',
    // Formato: { dias: "Lunes a jueves", horas: "11:00 a 21:00" }
    horarios: [],
    telefono: '',
    // Lugares conocidos cerca de la plaza
    cercanos: [
        'Plaza Fiesta San Agustín',
        'Soriana Súper San Agustín',
        'Fashion Drive',
        'Plaza Saaghi',
    ],

    // plan: uno o varios; el primero define el color
    // sabores: comida | momentos: entretenimiento
    // encuentros: bienestar y servicios | experiencias: tiendas y belleza
    // imagen: opcional, por ejemplo "assets/locales/barbie.webp"
    locales: [
        {
            nombre: 'Asiana',
            giro: 'Restaurantes',
            plan: ['sabores'],
            info: 'Fusión asiática.',
            ubicacion: '',
            telefono: '',
            instagram: '',
            facebook: '',
            web: '',
        },
        {
            nombre: 'Barbie Dream Lounge',
            giro: 'Restaurantes',
            plan: ['sabores', 'momentos'],
            info: 'Restaurante temático de Barbie.',
            imagen: 'assets/locales/barbie.webp',
            ubicacion: '',
            telefono: '',
            instagram: '',
            facebook: '',
            web: '',
        },
        {
            nombre: 'Bowler',
            giro: 'Boliche',
            plan: ['momentos', 'experiencias'],
            info: 'Boliche con bar y restaurante.',
            ubicacion: '',
            telefono: '',
            instagram: '',
            facebook: '',
            web: '',
        },
        {
            nombre: 'Enigma Rooms',
            giro: 'Juegos',
            plan: ['momentos', 'experiencias'],
            info: 'Cuartos de escape con distintos escenarios.',
            ubicacion: '',
            telefono: '',
            instagram: '',
            facebook: '',
            web: '',
        },
        {
            nombre: 'FastKart',
            giro: 'Karting',
            plan: ['momentos', 'experiencias'],
            info: 'Pista de go karts bajo techo.',
            ubicacion: '',
            telefono: '',
            instagram: '',
            facebook: '',
            web: '',
        },
        {
            nombre: 'Glowy',
            giro: 'Belleza y salud',
            plan: ['experiencias', 'encuentros'],
            info: 'Belleza y cuidado personal.',
            ubicacion: '',
            telefono: '',
            instagram: '',
            facebook: '',
            web: '',
        },
        {
            nombre: 'Hello Kitty Burgerland',
            giro: 'Restaurantes',
            plan: ['sabores', 'momentos'],
            info: 'Hamburguesas en un espacio temático de Hello Kitty.',
            ubicacion: '',
            telefono: '',
            instagram: '',
            facebook: '',
            web: '',
        },
        {
            nombre: 'Helwe',
            giro: 'Belleza y salud',
            plan: ['experiencias', 'encuentros'],
            info: 'Salón de belleza.',
            ubicacion: '',
            telefono: '',
            instagram: '',
            facebook: '',
            web: '',
        },
        {
            nombre: "John Ham's",
            giro: 'Restaurantes',
            plan: ['sabores'],
            info: 'Platillos de carne, sobre todo jamón.',
            ubicacion: '',
            telefono: '',
            instagram: '',
            facebook: '',
            web: '',
        },
        {
            nombre: 'Kosmilk Cereal Bar',
            giro: 'Restaurantes',
            plan: ['sabores'],
            info: 'Cereales y malteadas.',
            ubicacion: '',
            telefono: '',
            instagram: '',
            facebook: '',
            web: '',
        },
        {
            nombre: 'La Mazatleca',
            giro: 'Restaurantes',
            plan: ['sabores'],
            info: 'Mariscos al estilo de Mazatlán.',
            ubicacion: '',
            telefono: '',
            instagram: '',
            facebook: '',
            web: '',
        },
        {
            nombre: 'La Vetem',
            giro: 'Tiendas',
            plan: ['experiencias'],
            info: 'Joyería.',
            ubicacion: '',
            telefono: '',
            instagram: '',
            facebook: '',
            web: '',
        },
        {
            nombre: 'Lindo y Querido',
            giro: 'Restaurantes',
            plan: ['sabores'],
            info: 'Cocina mexicana contemporánea.',
            ubicacion: '',
            telefono: '',
            instagram: '',
            facebook: '',
            web: '',
        },
        {
            nombre: 'Maison Croque',
            giro: 'Restaurantes',
            plan: ['sabores'],
            info: 'Cocina francesa.',
            ubicacion: '',
            telefono: '',
            instagram: '',
            facebook: '',
            web: '',
        },
        {
            nombre: 'Match Case',
            giro: 'Tiendas',
            plan: ['experiencias'],
            info: 'Fundas y accesorios para celular.',
            ubicacion: '',
            telefono: '',
            instagram: '',
            facebook: '',
            web: '',
        },
        {
            nombre: 'Mr. Elotero',
            giro: 'Restaurantes',
            plan: ['sabores'],
            info: 'Elotes y botanas.',
            ubicacion: '',
            telefono: '',
            instagram: '',
            facebook: '',
            web: '',
        },
        {
            nombre: 'Nikkori',
            giro: 'Restaurantes',
            plan: ['sabores'],
            info: 'Sushi.',
            ubicacion: '',
            telefono: '',
            instagram: '',
            facebook: '',
            web: '',
        },
        {
            nombre: 'Playtica',
            giro: 'Juegos',
            plan: ['momentos', 'experiencias'],
            info: 'Juegos y entretenimiento para niños.',
            ubicacion: '',
            telefono: '',
            instagram: '',
            facebook: '',
            web: '',
        },
        {
            nombre: 'Renovarsce',
            giro: 'Belleza y salud',
            plan: ['experiencias', 'encuentros'],
            info: 'Clínica de medicina regenerativa.',
            ubicacion: '',
            telefono: '',
            instagram: '',
            facebook: '',
            web: '',
        },
        {
            nombre: 'Santa Clara',
            giro: 'Islas',
            plan: ['sabores'],
            info: 'Helados y productos lácteos.',
            ubicacion: '',
            telefono: '',
            instagram: '',
            facebook: '',
            web: '',
        },
        {
            nombre: 'The Oven Pizzatto',
            giro: 'Restaurantes',
            plan: ['sabores'],
            info: 'Pizzas artesanales.',
            ubicacion: '',
            telefono: '',
            instagram: '',
            facebook: '',
            web: '',
        },
        {
            nombre: 'We Love Burgers',
            giro: 'Restaurantes',
            plan: ['sabores'],
            info: 'Hamburguesas artesanales.',
            ubicacion: '',
            telefono: '',
            instagram: '',
            facebook: '',
            web: '',
        },
        {
            nombre: 'World Gym',
            giro: 'Gimnasio',
            plan: ['encuentros'],
            info: 'Gimnasio.',
            ubicacion: '',
            telefono: '',
            instagram: '',
            facebook: '',
            web: '',
        },
    ],
};

/* ==========================================================================
   2. UTILIDADES
   ========================================================================== */

const raiz = document.documentElement;
const menosMovimiento = matchMedia('(prefers-reduced-motion: reduce)');

const buscar = (selector, base = document) => base.querySelector(selector);
const buscarTodos = (selector, base = document) => [...base.querySelectorAll(selector)];
const limitar = (numero) => Math.min(1, Math.max(0, numero));

// Evita que un texto se interprete como HTML
const escapar = (texto) => String(texto).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

// Quita acentos y mayúsculas para comparar
const normalizar = (texto) =>
    texto
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase();

const crearFigura = (nombre) =>
    `<svg viewBox="0 0 100 100" aria-hidden="true"><use href="#${nombre}"/></svg>`;

// Formas que acompañan a los eventos
const FIGURAS_EVENTO = ['rombo', 'circulo', 'triangulo', 'lente'];

const crearNota = (texto) => `<span class="nota">${texto}</span>`;

/* ==========================================================================
   3. PARTES COMUNES
   ========================================================================== */

function iniciarFiguras() {
    const contenedor = document.createElement('div');
    contenedor.className = 'figuras';
    contenedor.setAttribute('aria-hidden', 'true');
    contenedor.innerHTML = `<svg>${FIGURAS}</svg>`;
    document.body.prepend(contenedor);

    buscarTodos('[data-figura]').forEach((elemento) => {
        elemento.innerHTML = crearFigura(elemento.dataset.figura);
    });
}

function iniciarMuestras() {
    buscarTodos('[data-muestra]').forEach((elemento) => {
        const imagen = CONTENIDO.muestras[elemento.dataset.muestra];
        if (imagen) {
            elemento.innerHTML = `<img src="${escapar(imagen)}" alt="" loading="lazy">`;
        } else {
            elemento.insertAdjacentHTML('beforeend', crearNota('Ejemplo pendiente'));
        }
    });
}

function iniciarMenu() {
    const menu = buscar('.menu');
    const boton = buscar('.abrir');

    const cambiar = (abierto) => {
        menu.classList.toggle('abierto', abierto);
        boton.setAttribute('aria-expanded', abierto);
        boton.textContent = abierto ? 'Cerrar' : 'Menú';
        document.body.style.overflow = abierto ? 'hidden' : '';
    };

    boton.addEventListener('click', () => cambiar(!menu.classList.contains('abierto')));

    // Al regresar con el botón atrás, el menú aparece cerrado
    addEventListener('pageshow', (evento) => evento.persisted && cambiar(false));

    document.addEventListener('keydown', (evento) => {
        if (evento.key === 'Escape' && menu.classList.contains('abierto')) {
            cambiar(false);
            boton.focus();
        }
    });
}

function mostrarDatos() {
    const lugar = encodeURIComponent(`Áuriga San Pedro, ${CONTENIDO.direccion}`);
    const mapa = buscar('.mapa iframe');
    const horarios = CONTENIDO.horarios
        .map(({ dias, horas }) => `${escapar(dias)}: ${escapar(horas)}`)
        .join('<br>');

    buscarTodos('[data-direccion]').forEach((elemento) => {
        elemento.textContent = CONTENIDO.direccion;
    });

    buscarTodos('[data-horarios]').forEach((elemento) => {
        elemento.innerHTML = horarios || crearNota('Horarios por confirmar');
    });

    buscarTodos('[data-telefono]').forEach((elemento) => {
        const { telefono } = CONTENIDO;
        elemento.innerHTML = telefono
            ? `<a href="tel:${telefono.replace(/[^\d+]/g, '')}">${escapar(telefono)}</a>`
            : crearNota('Teléfono por confirmar');
    });

    buscarTodos('[data-cercanos]').forEach((lista) => {
        lista.innerHTML = CONTENIDO.cercanos.map((lugar) => `<li>${escapar(lugar)}</li>`).join('');
    });

    buscarTodos('[data-correo]').forEach((enlace) => {
        const correo = CONTENIDO.correos[enlace.dataset.correo];
        enlace.textContent = correo;
        enlace.href = `mailto:${correo}`;
    });

    buscarTodos('[data-correo-nota]').forEach((elemento) => {
        elemento.innerHTML = CONTENIDO.correosConfirmados ? '' : crearNota('Correo por confirmar');
    });

    buscarTodos('[data-maps]').forEach((enlace) => {
        enlace.href = `https://www.google.com/maps/search/?api=1&query=${lugar}`;
    });

    buscarTodos('[data-ruta]').forEach((enlace) => {
        enlace.href = `https://www.google.com/maps/dir/?api=1&destination=${CONTENIDO.coordenadas}`;
    });

    if (mapa) {
        mapa.src = `https://www.google.com/maps?q=${CONTENIDO.coordenadas}&hl=es&z=17&output=embed`;
    }
}

function iniciarScroll() {
    const portada = buscar('.portada');
    const entradas = buscarTodos('[data-entra]');
    const cruces = buscarTodos('[data-cruza]');
    let pendiente = false;

    const actualizar = () => {
        pendiente = false;
        if (menosMovimiento.matches) return;

        const medir = (elemento) => ({ elemento, caja: elemento.getBoundingClientRect() });
        const medidasEntrada = entradas.map(medir);
        const medidasCruce = cruces.map(medir);

        // --p: avance de salida de la portada
        if (portada) {
            portada.style.setProperty('--p', limitar(scrollY / portada.offsetHeight).toFixed(3));
        }

        // --e: avance de entrada desde abajo
        medidasEntrada.forEach(({ elemento, caja }) => {
            const avance = (innerHeight - caja.top) / (innerHeight * 0.55);
            elemento.style.setProperty('--e', limitar(avance).toFixed(3));
        });

        // --t: recorrido completo por la pantalla
        medidasCruce.forEach(({ elemento, caja }) => {
            const avance = (innerHeight - caja.top) / (innerHeight + caja.height);
            elemento.style.setProperty('--t', limitar(avance).toFixed(3));
        });
    };

    const solicitar = () => {
        if (pendiente) return;
        pendiente = true;
        requestAnimationFrame(actualizar);
    };

    addEventListener('scroll', solicitar, { passive: true });
    addEventListener('resize', solicitar);
    actualizar();
}

/* ==========================================================================
   4. INICIO
   ========================================================================== */

function iniciarVideo() {
    const portada = buscar('.portada');
    if (!portada || !CONTENIDO.video) return;

    const video = document.createElement('video');
    video.src = CONTENIDO.video;
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    video.autoplay = !menosMovimiento.matches;
    video.setAttribute('aria-label', 'Recorrido en video por Áuriga');

    const mostrar = () => {
        const boton = document.createElement('button');
        const rotular = () => {
            boton.textContent = video.paused ? 'Reproducir video' : 'Pausar video';
        };

        boton.type = 'button';
        boton.className = 'pausa';
        boton.addEventListener('click', () => (video.paused ? video.play() : video.pause()));
        video.addEventListener('play', rotular);
        video.addEventListener('pause', rotular);
        rotular();

        portada.append(boton);
        portada.classList.add('con-video');
        buscar('.nota', portada)?.remove();
    };

    video.addEventListener('loadeddata', mostrar, { once: true });
    buscar('.escena').append(video);
}

function iniciarMarcas() {
    const seccion = buscar('.marcas');
    if (!seccion) return;

    const figuras = ['rombo', 'circulo', 'triangulo', 'lente'];
    const nombres = CONTENIDO.locales
        .map(
            ({ nombre }, i) =>
                `<li>${escapar(nombre)}${crearFigura(figuras[i % figuras.length])}</li>`,
        )
        .join('');

    // La lista va dos veces para que el movimiento no se corte
    buscar('.cinta').innerHTML = `<ul>${nombres}</ul><ul aria-hidden="true">${nombres}</ul>`;
}

// Mes de la cartelera con sus eventos en orden
function obtenerCartelera() {
    const hoy = new Date();
    const [anio, mes] = CONTENIDO.mes
        ? CONTENIDO.mes.split('-').map(Number)
        : [hoy.getFullYear(), hoy.getMonth() + 1];
    const clave = `${anio}-${String(mes).padStart(2, '0')}`;
    const esMesActual = anio === hoy.getFullYear() && mes === hoy.getMonth() + 1;

    const eventos = CONTENIDO.eventos
        .filter(({ fecha }) => fecha.startsWith(clave))
        .map((evento, i) => {
            const dia = Number(evento.fecha.slice(8));
            const semana = new Date(anio, mes - 1, dia).toLocaleDateString('es-MX', {
                weekday: 'long',
            });
            return { ...evento, dia, semana, figura: FIGURAS_EVENTO[i % FIGURAS_EVENTO.length] };
        })
        .sort((a, b) => a.dia - b.dia);

    return {
        anio,
        mes,
        eventos,
        nombre: new Date(anio, mes - 1).toLocaleDateString('es-MX', { month: 'long' }),
        hoy: esMesActual ? hoy.getDate() : 0,
    };
}

// Inicio: un cartel por evento; el activo se ensancha
function iniciarCartelera() {
    const lista = buscar('.carteles');
    if (!lista) return;

    const MAXIMO = 5;
    const { nombre, hoy, eventos } = obtenerCartelera();
    const proximos = eventos.filter(({ dia }) => dia >= hoy);
    const visibles = (proximos.length ? proximos : eventos).slice(0, MAXIMO);

    const crearCartel = (evento) => `
        <li class="p-${evento.plan}">
            <a href="eventos.html#dia-${evento.dia}">
                <div class="fondo">${crearFigura(evento.figura)}</div>
                <p class="fecha"><b>${evento.dia}</b>${evento.semana}</p>
                <div class="que">
                    <h3>${escapar(evento.titulo)}</h3>
                    <div class="resumen">
                        <p>${escapar(evento.texto)}</p>
                        ${evento.ejemplo ? crearNota('Ejemplo') : ''}
                    </div>
                </div>
            </a>
        </li>`;

    buscar('.cartelera [data-mes]').textContent = nombre;
    lista.innerHTML =
        visibles.map(crearCartel).join('') ||
        '<li class="vacio">Muy pronto compartiremos los eventos de este mes.</li>';

    const carteles = buscarTodos('a', lista).map((enlace) => enlace.parentElement);
    const activar = (activo) => {
        carteles.forEach((cartel) => cartel.classList.toggle('activo', cartel === activo));
    };

    carteles.forEach((cartel) => {
        cartel.addEventListener('pointerenter', () => activar(cartel));
        cartel.addEventListener('focusin', () => activar(cartel));
    });
    activar(carteles[0]);
}

// Página de eventos: calendario, lista del mes y cards con la descripción
function iniciarCalendario() {
    const seccion = buscar('.calendario');
    if (!seccion) return;

    const SEMANA = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];
    const { anio, mes, nombre, hoy, eventos } = obtenerCartelera();
    const huecos = (new Date(anio, mes - 1, 1).getDay() + 6) % 7;
    const total = new Date(anio, mes, 0).getDate();

    const crearDia = (dia, delDia) => {
        // El primer día se recorre hasta su columna de la semana
        const inicio = dia === 1 ? ` style="grid-column-start: ${huecos + 1}"` : '';
        const clase = dia === hoy ? 'hoy' : '';
        if (!delDia.length) return `<span class="${clase}"${inicio}>${dia}</span>`;

        const titulos = delDia.map(({ titulo }) => escapar(titulo)).join(', ');
        return `
            <a
                class="p-${delDia[0].plan} ${clase}"${inicio}
                href="#dia-${dia}"
                aria-label="${dia} de ${nombre}: ${titulos}"
            >${dia}</a>`;
    };

    const crearRenglon = (evento) => `
        <li>
            <a href="#dia-${evento.dia}">
                <b class="p-${evento.plan}">${evento.dia}</b>
                <span>${escapar(evento.titulo)}<small>${evento.semana}</small></span>
            </a>
        </li>`;

    const crearCard = (evento, i, visibles) => {
        // Solo el primer evento del día lleva id
        const esPrimero = visibles[i - 1]?.dia !== evento.dia;
        const imagen = evento.imagen
            ? `<img src="${escapar(evento.imagen)}" alt="">`
            : `<div class="fondo">${crearFigura(evento.figura)}</div>`;

        return `
            <li${esPrimero ? ` id="dia-${evento.dia}"` : ''}>
                <div class="fecha p-${evento.plan}">
                    ${imagen}
                    <p><b>${evento.dia}</b>${evento.semana}</p>
                </div>
                <div class="que">
                    <h3>${escapar(evento.titulo)}</h3>
                    <p>${escapar(evento.detalle || evento.texto)}</p>
                    <dl>
                        <dt>Horario</dt>
                        <dd>${escapar(evento.hora) || crearNota('Por confirmar')}</dd>
                        <dt>Lugar</dt>
                        <dd>${escapar(evento.lugar) || crearNota('Por confirmar')}</dd>
                    </dl>
                    ${evento.ejemplo ? crearNota('Ejemplo') : ''}
                </div>
            </li>`;
    };

    const dias = Array.from({ length: total }, (_, i) =>
        crearDia(
            i + 1,
            eventos.filter(({ dia }) => dia === i + 1),
        ),
    );

    buscar('[data-mes]', seccion).textContent = nombre;
    buscar('h1 em', seccion).textContent = anio;
    buscar('.semana', seccion).innerHTML = SEMANA.map(
        ([inicial, ...resto]) => `<span>${inicial}<i>${resto.join('')}</i></span>`,
    ).join('');
    buscar('.dias', seccion).innerHTML = dias.join('');
    buscar('.agenda', seccion).innerHTML = eventos.map(crearRenglon).join('');
    buscar('.eventos').innerHTML =
        eventos.map(crearCard).join('') ||
        '<li class="vacio">Muy pronto compartiremos los planes de este mes.</li>';

    // Lleva al día que venía en la dirección
    if (/^#dia-\d+$/.test(location.hash)) location.replace(location.hash);
}

// Colaboraciones: con las flechas, la card de arriba sale y descubre la siguiente
function iniciarBaraja() {
    const mazo = buscar('.mazo');
    if (!mazo) return;

    const lista = CONTENIDO.colaboraciones;
    const total = lista.length;
    let actual = 0;

    const crearNaipe = ({ marca, tipo, plan, texto, duracion, imagen, ejemplo }, i) => `
        <li class="naipe" style="--orden: ${total - i}; --sentido: ${i % 2 ? 1 : -1}">
            <div class="foto p-${plan}">
                ${
                    imagen
                        ? `<img src="${escapar(imagen)}" alt="${escapar(marca)}">`
                        : crearFigura(FIGURAS_EVENTO[i % FIGURAS_EVENTO.length])
                }
                ${ejemplo ? crearNota('Ejemplo, aquí va una foto real') : ''}
            </div>
            <div class="texto">
                <p class="tipo">${escapar(tipo)}</p>
                <h2>${escapar(marca)}</h2>
                <p>${escapar(texto)}</p>
                ${duracion ? `<p class="tipo">${escapar(duracion)} en la plaza</p>` : ''}
            </div>
        </li>`;

    buscar('.baraja', mazo).innerHTML = lista.map(crearNaipe).join('');
    const naipes = buscarTodos('.naipe', mazo);
    const flechas = buscarTodos('[data-paso]', mazo);

    // --sale: 1 si la card ya se fue | --fondo: cuántas tiene encima
    const mostrar = (i) => {
        actual = Math.min(total - 1, Math.max(0, i));
        naipes.forEach((naipe, n) => {
            naipe.inert = n !== actual;
            naipe.style.setProperty('--sale', n < actual ? 1 : 0);
            naipe.style.setProperty('--fondo', Math.min(3.5, Math.max(0, n - actual)));
        });
        flechas.forEach((flecha) => {
            const paso = Number(flecha.dataset.paso);
            const destino = lista[actual + paso];
            const nombre = paso > 0 ? 'Siguiente' : 'Anterior';
            flecha.disabled = !destino;
            flecha.setAttribute('aria-label', destino ? `${nombre}: ${destino.marca}` : nombre);
        });
    };

    flechas.forEach((flecha) => {
        flecha.addEventListener('click', () => mostrar(actual + Number(flecha.dataset.paso)));
    });

    document.addEventListener('keydown', ({ key }) => {
        if (key === 'ArrowRight') mostrar(actual + 1);
        if (key === 'ArrowLeft') mostrar(actual - 1);
    });

    // En celular también se pasa deslizando el dedo
    let inicio = 0;
    mazo.addEventListener('touchstart', ({ touches }) => {
        inicio = touches[0].clientX;
    }, { passive: true });
    mazo.addEventListener('touchend', ({ changedTouches }) => {
        const avance = changedTouches[0].clientX - inicio;
        if (Math.abs(avance) > 50) mostrar(actual + (avance > 0 ? 1 : -1));
    });

    mostrar(0);
}

function iniciarContacto() {
    const formulario = buscar('#formulario');
    if (!formulario) return;

    const ASUNTOS = {
        renta: 'Renta de local',
        publicidad: 'Espacios publicitarios',
    };
    const campos = formulario.elements;

    const enviar = (evento) => {
        evento.preventDefault();

        const correo = CONTENIDO.correos[campos.asunto.value];
        const remitente = campos.empresa.value || campos.nombre.value;
        const asunto = `${ASUNTOS[campos.asunto.value]}: ${remitente}`;
        const mensaje = [
            `Nombre: ${campos.nombre.value}`,
            `Marca o empresa: ${campos.empresa.value}`,
            `Correo: ${campos.correo.value}`,
            `Teléfono: ${campos.telefono.value}`,
            '',
            campos.mensaje.value,
        ].join('\n');

        location.href = `mailto:${correo}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(mensaje)}`;
        buscar('.aviso', formulario).textContent =
            'Tu mensaje está listo en tu programa de correo; solo falta enviarlo. ' +
            'Si no se abrió, escríbenos al correo del pie de página.';
    };

    formulario.addEventListener('submit', enviar);

    // contacto.html?asunto=renta llega con la opción elegida
    const asuntoInicial = new URLSearchParams(location.search).get('asunto');
    if (ASUNTOS[asuntoInicial]) campos.asunto.value = asuntoInicial;
}

/* ==========================================================================
   5. DIRECTORIO
   ========================================================================== */

function iniciarDirectorio() {
    const lista = buscar('.locales');
    if (!lista) return;

    const PLANES = {
        sabores: { nombre: 'Sabores', figura: 'rombo', icono: 'restaurante' },
        momentos: { nombre: 'Momentos', figura: 'circulo', icono: 'cine' },
        encuentros: { nombre: 'Encuentros', figura: 'triangulo', icono: 'bienestar' },
        experiencias: { nombre: 'Experiencias', figura: 'lente', icono: 'tiendas' },
    };
    // Los giros que no están aquí usan el ícono de su plan
    const ICONOS = {
        Islas: 'cafeteria',
        Juegos: 'juegos',
        'Belleza y salud': 'belleza',
    };

    const campo = buscar('#buscar');
    const total = buscar('.cuenta output');
    const limpiar = buscar('.cuenta button');
    const botonesPlan = buscarTodos('.por-plan button');
    const parametros = new URLSearchParams(location.search);
    const planInicial = parametros.get('plan');

    const filtro = {
        plan: PLANES[planInicial] ? planInicial : '',
        texto: parametros.get('buscar') ?? '',
    };

    const porNombre = (a, b) => a.localeCompare(b, 'es');

    const crearRed = (url, nombre) =>
        /^https?:\/\//.test(url)
            ? `<li><a href="${escapar(url)}" target="_blank" rel="noopener">${nombre}</a></li>`
            : '';

    const crearTelefono = (telefono) =>
        telefono
            ? `<a href="tel:${telefono.replace(/[^\d+]/g, '')}">${escapar(telefono)}</a>`
            : crearNota('Por confirmar');

    const crearLocal = (local, i) => {
        const { figura, icono } = PLANES[local.plan[0]];
        const planes = local.plan.map((plan) => PLANES[plan].nombre).join(', ');
        const redes =
            crearRed(local.instagram, 'Instagram') +
            crearRed(local.facebook, 'Facebook') +
            crearRed(local.web, 'Sitio web');
        const fondo = local.imagen
            ? `<div class="foto"><img src="${escapar(local.imagen)}" alt="" loading="lazy"></div>`
            : `<div class="fondo">${crearFigura(figura)}</div>`;

        return `
            <article class="local">
                <div class="tarjeta p-${local.plan[0]}${local.imagen ? ' con-foto' : ''}">
                    ${fondo}
                    <div class="icono">${crearFigura(ICONOS[local.giro] ?? icono)}</div>
                    <div class="rotulo">
                        <h2>
                            <button type="button" aria-expanded="false" aria-controls="local-${i}">
                                ${escapar(local.nombre)}
                            </button>
                        </h2>
                        <p class="giro">${escapar(local.giro)}</p>
                    </div>
                    <div class="detalle" id="local-${i}">
                        <div>
                            <p>${escapar(local.info)}</p>
                            <dl>
                                <dt>Plan</dt>
                                <dd>${planes}</dd>
                                <dt>Ubicación</dt>
                                <dd>${escapar(local.ubicacion) || crearNota('Por confirmar')}</dd>
                                <dt>Teléfono</dt>
                                <dd>${crearTelefono(local.telefono)}</dd>
                                <dt>Redes</dt>
                                <dd>${redes ? `<ul>${redes}</ul>` : crearNota('Por confirmar')}</dd>
                            </dl>
                        </div>
                    </div>
                    <svg class="mas" viewBox="0 0 20 20" aria-hidden="true">
                        <path d="M10 2v16M2 10h16" stroke="currentColor" stroke-width="2.5"/>
                    </svg>
                </div>
            </article>`;
    };

    // Abre un local por delante de los demás; sin argumento, los cierra
    const abrir = (local) => {
        buscarTodos('.local', lista).forEach((elemento) => {
            const abierto = elemento === local;
            elemento.classList.toggle('abierto', abierto);
            buscar('button', elemento).setAttribute('aria-expanded', abierto);
        });
        lista.classList.toggle('hay-abierto', Boolean(local));
        if (local) mostrarCompleto(local);
    };

    // Baja la página si el local abierto no cabe en la pantalla
    const mostrarCompleto = (local) => {
        const escala = parseFloat(getComputedStyle(local).getPropertyValue('--crece'));
        const detalle = buscar('.detalle > div', local).scrollHeight;
        const { top, height } = local.getBoundingClientRect();
        const sobra = top + (height + detalle) * escala + 24 - innerHeight;
        const libre = top - 120;
        if (sobra > 0 && libre > 0) scrollTo({ top: scrollY + Math.min(sobra, libre) });
    };

    // Guarda los filtros en la dirección para poder compartirla
    const guardarFiltros = () => {
        const nuevos = new URLSearchParams();
        if (filtro.plan) nuevos.set('plan', filtro.plan);
        if (filtro.texto.trim()) nuevos.set('buscar', filtro.texto.trim());

        const consulta = nuevos.toString();
        try {
            history.replaceState(null, '', location.pathname + (consulta && `?${consulta}`));
        } catch {
            // Algunos navegadores lo impiden al abrir el archivo directo
        }
    };

    const mostrar = () => {
        const texto = normalizar(filtro.texto.trim());
        const visibles = CONTENIDO.locales
            .filter(({ plan }) => !filtro.plan || plan.includes(filtro.plan))
            .filter(({ nombre, giro, info }) =>
                normalizar(`${nombre} ${giro} ${info}`).includes(texto),
            )
            .sort((a, b) => porNombre(a.nombre, b.nombre));

        lista.classList.remove('hay-abierto');
        lista.innerHTML =
            visibles.map(crearLocal).join('') ||
            '<p class="vacio">No encontramos locales con esa búsqueda. Prueba con otra palabra o quita los filtros.</p>';
        total.textContent = visibles.length === 1 ? '1 local' : `${visibles.length} locales`;
        limpiar.hidden = !(filtro.plan || texto);

        document.body.classList.toggle('hay-plan', Boolean(filtro.plan));
        botonesPlan.forEach((boton) => {
            boton.setAttribute('aria-pressed', boton.dataset.plan === filtro.plan);
        });

        guardarFiltros();
    };

    botonesPlan.forEach((boton) => {
        boton.addEventListener('click', () => {
            const { plan } = boton.dataset;
            filtro.plan = filtro.plan === plan ? '' : plan;
            mostrar();
        });
    });

    campo.addEventListener('input', () => {
        filtro.texto = campo.value;
        mostrar();
    });

    limpiar.addEventListener('click', () => {
        Object.assign(filtro, { plan: '', texto: '' });
        campo.value = '';
        mostrar();
        campo.focus();
    });

    lista.addEventListener('click', (evento) => {
        const local = evento.target.closest('.local');
        if (!local || evento.target.closest('.detalle')) return;
        abrir(local.classList.contains('abierto') ? null : local);
    });

    // Cierra al presionar fuera o con Escape
    document.addEventListener('click', (evento) => {
        if (buscar('.abierto', lista) && !evento.target.closest('.local')) abrir(null);
    });

    document.addEventListener('keydown', (evento) => {
        const abierto = buscar('.abierto', lista);
        if (evento.key !== 'Escape' || !abierto) return;
        buscar('button', abierto).focus();
        abrir(null);
    });

    campo.value = filtro.texto;
    mostrar();
}

/* ==========================================================================
   6. FIGURAS DE LA MARCA
   ========================================================================== */

const FIGURAS = `
    <!-- Formas base -->
    <symbol id="circulo" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="50" fill="currentColor"/>
    </symbol>
    <symbol id="triangulo" viewBox="0 0 100 100">
        <path fill="currentColor" d="M50 4l50 84H0z"/>
    </symbol>
    <symbol id="rombo" viewBox="0 0 100 100">
        <path fill="currentColor" d="M50 0l50 50-50 50L0 50z"/>
    </symbol>
    <symbol id="lente" viewBox="0 0 100 100">
        <ellipse cx="50" cy="50" rx="26" ry="50" fill="currentColor"/>
    </symbol>
    <symbol id="esquina" viewBox="0 0 100 100">
        <path fill="currentColor" d="M0 0h100L0 100z"/>
    </symbol>
    <!-- Composición -->
    <symbol id="superposicion" viewBox="0 0 100 100">
        <path fill="#60C8C0" d="M29 10l29 58H0z"/>
        <path fill="#F07848" opacity="0.92" d="M52 13l38 38-38 38-38-38z"/>
        <circle cx="84" cy="69" r="16" fill="#F8C850"/>
    </symbol>
    <!-- Íconos de trazo -->
    <symbol id="instagram" viewBox="0 0 24 24">
        <path class="trazo" d="M8 3h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM17.2 6.8h.01"/>
    </symbol>
    <symbol id="facebook" viewBox="0 0 24 24">
        <path class="trazo" d="M17 3h-2.5A4.5 4.5 0 0 0 10 7.5V10H7v4h3v7h4v-7h3l.8-4H14V7.8a.8.8 0 0 1 .8-.8H17z"/>
    </symbol>
    <symbol id="restaurante" viewBox="0 0 24 24">
        <path class="trazo" d="M6 3v5a3 3 0 0 0 6 0V3M9 11v10M17 21V3a6.6 6.6 0 0 1 0 9.4"/>
    </symbol>
    <symbol id="cafeteria" viewBox="0 0 24 24">
        <path class="trazo" d="M4 5h11v6a5.5 5.5 0 0 1-11 0zM15 7h2a2.5 2.5 0 0 1 0 5h-2M4 19h13"/>
    </symbol>
    <symbol id="cine" viewBox="0 0 24 24">
        <path class="trazo" d="M3 7h18v3a2 2 0 0 0 0 4v3H3v-3a2 2 0 0 0 0-4zM13 7v3M13 14v3"/>
    </symbol>
    <symbol id="juegos" viewBox="0 0 24 24">
        <path class="trazo" d="M7.5 7h9a5 5 0 0 1 5 5v1.6a3 3 0 0 1-5.4 1.8L15 14H9l-1.1 1.4a3 3 0 0 1-5.4-1.8V12a5 5 0 0 1 5-5zM7.5 9.4v2.4M6.3 10.6h2.4M15.4 10h.01M17.6 11.6h.01"/>
    </symbol>
    <symbol id="bienestar" viewBox="0 0 24 24">
        <path class="trazo" d="M12 19s-7.5-4.6-7.5-9.4A4 4 0 0 1 12 7.4a4 4 0 0 1 7.5 2.2C19.5 14.4 12 19 12 19z"/>
    </symbol>
    <symbol id="tiendas" viewBox="0 0 24 24">
        <path class="trazo" d="M5 8.5l1.4 12h11.2l1.4-12zM9 8.5V7a3 3 0 0 1 6 0v1.5"/>
    </symbol>
    <symbol id="belleza" viewBox="0 0 24 24">
        <path class="trazo" d="M9 3h6v6l-1.5 12h-3L9 9zM9 8h6"/>
    </symbol>
`;

/* ==========================================================================
   7. ARRANQUE
   ========================================================================== */

raiz.classList.toggle('borrador', CONTENIDO.borrador);

iniciarFiguras();
iniciarMuestras();
iniciarMenu();
mostrarDatos();
iniciarVideo();
iniciarMarcas();
iniciarCartelera();
iniciarCalendario();
iniciarBaraja();
iniciarContacto();
iniciarDirectorio();
iniciarScroll();
