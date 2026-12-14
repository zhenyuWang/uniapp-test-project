<template>
	<view>
		<text>{{title}}</text>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				title: 'next'
			}
		},
		onLoad(){
			console.log('next onLoad')
		}
	}
</script>

