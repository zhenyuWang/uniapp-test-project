<template>
	<view>
    <text>text component</text>
    <text>{{ msg }}</text>
  </view>
</template>

<script>
export default {
	name: 'Text',
	data() {
		return {
      msg: 'Hello Text',
    }
	},
	beforeMount() {
		console.log('wzf-------- Text beforeMount')
	},
	mounted() {
		console.log('wzf-------- Text mounted')
	},
	activated() {
		console.log('wzf-------- Text activated')
	},
	deactivated() {
		console.log('wzf-------- Text deactivated')
	},
}
</script>
