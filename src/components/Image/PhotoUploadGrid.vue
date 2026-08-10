<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  photos: { type: Array, default: () => [] },
})

const emit = defineEmits(['update:photos'])

const items = ref([...props.photos])
const dragIndex = ref(null)
const fileInput = ref(null)

watch(() => props.photos, (v) => {
  items.value = [...v]
}, { deep: true })

const sync = () => emit('update:photos', [...items.value])

const onFile = (e) => {
  const files = Array.from(e.target.files ?? [])
  files.forEach((file) => {
    if (items.value.length >= 6) return
    const url = URL.createObjectURL(file)
    items.value.push(url)
  })
  sync()
  e.target.value = ''
}

const onDrop = (e) => {
  e.preventDefault()
  const files = Array.from(e.dataTransfer.files ?? []).filter((f) => f.type.startsWith('image/'))
  files.forEach((file) => {
    if (items.value.length >= 6) return
    items.value.push(URL.createObjectURL(file))
  })
  sync()
}

const removeAt = (index) => {
  items.value.splice(index, 1)
  sync()
}

const setPrimary = (index) => {
  if (index === 0) return
  const [photo] = items.value.splice(index, 1)
  items.value.unshift(photo)
  sync()
}

const onDragStart = (index) => {
  dragIndex.value = index
}

const onDragOver = (e, index) => {
  e.preventDefault()
  if (dragIndex.value === null || dragIndex.value === index) return
  const moved = items.value.splice(dragIndex.value, 1)[0]
  items.value.splice(index, 0, moved)
  dragIndex.value = index
  sync()
}

const onDragEnd = () => {
  dragIndex.value = null
}
</script>

<template>
  <div
    class="photo-upload"
    @dragover.prevent
    @drop="onDrop"
  >
    <div class="photo-upload__grid">
      <div
        v-for="(photo, i) in items"
        :key="`${photo}-${i}`"
        class="photo-upload__item"
        draggable="true"
        @dragstart="onDragStart(i)"
        @dragover="onDragOver($event, i)"
        @dragend="onDragEnd"
      >
        <img :src="photo" alt="" loading="lazy" decoding="async" />
        <span v-if="i === 0" class="photo-upload__primary">Primary</span>
        <div class="photo-upload__actions">
          <button v-if="i !== 0" type="button" @click="setPrimary(i)">Set primary</button>
          <button type="button" class="is-danger" @click="removeAt(i)">Remove</button>
        </div>
      </div>

      <button
        v-if="items.length < 6"
        type="button"
        class="photo-upload__add"
        @click="fileInput?.click()"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14" /></svg>
        Add photo
      </button>
    </div>

    <input
      ref="fileInput"
      type="file"
      accept="image/*"
      multiple
      hidden
      @change="onFile"
    />
    <p class="photo-upload__hint">Drag & drop or click to upload · JPG, PNG · Max 6 photos</p>
  </div>
</template>

<style scoped>
.photo-upload__grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.75rem;
}

.photo-upload__item {
  position: relative;
  aspect-ratio: 3 / 4;
  border-radius: var(--radius-md);
  overflow: hidden;
  cursor: grab;
  contain: layout paint;
}

.photo-upload__item img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.photo-upload__primary {
  position: absolute;
  top: 0.5rem;
  left: 0.5rem;
  padding: 0.2rem 0.5rem;
  border-radius: var(--radius-pill);
  background: var(--gradient-brand);
  color: white;
  font-size: 0.65rem;
  font-weight: 700;
}

.photo-upload__actions {
  position: absolute;
  inset: auto 0 0;
  display: flex;
  gap: 0.35rem;
  padding: 0.5rem;
  background: linear-gradient(transparent, rgba(0, 0, 0, 0.65));
}

.photo-upload__actions button {
  flex: 1;
  padding: 0.35rem;
  border-radius: 0.4rem;
  background: rgba(255, 255, 255, 0.9);
  font-size: 0.62rem;
  font-weight: 600;
}

.photo-upload__actions .is-danger {
  color: #ef4444;
}

.photo-upload__add {
  aspect-ratio: 3 / 4;
  border-radius: var(--radius-md);
  border: 2px dashed rgba(255, 92, 138, 0.35);
  background: rgba(255, 247, 249, 0.6);
  color: var(--color-rose-hot);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.35rem;
  font-size: 0.72rem;
  font-weight: 600;
}

.photo-upload__add svg {
  width: 1.25rem;
  height: 1.25rem;
}

.photo-upload__hint {
  margin-top: 0.65rem;
  font-size: 0.72rem;
  color: var(--color-gray);
}

@media (max-width: 520px) {
  .photo-upload__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
