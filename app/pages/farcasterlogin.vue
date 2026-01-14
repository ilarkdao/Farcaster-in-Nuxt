<template>
<div px-10 pt-5>
   <div text-center>
    <img src="~/assets/img/farlogo.png" mt-3 h-12  alt="farcaster" />
    <h3>连接Farcaster</h3> 
    <div
      class="neynar_signin"
       data-client_id="your client id"
      data-success-callback="onSignInSuccess"
      >
    </div>
   </div>
</div>
</template>
 
<script setup>
useHead({
  script: [ 
    { src: "https://neynarxyz.github.io/siwn/raw/1.2.0/index.js",
      async: true,
    },
    { src: "/neynar.js"},
  ]
})
</script>
