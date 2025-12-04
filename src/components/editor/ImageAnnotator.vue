<template>
  <div class="annotator-container">
    <div class="toolbar">
      <div class="group-label">Depth:</div>
      
      <button @click="setTool('low')" :class="['btn-tool', { active: currentTool === 'low' }]" style="border-bottom: 3px solid #f1c40f;">
        Low (1)
      </button>
      <button @click="setTool('mid')" :class="['btn-tool', { active: currentTool === 'mid' }]" style="border-bottom: 3px solid #e67e22;">
        Mid (2)
      </button>
      <button @click="setTool('high')" :class="['btn-tool', { active: currentTool === 'high' }]" style="border-bottom: 3px solid #e74c3c;">
        High (3)
      </button>

      <div class="separator">|</div>

      <button @click="setTool('eraser')" :class="['btn-tool', { active: currentTool === 'eraser' }]">
        🗑️ Hapus
      </button>
      <button @click="undo" class="btn-tool">↩️ Undo</button>

      <div class="separator">|</div>

      <button @click="generateContours" class="btn-tool btn-generate" :disabled="lines.length === 0">
        🌊 Generate Contour
      </button>
      <button @click="clearContours" class="btn-tool" v-if="showContours">
        ❌ Edit Lagi
      </button>
    </div>

    <div class="canvas-wrapper">
      <v-stage 
        ref="stageRef"
        :config="configStage" 
        @mousedown="handleMouseDown" 
        @mousemove="handleMouseMove" 
        @mouseup="handleMouseUp"
        @mouseleave="handleMouseUp"
      >
        <v-layer>
          <v-image v-if="imageObj" :config="{ image: imageObj, width: configStage.width, height: configStage.height }" />
        </v-layer>

        <v-layer :config="{ visible: showContours }">
          <v-group :config="{ scaleX: GRID_RATIO, scaleY: GRID_RATIO }">
             <v-path 
               v-for="(geo, i) in contourPaths" 
               :key="i"
               :config="{
                 data: geo.pathData,
                 fill: geo.color,
                 stroke: 'rgba(0,0,0,0.1)',
                 strokeWidth: 0.1, 
                 opacity: 0.7
               }"
             />
          </v-group>
        </v-layer>

        <v-layer :config="{ visible: !showContours }">
          <v-line 
            v-for="(line, i) in lines" 
            :key="i" 
            :config="{ 
              points: line.points,
              stroke: line.color,
              strokeWidth: 25,
              tension: 0.5,
              lineCap: 'round',
              lineJoin: 'round',
              opacity: 0.5,
              globalCompositeOperation: line.mode
            }" 
          />
        </v-layer>
      </v-stage>
    </div>

    <p class="info-text" v-if="!showContours">
      *Warnai area dengan level depth berbeda, lalu klik <b>"Generate Contour"</b>.
    </p>
    <p class="info-text" v-else>
      *Visualisasi kontur aktif. Klik <b>"Edit Lagi"</b> untuk memodifikasi coretan.
    </p>
  </div>
</template>

<script setup>
import { ref, watch, onMounted } from 'vue';
import * as d3 from 'd3';

const props = defineProps(['imageUrl']);

// --- CONFIG ---
const configStage = { width: 600, height: 400 };
const GRID_RATIO = 4; 

// --- STATE ---
const stageRef = ref(null);
const imageObj = ref(null);
const isDrawing = ref(false);
const currentTool = ref('high');
const lines = ref([]); 

// State untuk Kontur
const showContours = ref(false);
const contourPaths = ref([]);

// --- IMAGE LOADING ---
const loadImage = (url) => {
  if (!url) return;
  const img = new Image();
  img.src = url;
  img.crossOrigin = "Anonymous";
  img.onload = () => { imageObj.value = img; };
};
watch(() => props.imageUrl, (newUrl) => loadImage(newUrl));
onMounted(() => { if (props.imageUrl) loadImage(props.imageUrl); });

// --- DRAWING LOGIC ---
const setTool = (tool) => currentTool.value = tool;

const getToolConfig = (tool) => {
  switch (tool) {
    case 'low':   return { color: '#f1c40f', mode: 'source-over', weight: 1 };
    case 'mid':   return { color: '#e67e22', mode: 'source-over', weight: 2 };
    case 'high':  return { color: '#e74c3c', mode: 'source-over', weight: 3 };
    case 'eraser':return { color: '#000000', mode: 'destination-out', weight: 0 };
    default:      return { color: '#e74c3c', mode: 'source-over', weight: 3 };
  }
};

