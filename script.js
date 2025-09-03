
        document.addEventListener('DOMContentLoaded', function() {
            const menuToggle = document.getElementById('menuToggle');
            const navLinks = document.getElementById('navLinks');
            const navLinksItems = document.querySelectorAll('.nav-link');
            const pageSections = document.querySelectorAll('.page-section');
            const exploreBtn = document.getElementById('exploreBtn');
       
            menuToggle.addEventListener('click', function() {
                navLinks.classList.toggle('active');
                this.querySelector('i').classList.toggle('fa-bars');
                this.querySelector('i').classList.toggle('fa-times');
            });
            
            navLinksItems.forEach(link => {
                link.addEventListener('click', function(e) {
                    e.preventDefault();
                    
                    const targetSection = this.getAttribute('data-section');
            
                    navLinksItems.forEach(item => item.classList.remove('active'));
                    this.classList.add('active');
                    
               
                    pageSections.forEach(section => {
                        section.classList.remove('active');
                        if (section.id === targetSection) {
                            section.classList.add('active');
                        }
                    });
              
                    navLinks.classList.remove('active');
                    menuToggle.querySelector('i').classList.add('fa-bars');
                    menuToggle.querySelector('i').classList.remove('fa-times');
                    
              
                    window.scrollTo(0, 0);
                });
            });
            
    
            if (exploreBtn) {
                exploreBtn.addEventListener('click', function(e) {
                    e.preventDefault();
                    document.querySelector('[data-section="recommendations"]').click();
                });
            }
            
    
            const travelForm = document.getElementById('travelForm');
            if (travelForm) {
                travelForm.addEventListener('submit', function(e) {
                    e.preventDefault();
                    
                 
                    const destinationType = document.getElementById('destinationType').value;
                    const country = document.getElementById('country').value;
                    const budget = document.getElementById('budget').value;
                    const travelers = document.getElementById('travelers').value;
                    
           
                    alert('Finding the perfect destinations for you...');
                    
    
                    document.querySelector('[data-section="recommendations"]').click();
                    
       
                    setTimeout(() => {
                        if (destinationType) {
                            document.querySelector(`.filter-btn[data-filter="${destinationType}"]`).click();
                        }
                    }, 500);
                });
            }
            
            const contactForm = document.getElementById('contactForm');
            if (contactForm) {
                contactForm.addEventListener('submit', function(e) {
                    e.preventDefault();
                    
                    let isValid = true;
                    
           
                    const name = document.getElementById('name');
                    const nameGroup = document.getElementById('nameGroup');
                    if (!name.value.trim()) {
                        nameGroup.classList.add('error');
                        isValid = false;
                    } else {
                        nameGroup.classList.remove('error');
                    }
            
                    const email = document.getElementById('email');
                    const emailGroup = document.getElementById('emailGroup');
                    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    if (!email.value.trim() || !emailRegex.test(email.value)) {
                        emailGroup.classList.add('error');
                        isValid = false;
                    } else {
                        emailGroup.classList.remove('error');
                    }
                    

                    const message = document.getElementById('message');
                    const messageGroup = document.getElementById('messageGroup');
                    if (!message.value.trim()) {
                        messageGroup.classList.add('error');
                        isValid = false;
                    } else {
                        messageGroup.classList.remove('error');
                    }
                    
                    if (isValid) {
                        alert('Thank you for your message! We will get back to you soon.');
                        contactForm.reset();
                    }
                });
            }
            
  
            const filterButtons = document.querySelectorAll('.filter-btn');
            const recommendations = document.querySelectorAll('.recommendation');
            
            filterButtons.forEach(button => {
                button.addEventListener('click', function() {
           
                    filterButtons.forEach(btn => btn.classList.remove('active'));
                    this.classList.add('active');
                    
               
                    const filterValue = this.getAttribute('data-filter');
                    
     
                    recommendations.forEach(item => {
                        if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                            item.style.display = 'block';
                        } else {
                            item.style.display = 'none';
                        }
                    });
                });
            });
        });
   