<template>
  <div class="editor">
  <ClientOnly>      
    <n-input
      v-model:value="content"
      type="textarea"
      placeholder="输入内容..."
      m-t-5
    />
    <!--加载动画-->
    <div text-center v-if="loadingFlag"><img :src="loading" alt="miao loading" /></div>

    <n-button @click="submit" m-t-2 m-b-10 w-30 :disabled="clickFlag">发布</n-button>
  </ClientOnly>
  </div>
</template>

<script setup>
import { NInput, NButton, createDiscreteApi } from "naive-ui"
import loading from "/loading.gif"
let { message } = createDiscreteApi(["message"])

useHead({
  title:"发布帖子"
})

const content = ref()
const clickFlag = ref(false)
const loadingFlag = ref(false)

const submit = async () => {  
  clickFlag.value = true
  loadingFlag.value = true
 
  if(content.value == ''){
    message.error("内容不能为空！", { duration: 5e3 })
    return
  }
  farcasterCast(content.value)
  message.success("发布成功", { duration: 5e3 })
}

const farcasterCast = async (text) => {
  let s = localStorage.getItem('neynar_uuid')
  if(s != null){
    await fetch(
      'https://api.neynar.com/v2/farcaster/cast/',
      {
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'x-api-key': 'your api key',
          },
          method: "POST",
          body: JSON.stringify({
            signer_uuid: s,
            text: text
          })
      }
    )
  }
}

//在embeds中插入图片
const farcasterCastWithimg = async (text, urlArray) => {
  let s = localStorage.getItem('neynar_uuid')
  if(s != null){
    await fetch(
      'https://api.neynar.com/v2/farcaster/cast/',
      {
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'x-api-key': 'your api key',  
          },
          method: "POST",
          body: JSON.stringify({
            signer_uuid: s,
            text: text,
            embeds: urlArray
          })
      }
    )
  }
}
/*
embeds中 urlArray 格式如下：
[ 
  {
    url: 'https://imagedelivery.net/BXluQx4ige9GuW0Ia56BHw/0fddb372-0000-4b73-0caf-76d46e920800/original'
  },
  {
    url: 'https://imagedelivery.net/BXluQx4ige9GuW0Ia56BHw/c96f12bb-3175-4222-3343-aa217fee4400/original'
  }
]
*/
</script>
