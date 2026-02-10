<template>
  <div id="chat" class="highlight">
    <BubbleList :list="messages">
      <template #content="{ item }">
        <ChatMessage :content="item.content"></ChatMessage>
        <!-- <Typewriter :content="item.content" :is-markdown="true"></Typewriter> -->
      </template>
    </BubbleList>
    <!-- <div v-for="item in messages" :key="item.id">
      <ChatMessage :content="item.content"></ChatMessage>
    </div> -->
    <div class="input-container">
      <Sender v-model="newMessage" @submit="sendMessage"></Sender>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, nextTick } from "vue";
import { BubbleList, Typewriter, Sender } from "vue-element-plus-x";
import ChatMessage from "./ChatMessage.vue";
const messages = ref([{ role: "ai", content: "您好！有什么可以帮助您的？" }]);
const newMessage = ref("");

const sendMessage = () => {
  if (newMessage.value.trim()) {
    messages.value.push({ role: "user", content: newMessage.value });
    // 模拟 AI 回复
    setTimeout(() => {
      messages.value.push({
        role: "ai",
        isMarkdown: true,
        content: `
## Code

Inline \`code\`

Indented code

    // Some comments
    line 1 of code
    line 2 of code
    line 3 of code


Block code "fences"

\`\`\`
Sample text here...
\`\`\`

Syntax highlighting

\`\`\` javascript
var foo = function (bar) {
  return bar++;
};

console.log(foo(5));
\`\`\`
## Tables

| Option | Description |
| ------ | ----------- |
| data   | path to data files to supply the data that will be passed into templates. |
| engine | engine to be used for processing templates. Handlebars is the default. |
| ext    | extension to be used for dest files. |

Right aligned columns

| Option | Description |
| ------:| -----------:|
| data   | path to data files to supply the data that will be passed into templates. |
| engine | engine to be used for processing templates. Handlebars is the default. |
| ext    | extension to be used for dest files. |


## Links

[link text](http://dev.nodeca.com)

[link with title](http://nodeca.github.io/pica/demo/ "title text!")

Autoconverted link https://github.com/nodeca/pica (enable linkify to see)


## Images

![Minion](https://octodex.github.com/images/minion.png)
![Stormtroopocat](https://octodex.github.com/images/stormtroopocat.jpg "The Stormtroopocat")

Like links, Images also have a footnote style syntax

![Alt text][id]

With a reference later in the document defining the URL location:

[id]: https://octodex.github.com/images/dojocat.jpg  "The Dojocat"


## Plugins

The killer feature of \`markdown-it\` is very effective support of
[syntax plugins](https://www.npmjs.org/browse/keyword/markdown-it-plugin).


### [Emojies](https://github.com/markdown-it/markdown-it-emoji)

> Classic markup: :wink: :cry: :laughing: :yum:
>
> Shortcuts (emoticons): :-) :-( 8-) ;)

see [how to change output](https://github.com/markdown-it/markdown-it-emoji#change-output) with twemoji.


### [Subscript](https://github.com/markdown-it/markdown-it-sub) / [Superscript](https://github.com/markdown-it/markdown-it-sup)

- 19^th^
- H~2~O
      `,
      });
    }, 500);
    newMessage.value = "";
  }
};

const renderContent = (content) => {
  return content.replace(
    /<pre><code([^>]*)>(.*?)<\/code><\/pre>/gs,
    (match, p1, p2) => {
      const escapedP2 = p2
        .replace(/'/g, "\\'")
        .replace(/`/g, "\\`")
        .replace(/\\/g, "\\\\")
        .replace(/"/g, '\\"');
      return `<pre><code${p1}>${p2}</code><button class="copy-btn" @click="copyCode('${escapedP2}')">复制</button></pre>`;
    }
  );
};

const copyCode = (code) => {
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

<style scoped>
.copy-btn {
  position: absolute;
  right: 10px;
  top: 10px;
  padding: 5px 10px;
  background-color: #f0f0f0;
  border: 1px solid #ccc;
  border-radius: 4px;
  cursor: pointer;
}
pre {
  position: relative;
}
</style>
