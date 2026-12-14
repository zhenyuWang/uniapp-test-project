<template>
  <view>
    <text class="title">{{title}}</text>
    <text v-for="item in list" :key="item" class="list-item-text">{{item}}</text>
    <!-- <input id="input" type="text" @input="handleInputInput" value="default value" /> -->
    <view>str in index: {{str}}</view>
    <Foo id="foo" :str="str" />
  </view>
</template>

<script>
  import Foo from './Foo.vue'
  export default {
    components: {Foo},
    data() {
      return {
        title: 'index page',
        list: ['0', '1', '2'],
         str: 'str in index'
      }
    },
    onLoad() {
      // uni.showActionSheet({
      //   itemList:['a','b']
      // })
      // uni.showModal({
      //   title:'modal'
      // })
      // uni.showLoading()
      uni.showToast({
        title:'toast',
        duration:3000
      })
    },
    methods: {
      
    }
  }
</script>

<style>
  .title {
    color: red;
  }

  .list-item-text {
    color: greenyellow;
  }
</style>