<template>
  <footer class="footer-section">
    <div class="container">
      <div class="row gy-4">
        <div class="col-lg-4 col-md-6">
          <h4 class="footer-brand fw-bold mb-3">PD GOODS CO.</h4>
          <p class="brand-text mb-4">
            A modern editorial e-commerce experience showcasing the finest in
            digital technology and lifestyle accessories.
          </p>
          <div class="enquiry-section">
            <h6 class="fw-bold mb-1">General Enquiries</h6>
            <a href="mailto:hello@pdgoods.co" class="email-link">hello@pdgoods.co</a>
          </div>
        </div>

        <div class="col-lg-2 col-md-6">
          <h6 class="column-title text-uppercase fw-bold mb-4">Navigation</h6>
          <ul class="list-unstyled footer-links">
            <li><router-link to="/">Sitemap</router-link></li>
            <li><router-link to="/products">New Arrivals</router-link></li>
            <li><router-link to="/products">Collections</router-link></li>
            <li><router-link to="/">Editorial</router-link></li>
          </ul>
        </div>

        <div class="col-lg-3 col-md-6">
          <h6 class="column-title text-uppercase fw-bold mb-4">Customer Care</h6>
          <ul class="list-unstyled footer-links">
            <li><router-link to="/">Contact Us</router-link></li>
            <li><router-link to="/">Shipping & Returns</router-link></li>
            <li><router-link to="/">Privacy Policy</router-link></li>
          </ul>
        </div>

        <div class="col-lg-3 col-md-6">
          <h6 class="column-title text-uppercase fw-bold mb-4">Social</h6>
          <ul class="list-unstyled footer-links">
            <li><a href="#" target="_blank">Instagram</a></li>
            <li><a href="#" target="_blank">Pinterest</a></li>
            <li><a href="#" target="_blank">Twitter (X)</a></li>
          </ul>
        </div>
      </div>

      <hr class="my-5 footer-divider" />

      <div class="footer-bottom d-flex flex-column flex-md-row justify-content-between align-items-center">
        <p class="copyright mb-3 mb-md-0">
          © 2026 PD GOODS CO. Editorial E-Commerce. All rights reserved.
        </p>
        <div class="bottom-links d-flex gap-4">
          <router-link to="/">Terms of Service</router-link>
          <router-link to="/">Accessibility</router-link>
          <router-link to="/">Cookies</router-link>
        </div>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer-section {
  background-color: #f8f9fa; 
  padding: 80px 0 40px 0;
  color: #1a1a1b;
  font-family: 'Inter', sans-serif;
}

.footer-brand {
  letter-spacing: 1px;
}

.brand-text {
  font-size: 0.95rem;
  line-height: 1.6;
  color: #555;
  max-width: 300px;
}

.email-link {
  color: #ff5f40; 
  text-decoration: none;
  font-size: 0.95rem;
}

.column-title {
  font-size: 0.85rem;
  letter-spacing: 1px;
}

.footer-links li {
  margin-bottom: 12px;
}

.footer-links a, .bottom-links a {
  color: #555;
  text-decoration: none;
  font-size: 0.9rem;
  transition: color 0.2s ease;
}

.footer-links a:hover, .bottom-links a:hover {
  color: #000;
}

.footer-divider {
  border-top: 1px solid #dee2e6;
  opacity: 1;
}

.copyright {
  font-size: 0.85rem;
  color: #888;
}
</style>