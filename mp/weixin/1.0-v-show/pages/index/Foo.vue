<template>
	<view>
    <text>this is Foo</text>
		<text v-if="isTrue">v-if with true</text>
		<text v-if="isFalse">v-if with false</text>
    <text v-show="isTrue">v-show with true</text>
    <text v-show="isFalse">v-show with false</text>
		<text>no v-if v-show</text>
	</view>
  <view>next view</view>
</template>

<script>
	export default {
		data() {
			return {
				isTrue: true,
        isFalse: false
			}
		}
	}
</script>
