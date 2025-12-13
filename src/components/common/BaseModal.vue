<template>
  <div class="overlay" @click.self="$emit('close')">
    <div class="modal">
      <div class="modal__header">
        <div>
          <h2 class="title">{{ title }}</h2>
          <p v-if="subtitle" class="subtitle">{{ subtitle }}</p>
        </div>
        <button class="x" @click="$emit('close')">✕</button>
      </div>

      <div class="modal__body">
        <slot />
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  title: { type: String, required: true },
  subtitle: { type: String, default: "" },
});
defineEmits(["close"]);
</script>

<style scoped>
.overlay { position: fixed; inset: 0; z-index: 999; background: rgba(0,0,0,.35); display: grid; place-items: center; }
.modal { width: min(720px, 92vw); background: #fff; border-radius: 14px; padding: 16px; }
.modal__header { display:flex; justify-content:space-between; align-items:flex-start; gap: 12px; margin-bottom: 12px; }
.title { margin:0; font-size: 22px; font-weight: 800; }
.subtitle { margin:6px 0 0; color:#666; }
.x { border:1px solid #ddd; background:#fff; border-radius:10px; padding:6px 10px; cursor:pointer; }
.modal__body { padding-top: 4px; }
</style>
