<template>
	<view>
    <text>1.0 test v-show</text>
		<text v-if="isTrue">v-if with true</text>
		<text v-if="isFalse">v-if with false</text>
    <text v-show="isTrue">v-show with true</text>
    <text v-show="isFalse">v-show with false</text>
		<text>no v-if v-show</text>
    <Foo v-if="false" />
    <Foo v-show="false" />
	</view>
</template>

<script>
  import Foo from './Foo.vue'
	export default {
    components: {Foo},
		data() {
			return {
				isTrue: true,
        isFalse: false
			}
		}
	}
</script>
