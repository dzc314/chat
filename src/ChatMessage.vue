<template>
  <div class="chat-message">
    <!-- <div v-html="html" class="chat-message-content"></div> -->
    <template v-for="(item, index) in contentList">
      <ChatCode
        v-if="item.tag === 'code'"
        :code="item.content"
        :lang="item.info.trim()"
        :key="'fence-' + index"
      ></ChatCode>
      <div v-else :key="'md-' + index" v-html="item"></div>
    </template>
  </div>
</template>
<script setup>
import { computed, defineProps, h, createApp } from "vue";
import ElementPlus from "element-plus";
import { Typewriter } from "vue-element-plus-x";
import MarkdownIt from "markdown-it";
import hljs from "highlight.js";
import ChatCode from "./ChatCode.vue";

const md = MarkdownIt({
  highlight: function (str, lang) {
    console.log("highlight::", str, lang, hljs.getLanguage(lang));
    if (!lang)
      return (
        '<pre class="hljs"><code>' + md.utils.escapeHtml(str) + "</code></pre>"
      );
    if (lang && Prism.languages[lang]) {
      console.log("Prism.languages[lang]", Prism.languages[lang]);
      return Prism.highlight(str, Prism.languages[lang], lang);
    }
    if (lang && hljs.getLanguage(lang)) {
      try {
        return (
          '<pre class="hljs"><code>' +
          hljs.highlight(lang, str, true).value +
          "</code></pre>"
        );
      } catch (__) {}
    }

    return (
      '<pre class="hljs"><code>' + md.utils.escapeHtml(str) + "</code></pre>"
    );
  },
});
console.log("md", md);

md.renderer.rules.code_block = function (tokens, idx) {
  console.log("code_block", tokens[idx]);

  const content = md.utils.escapeHtml(tokens[idx].content);
  return `<pre class="indent-code language-"><code>${content}</code></pre>`;
};
// 自定义围栏代码块
md.renderer.rules.fence = function (tokens, idx, options) {
  const token = tokens[idx];
  const info = token.info ? md.utils.unescapeAll(token.info).trim() : "";
  const lang = info.split(/\s+/)[0] || "";
  let content =
    options.highlight(token.content, lang) ||
    md.utils.escapeHtml(token.content);
  console.log("fence::", tokens[idx], options, content);
  const tempApp = createApp({
    render() {
      return h(ChatCode, { code: token.content, lang });
    },
  });
  tempApp.use(ElementPlus);
  const container = document.createElement("div");
  const instance = tempApp.mount(container);
  console.log(tempApp, instance, container.innerHTML);
  const reulst = container.innerHTML;

  return reulst;
};
const props = defineProps({
  content: String,
});
const html = computed(() => {
  console.log("props.content", props.content, md.parse(props.content, {}));
  return md
    .parse(props.content, {})
    .map((item) => md.renderer.render([item], md.options, {}))
    .join("");
  return md.render(props.content);
});
const contentList = computed(() => {
  const tokens = md.parse(props.content, {});
  //   合并除tag为code外的token
  const result = tokens.reduce((prev, curr) => {
    if (!prev.length) {
      prev.push(md.renderer.render([curr], md.options, {}));
      return prev;
    }
    if (curr.tag === "code") {
      prev.push(curr);
    } else {
      const lastItem = prev[prev.length - 1];
      if (lastItem?.tag === "code") {
        prev.push(md.renderer.render([curr], md.options, {}));
      } else {
        prev[prev.length - 1] += md.renderer.render([curr], md.options, {});
      }
    }
    return prev;
  }, []);
  console.log("contentList", result);

  return result;
});
</script>
<style lang="scss">
img {
  max-width: 50%;
}
</style>
