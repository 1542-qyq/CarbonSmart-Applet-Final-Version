Page({
  data: {
    list: [{
        id: 1,
        name: '全部',
        isclick: true
      },
      {
        id: 2,
        name: '待付款',
        isclick: false
      },
      {
        id: 3,
        name: '待出库',
        isclick: false
      },
      {
        id: 4,
        name: '待收货',
        isclick: false
      },
      {
        id: 5,
        name: '评价',
        isclick: false
      },
    ],
    listen: [1],
    active: '0',
    currentTab: 0,
    //scoll-view距离左边的距离
    sleft: 20,
  },
  onLoad: function (options) {
    const currentTab = options.currentTab || 0; 
    this.setData({
      currentTab: parseInt(currentTab)
    });
  },
  // 处理菜单切换
  handleTabChange(e) {
    let {
      currnet
    } = e.currentTarget.dataset;
    if (this.data.currentTab == currnet || currnet == undefined) return false;
    this.setData({
      currentTab: currnet
    })
  },
  //处理swiper滑动事件
  handleSwiperChange(e) {
    this.setData({
      currentTab: e.detail.current
    });
    //在处理swiper的滑动事件中，处理sleft的值
    this.getScrollleft()
  },
  //处理sleft的值
  getScrollleft() {
    const query = wx.createSelectorQuery();
    query.selectAll(".item").boundingClientRect();
    query.exec(res => {
      let num = 0;
      for (let i = 0; i < this.data.currentTab; i++) {
        num += res[0][i].width;
      }
      this.setData({
        sleft: Math.ceil(num)
      })
    })
  }
})