const handleMouseDown = (e) => {
  if (showContours.value) return; 
  isDrawing.value = true;
  const pos = e.target.getStage().getPointerPosition();
  const conf = getToolConfig(currentTool.value);
  
  lines.value.push({
    toolType: currentTool.value,
    weight: conf.weight,
    points: [pos.x, pos.y],
    color: conf.color,
    mode: conf.mode
  });
};

const handleMouseMove = (e) => {
  if (!isDrawing.value) return;
  const stage = e.target.getStage();
  const point = stage.getPointerPosition();
  let lastLine = lines.value[lines.value.length - 1];
  lastLine.points = lastLine.points.concat([point.x, point.y]);
};

const handleMouseUp = () => isDrawing.value = false;
const undo = () => { if(!showContours.value) lines.value.pop(); };

// --- CONTOUR GENERATION ---
const generateContours = () => {
  try {
    const gridW = Math.ceil(configStage.width / GRID_RATIO);
    const gridH = Math.ceil(configStage.height / GRID_RATIO);
    const values = new Float32Array(gridW * gridH).fill(0);

    // Rasterize
    lines.value.forEach(line => {
      if (line.mode === 'destination-out') return; 

      for (let i = 0; i < line.points.length; i += 2) {
        const gx = Math.floor(line.points[i] / GRID_RATIO);
        const gy = Math.floor(line.points[i+1] / GRID_RATIO);
        const radius = 3; 

        for (let dy = -radius; dy <= radius; dy++) {
          for (let dx = -radius; dx <= radius; dx++) {
            const nx = gx + dx;
            const ny = gy + dy;
            if (nx >= 0 && nx < gridW && ny >= 0 && ny < gridH) {
              const index = ny * gridW + nx;
              values[index] = Math.max(values[index], line.weight);
            }
          }
        }
      }
    });

    // Generate D3 Contours
    // PERBAIKAN: Gunakan step yang lebih besar (0.5) agar tidak terlalu berat render path-nya
    const thresholds = d3.range(0, 3.1, 0.5); 
    
    const contours = d3.contours()
      .size([gridW, gridH])
      .thresholds(thresholds)
      (values);

    const colorScale = d3.scaleSequential(d3.interpolateTurbo).domain([0, 3]);
    const pathGenerator = d3.geoPath();

    // PERBAIKAN: Filter path kosong agar tidak error saat rendering
    contourPaths.value = contours
      .map(geo => {
        const pathData = pathGenerator(geo);
        return pathData ? { pathData, color: colorScale(geo.value) } : null;
      })
      .filter(item => item !== null);

    showContours.value = true;

  } catch (error) {
    console.error("Gagal generate contour:", error);
  }
};

const clearContours = () => {
  showContours.value = false;
  // Jangan langsung kosongkan array path untuk menghindari glitch visual
  setTimeout(() => {
     contourPaths.value = [];
  }, 100);
};
</script>

<style scoped>
.annotator-container {
  display: flex; flex-direction: column; align-items: center;
  background: white; padding: 15px; border-radius: 10px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
}
.toolbar {
  display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 15px;
  align-items: center; background: #f4f6f8; padding: 8px 20px;
  border-radius: 50px;
}
.group-label { font-weight: bold; font-size: 0.85rem; color: #555; margin-right: 5px;}
.separator { color: #ccc; font-weight: lighter;}
.btn-tool {
  padding: 6px 14px; border: 1px solid #ddd; background: white;
  cursor: pointer; border-radius: 20px; font-size: 0.85rem;
  transition: all 0.2s;
}
.btn-tool:hover { background: #eee; transform: translateY(-1px); }
.btn-tool.active { background: #2c3e50; color: white; border-color: #2c3e50; }
.btn-generate { background: #3498db; color: white; border: none; font-weight: bold;}
.btn-generate:hover { background: #2980b9; box-shadow: 0 2px 8px rgba(52, 152, 219, 0.4); }
.btn-generate:disabled { background: #bdc3c7; cursor: not-allowed; box-shadow: none;}

.canvas-wrapper {
  border: 4px solid #2c3e50; background: #000;
  border-radius: 4px; overflow: hidden;
}
.info-text { margin-top: 12px; font-size: 0.85rem; color: #7f8c8d; font-style: italic; }
</style>