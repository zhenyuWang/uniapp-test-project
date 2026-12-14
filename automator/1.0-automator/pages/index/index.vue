<template>
	<view class="content">
		<image @click="goAbout" class="logo" src="/static/logo.png"></image>
		<Foo />
		<view class="text-area">
			<text class="title">{{title}}</text>
		</view>
		<textarea v-model="textareaValue" class="my-textarea" />
	</view>
</template>

<script>
	import Foo from './Foo.vue'
	export default {
		components: {
			Foo
		},
		data() {
			return {
				title: 'Hello',
				textareaValue: '',
			}
		},
		onLoad() {

		},
		methods: {
			goAbout(){
				uni.navigateTo({
					url: '/pages/index/about'
				})
			}
		}
	}
</script>

<style>
	.my-textarea{
		border: 1px solid red;
	}
	.content {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
	}

	.logo {
		height: 200rpx;
		width: 200rpx;
		margin-top: 200rpx;
		margin-left: auto;
		margin-right: auto;
		margin-bottom: 50rpx;
	}

	.text-area {
		display: flex;
		justify-content: center;
	}

	.title {
		font-size: 36rpx;
		color: #8f8f94;
	}
</style>
