function onSignInSuccess(data) {
  //这是登录成功后的回调
  console.log("1625, Sign-in success with data:", data)
  // 存储数据
  localStorage.setItem('neynar_uuid', data.signer_uuid)
  //刷新页面
  window.location.reload()
}