"use client";

import { useState, useEffect } from "react";

interface DetailedLocation {
  lat: number;
  lon: number;
  district: string;
  ward: string;
  city: string;
  country: string;
  address: string;
}

export default function LocationTracker() {
  const [location, setLocation] = useState<DetailedLocation | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getDetailedLocation();
  }, []);

  const getDetailedLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        position => {
          const { latitude, longitude } = position.coords;
          const detailedLocation = getDetailedLocationInfo(latitude, longitude);
          setLocation(detailedLocation);
          setLoading(false);
        },
        error => {
          console.log("위치 접근 오류:", error);
          setError("位置情報を取得できません。");
          setLoading(false);
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 60000,
        }
      );
    } else {
      setError("位置サービスをサポートしていません。");
      setLoading(false);
    }
  };

  const getDetailedLocationInfo = (
    lat: number,
    lon: number
  ): DetailedLocation => {
    // 도쿄 구체적인 지역 정보
    const tokyoDistricts = [
      // 미나토구
      {
        lat: [35.65, 35.68],
        lon: [139.72, 139.75],
        district: "롯폰기",
        ward: "미나토구",
      },
      {
        lat: [35.66, 35.69],
        lon: [139.75, 139.78],
        district: "시로카네다이",
        ward: "미나토구",
      },
      {
        lat: [35.67, 35.7],
        lon: [139.72, 139.75],
        district: "아카사카",
        ward: "미나토구",
      },

      // 시부야구
      {
        lat: [35.66, 35.69],
        lon: [139.68, 139.72],
        district: "시부야",
        ward: "시부야구",
      },
      {
        lat: [35.67, 35.7],
        lon: [139.65, 139.68],
        district: "하라주쿠",
        ward: "시부야구",
      },
      {
        lat: [35.68, 35.71],
        lon: [139.68, 139.72],
        district: "에비스",
        ward: "시부야구",
      },

      // 신주쿠구
      {
        lat: [35.68, 35.71],
        lon: [139.68, 139.72],
        district: "신주쿠",
        ward: "신주쿠구",
      },
      {
        lat: [35.69, 35.72],
        lon: [139.7, 139.73],
        district: "신주쿠3쵸메",
        ward: "신주쿠구",
      },
      {
        lat: [35.7, 35.73],
        lon: [139.68, 139.71],
        district: "오쿠보",
        ward: "신주쿠구",
      },

      // 치요다구
      {
        lat: [35.68, 35.71],
        lon: [139.75, 139.78],
        district: "긴자",
        ward: "치요다구",
      },
      {
        lat: [35.69, 35.72],
        lon: [139.76, 139.79],
        district: "마루노우치",
        ward: "치요다구",
      },
      {
        lat: [35.67, 35.7],
        lon: [139.75, 139.78],
        district: "히비야",
        ward: "치요다구",
      },

      // 메구로구
      {
        lat: [35.63, 35.66],
        lon: [139.7, 139.73],
        district: "메구로",
        ward: "메구로구",
      },
      {
        lat: [35.64, 35.67],
        lon: [139.68, 139.71],
        district: "나카메구로",
        ward: "메구로구",
      },

      // 시나가와구
      {
        lat: [35.62, 35.65],
        lon: [139.72, 139.75],
        district: "시나가와",
        ward: "시나가와구",
      },
      {
        lat: [35.63, 35.66],
        lon: [139.75, 139.78],
        district: "다이바",
        ward: "시나가와구",
      },

      // 아다치구
      {
        lat: [35.77, 35.8],
        lon: [139.78, 139.81],
        district: "우에노",
        ward: "아다치구",
      },

      // 스미다구
      {
        lat: [35.7, 35.73],
        lon: [139.8, 139.83],
        district: "아사쿠사",
        ward: "스미다구",
      },
      {
        lat: [35.71, 35.74],
        lon: [139.78, 139.81],
        district: "료고쿠",
        ward: "스미다구",
      },

      // 분쿄구
      {
        lat: [35.7, 35.73],
        lon: [139.75, 139.78],
        district: "코라쿠엔",
        ward: "분쿄구",
      },
      {
        lat: [35.71, 35.74],
        lon: [139.73, 139.76],
        district: "혼고",
        ward: "분쿄구",
      },

      // 다이토구
      {
        lat: [35.71, 35.74],
        lon: [139.78, 139.81],
        district: "우에노공원",
        ward: "다이토구",
      },
      {
        lat: [35.72, 35.75],
        lon: [139.79, 139.82],
        district: "야나카",
        ward: "다이토구",
      },

      // 아라카와구
      {
        lat: [35.73, 35.76],
        lon: [139.78, 139.81],
        district: "미나미센주",
        ward: "아라카와구",
      },

      // 이타바시구
      {
        lat: [35.75, 35.78],
        lon: [139.7, 139.73],
        district: "이타바시",
        ward: "이타바시구",
      },

      // 네리마구
      {
        lat: [35.75, 35.78],
        lon: [139.65, 139.68],
        district: "네리마",
        ward: "네리마구",
      },

      // 스기나미구
      {
        lat: [35.7, 35.73],
        lon: [139.65, 139.68],
        district: "스기나미",
        ward: "스기나미구",
      },
      {
        lat: [35.71, 35.74],
        lon: [139.63, 139.66],
        district: "오기쿠보",
        ward: "스기나미구",
      },

      // 세타가야구
      {
        lat: [35.65, 35.68],
        lon: [139.65, 139.68],
        district: "세타가야",
        ward: "세타가야구",
      },
      {
        lat: [35.66, 35.69],
        lon: [139.63, 139.66],
        district: "시모키타자와",
        ward: "세타가야구",
      },

      // 시나가와구
      {
        lat: [35.63, 35.66],
        lon: [139.72, 139.75],
        district: "오사키",
        ward: "시나가와구",
      },

      // 오타구
      {
        lat: [35.55, 35.58],
        lon: [139.7, 139.73],
        district: "오모리",
        ward: "오타구",
      },
      {
        lat: [35.56, 35.59],
        lon: [139.68, 139.71],
        district: "카마타",
        ward: "오타구",
      },

      // 고토구
      {
        lat: [35.67, 35.7],
        lon: [139.8, 139.83],
        district: "키바",
        ward: "고토구",
      },
      {
        lat: [35.68, 35.71],
        lon: [139.82, 139.85],
        district: "도요스",
        ward: "고토구",
      },

      // 에도가와구
      {
        lat: [35.7, 35.73],
        lon: [139.85, 139.88],
        district: "카메이도",
        ward: "에도가와구",
      },

      // 가쓰시카구
      {
        lat: [35.72, 35.75],
        lon: [139.85, 139.88],
        district: "가쓰시카",
        ward: "가쓰시카구",
      },

      // 스미다구
      {
        lat: [35.7, 35.73],
        lon: [139.8, 139.83],
        district: "키네스마",
        ward: "스미다구",
      },

      // 다이토구
      {
        lat: [35.71, 35.74],
        lon: [139.78, 139.81],
        district: "우에노",
        ward: "다이토구",
      },

      // 분쿄구
      {
        lat: [35.7, 35.73],
        lon: [139.75, 139.78],
        district: "코라쿠엔",
        ward: "분쿄구",
      },

      // 치요다구
      {
        lat: [35.68, 35.71],
        lon: [139.75, 139.78],
        district: "긴자",
        ward: "치요다구",
      },

      // 미나토구
      {
        lat: [35.65, 35.68],
        lon: [139.72, 139.75],
        district: "롯폰기",
        ward: "미나토구",
      },

      // 시부야구
      {
        lat: [35.66, 35.69],
        lon: [139.68, 139.72],
        district: "시부야",
        ward: "시부야구",
      },

      // 신주쿠구
      {
        lat: [35.68, 35.71],
        lon: [139.68, 139.72],
        district: "신주쿠",
        ward: "신주쿠구",
      },
    ];

    // 도쿄 내부인지 확인
    if (lat >= 35.4 && lat <= 35.9 && lon >= 139.4 && lon <= 139.9) {
      // 구체적인 지역 찾기
      for (const district of tokyoDistricts) {
        if (
          lat >= district.lat[0] &&
          lat <= district.lat[1] &&
          lon >= district.lon[0] &&
          lon <= district.lon[1]
        ) {
          return {
            lat,
            lon,
            district: district.district,
            ward: district.ward,
            city: "도쿄",
            country: "일본",
            address: `${district.district}, ${district.ward}, 도쿄, 일본`,
          };
        }
      }

      // 정확한 지역을 찾지 못한 경우
      return {
        lat,
        lon,
        district: "도쿄 내부",
        ward: "알 수 없음",
        city: "도쿄",
        country: "일본",
        address: `도쿄, 일본 (${lat.toFixed(4)}, ${lon.toFixed(4)})`,
      };
    }

    // 도쿄 외부인 경우
    return {
      lat,
      lon,
      district: "도쿄 외부",
      ward: "알 수 없음",
      city: "알 수 없음",
      country: "일본",
      address: `위치 (${lat.toFixed(4)}, ${lon.toFixed(4)})`,
    };
  };

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-6">
        <div className="flex items-center justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
          <span className="ml-3 text-gray-600">위치 정보를 확인하는 중...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-6">
        <div className="text-center">
          <p className="text-red-600 mb-4">{error}</p>
          <button
            onClick={getDetailedLocation}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
          >
            再試行
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          📍 現在位置情報
        </h2>
        <p className="text-gray-600">正確な位置を確認してください</p>
      </div>

      <div className="space-y-4">
        <div className="bg-blue-50 rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <span className="text-2xl">🏙️</span>
            <h3 className="text-lg font-semibold text-blue-900">地域情報</h3>
          </div>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-gray-600">区/郡:</span>
              <span className="ml-2 font-medium">{location?.ward}</span>
            </div>
            <div>
              <span className="text-gray-600">地域:</span>
              <span className="ml-2 font-medium">{location?.district}</span>
            </div>
            <div>
              <span className="text-gray-600">都市:</span>
              <span className="ml-2 font-medium">{location?.city}</span>
            </div>
            <div>
              <span className="text-gray-600">国:</span>
              <span className="ml-2 font-medium">{location?.country}</span>
            </div>
          </div>
        </div>

        <div className="bg-green-50 rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <span className="text-2xl">🗺️</span>
            <h3 className="text-lg font-semibold text-green-900">座標情報</h3>
          </div>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-gray-600">緯度:</span>
              <span className="ml-2 font-mono">{location?.lat.toFixed(6)}</span>
            </div>
            <div>
              <span className="text-gray-600">経度:</span>
              <span className="ml-2 font-mono">{location?.lon.toFixed(6)}</span>
            </div>
          </div>
        </div>

        <div className="bg-purple-50 rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <span className="text-2xl">📍</span>
            <h3 className="text-lg font-semibold text-purple-900">詳細住所</h3>
          </div>
          <p className="text-sm text-gray-700">{location?.address}</p>
        </div>

        <div className="text-center">
          <button
            onClick={getDetailedLocation}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
          >
            位置更新
          </button>
        </div>
      </div>
    </div>
  );
}
