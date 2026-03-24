import * as echarts from '../ec-canvas/echarts'
const config = require('../../utils/config.js');

Page({
  data: {
    baseUrl: config.baseUrl,
    aec: {
      onInit: initChartAnalysis
    },
    aec2: {
      onInit: initChartAnalysis2
    },
    ec: {
      onInit: initChart
    },
    ec2: {
      onInit: initChart2
    },
    yc:{
      onInit: initChartComing
    },
    tab: [{
        id: 1,
        name: '实时监测',
        isclick: true
      },
      {
        id: 2,
        name: '分析报告',
        isclick: false
      },
      {
        id: 3,
        name: '预测预警',
        isclick: false
      },
    ],
    active: '0', //默认第一个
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
  }
})


function initChart2(canvas, width, height, dpr) {
  const chart = echarts.init(canvas, null, {
    width: width,
    height: height,
    devicePixelRatio: dpr // 像素比
  });
  canvas.setChart(chart);

  var option = {
    title: {
      text: ' '
    },
    legend: {
      data: [' ']
    },
    radar: {
      // shape: 'circle',
      indicator: [
        { name: '含氧量', max: 4 },
        { name: '空燃比', max: 0.15 },
        { name: '流速', max: 0.8},
        { name: 'CO含量', max: 0.2 },
        { name: '吸热效率', max: 1 },
      ]
    },
    series: [
      {
        name: 'Budget vs spending',
        type: 'radar',
        
        data: [
          {
            areaStyle: {
            color: 'rgba(64, 158, 255, 0.6)' // 蓝色半透明填充
          },
            value: [3, 0.1, 0.6, 0.10, 0.85],
            name: '当前时刻'
          }
        ]
      }
    ]
  };
  chart.setOption(option);
  return chart;
}

function initChart(canvas, width, height, dpr) {
  const chart = echarts.init(canvas, null, {
    width: width,
    height: height,
    devicePixelRatio: dpr // 像素比
  });
  canvas.setChart(chart);

  var option = {
    series: [
      {
        type: 'gauge',
        startAngle: 180,
        endAngle: 0,
        center: ['50%', '75%'],
        radius: '90%',
        min: 0,
        max: 1,
        splitNumber: 8,
        axisLine: {
          lineStyle: {
            width: 6,
            color: [
              [0.25, '#FF6E76'],
              [0.75, '#FDDD60'],
              [1, '#7CFFB2']
            ]
          }
        },
        pointer: {
          icon: 'path://M12.8,0.7l12,40.1H0.7L12.8,0.7z',
          length: '12%',
          width: 14,
          offsetCenter: [0, '-60%'],
          itemStyle: {
            color: 'auto'
          }
        },
        axisTick: {
          length: 8,
          lineStyle: {
            color: 'auto',
            width: 2
          }
        },
        splitLine: {
          length: 14,
          lineStyle: {
            color: 'auto',
            width: 5
          }
        },
        axisLabel: {
          color: '#464646',
          fontSize: 12,
          distance: -60,
          rotate: 'tangential',
          formatter: function (value) {
            if (value === 0.875) {
              return '优秀';
            } else if (value === 0.500) {
              return '一般';
            }  else if (value === 0.125) {
              return '警报';
            }
            return '';
          }
        },
        title: {
          offsetCenter: [0, '-10%'],
          fontSize: 12
        },
        detail: {
          fontSize: 30,
          offsetCenter: [0, '-35%'],
          valueAnimation: true,
          formatter: function (value) {
            return Math.round(value * 100) + '';
          },
          color: 'inherit'
        },
        data: [
          {
            value: 0.9,
            name: '当前烧嘴状态'
          }
        ]
      }
    ]
  };
  chart.setOption(option);
  return chart;
}

function initChartAnalysis(canvas, width, height, dpr) {
  const chart = echarts.init(canvas, null, {
    width: width,
    height: height,
    devicePixelRatio: dpr // 像素比
  });
  canvas.setChart(chart);

  var option = {
    legend: {},

    tooltip: {},
    color: ['#91CC75', '#FAC858', '#5470C6'],
    title: {
      text: "换枪前气耗", // 主标题
      textStyle: {
        fontSize: 14
      }
    },
    grid: {
      left: '16%'
    },
    dataset: {
      dimensions: ['product', '前段', '中段', '后段'],
      source: [{
          product: '8.12',
          前段: 294312,
          中段: 96287,
          后段: 128854
        },
        {
          product: '8.13',
          前段: 293211,
          中段: 96665,
          后段: 128688
        },
        {
          product: '8.14',
          前段: 290323,
          中段: 97501,
          后段: 129156
        },
        {
          product: '8.15',
          前段: 290389,
          中段: 98343,
          后段: 129662
        },
        {
          product: '8.17',
          前段: 288279,
          中段: 99125,
          后段: 128589
        },
        {
          product: '8.18',
          前段: 292000,
          中段: 98041,
          后段: 128504
        }
      ]
    },
    xAxis: {
      type: 'category'
    },
    yAxis: {},
    series: [{
      type: 'bar'
    }, {
      type: 'bar'
    }, {
      type: 'bar'
    }]
  };
  chart.setOption(option);
  return chart;
}

function initChartAnalysis2(canvas, width, height, dpr) {
  const chart = echarts.init(canvas, null, {
    width: width,
    height: height,
    devicePixelRatio: dpr // 像素比
  });
  canvas.setChart(chart);

  var option = {
    legend: {},
    tooltip: {},
    color: ['#91CC75', '#FAC858', '#5470C6'],
    title: {
      text: "换枪前后耗", // 主标题
      textStyle: {
        fontSize: 14
      }
    },
    grid: {
      left: '16%'
    },
    dataset: {
      dimensions: ['product', '前段', '中段', '后段'],
      source: [{
          product: '8.31',
          前段: 276242,
          中段: 102870,
          后段: 136273
        },
        {
          product: '9.2',
          前段: 284790,
          中段: 97658,
          后段: 138775
        },
        {
          product: '9.3',
          前段: 283848,
          中段: 97107,
          后段: 139063
        },
        {
          product: '9.4',
          前段: 284258,
          中段: 95703,
          后段: 140160
        },
        {
          product: '9.5',
          前段: 285740,
          中段: 96682,
          后段: 141269
        },
        {
          product: '9.6',
          前段: 286277,
          中段: 91375,
          后段: 142316
        }
      ]
    },
    xAxis: {
      type: 'category'
    },
    yAxis: {},
    series: [{
      type: 'bar'
    }, {
      type: 'bar'
    }, {
      type: 'bar'
    }]
  };
  chart.setOption(option);
  return chart;
}

function initChartComing(canvas, width, height, dpr) {
  const chart = echarts.init(canvas, null, {
    width: width,
    height: height,
    devicePixelRatio: dpr // 像素比
  });
  canvas.setChart(chart);

  var option = {
    tooltip: {
      trigger: 'axis'
    },
    xAxis: {
      type: 'category',
      data: [ '1日前', '今日', '1日后', '2日后', '3日后']
    },
    yAxis: {
      type: 'value',
      min: 5
    },
    series: [
      {
        symbol: 'rect',
        symbolSize: 11,
        itemStyle: {
          color: '#5470C6',
          borderWidth: 2
        }, 
        data: [8, 7.5,  7.4, 7.3, 7.9],
        type: 'line'
      }
    ]
  };
  
  chart.setOption(option);
  return chart;
}