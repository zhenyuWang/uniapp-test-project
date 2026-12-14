<template>
	<view>
		<text>{{title}}</text>
		<button @click="goNextPage">goNextPage</button>
		<button @click="goErrorPage">goErrorPage</button>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				title: 'index'
			}
		},
		onHide(){
			console.log('index hide')
		},
		methods: {
			goNextPage(){
				uni.navigateTo({
					url: '/pages/index/next'
				})
			},
			goErrorPage(){
				uni.naivigateTo({
					url: '/pages/error-page'
				})
			}
		}
	}
</script>

