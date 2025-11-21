// ========== MENU TOGGLE ==========
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    menuToggle.classList.toggle('active');
});

// Cerrar menú al hacer clic en un enlace
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        menuToggle.classList.remove('active');
    });
});

// ========== NAVBAR SCROLL EFFECT ==========
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(15, 15, 30, 0.95)';
        navbar.style.backdropFilter = 'blur(10px)';
    } else {
        navbar.style.background = 'var(--dark-bg)';
        navbar.style.backdropFilter = 'none';
    }
});

// ========== TABS FUNCTIONALITY ==========
function showTab(tabId) {
    // Ocultar todos los contenidos
    const tabContents = document.querySelectorAll('.tab-content');
    tabContents.forEach(content => {
        content.classList.remove('active');
    });

    // Remover clase active de todos los botones
    const tabButtons = document.querySelectorAll('.tab-btn');
    tabButtons.forEach(btn => {
        btn.classList.remove('active');
    });

    // Mostrar el contenido seleccionado
    const selectedContent = document.getElementById(tabId);
    if (selectedContent) {
        selectedContent.classList.add('active');
    }

    // Agregar clase active al botón clickeado
    event.target.classList.add('active');
}

// ========== SMOOTH SCROLL ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 70;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ========== SCROLL ANIMATIONS ==========
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Aplicar animaciones a las tarjetas
const animateElements = document.querySelectorAll('.intro-card, .area-card, .herramienta-card, .recurso-card, .tutorial-card');
animateElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.6s ease';
    observer.observe(el);
});

