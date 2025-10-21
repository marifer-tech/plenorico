// Menu Mobile
document.addEventListener('DOMContentLoaded', function() {
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');
  
  hamburger.addEventListener('click', function() {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
  });
  
  // Fechar menu ao clicar em um link
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinks.classList.remove('active');
    });
  });
  
  // Header scroll effect
  const header = document.querySelector('header');
  
  window.addEventListener('scroll', function() {
    if (window.scrollY > 100) {
      header.style.background = 'rgba(13, 59, 46, 0.95)';
      header.style.backdropFilter = 'blur(10px)';
    } else {
      header.style.background = 'var(--primary-color)';
      header.style.backdropFilter = 'none';
    }
  });
  
  // Animações de entrada
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };
  
  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-in');
      }
    });
  }, observerOptions);
  
  // Observar elementos para animação
  document.querySelectorAll('.benefit-item, .card, .about-content, .newsletter-content').forEach(el => {
    observer.observe(el);
  });
  
  // Newsletter form
  const newsletterForm = document.querySelector('.newsletter-form');
  
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const email = this.querySelector('input[type="email"]').value;
      
      // Simulação de envio
      showNotification('Obrigado por se inscrever! Em breve você receberá nossas novidades.', 'success');
      this.reset();
    });
  }
  
  // Botões de compra e teste
  document.querySelectorAll('.btn').forEach(button => {
    if (button.textContent.includes('Comprar') || button.textContent.includes('Fazer Teste')) {
      button.addEventListener('click', function(e) {
        e.preventDefault();
        
        if (this.textContent.includes('Comprar')) {
          const productName = this.closest('.card').querySelector('h3').textContent;
          showNotification(`Adicionado ao carrinho: ${productName}`, 'success');
        } else {
          showNotification('Em breve você será redirecionado para o teste!', 'info');
        }
      });
    }
  });
  
  // Função para mostrar notificações
  function showNotification(message, type) {
    // Criar elemento de notificação
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
      <span>${message}</span>
      <button class="close-notification">&times;</button>
    `;
    
    // Estilos da notificação
    notification.style.cssText = `
      position: fixed;
      top: 100px;
      right: 20px;
      background: ${type === 'success' ? '#4CAF50' : '#2196F3'};
      color: white;
      padding: 15px 20px;
      border-radius: 5px;
      box-shadow: 0 5px 15px rgba(0,0,0,0.2);
      z-index: 10000;
      display: flex;
      align-items: center;
      justify-content: space-between;
      min-width: 300px;
      max-width: 500px;
      animation: slideIn 0.3s ease;
    `;
    
    // Adicionar ao body
    document.body.appendChild(notification);
    
    // Botão de fechar
    const closeBtn = notification.querySelector('.close-notification');
    closeBtn.addEventListener('click', function() {
      notification.style.animation = 'slideOut 0.3s ease';
      setTimeout(() => {
        if (notification.parentNode) {
          notification.parentNode.removeChild(notification);
        }
      }, 300);
    });
    
    // Auto-remover após 5 segundos
    setTimeout(() => {
      if (notification.parentNode) {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
          if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
          }
        }, 300);
      }
    }, 5000);
  }
  
  // Adicionar estilos de animação para as notificações
  const style = document.createElement('style');
  style.textContent = `
    @keyframes slideIn {
      from { transform: translateX(100%); opacity: 0; }
      to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOut {
      from { transform: translateX(0); opacity: 1; }
      to { transform: translateX(100%); opacity: 0; }
    }
    
    .close-notification {
      background: none;
      border: none;
      color: white;
      font-size: 1.2rem;
      cursor: pointer;
      margin-left: 10px;
    }
    
    .animate-in {
      animation: fadeInUp 0.6s ease;
    }
    
    @keyframes fadeInUp {
      from { opacity: 0; transform: translateY(30px); }
      to { opacity: 1; transform: translateY(0); }
    }
  `;
  document.head.appendChild(style);
  
  // Contador de visitantes (simulação)
  const visitorCount = localStorage.getItem('plenorico-visitor-count') || 0;
  const newCount = parseInt(visitorCount) + 1;
  localStorage.setItem('plenorico-visitor-count', newCount);
  
  console.log(`Bem-vindo à PlenoRico! Você é o visitante nº ${newCount}`);
});