Page({
  data: {

  },

  goToorder: function (event) {
    const currentTab = event.target.dataset.tab;
    wx.navigateTo({
      url: '/packageC/pages/order?currentTab=' + currentTab,
    })
  },
  goTowe: function () {
    wx.navigateTo({
      url: '/packageA/pages/we',
    })
  },
  goTolist: function () {
    wx.navigateTo({
      url: '/packageC/pages/list',
    })
  },
  goTohelp: function () {
    wx.navigateTo({
      url: '/packageA/pages/help',
    })
  },
  goToauthentication: function () {
    wx.navigateTo({
      url: '/packageA/pages/authentication',
    })
  },
  goTokf: function () {
    wx.navigateTo({
      url: '/packageC/pages/kf',
    })
  },
  goToquit: function () {
    wx.navigateTo({
      url: '/packageA/pages/quit',
    })
  },
  onChooseAvatar(e) {
    const {
      avatarUrl
    } = e.detail
    const {
      nickName
    } = this.data.userInfo
    this.setData({
      "userInfo.avatarUrl": avatarUrl,
      hasUserInfo: nickName && avatarUrl && avatarUrl !== defaultAvatarUrl,
    })
  },
  onInputChange(e) {
    const nickName = e.detail.value
    const {
      avatarUrl
    } = this.data.userInfo
    this.setData({
      "userInfo.nickName": nickName,
      hasUserInfo: nickName && avatarUrl && avatarUrl !== defaultAvatarUrl,
    })
  },
})