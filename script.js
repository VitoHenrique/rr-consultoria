// Navbar scroll effect
const navbar = document.getElementById('navbar');
const navLinks = document.getElementById('navLinks');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile menu toggle
if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = mobileMenuBtn.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.setAttribute('data-lucide', 'x');
        } else {
            icon.setAttribute('data-lucide', 'menu');
        }
        lucide.createIcons();
    });
}


// Reveal elements on scroll using IntersectionObserver for better performance
const revealElements = document.querySelectorAll('.reveal');

const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.05 // Trigger when 5% of the element is visible
};

const revealCallback = (entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target); // Stop observing once revealed
        }
    });
};

const observer = new IntersectionObserver(revealCallback, observerOptions);

revealElements.forEach(el => {
    observer.observe(el);
});

// Smooth scroll for anchors with mobile compatibility
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#') return;
        
        e.preventDefault();
        
        // Close mobile menu if open
        if (navLinks.classList.contains('active')) {
            navLinks.classList.remove('active');
            const icon = mobileMenuBtn.querySelector('i');
            if (icon) {
                icon.setAttribute('data-lucide', 'menu');
                lucide.createIcons();
            }
        }

        const target = document.querySelector(href);
        if (target) {
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });

            // Update URL hash without jump
            history.pushState(null, null, href);
        }
    });
});

const bioData = {
    roberta: {
        name: "Roberta Soares - Sócia Fundadora",
        text: `
            <p>Como Sócia Fundadora da R&R Consultoria, meu trabalho consiste em analisar de forma inicial a situação do trabalhador desligado, ajudando a identificar possíveis irregularidades e esclarecer dúvidas sobre seus direitos.</p>
            <p><strong>Tópicos ou principais pedidos:</strong></p>
            <ul>
                <li>Horas Extras não pagas ou banco de horas irregular;</li>
                <li>Intervalo Intrajornada e Interjornada;</li>
                <li>Adicional de Insalubridade ou Periculosidade;</li>
                <li>Acúmulo/Desvio de Função (fazer tarefas diferentes do contrato);</li>
                <li>FGTS atrasado ou não depositado corretamente;</li>
                <li>Verbas Rescisórias calculadas abaixo do valor real;</li>
                <li>Assédio / Danos Morais por situações de assédio ou humilhação.</li>
            </ul>
            <p>Se você trabalhou nos últimos 2 anos ou saiu recentemente de uma empresa e sente que algo ficou pendente, eu posso analisar seu caso sem custo inicial.</p>
            <p>Gostaria de tirar alguma dúvida sobre o seu contrato ou rescisão? Basta me responder por aqui.</p>
        `
    },
    romulo: {
        name: "Romulo Soares - Sócio Fundador",
        text: `
            <p>Como Sócio Fundador da R&R Consultoria, meu trabalho consiste em analisar de forma inicial a situação do trabalhador desligado, ajudando a identificar possíveis irregularidades e esclarecer dúvidas sobre seus direitos.</p>
            <p><strong>Tópicos ou principais pedidos:</strong></p>
            <ul>
                <li>Horas Extras não pagas ou banco de horas irregular;</li>
                <li>Intervalo Intrajornada e Interjornada;</li>
                <li>Adicional de Insalubridade ou Periculosidade;</li>
                <li>Acúmulo/Desvio de Função (fazer tarefas diferentes do contrato);</li>
                <li>FGTS atrasado ou não depositado corretamente;</li>
                <li>Verbas Rescisórias calculadas abaixo do valor real;</li>
                <li>Assédio / Danos Morais por situações de assédio ou humilhação.</li>
            </ul>
            <p>Se você trabalhou nos últimos 2 anos ou saiu recentemente de uma empresa e sente que algo ficou pendente, eu posso analisar seu caso sem custo inicial.</p>
            <p>Gostaria de tirar alguma dúvida sobre o seu contrato ou rescisão? Basta me responder por aqui.</p>
        `
    },
    rafael: {
        name: "Rafael Soares - Consultor Estratégico",
        text: `
            <p>Reconhecido pela sua integridade, comprometimento, responsabilidade e postura profissional, constrói parcerias sólidas baseadas em confiança e transparência, tornando-se um consultor ativo no crescimento e fortalecimento dos negócios que atende.</p>
            <p>Seu diferencial está na combinação entre visão estratégica, disciplina e execução eficiente, garantindo não apenas planejamento, mas resultados concretos.</p>
            <p><strong>Pilares de Atuação:</strong></p>
            <ul>
                <li>Integridade e Transparência nas Parcerias;</li>
                <li>Visão Estratégica e Disciplina de Negócios;</li>
                <li>Execução Eficiente voltada para Resultados Concretos.</li>
            </ul>
        `
    }
};

function toggleBio(partner) {
    const overlay = document.getElementById('bioOverlay');
    const bioText = document.getElementById('bioText');
    const data = bioData[partner];

    if (data) {
        bioText.innerHTML = `<h2>${data.name}</h2>${data.text}`;
        overlay.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent scrolling
        
        // Refresh icons in bio if any
        lucide.createIcons();
    }
}

function closeBio() {
    const overlay = document.getElementById('bioOverlay');
    overlay.classList.remove('active');
    document.body.style.overflow = ''; // Restore scrolling
}

// Form handling (WhatsApp Integration)
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData.entries());
        
        // WhatsApp Configuration
        const phoneNumber = "5511958921907";
        const message = `Olá! Gostaria de solicitar uma consultoria.

*Dados do Contato:*
*Nome:* ${data.nome}
*Empresa:* ${data.empresa || 'Não informada'}
*Telefone:* ${data.telefone || 'Não informado'}
*E-mail:* ${data.email}

*Mensagem:*
${data.mensagem || 'Sem mensagem adicional'}`;

        const encodedMessage = encodeURIComponent(message);
        const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
        
        // Open WhatsApp in a new tab
        window.open(whatsappUrl, '_blank');
        
        // Reset form
        contactForm.reset();
    });
}
