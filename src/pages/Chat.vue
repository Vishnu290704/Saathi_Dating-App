<script setup>
import { ref, computed, onMounted, nextTick } from 'vue'
import DiscoverLayout from '@/components/Discover/DiscoverLayout.vue'
import AppPageHeader from '@/components/App/AppPageHeader.vue'
import { getConversations, sendMessage } from '@/services/chatService'

const conversations = ref([])
const activeId = ref(null)
const messageText = ref('')
const messagesEl = ref(null)
const searchQuery = ref('')

const active = computed(() => conversations.value.find((c) => c.id === activeId.value))
const filtered = computed(() => {
  if (!searchQuery.value) return conversations.value
  const q = searchQuery.value.toLowerCase()
  return conversations.value.filter((c) => c.name.toLowerCase().includes(q))
})

onMounted(async () => {
  conversations.value = await getConversations()
  if (conversations.value.length) activeId.value = conversations.value[0].id
})

const onSearch = (q) => { searchQuery.value = q }

const scrollToBottom = async () => {
  await nextTick()
  if (messagesEl.value) messagesEl.value.scrollTop = messagesEl.value.scrollHeight
}

const onSend = async () => {
  if (!messageText.value.trim() || !activeId.value) return
  await sendMessage(activeId.value, messageText.value.trim())
  messageText.value = ''
  scrollToBottom()
}
</script>

<template>
  <DiscoverLayout>
    <template #header>
      <AppPageHeader title="Messages" show-search @search="onSearch" />
    </template>

    <div class="app-page chat-page">
      <aside class="chat-page__sidebar glass-card">
        <div
          v-for="conv in filtered"
          :key="conv.id"
          class="chat-conv"
          :class="{ 'is-active': conv.id === activeId }"
          role="button"
          tabindex="0"
          @click="activeId = conv.id"
          @keydown.enter="activeId = conv.id"
        >
          <div class="chat-conv__avatar-wrap">
            <img :src="conv.photo" :alt="conv.name" loading="lazy" decoding="async" />
            <span v-if="conv.online" class="chat-conv__online" />
          </div>
          <div class="chat-conv__meta">
            <div class="chat-conv__top">
              <span class="chat-conv__name">{{ conv.name }}</span>
              <span class="chat-conv__time">{{ conv.lastTime }}</span>
            </div>
            <p class="chat-conv__preview">{{ conv.lastMessage }}</p>
          </div>
          <span v-if="conv.unread" class="chat-conv__badge">{{ conv.unread }}</span>
        </div>
      </aside>

      <div v-if="active" class="chat-page__main glass-card">
        <header class="chat-header">
          <img :src="active.photo" :alt="active.name" class="chat-header__avatar" />
          <div>
            <h2 class="chat-header__name">{{ active.name }}</h2>
            <p class="chat-header__status">{{ active.online ? 'Online' : 'Offline' }}</p>
          </div>
        </header>

        <div ref="messagesEl" class="chat-messages">
          <div class="chat-messages__date">Today</div>
          <div
            v-for="msg in active.messages"
            :key="msg.id"
            class="chat-bubble"
            :class="`chat-bubble--${msg.sender}`"
          >
            <p>{{ msg.text }}</p>
            <span class="chat-bubble__time">{{ msg.time }}{{ msg.read && msg.sender === 'me' ? ' · Read' : '' }}</span>
          </div>
        </div>

        <footer class="chat-input">
          <button type="button" class="chat-input__attach" aria-label="Attach">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48" /></svg>
          </button>
          <input
            v-model="messageText"
            type="text"
            class="chat-input__field"
            placeholder="Type a message..."
            @keydown.enter="onSend"
          />
          <button type="button" class="chat-input__emoji" aria-label="Emoji">😊</button>
          <button type="button" class="chat-input__send btn-ripple" aria-label="Send" @click="onSend">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" /></svg>
          </button>
        </footer>
      </div>

      <div v-else class="chat-page__empty empty-state">
        <p class="empty-state__text">Select a conversation to start chatting</p>
      </div>
    </div>
  </DiscoverLayout>
</template>

<style>
@import '@/styles/AppPages.css';
@import '@/styles/Chat.css';
</style>
