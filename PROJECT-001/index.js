
        // Mobile Navigation Toggle
        const hamburger = document.querySelector('.hamburger');
        const navMenu = document.querySelector('.nav-menu');
        
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
        
        // Close mobile menu when clicking on a link
        document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }));
        
        // Header scroll effect
        window.addEventListener('scroll', function() {
            const header = document.getElementById('header');
            if (window.scrollY > 100) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
        
        // Smooth scrolling for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                
                const targetId = this.getAttribute('href');
                if(targetId === '#') return;
                
                const targetElement = document.querySelector(targetId);
                if(targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            });
        });
        
        // Testimonial slider (basic version)
        const testimonials = [
            {
                text: "NexaTech transformed our online presence completely. Our website traffic increased by 300% after they redesigned our site and implemented their SEO strategies.",
                name: "Sarah Johnson",
                company: "CEO, TechSolutions Inc.",
                image: "https://randomuser.me/api/portraits/women/45.jpg"
            },
            {
                text: "The mobile app they developed for us exceeded all expectations. User engagement has skyrocketed and customer feedback has been overwhelmingly positive.",
                name: "Michael Chen",
                company: "Founder, UrbanFit",
                image: "https://randomuser.me/api/portraits/men/32.jpg"
            },
            {
                text: "Working with NexaTech was a game-changer for our business. Their digital marketing strategies brought us more qualified leads than we've ever had before.",
                name: "Jessica Williams",
                company: "Marketing Director, Bloom Cosmetics",
                image: "https://randomuser.me/api/portraits/women/68.jpg"
            }
        ];
        
        let currentTestimonial = 0;
        const testimonialText = document.querySelector('.testimonial-text');
        const clientImg = document.querySelector('.client-img img');
        const clientName = document.querySelector('.client-name');
        const clientCompany = document.querySelector('.client-company');
        
        function rotateTestimonial() {
            currentTestimonial = (currentTestimonial + 1) % testimonials.length;
            const testimonial = testimonials[currentTestimonial];
            
            testimonialText.style.opacity = '0';
            clientImg.style.opacity = '0';
            
            setTimeout(() => {
                testimonialText.textContent = testimonial.text;
                clientImg.src = testimonial.image;
                clientName.textContent = testimonial.name;
                clientCompany.textContent = testimonial.company;
                
                testimonialText.style.opacity = '1';
                clientImg.style.opacity = '1';
            }, 300);
        }
        
        // Rotate testimonials every 5 seconds
        setInterval(rotateTestimonial, 5000);
        
        // Initialize with first testimonial
        window.addEventListener('DOMContentLoaded', () => {
            const firstTestimonial = testimonials[0];
            testimonialText.textContent = firstTestimonial.text;
            clientImg.src = firstTestimonial.image;
            clientName.textContent = firstTestimonial.name;
            clientCompany.textContent = firstTestimonial.company;
        });