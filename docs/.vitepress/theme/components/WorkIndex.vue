<script setup>
// 首页作品目录: 按分类分组列出全部作品
import { data as works } from '../works.data.mjs';
import { CATEGORIES } from '../../works.mjs';
import WorkList from './WorkList.vue';

const groups = CATEGORIES.map(({ dir, text }) => ({
  text,
  works: works.filter((work) => work.category === dir),
})).filter((group) => group.works.length);
</script>

<template>
  <section v-for="group in groups" :key="group.text">
    <h2>{{ group.text }}</h2>
    <WorkList :works="group.works" />
  </section>
</template>
