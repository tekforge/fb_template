<template>
  <svg
    :width="size"
    :height="size"
    :viewBox="viewBox"
    :class="['mdi-icon', className]"
    :style="{ fill: color }"
  >
    <path :d="path" />
  </svg>
</template>

<script setup lang="ts">
interface Props {
  path: string;
  size?: number | string;
  color?: string;
  className?: string;
}

const props = withDefaults(defineProps<Props>(), {
  size: 24,
  color: 'currentColor',
  className: '',
});

const viewBox = '0 0 24 24';
</script>

<style scoped>
.mdi-icon {
  display: inline-block;
  vertical-align: middle;
}
</style>

