export const cities = [
  { id: 'taipei', name: '台北市' },
  { id: 'new_taipei', name: '新北市' },
  { id: 'taoyuan', name: '桃園市' },
  { id: 'taichung', name: '台中市' },
  { id: 'tainan', name: '台南市' },
  { id: 'kaohsiung', name: '高雄市' },
  { id: 'keelung', name: '基隆市' },
  { id: 'hsinchu_city', name: '新竹市' },
  { id: 'hsinchu_county', name: '新竹縣' },
  { id: 'miaoli', name: '苗栗縣' },
  { id: 'changhua', name: '彰化縣' },
  { id: 'nantou', name: '南投縣' },
  { id: 'yunlin', name: '雲林縣' },
  { id: 'chiayi_city', name: '嘉義市' },
  { id: 'chiayi_county', name: '嘉義縣' },
  { id: 'pingtung', name: '屏東縣' },
  { id: 'yilan', name: '宜蘭縣' },
  { id: 'hualien', name: '花蓮縣' },
  { id: 'taitung', name: '台東縣' },
  { id: 'penghu', name: '澎湖縣' },
  { id: 'kinmen', name: '金門縣' },
  { id: 'lienchiang', name: '連江縣' },
];

export const cityNameMap = Object.fromEntries(
  cities.map((c) => [c.id, c.name]),
);

export const cityIdByName = Object.fromEntries(
  cities.map((c) => [c.name, c.id]),
);
