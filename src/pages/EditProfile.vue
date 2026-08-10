<script setup>
import { ref, computed } from 'vue'
import { useRouter, onBeforeRouteLeave } from 'vue-router'
import { getCurrentUser, updateProfile } from '@/services/profileService'
import DiscoverLayout from '@/components/Discover/DiscoverLayout.vue'
import AppPageHeader from '@/components/App/AppPageHeader.vue'
import PhotoUploadGrid from '@/components/Image/PhotoUploadGrid.vue'
import InterestChips from '@/components/Discover/InterestChips.vue'
import { filterOptions } from '@/data/filterDefaults'

const router = useRouter()
const user = ref(null)
const draft = ref(null)
const saving = ref(false)
const showDiscard = ref(false)
const pendingRoute = ref(null)

const isDirty = computed(() => JSON.stringify(user.value) !== JSON.stringify(draft.value))

const load = async () => {
  const data = await getCurrentUser()
  if (!data) {
    router.replace('/onboarding/1')
    return
  }
  const normalized = {
    ...data,
    photos: Array.isArray(data.photos) ? [...data.photos] : [],
    languages: Array.isArray(data.languages) ? [...data.languages] : [],
    interests: Array.isArray(data.interests) ? [...data.interests] : [],
    social: { instagram: '', spotify: '', ...(data.social || {}) },
    privacy: {
      showOnline: true,
      showDistance: true,
      showAge: true,
      ...(data.privacy || {}),
    },
  }
  user.value = normalized
  draft.value = JSON.parse(JSON.stringify(normalized))
}

load()

const canSave = computed(() => {
  if (!draft.value?.name?.trim()) return false
  const photos = draft.value.photos || []
  return photos.length >= 4 && photos.length <= 6
})

const onSave = async () => {
  if (!canSave.value) return
  saving.value = true
  try {
    const first = draft.value.firstName?.trim() || draft.value.name.split(' ')[0]
    const last = draft.value.lastName?.trim() || draft.value.name.split(' ').slice(1).join(' ')
    const displayName = [first, last].filter(Boolean).join(' ') || draft.value.name.trim()
    const photos = [...(draft.value.photos || [])].slice(0, 6)
    const updated = await updateProfile({
      ...draft.value,
      firstName: first,
      lastName: last,
      name: displayName,
      photos,
      avatar: photos[0] || '',
      completed: true,
    })
    user.value = JSON.parse(JSON.stringify(updated))
    draft.value = JSON.parse(JSON.stringify(updated))
    router.push('/profile')
  } finally {
    saving.value = false
  }
}

const onCancel = () => {
  if (isDirty.value) showDiscard.value = true
  else router.push('/profile')
}

const confirmDiscard = () => {
  showDiscard.value = false
  if (pendingRoute.value) {
    pendingRoute.value()
    pendingRoute.value = null
  } else {
    router.push('/profile')
  }
}

onBeforeRouteLeave((to, from, next) => {
  if (!isDirty.value || showDiscard.value) {
    next()
    return
  }
  showDiscard.value = true
  pendingRoute.value = () => next()
  next(false)
})
</script>

