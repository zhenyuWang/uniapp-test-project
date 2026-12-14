<template>
	<view>this is Foo</view>
</template>

<script setup>
	import {onShow, onHide, onLoad, onPageShow, onPageHide} from '@dcloudio/uni-app'
	onShow(() => {
		console.log('onShow')
	})
	onHide(() => {
		console.log('onHide')
	})
	onLoad(() => {
		console.log('onLoad')
	})
	onPageShow(() => {
		console.log('onPageShow')
	})
	onPageHide(() => {
		console.log('onPageHide')
	})
</script>

<style>
</style>