// SwankyBoyz Main JavaScript

class SwankyBoyz {
    constructor() {
        this.config = {
            apiKeys: {},
            features: {
                analytics: false,
                aiTools: true,
                emailCapture: true
            }
        };
        
        this.init();
    }
    
    init() {
        this.setupEventListeners();
        this.loadConfig();
        this.setupCookieConsent();
        this.setupNavigation();
        this.setupScrollAnimations();
        this.setupNewsletterForm();
        this.setupSearch();
    }
    
    // Load configuration from admin panel
    async loadConfig() {
        try {
            const response = await fetch('/admin/config.json');
            if (response.ok) {
                const config = await response.json();
                this.config = { ...this.config, ...config };
                
                if (this.config.features.analytics && this.getCookie('analytics-consent') === 'true') {
                    this.initAnalytics();
                }
            }
        } catch (error) {
            console.log('Config file not found, using defaults');
        }
    }
    
    setupEventListeners() {
        document.addEventListener('DOMContentLoaded', () => {
            // Menu toggle
            const menuToggle = document.getElementById('menuToggle');
            const navMenu = document.getElementById('navMenu');
            
            if (menuToggle && navMenu) {
                menuToggle.addEventListener('click', () => {
                    menuToggle.classList.toggle('active');
                    navMenu.classList.toggle('active');
                });
            }
            
            // Close menu when clicking outside
            document.addEventListener('click', (e) => {
                if (navMenu && !navMenu.contains(e.target) && !menuToggle.contains(e.target)) {
                    menuToggle.classList.remove('active');
                    navMenu.classList.remove('active');
                }
            });
            
            // Smooth scroll for anchor links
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
        });
    }
    
    setupNavigation() {
        // Add active class to current page navigation
        const currentPath = window.location.pathname;
        const navLinks = document.querySelectorAll('.nav-link');
        
        navLinks.forEach(link => {
            if (link.getAttribute('href') === currentPath) {
                link.classList.add('active');
            }
        });
        
        // Header scroll effect
        let lastScrollTop = 0;
        const header = document.querySelector('.header');
        
        window.addEventListener('scroll', () => {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            
            if (scrollTop > lastScrollTop && scrollTop > 100) {
                header.style.transform = 'translateY(-100%)';
            } else {
                header.style.transform = 'translateY(0)';
            }
            
            lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
        });
    }
    
    setupScrollAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                }
            });
        }, observerOptions);
        
        // Add fade-in animation to elements
        document.querySelectorAll('.article-card, .product-card').forEach(el => {
            el.classList.add('fade-in');
            observer.observe(el);
        });
    }
    
    setupNewsletterForm() {
        const form = document.getElementById('newsletterForm');
        if (!form) return;
        
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const email = form.querySelector('input[type="email"]').value;
            const button = form.querySelector('button');
            const originalText = button.textContent;
            
            button.textContent = 'Subscribing...';
            button.disabled = true;
            
            try {
                // Simulate newsletter signup - replace with actual service
                await this.subscribeToNewsletter(email);
                
                button.textContent = 'Subscribed!';
                form.reset();
                
                // Show success message
                this.showNotification('Thanks for subscribing!', 'success');
                
                setTimeout(() => {
                    button.textContent = originalText;
                    button.disabled = false;
                }, 3000);
                
            } catch (error) {
                button.textContent = 'Try Again';
                button.disabled = false;
                this.showNotification('Subscription failed. Please try again.', 'error');
            }
        });
    }
    
    async subscribeToNewsletter(email) {
        // Replace with actual newsletter service integration
        // This could be Mailchimp, ConvertKit, etc.
        
        if (this.config.mailchimp?.apiKey) {
            // Mailchimp integration example
            const response = await fetch('/api/subscribe', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ email })
            });
            
            if (!response.ok) {
                throw new Error('Subscription failed');
            }
        } else {
            // Fallback - store locally or use simple form service
            console.log(`Newsletter signup: ${email}`);
            
            // Simulate delay
            await new Promise(resolve => setTimeout(resolve, 1000));
        }
    }
    
    setupSearch() {
        const searchInput = document.getElementById('searchInput');
        if (!searchInput) return;
        
        let searchTimeout;
        
        searchInput.addEventListener('input', (e) => {
            clearTimeout(searchTimeout);
            
            searchTimeout = setTimeout(() => {
                this.performSearch(e.target.value);
            }, 300);
        });
    }
    
    performSearch(query) {
        if (!query.trim()) {
            this.clearSearchResults();
            return;
        }
        
        // Simple client-side search
        const articles = this.getAllArticles();
        const results = articles.filter(article => 
            article.title.toLowerCase().includes(query.toLowerCase()) ||
            article.content.toLowerCase().includes(query.toLowerCase()) ||
            article.tags.some(tag => tag.toLowerCase().includes(query.toLowerCase()))
        );
        
        this.displaySearchResults(results);
    }
    
    getAllArticles() {
        // This would be populated from your articles data
        return [
            {
                title: "Best Travel Shavers for Men 2025",
                url: "/posts/best-travel-shavers-2025/",
                content: "travel shavers grooming compact",
                tags: ["grooming", "travel", "men"]
            },
            // Add more articles...
        ];
    }
    
    displaySearchResults(results) {
        const container = document.getElementById('searchResults');
        if (!container) return;
        
        container.innerHTML = results.map(article => `
            <div class="search-result">
                <h4><a href="${article.url}">${article.title}</a></h4>
                <p>${article.content.substring(0, 150)}...</p>
            </div>
        `).join('');
    }
    
    clearSearchResults() {
        const container = document.getElementById('searchResults');
        if (container) {
            container.innerHTML = '';
        }
    }
    
    setupCookieConsent() {
        const consent = document.getElementById('cookieConsent');
        const acceptBtn = document.getElementById('acceptCookies');
        const declineBtn = document.getElementById('declineCookies');
        
        // Show consent if not already set
        if (!this.getCookie('cookie-consent')) {
            consent.classList.remove('hidden');
        }
        
        acceptBtn?.addEventListener('click', () => {
            this.setCookie('cookie-consent', 'accepted', 365);
            this.setCookie('analytics-consent', 'true', 365);
            consent.classList.add('hidden');
            
            if (this.config.features.analytics) {
                this.initAnalytics();
            }
        });
        
        declineBtn?.addEventListener('click', () => {
            this.setCookie('cookie-consent', 'declined', 365);
            this.setCookie('analytics-consent', 'false', 365);
            consent.classList.add('hidden');
        });
    }
    
    initAnalytics() {
        if (!this.config.analytics?.gtagId) return;
        
        // Google Analytics 4
        const script = document.createElement('script');
        script.async = true;
        script.src = `https://www.googletagmanager.com/gtag/js?id=${this.config.analytics.gtagId}`;
        document.head.appendChild(script);
        
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', this.config.analytics.gtagId);
        
        // Plausible Analytics (alternative)
        if (this.config.analytics.plausible) {
            const plausibleScript = document.createElement('script');
            plausibleScript.defer = true;
            plausibleScript.setAttribute('data-domain', window.location.hostname);
            plausibleScript.src = 'https://plausible.io/js/plausible.js';
            document.head.appendChild(plausibleScript);
        }
    }
    
    // Utility functions
    setCookie(name, value, days) {
        const expires = new Date(Date.now() + days * 864e5).toUTCString();
        document.cookie = `${name}=${encodeURIComponent(value)}; expires=${expires}; path=/; SameSite=Strict`;
    }
    
    getCookie(name) {
        return document.cookie.split('; ').reduce((r, v) => {
            const parts = v.split('=');
            return parts[0] === name ? decodeURIComponent(parts[1]) : r;
        }, '');
    }
    
    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 1rem 1.5rem;
            background: var(--${type === 'success' ? 'success-green' : type === 'error' ? 'error-red' : 'info-blue'});
            color: white;
            border-radius: var(--border-radius-medium);
            box-shadow: var(--shadow-medium);
            z-index: 9999;
            transform: translateX(400px);
            transition: transform 0.3s ease;
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        setTimeout(() => {
            notification.style.transform = 'translateX(400px)';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 4000);
    }
    
    // AI Tools Integration
    setupAITools() {
        if (!this.config.features.aiTools) return;
        
        this.initContentGenerator();
        this.initImageGenerator();
    }
    
    initContentGenerator() {
        const contentGeneratorBtn = document.getElementById('generateContent');
        if (!contentGeneratorBtn) return;
        
        contentGeneratorBtn.addEventListener('click', () => {
            this.showContentGenerator();
        });
    }
    
    showContentGenerator() {
        const modal = this.createModal('Content Generator', `
            <div class="ai-tool-form">
                <label for="contentTopic">Topic/Keyword:</label>
                <input type="text" id="contentTopic" placeholder="e.g., travel shavers, skincare routine">
                
                <label for="contentType">Content Type:</label>
                <select id="contentType">
                    <option value="article">Article</option>
                    <option value="review">Product Review</option>
                    <option value="guide">How-to Guide</option>
                    <option value="comparison">Comparison</option>
                </select>
                
                <label for="targetLength">Target Length:</label>
                <select id="targetLength">
                    <option value="1500">1500 words</option>
                    <option value="2000">2000 words</option>
                    <option value="2500">2500 words</option>
                </select>
                
                <button id="generateBtn" class="cta-button primary">Generate Content</button>
                <div id="generatedContent" class="generated-content hidden"></div>
            </div>
        `);
        
        modal.querySelector('#generateBtn').addEventListener('click', () => {
            this.generateContent(modal);
        });
    }
    
    async generateContent(modal) {
        const topic = modal.querySelector('#contentTopic').value;
        const type = modal.querySelector('#contentType').value;
        const length = modal.querySelector('#targetLength').value;
        const generateBtn = modal.querySelector('#generateBtn');
        const contentDiv = modal.querySelector('#generatedContent');
        
        if (!topic.trim()) {
            this.showNotification('Please enter a topic', 'error');
            return;
        }
        
        generateBtn.textContent = 'Generating...';
        generateBtn.disabled = true;
        
        try {
            const content = await this.callAI('generate-content', {
                topic,
                type,
                length: parseInt(length)
            });
            
            contentDiv.innerHTML = `
                <h4>Generated Content:</h4>
                <div class="generated-text">${content}</div>
                <button class="cta-button secondary" onclick="this.copyToClipboard('${content.replace(/'/g, "\\'")}')">Copy to Clipboard</button>
            `;
            contentDiv.classList.remove('hidden');
            
        } catch (error) {
            this.showNotification('Content generation failed', 'error');
        } finally {
            generateBtn.textContent = 'Generate Content';
            generateBtn.disabled = false;
        }
    }
    
    initImageGenerator() {
        const imageGeneratorBtn = document.getElementById('generateImage');
        if (!imageGeneratorBtn) return;
        
        imageGeneratorBtn.addEventListener('click', () => {
            this.showImageGenerator();
        });
    }
    
    showImageGenerator() {
        const modal = this.createModal('AI Image Generator', `
            <div class="ai-tool-form">
                <label for="imagePrompt">Image Description:</label>
                <textarea id="imagePrompt" placeholder="Describe the image you want to generate..." rows="3"></textarea>
                
                <label for="imageSize">Size:</label>
                <select id="imageSize">
                    <option value="1024x1024">Square (1024x1024)</option>
                    <option value="1792x1024">Landscape (1792x1024)</option>
                    <option value="1024x1792">Portrait (1024x1792)</option>
                </select>
                
                <label for="imageStyle">Style:</label>
                <select id="imageStyle">
                    <option value="photorealistic">Photorealistic</option>
                    <option value="professional">Professional</option>
                    <option value="lifestyle">Lifestyle</option>
                    <option value="minimalist">Minimalist</option>
                </select>
                
                <button id="generateImageBtn" class="cta-button primary">Generate Image</button>
                <div id="generatedImage" class="generated-image hidden"></div>
            </div>
        `);
        
        modal.querySelector('#generateImageBtn').addEventListener('click', () => {
            this.generateImage(modal);
        });
    }
    
    async generateImage(modal) {
        const prompt = modal.querySelector('#imagePrompt').value;
        const size = modal.querySelector('#imageSize').value;
        const style = modal.querySelector('#imageStyle').value;
        const generateBtn = modal.querySelector('#generateImageBtn');
        const imageDiv = modal.querySelector('#generatedImage');
        
        if (!prompt.trim()) {
            this.showNotification('Please enter an image description', 'error');
            return;
        }
        
        generateBtn.textContent = 'Generating...';
        generateBtn.disabled = true;
        
        try {
            const imageUrl = await this.callAI('generate-image', {
                prompt: `${prompt}, ${style} style`,
                size
            });
            
            imageDiv.innerHTML = `
                <img src="${imageUrl}" alt="Generated image" style="max-width: 100%; border-radius: 8px;">
                <div class="image-actions">
                    <a href="${imageUrl}" download class="cta-button secondary">Download</a>
                    <button class="cta-button secondary" onclick="this.copyToClipboard('${imageUrl}')">Copy URL</button>
                </div>
            `;
            imageDiv.classList.remove('hidden');
            
        } catch (error) {
            this.showNotification('Image generation failed', 'error');
        } finally {
            generateBtn.textContent = 'Generate Image';
            generateBtn.disabled = false;
        }
    }
    
    async callAI(endpoint, data) {
        const apiKey = this.config.apiKeys.openai;
        
        if (!apiKey) {
            throw new Error('OpenAI API key not configured. Please add it in the admin panel.');
        }
        
        // This is a placeholder - you would implement actual API calls here
        // For demo purposes, we'll return mock data
        
        if (endpoint === 'generate-content') {
            // Simulate API delay
            await new Promise(resolve => setTimeout(resolve, 2000));
            
            return `<h2>Generated Article: ${data.topic}</h2>
                   <p>This is a mock generated article about ${data.topic}. In a real implementation, 
                   this would be generated by OpenAI's GPT API based on your prompt.</p>
                   <p>The article would be approximately ${data.length} words and formatted as a ${data.type}.</p>`;
        }
        
        if (endpoint === 'generate-image') {
            // Simulate API delay
            await new Promise(resolve => setTimeout(resolve, 3000));
            
            // Return a placeholder image URL
            return `https://picsum.photos/${data.size.split('x')[0]}/${data.size.split('x')[1]}?random=${Date.now()}`;
        }
        
        throw new Error('Unknown AI endpoint');
    }
    
    createModal(title, content) {
        const modal = document.createElement('div');
        modal.className = 'modal-overlay';
        modal.innerHTML = `
            <div class="modal">
                <div class="modal-header">
                    <h3>${title}</h3>
                    <button class="modal-close">&times;</button>
                </div>
                <div class="modal-content">
                    ${content}
                </div>
            </div>
        `;
        
        // Add modal styles
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0,0,0,0.8);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 9999;
        `;
        
        const modalContent = modal.querySelector('.modal');
        modalContent.style.cssText = `
            background: white;
            padding: 2rem;
            border-radius: 12px;
            max-width: 600px;
            width: 90%;
            max-height: 80vh;
            overflow-y: auto;
        `;
        
        document.body.appendChild(modal);
        
        // Close modal functionality
        const closeBtn = modal.querySelector('.modal-close');
        const closeModal = () => document.body.removeChild(modal);
        
        closeBtn.addEventListener('click', closeModal);
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });
        
        return modal;
    }
    
    copyToClipboard(text) {
        navigator.clipboard.writeText(text).then(() => {
            this.showNotification('Copied to clipboard!', 'success');
        }).catch(() => {
            this.showNotification('Failed to copy', 'error');
        });
    }
    
    // Product recommendation tracking
    trackAffiliateClick(productId, affiliateProgram) {
        if (this.config.features.analytics && this.getCookie('analytics-consent') === 'true') {
            // Track affiliate clicks for analytics
            if (typeof gtag !== 'undefined') {
                gtag('event', 'affiliate_click', {
                    product_id: productId,
                    affiliate_program: affiliateProgram
                });
            }
        }
        
        // Store for conversion tracking
        localStorage.setItem('last_affiliate_click', JSON.stringify({
            productId,
            affiliateProgram,
            timestamp: Date.now()
        }));
    }
}

// Initialize the application
const app = new SwankyBoyz();

// Make some functions globally available
window.trackAffiliateClick = app.trackAffiliateClick.bind(app);
window.copyToClipboard = app.copyToClipboard.bind(app);

// Service Worker registration for PWA capabilities
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('SW registered: ', registration);
            })
            .catch(registrationError => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}