<template>
  <DiscoverLayout>
    <template #header>
      <AppPageHeader title="Edit Profile" />
    </template>

    <div v-if="draft" class="app-page edit-profile">
      <form class="app-page__content edit-profile__form" @submit.prevent="onSave">
        <section class="edit-profile__section glass-card">
          <h2>Profile Photos</h2>
          <p class="edit-profile__hint">4–6 photos required. Drag to reorder. First photo is your primary.</p>
          <PhotoUploadGrid v-model:photos="draft.photos" />
          <p v-if="draft.photos.length < 4" class="edit-profile__hint" style="color: #c2410c">Add at least 4 photos to save.</p>
        </section>

        <section class="edit-profile__section glass-card">
          <h2>Basic Info</h2>
          <div class="edit-profile__grid">
            <label class="edit-profile__field">
              <span>First name</span>
              <input v-model="draft.firstName" type="text" required maxlength="40" />
            </label>
            <label class="edit-profile__field">
              <span>Last name</span>
              <input v-model="draft.lastName" type="text" maxlength="40" />
            </label>
            <label class="edit-profile__field">
              <span>Display name</span>
              <input v-model="draft.name" type="text" required maxlength="40" />
            </label>
            <label class="edit-profile__field">
              <span>Age</span>
              <input v-model.number="draft.age" type="number" min="18" max="99" required />
            </label>
            <label class="edit-profile__field edit-profile__field--full">
              <span>Location</span>
              <input v-model="draft.location" type="text" required />
            </label>
          </div>
        </section>

        <section class="edit-profile__section glass-card">
          <h2>About Me</h2>
          <label class="edit-profile__field edit-profile__field--full">
            <span>Bio</span>
            <textarea v-model="draft.bio" rows="4" maxlength="500" />
          </label>
        </section>

        <section class="edit-profile__section glass-card">
          <h2>Details</h2>
          <div class="edit-profile__grid">
            <label class="edit-profile__field">
              <span>Height</span>
              <input v-model="draft.height" type="text" />
            </label>
            <label class="edit-profile__field">
              <span>Religion</span>
              <select v-model="draft.religion">
                <option v-for="r in filterOptions.religion" :key="r" :value="r">{{ r }}</option>
              </select>
            </label>
            <label class="edit-profile__field">
              <span>Education</span>
              <input v-model="draft.education" type="text" />
            </label>
            <label class="edit-profile__field">
              <span>Occupation</span>
              <input v-model="draft.occupation" type="text" />
            </label>
            <label class="edit-profile__field edit-profile__field--full">
              <span>Relationship Goal</span>
              <select v-model="draft.relationshipGoal">
                <option v-for="g in filterOptions.relationshipGoal" :key="g" :value="g">{{ g }}</option>
              </select>
            </label>
            <label class="edit-profile__field edit-profile__field--full">
              <span>Lifestyle</span>
              <input v-model="draft.lifestyle" type="text" />
            </label>
          </div>
        </section>

        <section class="edit-profile__section glass-card">
          <h2>Languages</h2>
          <div class="edit-profile__chips">
            <label v-for="lang in filterOptions.languages" :key="lang" class="edit-profile__chip">
              <input v-model="draft.languages" type="checkbox" :value="lang" />
              <span>{{ lang }}</span>
            </label>
          </div>
        </section>

        <section class="edit-profile__section glass-card">
          <h2>Interests</h2>
          <div class="edit-profile__chips">
            <label v-for="item in filterOptions.interests" :key="item" class="edit-profile__chip">
              <input v-model="draft.interests" type="checkbox" :value="item" />
              <span>{{ item }}</span>
            </label>
          </div>
          <InterestChips v-if="draft.interests.length" :interests="draft.interests" />
        </section>

        <section class="edit-profile__section glass-card">
          <h2>Social Links</h2>
          <div class="edit-profile__grid">
            <label class="edit-profile__field">
              <span>Instagram</span>
              <input v-model="draft.social.instagram" type="text" />
            </label>
            <label class="edit-profile__field">
              <span>Spotify</span>
              <input v-model="draft.social.spotify" type="text" />
            </label>
          </div>
        </section>

        <section class="edit-profile__section glass-card">
          <h2>Privacy</h2>
          <label class="edit-profile__toggle">
            <span>Show online status</span>
            <input v-model="draft.privacy.showOnline" type="checkbox" class="filter-toggle__input" />
            <span class="filter-toggle__track" />
          </label>
          <label class="edit-profile__toggle">
            <span>Show distance</span>
            <input v-model="draft.privacy.showDistance" type="checkbox" class="filter-toggle__input" />
            <span class="filter-toggle__track" />
          </label>
        </section>
      </form>

      <footer class="edit-profile__footer">
        <button type="button" class="edit-profile__btn edit-profile__btn--ghost" @click="onCancel">Cancel</button>
        <button type="button" class="edit-profile__btn edit-profile__btn--save btn-ripple" :disabled="saving || !canSave" @click="onSave">
          {{ saving ? 'Saving…' : 'Save Profile' }}
        </button>
      </footer>
    </div>

    <Teleport to="body">
      <Transition name="viewer">
        <div v-if="showDiscard" class="edit-profile__modal" role="dialog" aria-modal="true" @click.self="showDiscard = false">
          <div class="edit-profile__modal-card glass-card">
            <h3>Discard changes?</h3>
            <p>Your edits won't be saved.</p>
            <div class="edit-profile__modal-actions">
              <button type="button" @click="showDiscard = false">Keep editing</button>
              <button type="button" class="is-danger" @click="confirmDiscard">Discard</button>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </DiscoverLayout>
</template>

<style>
@import '@/styles/AppPages.css';
@import '@/styles/FilterDrawer.css';
@import '@/styles/EditProfile.css';
</style>
