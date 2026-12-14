<template>
  <view>
    <view>this is Foo</view>
    <view>str: {{str}}</view>
    <view>num: {{num}}</view>
  </view>
</template>

<script>
  export default {
    props: {
      str: {
        type: String,
        default: 'default str'
      }
    },
    data(){
      return {
        num: 100
      }
    }
  }
</script>

<style>
</style>