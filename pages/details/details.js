import Toast from '@vant/weapp/toast/toast';
const config = require('../../utils/config.js');

Page({
  data: {
    goodsDetail: {} // 商品详情数据
  },

  onLoad: function (options) {
    // 获取传递的商品 id
    const id = options.id;

    // 根据 id 获取商品详情（这里模拟从商品列表中查找）
    const goodsList = [{
        id: 1,
        image: "/image/product10.png",
        name: "SG天然气高效节能喷枪",
        price: "800",
        description: "这是一款高效的天然气喷枪，适用于工业燃烧设备。"
      },
      {
        id: 2,
        image: "/image/product9.jpg",
        name: "AK天然气高效节能喷枪",
        price: "800",
        description: "AK系列喷枪，专为节能设计，燃烧效率高。"
      },
      {
        id: 3,
        image: "/image/product4.jpg",
        name: "水煤气 108型 12孔",
        price: "800",
        description: "AK系列喷枪，专为节能设计，燃烧效率高。"
      },
      {
        id: 4,
        image: "/image/product5.jpg",
        name: "108型焦化气",
        price: "800",
        description: "AK系列喷枪，专为节能设计，燃烧效率高。"
      },
      {
        id: 5,
        image: "/image/product6.jpg",
        name: "DW 180 6孔",
        price: "800",
        description: "AK系列喷枪，专为节能设计，燃烧效率高。"
      },
      {
        id: 6,
        image: "/image/product7.jpg",
        name: "SG 108型 小风量 实验款",
        price: "800",
        description: "AK系列喷枪，专为节能设计，燃烧效率高。"
      },
      {
        id: 7,
        image: "/image/product7.jpg",
        name: "水煤气 108型 12孔",
        price: "800",
        description: "AK系列喷枪，专为节能设计，燃烧效率高。"
      }
    ];

    const goodsDetail = goodsList.find(item => item.id === Number(id));

    // 设置商品详情数据
    if (goodsDetail) {
      this.setData({
        goodsDetail: goodsDetail
      });
    } else {
      wx.showToast({
        title: '商品不存在',
        icon: 'none'
      });
      wx.navigateBack(); // 返回上一页
    }
  },
  OnClickCollect() {
    Toast('已收藏');
  },

  onClickService() {
    wx.navigateTo({
      url: '/packageC/pages/kf',
    })
  },
  onClickAdd() {
    Toast('已加入购物车');
  },
  onClickBuy() {
    Toast('');
  },

});