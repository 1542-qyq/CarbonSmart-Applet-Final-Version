// index.js
const config = require('../../utils/config.js');

Page({
  data: {
    baseUrl :config.baseUrl,
    value:"",
    swiperOptions:{
      indicatorDots:true,
      autoplay:true,
      interval:3000,
      duration:1000
    }
  },
  goToclassify:function () {
    wx.navigateTo({
      url: '/packageB/pages/classify',
    })
  },
  goToservice:function () {
    wx.navigateTo({
      url: '/packageB/pages/service',
    })
  },
  goToAR:function () {
    wx.navigateTo({
      url: '/packageB/pages/AR',
    })
  },
  onLoad() {}
})
