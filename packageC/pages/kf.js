const config = require('../../utils/config.js');

Page({

  data: {
    baseUrl: config.baseUrl,
    scrollTop: 0,
    message: "",
    msgList: [{
        date: "21:19:07",
        text: {
          text: "请问什么时候能发货？"
        },
        mine: true,
        name: "你",
        img: "https://res.wx.qq.com/wxdoc/dist/assets/img/0.4cb08bb4.jpg",
      },
      {
        date: "21:20:07",
        text: {
          text: "您好！这两天就能发出，请您耐心等待。"
        },
        mine: false,
        name: "客服",
        img: "/image/logo2.jpg",
      },
      {
        date: "21:31:01",
        text: {
          text: "好的，谢谢"
        },
        mine: true,
        name: "你",
        img: "https://res.wx.qq.com/wxdoc/dist/assets/img/0.4cb08bb4.jpg",
      },
    ]
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {

  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady() {

  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {

  },

  onClick_sendButton: function () {
    // let msgSry=this.data.message.split('\n');
    // let message = msgSry.join("<br/>")


    let message = this.data.message.replaceAll("\n", "<br/>")

    let msgItem = {
      date: Date.now(),
      text: {
        text: message
      },
      mine: true,
      name: "你",
      img: "https://res.wx.qq.com/wxdoc/dist/assets/img/0.4cb08bb4.jpg",
    }
    this.data.msgList.push(msgItem);
    this.setData({
      msgList: this.data.msgList,
      message: ""
    })
    this.resetSorollBar();
  },
  // 点击卡片之后会预览图片
  onClick_RichCard: function (e) {
    // 将图片里的 src 提取出来，变成一个数组。
    const imgTags = e.currentTarget.dataset.html.match(/<img.*?>/g);
    const urls = [];
    if (imgTags) {
      imgTags.forEach((tag) => {
        let url = tag.match(/src="(.*?)"/) || tag.match(/src='(.*?)'/);
        if (url) {
          urls.push(url[1]);
        }
      });
    }
    if (urls.length <= 0) return;
    wx.previewImage({
      urls: urls,
    });
  },

  resetSorollBar() {
    let selQuery = wx.createSelectorQuery();
    selQuery.select("#main-content").boundingClientRect(res => {
      console.log('res', res)
      this.setData({
        scrollTop: res.height
      })
    }).exec();

  },
  /**
   * 生命周期函数--监听页面隐藏
   */
  onHide() {

  },

  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload() {

  },

  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh() {

  },

  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom() {

  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage() {

  }
})