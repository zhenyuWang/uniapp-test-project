<template>
  <view class="content">
    <map
      ref="map"
      id="map"
      class="map"
      :latitude="latitude"
      :longitude="longitude"
      :markers="markers"
      :polyline="polyline"
      :include-points="points"
    >
    </map>
  </view>
</template>

<script>
export default {
  data() {
    return {
      title: "Hello",
      markerIcon: "../../static/logo.png",
      latitude: null,
      longitude: null,
      markers: [],
      polyline: [],
      points: [],
    };
  },
  onReady() {
    this.initMap();
  },
  methods: {
    initMap() {
      let data = [
        {
          longitude: 116.284451,
          latitude: 39.823066,
        },
        {
          longitude: 117.064522,
          latitude: 40.133483,
        }
      ];
      let markers = [];
      let points = [];
      let i = 0;
      for (let item of data) {
        if (i === 0) {
          this.latitude = item.latitude;
          this.longitude = item.longitude;
        }
        let marker = {
          latitude: item.latitude,
          longitude: item.longitude,
          iconPath: this.markerIcon,
          width: 25,
          height: 25,
          callout: {
            //自定义标记点上方的气泡窗口 点击有效
            content: "测试", //文本
            padding: 5,
            color: "#ffffff", //文字颜色
            fontSize: 14, //文本大小
            borderRadius: 2, //边框圆角
            bgColor: "#00c16f", //背景颜色
            display: "BYCLICK", //常显
          },
        };
        markers.push(marker);
        let point = {
          latitude: item.latitude,
          longitude: item.longitude,
        };
        points.push(point);
        i++;
      }
      this.markers = markers;
      this.points = points;
      this.polyline = [
        {
          points: points,
          color: "#0081ff",
          width: 3,
          arrowLine: true,
          dottedLine: true,
        },
      ];
    },
  },
};
</script>

<style>
.map {
  width: 100%;
  height: 400px;
}
</style>