// ========== HERRAMIENTAS DETAIL ==========
function showDetail(toolName) {
    const toolDetails = {
        nmap: {
            title: 'Nmap - Network Mapper',
            description: 'Nmap es una herramienta de código abierto para exploración de red y auditoría de seguridad.',
            features: [
                'Escaneo de puertos y servicios',
                'Detección de sistemas operativos',
                'Identificación de vulnerabilidades',
                'Mapeo de topología de red'
            ],
            usage: 'Ejemplo de uso: nmap -sV 192.168.1.1'
        },
        metasploit: {
            title: 'Metasploit Framework',
            description: 'Framework completo para desarrollo y ejecución de exploits contra sistemas remotos.',
            features: [
                'Miles de exploits disponibles',
                'Generación de payloads personalizados',
                'Post-explotación y persistencia',
                'Módulos auxiliares para escaneo'
            ],
            usage: 'Ejemplo de uso: msfconsole'
        },
        wireshark: {
            title: 'Wireshark',
            description: 'El analizador de protocolos de red más popular del mundo.',
            features: [
                'Captura de tráfico en tiempo real',
                'Análisis profundo de protocolos',
                'Filtrado avanzado de paquetes',
                'Exportación de datos capturados'
            ],
            usage: 'Interfaz gráfica: wireshark'
        },
        john: {
            title: 'John the Ripper',
            description: 'Herramienta de auditoría de contraseñas rápida y flexible.',
            features: [
                'Ataques de fuerza bruta',
                'Ataques con diccionario',
                'Detección automática de hash',
                'Soporte para múltiples formatos'
            ],
            usage: 'Ejemplo de uso: john --wordlist=passwords.txt hash.txt'
        },
        hydra: {
            title: 'Hydra',
            description: 'Crackeador de login en línea paralelo que soporta numerosos protocolos.',
            features: [
                'Ataque a múltiples servicios',
                'Ejecución paralela de intentos',
                'Soporte para SSH, FTP, HTTP, etc.',
                'Integración con listas de palabras'
            ],
            usage: 'Ejemplo de uso: hydra -l admin -P passwords.txt ssh://192.168.1.1'
        },
        burp: {
            title: 'Burp Suite',
            description: 'Plataforma integrada para realizar pruebas de seguridad de aplicaciones web.',
            features: [
                'Proxy interceptor de tráfico',
                'Spider para mapeo de sitios',
                'Scanner de vulnerabilidades',
                'Herramientas de manipulación de requests'
            ],
            usage: 'Interfaz gráfica con proxy en puerto 8080'
        }
    };

    const tool = toolDetails[toolName];
    if (!tool) return;

    // Crear modal
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content">
            <span class="close-modal">&times;</span>
            <h2>${tool.title}</h2>
            <p class="tool-description">${tool.description}</p>
            <h3>Características principales:</h3>
            <ul class="tool-features">
                ${tool.features.map(feature => `<li>${feature}</li>`).join('')}
            </ul>
            <div class="tool-usage">
                <h3>Uso básico:</h3>
                <code>${tool.usage}</code>
            </div>
            <button class="btn btn-primary" onclick="closeModal()">Cerrar</button>
        </div>
    `;

    // Agregar estilos del modal si no existen
    if (!document.getElementById('modal-styles')) {
        const style = document.createElement('style');
        style.id = 'modal-styles';
        style.textContent = `
            .modal {
                display: flex;
                position: fixed;
                z-index: 2000;
                left: 0;
                top: 0;
                width: 100%;
                height: 100%;
                background-color: rgba(0,0,0,0.7);
                align-items: center;
                justify-content: center;
                animation: fadeIn 0.3s ease;
            }
            .modal-content {
                background: white;
                padding: 2rem;
                border-radius: 15px;
                max-width: 600px;
                max-height: 80vh;
                overflow-y: auto;
                position: relative;
                animation: slideUp 0.3s ease;
            }
            @keyframes slideUp {
                from {
                    transform: translateY(50px);
                    opacity: 0;
                }
                to {
                    transform: translateY(0);
                    opacity: 1;
                }
            }
            .close-modal {
                position: absolute;
                right: 1.5rem;
                top: 1rem;
                font-size: 2rem;
                cursor: pointer;
                color: #999;
                transition: color 0.3s;
            }
            .close-modal:hover {
                color: #333;
            }
            .modal-content h2 {
                color: var(--secondary-color);
                margin-bottom: 1rem;
                padding-right: 2rem;
            }
            .tool-description {
                color: #666;
                margin-bottom: 1.5rem;
                line-height: 1.6;
            }
            .modal-content h3 {
                color: var(--secondary-color);
                margin-top: 1.5rem;
                margin-bottom: 1rem;
            }
            .tool-features {
                list-style: none;
                padding-left: 0;
            }
            .tool-features li {
                padding: 0.5rem 0;
                padding-left: 1.5rem;
                position: relative;
            }
            .tool-features li::before {
                content: "✓";
                position: absolute;
                left: 0;
                color: var(--primary-color);
                font-weight: bold;
            }
            .tool-usage {
                background: #f5f5f5;
                padding: 1rem;
                border-radius: 8px;
                margin: 1.5rem 0;
            }
            .tool-usage code {
                display: block;
                padding: 1rem;
                background: var(--dark-bg);
                color: var(--primary-color);
                border-radius: 5px;
                font-family: 'Courier New', monospace;
                overflow-x: auto;
            }
            .modal-content .btn {
                margin-top: 1rem;
            }
        `;
        document.head.appendChild(style);
    }

    document.body.appendChild(modal);

    // Cerrar modal al hacer clic en X o fuera del contenido
    modal.querySelector('.close-modal').onclick = () => closeModal();
    modal.onclick = (e) => {
        if (e.target === modal) closeModal();
    };
}

function closeModal() {
    const modal = document.querySelector('.modal');
    if (modal) {
        modal.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => modal.remove(), 300);
    }
}

// Agregar animación de fadeOut
const fadeOutStyle = document.createElement('style');
fadeOutStyle.textContent = `
    @keyframes fadeOut {
        from { opacity: 1; }
        to { opacity: 0; }
    }
`;
document.head.appendChild(fadeOutStyle);

// ========== FORM SUBMISSION ==========
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Obtener valores del formulario
        const nombre = document.getElementById('nombre').value;
        const email = document.getElementById('email').value;
        const asunto = document.getElementById('asunto').value;
        const mensaje = document.getElementById('mensaje').value;

        // Validación simple
        if (!nombre || !email || !asunto || !mensaje) {
            showNotification('Por favor, completa todos los campos', 'error');
            return;
        }

        // Simular envío (en producción, aquí iría la llamada al servidor)
        showNotification('¡Mensaje enviado con éxito! Te contactaremos pronto.', 'success');
        contactForm.reset();
    });
}

// ========== NOTIFICATIONS ==========
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;

    // Agregar estilos si no existen
    if (!document.getElementById('notification-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
            .notification {
                position: fixed;
                top: 100px;
                right: 20px;
                padding: 1rem 2rem;
                border-radius: 8px;
                color: white;
                font-weight: 600;
                z-index: 3000;
                animation: slideIn 0.3s ease;
                box-shadow: 0 5px 20px rgba(0,0,0,0.2);
            }
            .notification.success {
                background: #28a745;
            }
            .notification.error {
                background: #dc3545;
            }
            @keyframes slideIn {
                from {
                    transform: translateX(400px);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
        `;
        document.head.appendChild(style);
    }

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Agregar animación slideOut
const slideOutStyle = document.createElement('style');
slideOutStyle.textContent = `
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(slideOutStyle);

// ========== LOADING ANIMATION ==========
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// ========== ACTIVE SECTION HIGHLIGHT ==========
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-menu a');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.pageYOffset >= sectionTop - 150) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active-link');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active-link');
        }
    });
});

// Agregar estilo para active-link
const activeLinkStyle = document.createElement('style');
activeLinkStyle.textContent = `
    .nav-menu a.active-link {
        background: var(--primary-color);
        color: var(--text-light);
    }
`;
document.head.appendChild(activeLinkStyle);

// ========== CONSOLE MESSAGE ==========
console.log('%c¡Bienvenido a BlackLinux Educativo!', 'color: #FF9900; font-size: 24px; font-weight: bold;');
console.log('%cPlataforma desarrollada para la formación en ciberseguridad', 'color: #666; font-size: 14px;');
console.log('%cDesarrollado por: Remy Jhojan Berduguez Orellana', 'color: #1a1a2e; font-size: 12px;');