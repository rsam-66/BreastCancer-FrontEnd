<template>
  <section class="hero">
    <h1>Dashboard Umum</h1>
    <p>
      Ini template halaman publik. Bagian tengah nanti kamu isi konten: about magang, about breast cancer, dll.
    </p>

    <div class="cards">
      <div class="card">
        <h3>About Magang</h3>
        <p>Template section. Isi nanti kamu tentukan.</p>
      </div>
      <div class="card">
        <h3>About Breast Cancer</h3>
        <p>Template section. Isi nanti kamu tentukan.</p>
      </div>
      <div class="card">
        <h3>Resources</h3>
        <p>Template section.</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero{ max-width:1200px; margin:0 auto; padding:22px 18px; }
.cards{ margin-top:16px; display:grid; grid-template-columns:repeat(3, 1fr); gap:14px; }
.card{ border:1px solid #eaeaea; background:#fff; border-radius:14px; padding:14px; }
@media (max-width: 900px){ .cards{ grid-template-columns:1fr; } }
</style>
