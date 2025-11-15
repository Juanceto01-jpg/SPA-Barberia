// Variables globales
let currentSlide = 0;
let bookingData = {
    service: '',
    serviceType: '', // 'barberia' o 'tatuaje'
    price: '',
    professional: '',
    date: '',
    dateKey: '', // Clave única para la fecha (día-mes-año)
    time: ''
};

// Horarios disponibles
const timeSlots = [
    '10:00', '10:30', '11:00', '11:30', '12:00', '12:30',
    '16:00', '16:30', '17:00', '17:30', '18:00', '18:30',
    '19:00', '19:30', '20:00', '20:30'
];

// Objeto para almacenar reservas
// Estructura: { "15-11-2024-Eduardo": ["10:00", "11:30"], ... }
let bookedSlots = {};

/**
 * Navega a un slide específico
 */
function goToSlide(slideIndex) {
    currentSlide = slideIndex;
    const track = document.getElementById('carouselTrack');
    track.style.transform = `translateX(-${slideIndex * 100}%)`;
}

/**
 * Vuelve al slide anterior dependiendo del tipo de servicio
 */
function goBack() {
    if (bookingData.serviceType === 'tatuaje') {
        goToSlide(3); // Volver a selección de tatuador
    } else {
        goToSlide(2); // Volver a selección de barberos
    }
}

/**
 * Selecciona un servicio y determina a qué slide ir
 */
function selectService(serviceName, price) {
    bookingData.service = serviceName;
    bookingData.price = price;
    
    // Remover selecciones previas
    document.querySelectorAll('.service-card').forEach(card => {
        card.classList.remove('selected');
    });
    
    // Agregar selección a la tarjeta clickeada
    event.target.closest('.service-card').classList.add('selected');
    
    // Determinar el tipo de servicio y navegar
    setTimeout(() => {
        if (serviceName === 'Tatuaje') {
            bookingData.serviceType = 'tatuaje';
            goToSlide(3); // Ir a selección de tatuador
        } else {
            bookingData.serviceType = 'barberia';
            goToSlide(2); // Ir a selección de barberos
        }
    }, 300);
}

/**
 * Selecciona un profesional
 */
function selectProfessional(professionalName) {
    bookingData.professional = professionalName;
    
    // Remover selecciones previas
    document.querySelectorAll('.professional-card').forEach(card => {
        card.classList.remove('selected');
    });
    
    // Agregar selección a la tarjeta clickeada
    event.target.closest('.professional-card').classList.add('selected');
    
    // Generar calendario y navegar
    setTimeout(() => {
        generateCalendar();
        goToSlide(4);
    }, 300);
}

/**
 * Genera el calendario del mes actual
 */
function generateCalendar() {
    const calendar = document.getElementById('calendar');
    const today = new Date();
    const currentMonth = today.getMonth();
    const currentYear = today.getFullYear();
    const currentDay = today.getDate();
    
    // Obtener primer día del mes y cantidad de días
    const firstDay = new Date(currentYear, currentMonth, 1).getDay();
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    
    // Limpiar días existentes (mantener headers)
    const headers = calendar.querySelectorAll('.header');
    calendar.innerHTML = '';
    headers.forEach(h => calendar.appendChild(h));
    
    // Ajustar para que la semana empiece en lunes
    const startDay = firstDay === 0 ? 6 : firstDay - 1;
    
    // Agregar celdas vacías antes del primer día
    for (let i = 0; i < startDay; i++) {
        const emptyDay = document.createElement('div');
        emptyDay.className = 'calendar-day';
        calendar.appendChild(emptyDay);
    }
    
    // Agregar días del mes
    for (let day = 1; day <= daysInMonth; day++) {
        const dayElement = document.createElement('div');
        dayElement.className = 'calendar-day';
        dayElement.textContent = day;
        
        // Deshabilitar días pasados (antes del día actual)
        if (day < currentDay) {
            dayElement.style.opacity = '0.3';
            dayElement.style.cursor = 'not-allowed';
            dayElement.style.pointerEvents = 'none'; // Evitar que se pueda hacer clic
        } else {
            dayElement.onclick = () => selectDate(day, currentMonth, currentYear);
        }
        
        calendar.appendChild(dayElement);
    }
}

/**
 * Selecciona una fecha
 */
function selectDate(day, month, year) {
    const monthNames = [
        'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
        'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
    ];
    
    const dayNames = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
    const selectedDate = new Date(year, month, day);
    const dayName = dayNames[selectedDate.getDay()];
    
    bookingData.date = `${dayName} ${day} de ${monthNames[month]} ${year}`;
    
    // Remover selecciones previas
    document.querySelectorAll('.calendar-day:not(.header)').forEach(d => {
        d.classList.remove('selected');
    });
    
    // Agregar selección
    event.target.classList.add('selected');
    
    // Generar horarios y navegar
    setTimeout(() => {
        generateTimeSlots();
        goToSlide(5);
    }, 300);
}

/**
 * Genera los horarios disponibles
 */
function generateTimeSlots() {
    const container = document.getElementById('timeSlots');
    container.innerHTML = '';
    
    timeSlots.forEach(time => {
        const slot = document.createElement('div');
        slot.className = 'time-slot';
        slot.textContent = time;
        slot.onclick = () => selectTime(time);
        container.appendChild(slot);
    });
}

/**
 * Selecciona un horario
 */
function selectTime(time) {
    bookingData.time = time;
    
    // Remover selecciones previas
    document.querySelectorAll('.time-slot').forEach(slot => {
        slot.classList.remove('selected');
    });
    
    // Agregar selección
    event.target.classList.add('selected');
}

/**
 * Confirma la reserva
 */
function confirmBooking() {
    if (!bookingData.time) {
        alert('Por favor selecciona un horario antes de confirmar tu reserva');
        return;
    }
    
    // Mostrar resumen de la reserva
    displayBookingSummary();
    
    // Navegar a confirmación
    goToSlide(6);
}

/**
 * Muestra el resumen de la reserva
 */
function displayBookingSummary() {
    const summaryContainer = document.getElementById('bookingSummary');
    
    summaryContainer.innerHTML = `
        <h3>Resumen de tu Reserva</h3>
        <p><strong>Servicio:</strong> ${bookingData.service}</p>
        <p><strong>Precio:</strong> ${bookingData.price}</p>
        <p><strong>Profesional:</strong> ${bookingData.professional}</p>
        <p><strong>Fecha:</strong> ${bookingData.date}</p>
        <p><strong>Horario:</strong> ${bookingData.time}</p>
    `;
}

/**
 * Reinicia la reserva y vuelve al inicio
 */
function resetBooking() {
    // Limpiar datos de reserva
    bookingData = {
        service: '',
        serviceType: '',
        price: '',
        professional: '',
        date: '',
        time: ''
    };
    
    // Remover todas las selecciones
    document.querySelectorAll('.selected').forEach(el => {
        el.classList.remove('selected');
    });
    
    // Volver al inicio
    goToSlide(0);
}

// Inicializar la aplicación cuando cargue la página
document.addEventListener('DOMContentLoaded', function() {
    console.log('Los Santos - Sistema de reservas cargado');
});