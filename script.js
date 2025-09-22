// Navigation functionality
document.addEventListener('DOMContentLoaded', function() {
    // Search functionality for ONGs page
    const searchInput = document.getElementById('searchInput');
    const ongsGrid = document.getElementById('ongsGrid');
    const resultsCount = document.getElementById('resultsCount');
    
    if (searchInput && ongsGrid) {
        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            const ongCards = ongsGrid.querySelectorAll('.ong-card');
            let visibleCount = 0;
            
            ongCards.forEach(card => {
                const name = card.getAttribute('data-name').toLowerCase();
                const title = card.querySelector('.ong-title').textContent.toLowerCase();
                const description = card.querySelector('.ong-description').textContent.toLowerCase();
                const location = card.querySelector('.ong-location').textContent.toLowerCase();
                
                if (name.includes(searchTerm) || 
                    title.includes(searchTerm) || 
                    description.includes(searchTerm) || 
                    location.includes(searchTerm)) {
                    card.style.display = 'block';
                    visibleCount++;
                } else {
                    card.style.display = 'none';
                }
            });
            
            if (resultsCount) {
                resultsCount.textContent = visibleCount;
            }
        });
    }
    
    // Contact form functionality
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const name = formData.get('name');
            const email = formData.get('email');
            const subject = formData.get('subject');
            const message = formData.get('message');
            
            // Simple validation
            if (!name || !email || !message) {
                alert('Por favor, preencha todos os campos obrigatórios.');
                return;
            }
            
            // Simulate form submission
            alert('Mensagem enviada com sucesso! Entraremos em contato em breve.');
            this.reset();
        });
    }
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Add animation on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    document.querySelectorAll('.ong-card, .testimonial-card, .stat-item').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Function to open ONG detail page
function openOngDetail(ongId) {
    // Store the ONG ID in localStorage for the detail page
    localStorage.setItem('selectedOng', ongId);
    
    // Navigate to detail page
    window.location.href = 'ong-detail.html';
}

// Function to load ONG details on detail page
function loadOngDetails() {
    const ongId = localStorage.getItem('selectedOng');
    if (!ongId) return;
    
    // ONG data
    const ongData = {
        'legiao-boavontade': {
            name: 'Legião da Boa Vontade - LBV',
            location: 'Unid. Ribeira: Av. Porto dos Mastros, 19',
            description: 'Para famílias que sofrem com insegurança alimentar, o Natal se transforma em um lembrete da desigualdade. Ajude a mudar isso!',
            mission: 'Combater a fome e promover a segurança alimentar através da distribuição de refeições nutritivas e educação alimentar.',
            phone: '(71) 3312-0555',
            email: 'lbv@lbv.org.br',
            website: 'https://lbv.org/',
            image: '/logolbv2.img'
        },
        'mesa-solidaria': {
            name: 'Mesa Solidária da Bahia',
            location: 'Subúrbio Ferroviário, Salvador - BA',
            description: 'Rede de voluntários que arrecada e distribui alimentos em bairros periféricos de Salvador.',
            mission: 'Mobilizar a sociedade civil para combater a insegurança alimentar através de ações solidárias e sustentáveis.',
            phone: '(71) 3333-2222',
            email: 'contato@mesasolidaria.org.br',
            website: 'www.mesasolidaria.org.br',
            image: '/placeholder.svg?height=300&width=500'
        },
        'prato-cheio': {
            name: 'Prato Cheio Salvador',
            location: 'Centro Histórico, Salvador - BA',
            description: 'ONG que oferece refeições gratuitas em restaurantes populares e distribui cestas básicas.',
            mission: 'Garantir o direito humano à alimentação adequada através de restaurantes populares e distribuição de alimentos.',
            phone: '(71) 3333-3333',
            email: 'contato@pratocheio.org.br',
            website: 'www.pratocheio.org.br',
            image: '/placeholder.svg?height=300&width=500'
        },
        'banco-alimentos': {
            name: 'Banco de Alimentos da Bahia',
            location: 'Iguatemi, Salvador - BA',
            description: 'Coleta alimentos excedentes de mercados e restaurantes para redistribuir a ONGs parceiras.',
            mission: 'Reduzir o desperdício de alimentos e combater a fome através da redistribuição inteligente de excedentes.',
            phone: '(71) 3333-4444',
            email: 'contato@bancoalimentos.org.br',
            website: 'www.bancoalimentos.org.br',
            image: '/placeholder.svg?height=300&width=500'
        },
        'cozinha-dende': {
            name: 'Cozinha Comunitária Dendê',
            location: 'Pelourinho, Salvador - BA',
            description: 'Prepara e distribui refeições nutritivas na periferia usando a culinária baiana tradicional.',
            mission: 'Valorizar a cultura alimentar baiana enquanto combate a fome através de cozinhas comunitárias.',
            phone: '(71) 3333-5555',
            email: 'contato@cozinhadende.org.br',
            website: 'www.cozinhadende.org.br',
            image: '/placeholder.svg?height=300&width=500'
        },
        'rede-nutrir': {
            name: 'Rede Nutrir Salvador',
            location: 'Barra, Salvador - BA',
            description: 'Foca em nutrição infantil oferecendo refeições balanceadas em escolas e creches.',
            mission: 'Promover a segurança alimentar e nutricional de crianças através de programas educativos e alimentação escolar.',
            phone: '(71) 3333-6666',
            email: 'contato@redesnutrir.org.br',
            website: 'www.redesnutrir.org.br',
            image: '/placeholder.svg?height=300&width=500'
        }
    };
    
    const ong = ongData[ongId];
    if (!ong) return;
    
    // Update page title
    document.title = `${ong.name} - Mesa Cheia`;
    
    // Update ONG details on the page
    const titleElement = document.querySelector('.ong-hero-title');
    const locationElement = document.querySelector('.ong-location');
    const descriptionElement = document.querySelector('.ong-description');
    const missionElement = document.querySelector('.mission-section p');
    const imageElement = document.querySelector('.ong-hero-image img');
    const phoneElement = document.querySelector('.contact-item:nth-child(1) span:nth-child(2)');
    const emailElement = document.querySelector('.contact-item:nth-child(2) span:nth-child(2)');
    const websiteElement = document.querySelector('.contact-link');
    
    if (titleElement) titleElement.textContent = ong.name;
    if (locationElement) locationElement.textContent = `📍 ${ong.location}`;
    if (descriptionElement) descriptionElement.textContent = ong.description;
    if (missionElement) missionElement.textContent = ong.mission;
    if (imageElement) {
        imageElement.src = ong.image;
        imageElement.alt = ong.name;
    }
    if (phoneElement) phoneElement.textContent = ong.phone;
    if (emailElement) emailElement.textContent = ong.email;
    if (websiteElement) {
        websiteElement.textContent = ong.website;
        websiteElement.href = `https://${ong.website}`;
    }
}

// Load ONG details if on detail page
if (window.location.pathname.includes('ong-detail.html')) {
    document.addEventListener('DOMContentLoaded', loadOngDetails);
}

// Donation button functionality
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('btn-donate') || 
        e.target.classList.contains('btn-donate-small') || 
        e.target.classList.contains('donation-btn')) {
        
        // Simulate donation process
        alert('Redirecionando para a página de doação segura...');
        
        // In a real application, this would redirect to a payment processor
        // window.location.href = 'https://payment-processor.com/donate';
    }
});