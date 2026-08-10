<script setup>
</script>

<template>
  <svg
    class="connection-lines"
    viewBox="0 0 400 400"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="about-line-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#ff5c8a" stop-opacity="0.15" />
        <stop offset="45%" stop-color="#ff7ba5" stop-opacity="0.95" />
        <stop offset="100%" stop-color="#ff8a65" stop-opacity="0.2" />
      </linearGradient>
    </defs>

    <!-- Flowing AI match paths toward the active profile node -->
    <path
      class="connection-lines__path"
      d="M200 200 C 168 188, 132 176, 108 152"
    />
    <path
      class="connection-lines__path connection-lines__path--soft"
      d="M200 200 C 172 204, 138 198, 112 168"
    />
    <path
      class="connection-lines__path"
      d="M200 200 C 164 214, 128 220, 104 198"
    />
    <path
      class="connection-lines__path connection-lines__path--soft"
      d="M200 200 C 180 170, 150 148, 126 128"
    />
  </svg>
</template>
