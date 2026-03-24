Page({

  /**
   * 页面的初始数据
   */
  data: {
    cartData: [{
        id: 0,
        image: "http://www.fsnjt.com/pic/small/22_0.jpg",
        title: "SG天然气高效节能喷枪",
        price: "800",
        description: "这是一款高效的天然气喷枪，适用于工业燃烧设备。",
        quantity: 1
      },
      {
        id: 1,
        image: "http://www.fsnjt.com/pic/small/15_0.jpg",
        title: "AK天然气高效节能喷枪",
        price: "800",
        description: "AK系列喷枪，专为节能设计，燃烧效率高。",
        quantity: 1
      },
    ]
  },
  /**
   * 每次打开页面，都会执行
   */
  onShow() {
    this.getCart()
  },
  // 根源
  delCartHandle(e) {
    console.log(e.currentTarget.dataset.id);
  },
  onQuantityChange: function (e) {
    const id = e.currentTarget.dataset.id;
    const newQuantity = e.detail;
    console.log(e)
    this.setData({
      [`cartData[${id}].quantity`]: newQuantity
    });
  },
  getCart() {},
  goToSettlement() {
    console.log('end')
  },
})