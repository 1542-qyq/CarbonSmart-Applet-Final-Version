const config = require('../../utils/config.js');

Page({
  data: {
    baseUrl: config.baseUrl,
    tab: [{
        id: 1,
        name: 'AR质检',
        isclick: true
      },
      {
        id: 2,
        name: '历史记录',
        isclick: false
      }
    ],
    active: '0', //默认第一个
    // 设备数据
    devices: [
      {
        id: '101',
        status: '正常',
        temperature: '860度',
        setTemperature: '850度',
        alarmStartTime: '2025-2-24 13:20',
        alarmEndTime: '2025-2-24 13:23',
        image: '/image/原图.png' // 示例图片路径
      },
      {
        id: '102',
        status: '异常',
        temperature: '864度',
        setTemperature: '850度',
        alarmStartTime: '2025-2-25 16:50',
        alarmEndTime: '2025-2-25 16:55',
        image: '/image/检测.png' // 示例图片路径
      }
    ],
    currentDevice: null // 当前查看的设备
  },
  //切换tab
  changetab(e) {
    let _this = this;
    this.setData({
      active: e.currentTarget.dataset.index
    })
    //点击改变文字颜色
    var index = e.currentTarget.dataset.index; //获取被点击的那个tab的序号
    var oldlist = this.data.tab //复制一份tab数组

    for (let i = 0; i < oldlist.length; i++) {
      oldlist[i].isclick = false //把所有的ischick变成false
      oldlist[index].isclick = true //把点击的变成true
    }
    _this.setData({
      tab: oldlist //把复制的tab数组赋值给原来的tab
    })
  },
  // 跳转到实时监测界面
  goToMonitor(e) {
    const deviceId = e.currentTarget.dataset.id;
    const device = this.data.devices.find(item => item.id === deviceId);
    
    // 添加第三个标签页
    let tabs = this.data.tab;
    if (tabs.length === 2) {
      tabs.push({
        id: 3,
        name: '实时监测',
        isclick: false
      });
    }
    
    // 设置当前设备和切换到实时监测标签页
    this.setData({
      tab: tabs,
      currentDevice: device,
      active: '2'
    });
    
    // 更新标签页状态
    let oldlist = this.data.tab;
    for (let i = 0; i < oldlist.length; i++) {
      oldlist[i].isclick = false;
    }
    oldlist[2].isclick = true;
    
    this.setData({
      tab: oldlist
    });
  },
  
  // 扫描二维码添加窑炉 - 重新定义以确保正确注册
  scanQRCode: function() {
    wx.scanCode({
      onlyFromCamera: true, // 只允许从相机扫码
      scanType: ['qrCode', 'barCode'], // 扫码类型
      success: (res) => {
        // 扫码成功后的回调
        console.log('扫码结果:', res);
        // 解析扫码结果
        this.processQRCodeResult(res.result);
      },
      fail: (err) => {
        console.error('扫码失败:', err);
        wx.showToast({
          title: '扫码失败',
          icon: 'none',
          duration: 2000
        });
      }
    });
  },
  
  // 处理扫码结果
  processQRCodeResult(result) {
    try {
      // 假设二维码内容是JSON格式的窑炉信息
      // 实际应用中可能需要根据您的业务逻辑进行调整
      const deviceInfo = JSON.parse(result);
      
      // 添加新窑炉到设备列表
      const newDevices = [...this.data.devices];
      newDevices.push({
        id: deviceInfo.id || `${newDevices.length + 100}`, // 如果没有ID，生成一个
        status: deviceInfo.status || '正常',
        temperature: deviceInfo.temperature || '850度',
        setTemperature: deviceInfo.setTemperature || '850度',
        alarmStartTime: deviceInfo.alarmStartTime || '无',
        alarmEndTime: deviceInfo.alarmEndTime || '无',
        image: deviceInfo.image || '/image/logo2.jpg'
      });
      
      this.setData({
        devices: newDevices
      });
      
      wx.showToast({
        title: '添加窑炉成功',
        icon: 'success',
        duration: 2000
      });
    } catch (error) {
      console.error('处理扫码结果失败:', error);
      
      // 如果解析失败，也可以添加一个默认的窑炉
      const newDevices = [...this.data.devices];
      const newId = `${newDevices.length + 100}`;
      
      newDevices.push({
        id: newId,
        status: '正常',
        temperature: '850度',
        setTemperature: '850度',
        alarmStartTime: '无',
        alarmEndTime: '无',
        image: '/image/logo2.jpg'
      });
      
      this.setData({
        devices: newDevices
      });
      
      wx.showToast({
        title: `已添加${newId}号窑炉`,
        icon: 'success',
        duration: 2000
      });
    }
  },
  onLoad() {
    // 页面加载时的逻辑
  }
})