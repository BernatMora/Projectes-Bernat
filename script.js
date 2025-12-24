// Funcionalidad de filtrado de proyectos
document.addEventListener('DOMContentLoaded', function() {
    // Elementos del DOM
    const filterButtons = document.querySelectorAll('.filter-pill');
    const projectCards = document.querySelectorAll('.project-card');
    const projectsGrid = document.getElementById('projectsGrid');

    // Estado actual del filtro
    let currentFilter = 'all';

    // Función para filtrar proyectos
    function filterProjects(category) {
        // Actualizar estado
        currentFilter = category;

        // Iterar sobre todas las tarjetas
        projectCards.forEach((card, index) => {
            const cardCategory = card.getAttribute('data-category');
            
            // Determinar si la tarjeta debe mostrarse
            const shouldShow = category === 'all' || cardCategory === category;

            if (shouldShow) {
                // Mostrar tarjeta con animación
                card.classList.remove('hidden');
                card.style.animationDelay = `${index * 50}ms`;
                card.classList.add('fade-in');
            } else {
                // Ocultar tarjeta
                card.classList.add('hidden');
                card.classList.remove('fade-in');
            }
        });

        // Actualizar contador de proyectos visibles
        updateProjectCount();
    }

    // Función para actualizar contador de proyectos
    function updateProjectCount() {
        const visibleCards = document.querySelectorAll('.project-card:not(.hidden)');
        const totalCards = projectCards.length;
        const visibleCount = visibleCards.length;

        // Opcional: mostrar contador (puedes descomentar si quieres mostrarlo)
        // console.log(`Mostrando ${visibleCount} de ${totalCards} proyectos`);
    }

    // Función para actualizar filtros activos
    function updateActiveFilter(activeButton) {
        // Remover clase active de todos los botones
        filterButtons.forEach(button => {
            button.classList.remove('active');
        });

        // Agregar clase active al botón seleccionado
        activeButton.classList.add('active');
    }

    // Event listeners para los botones de filtro
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const category = this.getAttribute('data-category');
            
            // Evitar acción si ya está activo
            if (category === currentFilter) {
                return;
            }

            // ActualizarUI
            updateActiveFilter(this);
            
            // Aplicar filtro con animación
            filterProjects(category);

            // Feedback háptico en dispositivos que lo soporten
            if (navigator.vibrate) {
                navigator.vibrate(50);
            }
        });

        // Event listeners para accesibilidad
        button.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
    });

    // Animaciones para las tarjetas
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    // Observer para animaciones de scroll
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observar todas las tarjetas
    projectCards.forEach(card => {
        observer.observe(card);
    });

    // Función de búsqueda (funcionalidad futura)
    function initializeSearch() {
        // Esta función puede expandirse para incluir búsqueda por texto
        // Por ahora solo mantenemos la estructura
    }

    // Función para obtener estadísticas de proyectos
    function getProjectStats() {
        const stats = {};
        
        projectCards.forEach(card => {
            const category = card.getAttribute('data-category');
            stats[category] = (stats[category] || 0) + 1;
        });

        stats.all = projectCards.length;
        return stats;
    }

    // Inicializar estadísticas
    const projectStats = getProjectStats();
    console.log('Estadísticas de proyectos:', projectStats);

    // Función para shuffle aleatorio (opcional)
    function shuffleProjects() {
        const cardsArray = Array.from(projectCards);
        
        // Fisher-Yates shuffle
        for (let i = cardsArray.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [cardsArray[i], cardsArray[j]] = [cardsArray[j], cardsArray[i]];
        }

        // Reordenar en el DOM
        cardsArray.forEach(card => {
            projectsGrid.appendChild(card);
        });
    }

    // Función para resetear orden original
    function resetProjectOrder() {
        // Esta función podría implementar un orden predefinido
        // Por ahora no es necesaria pero la mantenemos para futuras extensiones
    }

    // Animación de entrada suave para el grid
    function animateGridEntrance() {
        projectCards.forEach((card, index) => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, index * 100);
        });
    }

    // Inicializar la página
    function initializePage() {
        // Mostrar todos los proyectos al cargar
        filterProjects('all');
        
        // Animar entrada del grid
        animateGridEntrance();
        
        // Inicializar búsqueda (preparado para futuras extensiones)
        initializeSearch();
    }

    // Función de debounce para optimizaciones
    function debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    // Optimización para resize (si fuera necesario)
    const handleResize = debounce(() => {
        // Lógica de redimensionado si es necesaria
        // Por ahora solo mantenemos para futuras optimizaciones
    }, 250);

    window.addEventListener('resize', handleResize);

    // Función para exportar datos (útil para debugging)
    function exportProjectData() {
        const data = Array.from(projectCards).map(card => {
            return {
                title: card.querySelector('.card-title').textContent,
                category: card.getAttribute('data-category'),
                url: card.querySelector('.card-link').href
            };
        });
        
        console.log('Datos de proyectos:', data);
        return data;
    }

    // Exponer funciones útiles globalmente (para debugging)
    window.portfolioUtils = {
        filterProjects,
        shuffleProjects,
        getProjectStats,
        exportProjectData,
        resetProjectOrder
    };

    // Inicializar la página
    initializePage();

    // Mensaje de confirmación en consola
    console.log('🎨 Portfolio de Bernat cargado correctamente');
    console.log('📊 Total de proyectos:', projectStats.all);
    console.log('🏷️ Categorías disponibles:', Object.keys(projectStats).filter(key => key !== 'all'));
});

// Funcionalidad adicional para mejorar la experiencia

// Preload de imágenes (si se añaden en el futuro)
function preloadImages() {
    const imageUrls = [
        // URLs de imágenes que quieras precargar
    ];

    imageUrls.forEach(url => {
        const img = new Image();
        img.src = url;
    });
}

// Función para mejorar la accesibilidad
function enhanceAccessibility() {
    // Añadir atributos aria-label si faltan
    const cards = document.querySelectorAll('.project-card');
    cards.forEach((card, index) => {
        if (!card.getAttribute('aria-label')) {
            const title = card.querySelector('.card-title').textContent;
            card.setAttribute('aria-label', `Proyecto: ${title}`);
        }
    });

    // Mejorar navegación por teclado
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Tab') {
            // Lógica adicional de navegación por teclado si es necesaria
        }
    });
}

// Función para analytics (preparado para futuro)
function trackInteraction(action, category) {
    // Preparado para integrar con Google Analytics o similar
    console.log(`Acción: ${action}, Categoría: ${category}`);
    
    // Ejemplo de cómo sería con GA4:
    // gtag('event', action, {
    //     event_category: 'portfolio',
    //     event_label: category
    // });
}

// Optimización de performance
function optimizePerformance() {
    // Lazy loading para elementos no críticos
    if ('IntersectionObserver' in window) {
        const lazyElements = document.querySelectorAll('[data-lazy]');
        const lazyObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const element = entry.target;
                    // Cargar contenido lazy
                    element.src = element.dataset.lazy;
                    lazyObserver.unobserve(element);
                }
            });
        });

        lazyElements.forEach(element => lazyObserver.observe(element));
    }
}

// Inicializar mejoras adicionales cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    enhanceAccessibility();
    optimizePerformance();
    
    // Preload de imágenes (opcional)
    // preloadImages();
});