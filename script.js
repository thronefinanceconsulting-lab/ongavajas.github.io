// ===== ANIMATIONS AU SCROLL =====
document.addEventListener('DOMContentLoaded', function() {
    // Animation au chargement
    const animatedElements = document.querySelectorAll('.slide-up, .slide-left, .slide-right');
    
    // Observer pour les animations au scroll
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1
    });
    
    // Observer les éléments avec slide-left et slide-right
    document.querySelectorAll('.slide-left, .slide-right').forEach(el => {
        observer.observe(el);
    });
    
    // Activer la classe active sur le lien de navigation correspondant
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.header-nav a');
    
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage || 
            (currentPage === '' && href === 'index.html') ||
            (currentPage === '/' && href === 'index.html')) {
            link.classList.add('active');
        }
    });
    
    // ===== FONCTIONNALITÉ DE RECHERCHE =====
    const searchInput = document.getElementById('searchInput');
    const searchButton = document.getElementById('searchButton');
    
    if (searchButton && searchInput) {
        searchButton.addEventListener('click', performSearch);
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                performSearch();
            }
        });
    }
});

function performSearch() {
    const searchInput = document.getElementById('searchInput');
    const query = searchInput.value.trim().toLowerCase();
    
    if (query.length < 2) {
        alert('Veuillez entrer au moins 2 caractères pour la recherche.');
        return;
    }
    
    // Pages à rechercher
    const pages = [
        { url: 'index.html', title: 'Accueil', keywords: 'accueil ong arbre vie droits humains association justice action sociale' },
        { url: 'programmes.html', title: 'Nos Programmes', keywords: 'programmes projets initiatives défense droits humains autonomisation communautés' },
        { url: 'actualites.html', title: 'Nos Actualités', keywords: 'actualités informations news événements nouvelles' },
        { url: 'blog.html', title: 'Blog', keywords: 'blog articles connaissance information apprendre' },
        { url: 'adhesion.html', title: 'Adhésion', keywords: 'adhésion membre rejoindre équipe engagement développement' },
        { url: 'galerie.html', title: 'Galerie', keywords: 'galerie photos images moments partage ouverture' },
        { url: 'contact.html', title: 'Contact', keywords: 'contact nous joindre email téléphone adresse' },
        { url: 'partenaire.html', title: 'Devenez Partenaire', keywords: 'partenaire partenariat collaboration œuvre ensemble' },
        { url: 'don.html', title: 'Faire un Don', keywords: 'don donation soutien contribution aide force' },
        { url: 'denoncer.html', title: 'Dénoncer une Atteinte', keywords: 'dénoncer atteinte droits violation plainte signalement' }
    ];
    
    // Chercher dans les mots-clés
    const results = pages.filter(page => 
        page.keywords.includes(query) || 
        page.title.toLowerCase().includes(query)
    );
    
    if (results.length > 0) {
        let resultMessage = 'Résultats trouvés :\n\n';
        results.forEach((result, index) => {
            resultMessage += `${index + 1}. ${result.title} - ${result.url}\n`;
        });
        alert(resultMessage + '\nCliquez sur OK pour aller au premier résultat.');
        window.location.href = results[0].url;
    } else {
        alert('Aucun résultat trouvé pour : "' + query + '"\n\nEssayez avec d\'autres mots-clés comme : ONG, droits humains, programmes, adhésion, don, contact...');
    }
}

// ===== FERMETURE DU MENU MOBILE SI OUVERT =====
// (Pour une future amélioration avec menu hamburger)