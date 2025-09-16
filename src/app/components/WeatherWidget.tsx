"use client";

import { useState, useEffect } from "react";
import OutfitRecommendationModal from "./OutfitRecommendationModal";

interface WeatherData {
  temperature: number;
  description: string;
  icon: string;
  location: string;
}

export default function WeatherWidget() {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentLocation, setCurrentLocation] = useState<{
    lat: number;
    lon: number;
  } | null>(null);

  // 위치 감지 및 실시간 업데이트
  useEffect(() => {
    let watchId: number | null = null;

    const getLocationAndWeather = async (position: GeolocationPosition) => {
      const { latitude, longitude } = position.coords;
      setCurrentLocation({ lat: latitude, lon: longitude });

      try {
        // OpenWeatherMap API 사용 (API 키 필요)
        const apiKey = process.env.NEXT_PUBLIC_WEATHER_API_KEY || "demo";
        const response = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${apiKey}&units=metric&lang=kr`
        );

        if (!response.ok) {
          throw new Error("날씨 정보를 가져올 수 없습니다.");
        }

        const data = await response.json();

        setWeather({
          temperature: Math.round(data.main.temp),
          description: data.weather[0].description,
          icon: data.weather[0].icon,
          location:
            data.name + (data.sys.country ? `, ${data.sys.country}` : ""),
        });
      } catch (apiError) {
        // API 오류 시 실제 위치 기반 더미 데이터 사용
        const currentHour = new Date().getHours();
        let temp = 15; // 기본 온도

        // 시간대별 온도 조정 (일본 기준)
        if (currentHour >= 6 && currentHour < 12)
          temp = 18; // 아침
        else if (currentHour >= 12 && currentHour < 18)
          temp = 22; // 낮
        else if (currentHour >= 18 && currentHour < 22)
          temp = 20; // 저녁
        else temp = 16; // 밤

        // 계절별 온도 조정 (일본 기준)
        const month = new Date().getMonth();
        if (month >= 3 && month <= 5)
          temp += 3; // 봄
        else if (month >= 6 && month <= 8)
          temp += 8; // 여름
        else if (month >= 9 && month <= 11)
          temp += 2; // 가을
        else temp -= 2; // 겨울

        const weatherTypes = ["맑음", "흐림", "구름많음", "비", "눈"];
        const randomWeather =
          weatherTypes[Math.floor(Math.random() * weatherTypes.length)];

        setWeather({
          temperature: temp,
          description: randomWeather,
          icon: "01d",
          location: getLocationName(latitude, longitude),
        });
      } finally {
        setLoading(false);
      }
    };

    const handleLocationError = (error: GeolocationPositionError) => {
      console.log("위치 접근 오류:", error);
      setWeather({
        temperature: 18,
        description: "맑음",
        icon: "01d",
        location: "위치 정보 없음",
      });
      setLoading(false);
    };

    if (navigator.geolocation) {
      // 현재 위치 가져오기
      navigator.geolocation.getCurrentPosition(
        getLocationAndWeather,
        handleLocationError,
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 300000, // 5분 캐시
        }
      );

      // 위치 변화 감지 (실시간 업데이트)
      watchId = navigator.geolocation.watchPosition(
        getLocationAndWeather,
        handleLocationError,
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 60000, // 1분 캐시
        }
      );
    } else {
      // 위치 서비스 미지원 시 기본값 사용
      setWeather({
        temperature: 20,
        description: "맑음",
        icon: "01d",
        location: "위치 서비스 미지원",
      });
      setLoading(false);
    }

    // 컴포넌트 언마운트 시 위치 감지 중지
    return () => {
      if (watchId !== null) {
        navigator.geolocation.clearWatch(watchId);
      }
    };
  }, []);

  // 날씨 코드를 한국어 설명으로 변환
  const getWeatherDescription = (code: number): string => {
    const weatherMap: { [key: number]: string } = {
      0: "맑음",
      1: "대체로 맑음",
      2: "부분적으로 흐림",
      3: "흐림",
      45: "안개",
      48: "서리 안개",
      51: "가벼운 이슬비",
      53: "보통 이슬비",
      55: "강한 이슬비",
      61: "가벼운 비",
      63: "보통 비",
      65: "강한 비",
      71: "가벼운 눈",
      73: "보통 눈",
      75: "강한 눈",
      77: "눈알갱이",
      80: "가벼운 소나기",
      81: "보통 소나기",
      82: "강한 소나기",
      85: "가벼운 눈 소나기",
      86: "강한 눈 소나기",
      95: "뇌우",
      96: "우박과 함께하는 뇌우",
      99: "강한 우박과 함께하는 뇌우",
    };
    return weatherMap[code] || "알 수 없음";
  };

  // 날씨 코드를 아이콘으로 변환
  const getWeatherIconFromCode = (code: number): string => {
    if (code === 0 || code === 1) return "01d";
    if (code === 2 || code === 3) return "03d";
    if (code >= 45 && code <= 48) return "50d";
    if (code >= 51 && code <= 55) return "09d";
    if (code >= 61 && code <= 65) return "10d";
    if (code >= 71 && code <= 77) return "13d";
    if (code >= 80 && code <= 86) return "09d";
    if (code >= 95 && code <= 99) return "11d";
    return "01d";
  };

  // 위도/경도로 위치 이름 추정
  const getLocationName = (lat: number, lon: number): string => {
    // 도쿄 근처 좌표 범위 체크
    if (lat >= 35.4 && lat <= 35.9 && lon >= 139.4 && lon <= 139.9) {
      return "도쿄, 일본";
    }
    // 서울 근처 좌표 범위 체크
    if (lat >= 37.4 && lat <= 37.7 && lon >= 126.8 && lon <= 127.2) {
      return "서울, 한국";
    }
    // 부산 근처 좌표 범위 체크
    if (lat >= 35.0 && lat <= 35.3 && lon >= 128.9 && lon <= 129.2) {
      return "부산, 한국";
    }
    // 오사카 근처 좌표 범위 체크
    if (lat >= 34.5 && lat <= 34.8 && lon >= 135.3 && lon <= 135.7) {
      return "오사카, 일본";
    }
    // 기본값
    return `위치 (${lat.toFixed(2)}, ${lon.toFixed(2)})`;
  };

  const getWeatherIcon = (iconCode: string) => {
    const iconMap: { [key: string]: string } = {
      "01d": "☀️", // 맑음
      "01n": "🌙", // 맑음 (밤)
      "02d": "⛅", // 약간 흐림
      "02n": "☁️", // 약간 흐림 (밤)
      "03d": "☁️", // 흐림
      "03n": "☁️", // 흐림 (밤)
      "04d": "☁️", // 구름 많음
      "04n": "☁️", // 구름 많음 (밤)
      "09d": "🌧️", // 소나기
      "09n": "🌧️", // 소나기 (밤)
      "10d": "🌦️", // 비
      "10n": "🌧️", // 비 (밤)
      "11d": "⛈️", // 뇌우
      "11n": "⛈️", // 뇌우 (밤)
      "13d": "❄️", // 눈
      "13n": "❄️", // 눈 (밤)
      "50d": "🌫️", // 안개
      "50n": "🌫️", // 안개 (밤)
    };

    return iconMap[iconCode] || "🌤️";
  };

  if (loading) {
    return (
      <div className="flex items-center space-x-2 text-sm text-white drop-shadow-lg">
        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
        <span>天気読み込み中...</span>
      </div>
    );
  }

  if (error || !weather) {
    return (
      <div className="flex items-center space-x-2 text-sm text-white drop-shadow-lg">
        <span>🌤️</span>
        <span>天気情報なし</span>
      </div>
    );
  }

  return (
    <>
      <div
        className="flex items-center space-x-2 text-sm text-white hover:text-gray-200 transition-colors cursor-pointer hover:bg-white hover:bg-opacity-20 rounded-lg p-2 drop-shadow-lg"
        onClick={() => setIsModalOpen(true)}
        title="クリックして今日の服装おすすめを見る"
      >
        <span className="text-lg">{getWeatherIcon(weather.icon)}</span>
        <div className="flex flex-col">
          <span className="font-medium">{weather.temperature}°C</span>
          <span className="text-xs text-white text-opacity-80">
            {weather.description}
          </span>
          <span
            className="text-xs text-white text-opacity-60 truncate max-w-[120px]"
            title={weather.location}
          >
            📍 {weather.location}
          </span>
        </div>
      </div>

      <OutfitRecommendationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        temperature={weather.temperature}
        weatherDescription={weather.description}
      />
    </>
  );
}
