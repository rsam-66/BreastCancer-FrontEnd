<template>
  <footer class="footer" id="footer">
    <div class="footer__inner">
      <div>© {{ new Date().getFullYear() }} BreastCancer-FrontEnd</div>
      <div class="footer__right">
        <span>Contact:</span>
        <a href="#" @click.prevent="$emit('contact')">email@domain.com</a>
        <span>•</span>
        <a href="#" @click.prevent="$emit('contact')">+62 xxx-xxxx-xxxx</a>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer{ border-top:1px solid #eaeaea; background:#fff; margin-top:30px; }
.footer__inner{ max-width:1200px; margin:0 auto; padding:18px; display:flex; justify-content:space-between; gap:12px; flex-wrap:wrap; color:#444; }
.footer__right{ display:flex; gap:10px; flex-wrap:wrap; }
.footer a{ color:#111; text-decoration:none; }
.footer a:hover{ text-decoration:underline; }
</style>
