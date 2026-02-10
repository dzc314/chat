<template>
  <div class="code-wrap">
    <div class="code-wrap-header">
      <div class="title">
        {{ lang }}
      </div>
      <div class="handlers">
        <el-icon  @click="copyCode"><CopyDocument /></el-icon>
      </div>
    </div>
    <div class="code-content">
      <pre
        :class="[`language-${lang}`]"
      ><code  v-html="codeContent"></code></pre>
    </div>
  </div>
</template>
<script setup>
import { defineProps, computed } from "vue";
const { lang, code } = defineProps({
  code: {
    type: String,
    default: "",
  },
  lang: {
    type: String,
    default: "",
  },
});
const codeContent = computed(() => {
  if (lang && Prism.languages[lang]) {
    console.log("Prism.languages[lang]", Prism.languages[lang]);
    return Prism.highlight(code, Prism.languages[lang], lang);
  }
  return code;
});
const copyCode = () => {
  //   复制代码
  navigator.clipboard
    .writeText(code)
    .then(() => {
      console.log("代码复制成功");
    })
    .catch((err) => {
      console.error("代码复制失败", err);
    });
};
</script>
<style lang="scss" scoped>
.code-wrap {
  border-radius: 6px;
}
.code-wrap-header {
  position: sticky;
  top: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 10px;
  background: #404045;
  color: #fff;
  height: 40px;
  z-index: 1;
  .title {
    font-size: 14px;
    font-weight: bold;
  }
  .handlers {
    .el-button {
      padding: 5px 10px;
      font-size: 12px;
    }
    .el-icon {
      cursor: pointer;
    }
  }
}
.code-content {
  padding: 10px;
  background: #292a2d;
  code[class*="language-"],
  pre[class*="language-"] {
    color: #fff;
    background: transparent;
    text-shadow: unset;
  }
}
</style>
