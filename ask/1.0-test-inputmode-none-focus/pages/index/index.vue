<template>
	<view class="content">
		<input class="input" type="text" inputmode="none" :focus="true" />
	</view>
</template>

<script>
	export default {
		data() {
			return {
				title: 'Hello'
			}
		},
		onLoad() {

		},
		methods: {

		}
	}
</script>

<style>
	.input{
		border: 1px solid red;
	}
</style>
