<template>
	<view class="content" style="flex:1;">
		<text>index page</text>
		<button class="mt-20" @click="goAbout">goAbout</button>
	</view>
</template>

<script>
	export default {
		methods: {
			goAbout() {
				uni.showActionSheet({
					itemList: ['a','b'],
					success() {
						console.log('showActionSheet success')
					},
					fail() {
						console.log('showActionSheet fail')
					},
					complete() {
						console.log('showActionSheet complete')
					}
				})
				setTimeout(() => {
					uni.reLaunch({
						url: '/pages/index/about'
					})
				}, 2000)
			}
		}
	}
</script>
