const config = require('../../utils/config.js');
Component({
/**
   * 组件的属性列表
   */

  /**
   * 组件的初始数据
   */
  data: {
    goodsList: [
      {
        id: 1,
        // image: "http://www.fsnjt.com/pic/small/22_0.jpg",
        image: "/image/product10.png",
        name: "SG天然气高效节能喷枪",
        price: "800"
      },
      {
        id: 2,
        // image: "http://www.fsnjt.com/pic/small/15_0.jpg",
        image: "/image/product9.jpg",
        name: "AK天然气高效节能喷枪",
        price: "800"
      },
      {
        id: 3,
        image: "/image/product4.jpg",
        name: "水煤气 108型 12孔",
        price: "800"
      },
      {
        id: 4,
        image: "/image/product5.jpg",
        name: "108型焦化气",
        price: "800"
      },
      {
        id: 5,
        image: "/image/product6.jpg",
        name: "DW 180 6孔",
        price: "800"
      },
      {
        id: 6,
        image: "/image/product7.jpg",
        name: "SG 108型 小风量 实验款",
        price: "800"
      },
      {
        id: 7,
        image: "/image/product7.jpg",
        name: "水煤气 108型 12孔",
        price: "800"
      }
    ]
  },

  /**
   * 组件的方法列表
   */
  methods: {
    handleItemTap: function (event) {
      // 获取点击的商品 id
      const id = event.currentTarget.dataset.id;
  
      // 跳转到商品详情页，并传递商品 id
      wx.navigateTo({
        url: `/pages/details/details?id=${id}`
      });
    }
  }
})