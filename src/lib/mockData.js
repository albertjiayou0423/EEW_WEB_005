export const getMockTickerData = () => [
  { id: 1, type: 'earthquake_warning', content: '紧急：日本本州东岸近海发生 7.2 级地震，预计将有强烈震感！' },
  { id: 2, type: 'tsunami_warning', content: '海啸预警：宫城县沿海可能出现 1 米左右海啸，请远离海岸！' },
  { id: 3, type: 'earthquake', content: '四川宜宾市珙县发生 3.2 级地震 - 5分钟前' },
  { id: 4, type: 'earthquake', content: '智利中部沿岸近海发生 5.8 级地震 - 25分钟前' },
  { id: 5, type: 'weather', content: '天气：当前北京市多云，气温 18°C，空气质量良' },
];

export const getMockEarthquakes = () => [
  { id: 'eq1', mag: 7.2, loc: '日本本州东岸近海', time: '14:35:12', depth: '10km', color: 'bg-red-500' },
  { id: 'eq2', mag: 5.8, loc: '智利中部沿岸近海', time: '14:15:05', depth: '35km', color: 'bg-orange-500' },
  { id: 'eq3', mag: 4.5, loc: '印尼苏拉威西岛', time: '13:50:44', depth: '80km', color: 'bg-yellow-500' },
  { id: 'eq4', mag: 3.2, loc: '四川宜宾市珙县', time: '13:30:22', depth: '8km', color: 'bg-blue-500' },
  { id: 'eq5', mag: 2.9, loc: '美国加州南部', time: '13:10:15', depth: '12km', color: 'bg-slate-400' },
];
