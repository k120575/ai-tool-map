import { useState, useMemo, useCallback } from 'react';
import {
  ComposableMap,
  Geographies,
  Geography,
  ZoomableGroup,
} from 'react-simple-maps';
import taiwanTopo from '../data/taiwanTopo.json';

// TopoJSON 用「臺」，我們的 cities.js 用「台」
const topoNameToCityId = {
  '連江縣': 'lienchiang',
  '金門縣': 'kinmen',
  '宜蘭縣': 'yilan',
  '彰化縣': 'changhua',
  '南投縣': 'nantou',
  '雲林縣': 'yunlin',
  '屏東縣': 'pingtung',
  '臺東縣': 'taitung',
  '花蓮縣': 'hualien',
  '澎湖縣': 'penghu',
  '基隆市': 'keelung',
  '新竹市': 'hsinchu_city',
  '臺北市': 'taipei',
  '新北市': 'new_taipei',
  '臺中市': 'taichung',
  '臺南市': 'tainan',
  '桃園市': 'taoyuan',
  '苗栗縣': 'miaoli',
  '新竹縣': 'hsinchu_county',
  '嘉義市': 'chiayi_city',
  '嘉義縣': 'chiayi_county',
  '高雄市': 'kaohsiung',
};

const displayName = {
  lienchiang: '連江縣',
  kinmen: '金門縣',
  yilan: '宜蘭縣',
  changhua: '彰化縣',
  nantou: '南投縣',
  yunlin: '雲林縣',
  pingtung: '屏東縣',
  taitung: '台東縣',
  hualien: '花蓮縣',
  penghu: '澎湖縣',
  keelung: '基隆市',
  hsinchu_city: '新竹市',
  taipei: '台北市',
  new_taipei: '新北市',
  taichung: '台中市',
  tainan: '台南市',
  taoyuan: '桃園市',
  miaoli: '苗栗縣',
  hsinchu_county: '新竹縣',
  chiayi_city: '嘉義市',
  chiayi_county: '嘉義縣',
  kaohsiung: '高雄市',
};

function getColor(count, maxCount) {
  if (!count || count === 0) return '#eef0f5';
  const intensity = Math.min(count / Math.max(maxCount, 1), 1);
  const lightness = 88 - intensity * 42;
  const saturation = 15 + intensity * 45;
  return `hsl(235, ${saturation}%, ${lightness}%)`;
}

export default function TaiwanMap({
  cityCounts = {},
  onCityClick,
  selectedCity,
}) {
  const [tooltip, setTooltip] = useState({ show: false, x: 0, y: 0, content: '' });

  const maxCount = useMemo(() => {
    const values = Object.values(cityCounts);
    return values.length > 0 ? Math.max(...values) : 1;
  }, [cityCounts]);

  const handleClick = useCallback(
    (cityId) => {
      // Hide tooltip on click (especially important for touch devices)
      setTooltip({ show: false, x: 0, y: 0, content: '' });
      onCityClick?.(cityId);
    },
    [onCityClick],
  );

  return (
    <div className="relative w-full" style={{ maxWidth: 420 }}>
      <ComposableMap
        projection="geoMercator"
        projectionConfig={{
          center: [121, 23.7],
          scale: 6000,
        }}
        width={400}
        height={520}
        style={{ width: '100%', height: 'auto' }}
      >
        <ZoomableGroup>
          <Geographies geography={taiwanTopo}>
            {({ geographies }) =>
              geographies.map((geo) => {
                const topoName = geo.properties.name;
                const cityId = topoNameToCityId[topoName];
                const count = cityCounts[cityId] || 0;
                const isSelected = selectedCity === cityId;

                return (
                  <Geography
                    key={geo.rsmKey}
                    geography={geo}
                    onClick={() => handleClick(cityId)}
                    onMouseEnter={(e) => {
                      setTooltip({
                        show: true,
                        x: e.clientX,
                        y: e.clientY,
                        content: `${displayName[cityId] || topoName}　${count} 人`,
                      });
                    }}
                    onMouseMove={(e) => {
                      setTooltip((prev) => ({
                        ...prev,
                        x: e.clientX,
                        y: e.clientY,
                      }));
                    }}
                    onMouseLeave={() => {
                      setTooltip({ show: false, x: 0, y: 0, content: '' });
                    }}
                    style={{
                      default: {
                        fill: isSelected ? '#6366f1' : getColor(count, maxCount),
                        stroke: '#fff',
                        strokeWidth: 0.6,
                        outline: 'none',
                        cursor: 'pointer',
                        transition: 'fill 0.25s ease',
                      },
                      hover: {
                        fill: isSelected ? '#4f46e5' : '#818cf8',
                        stroke: '#fff',
                        strokeWidth: 1,
                        outline: 'none',
                        cursor: 'pointer',
                      },
                      pressed: {
                        fill: '#4338ca',
                        stroke: '#fff',
                        strokeWidth: 1,
                        outline: 'none',
                      },
                    }}
                  />
                );
              })
            }
          </Geographies>
        </ZoomableGroup>
      </ComposableMap>

      {tooltip.show && (
        <div
          className="map-tooltip"
          style={{
            left: tooltip.x + 12,
            top: tooltip.y - 10,
            opacity: 1,
          }}
        >
          {tooltip.content}
        </div>
      )}
    </div>
  );
}

export { displayName, topoNameToCityId };
