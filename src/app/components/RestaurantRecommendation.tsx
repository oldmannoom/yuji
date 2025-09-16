"use client";

import { useState, useEffect } from "react";

interface Restaurant {
  id: number;
  name: string;
  type: string;
  rating: number;
  distance: string;
  address: string;
  image: string;
  price: string;
  description: string;
  category: "restaurant" | "shopping";
}

interface LocationData {
  lat: number;
  lon: number;
  city: string;
  country: string;
}

export default function RestaurantRecommendation() {
  const [location, setLocation] = useState<LocationData | null>(null);
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    getCurrentLocation();
  }, []);

  const getCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async position => {
          const { latitude, longitude } = position.coords;
          const locationData = getLocationName(latitude, longitude);
          setLocation({
            lat: latitude,
            lon: longitude,
            city: locationData.city,
            country: locationData.country,
          });
          await loadRestaurants(latitude, longitude, locationData.city);
        },
        error => {
          console.log("위치 접근 오류:", error);
          setError("위치 정보를 가져올 수 없습니다.");
          setLoading(false);
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 300000,
        }
      );
    } else {
      setError("위치 서비스를 지원하지 않습니다.");
      setLoading(false);
    }
  };

  const getLocationName = (lat: number, lon: number) => {
    // 도쿄
    if (lat >= 35.4 && lat <= 35.9 && lon >= 139.4 && lon <= 139.9) {
      return { city: "도쿄", country: "일본" };
    }
    // 서울
    if (lat >= 37.4 && lat <= 37.7 && lon >= 126.8 && lon <= 127.2) {
      return { city: "서울", country: "한국" };
    }
    // 부산
    if (lat >= 35.0 && lat <= 35.3 && lon >= 128.9 && lon <= 129.2) {
      return { city: "부산", country: "한국" };
    }
    // 오사카
    if (lat >= 34.5 && lat <= 34.8 && lon >= 135.3 && lon <= 135.7) {
      return { city: "오사카", country: "일본" };
    }
    // 기본값
    return { city: "알 수 없음", country: "" };
  };

  const loadRestaurants = async (lat: number, lon: number, city: string) => {
    try {
      // OpenStreetMap Overpass API를 사용해서 실제 데이터 가져오기
      const radius = 2000; // 2km 반경

      // 맛집과 쇼핑 장소를 함께 검색하는 Overpass QL 쿼리
      const overpassQuery = `
        [out:json][timeout:25];
        (
          node["amenity"~"^(restaurant|cafe|fast_food|bar|pub)$"](around:${radius},${lat},${lon});
          node["shop"~"^(supermarket|clothes|shoes|electronics|books|jewelry|beauty|furniture|sports|toys)$"](around:${radius},${lat},${lon});
          way["amenity"~"^(restaurant|cafe|fast_food|bar|pub)$"](around:${radius},${lat},${lon});
          way["shop"~"^(supermarket|clothes|shoes|electronics|books|jewelry|beauty|furniture|sports|toys)$"](around:${radius},${lat},${lon});
        );
        out center meta;
      `;

      const response = await fetch("https://overpass-api.de/api/interpreter", {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: `data=${encodeURIComponent(overpassQuery)}`,
      });

      if (!response.ok) {
        throw new Error("API 요청 실패");
      }

      const data = await response.json();
      const places = data.elements || [];

      // 데이터를 우리 형식으로 변환
      const restaurants: Restaurant[] = places.map(
        (place: any, index: number) => {
          const placeLat = (place as any).lat || (place as any).center?.lat;
          const placeLon = (place as any).lon || (place as any).center?.lon;

          // 거리 계산 (간단한 하버사인 공식)
          const distance = calculateDistance(lat, lon, placeLat, placeLon);

          // 카테고리 결정
          const isRestaurant =
            place.tags?.amenity &&
            ["restaurant", "cafe", "fast_food", "bar", "pub"].includes(
              place.tags.amenity
            );
          const isShopping = place.tags?.shop;

          let category: "restaurant" | "shopping" = "restaurant";
          let type = "일반";
          let image = "🍽️";

          if (isRestaurant) {
            category = "restaurant";
            if (place.tags.amenity === "restaurant") type = "레스토랑";
            else if (place.tags.amenity === "cafe") type = "카페";
            else if (place.tags.amenity === "fast_food") type = "패스트푸드";
            else if (place.tags.amenity === "bar") type = "바";
            else if (place.tags.amenity === "pub") type = "펍";
            image = "🍽️";
          } else if (isShopping) {
            category = "shopping";
            if (place.tags.shop === "supermarket") type = "슈퍼마켓";
            else if (place.tags.shop === "clothes") type = "의류점";
            else if (place.tags.shop === "shoes") type = "신발점";
            else if (place.tags.shop === "electronics") type = "전자제품";
            else if (place.tags.shop === "books") type = "서점";
            else if (place.tags.shop === "jewelry") type = "보석점";
            else if (place.tags.shop === "beauty") type = "화장품";
            else if (place.tags.shop === "furniture") type = "가구점";
            else if (place.tags.shop === "sports") type = "스포츠용품";
            else if (place.tags.shop === "toys") type = "장난감";
            else type = "쇼핑";
            image = "🛍️";
          }

          return {
            id: place.id || index,
            name:
              place.tags?.name ||
              place.tags?.name_en ||
              place.tags?.name_ja ||
              "이름 없음",
            type: type,
            rating: Math.round((Math.random() * 2 + 3) * 10) / 10, // 3.0-5.0 랜덤 평점
            distance: `${distance.toFixed(1)}km`,
            address:
              place.tags?.addr_full ||
              place.tags?.addr_street ||
              "주소 정보 없음",
            image: image,
            price: getRandomPrice(),
            description:
              place.tags?.description || place.tags?.note || `${type}입니다`,
            category: category,
          };
        }
      );

      // 거리순으로 정렬하고 최대 20개만 선택
      const sortedRestaurants = restaurants
        .sort((a, b) => parseFloat(a.distance) - parseFloat(b.distance))
        .slice(0, 20);

      setRestaurants(sortedRestaurants);
      setLoading(false);
    } catch (error) {
      console.error("실제 데이터 로딩 실패:", error);
      // API 실패 시 더미 데이터로 폴백
      loadFallbackData(city);
    }
  };

  // 거리 계산 함수 (하버사인 공식)
  const calculateDistance = (
    lat1: number,
    lon1: number,
    lat2: number,
    lon2: number
  ): number => {
    const R = 6371; // 지구 반지름 (km)
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLon = ((lon2 - lon1) * Math.PI) / 180;
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos((lat1 * Math.PI) / 180) *
        Math.cos((lat2 * Math.PI) / 180) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  };

  // 랜덤 가격 생성
  const getRandomPrice = (): string => {
    const prices = ["¥", "¥¥", "¥¥¥", "¥¥¥¥"];
    return prices[Math.floor(Math.random() * prices.length)];
  };

  // API 실패 시 사용할 폴백 데이터
  const loadFallbackData = (city: string) => {
    const fallbackData: { [key: string]: Restaurant[] } = {
      도쿄: [
        {
          id: 1,
          name: "스시 사토",
          type: "일식",
          rating: 4.8,
          distance: "0.3km",
          address: "도쿄도 미나토구 롯폰기",
          image: "🍣",
          price: "¥¥¥",
          description: "전통 스시의 진수를 맛볼 수 있는 곳",
          category: "restaurant",
        },
        {
          id: 2,
          name: "긴자 식스",
          type: "쇼핑몰",
          rating: 4.5,
          distance: "0.4km",
          address: "도쿄도 치요다구 긴자",
          image: "🛍️",
          price: "¥¥¥",
          description: "고급 브랜드 쇼핑몰",
          category: "shopping",
        },
      ],
    };

    const cityRestaurants = fallbackData[city] || [];
    setRestaurants(cityRestaurants);
    setLoading(false);
  };

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-6">
        <div className="flex items-center justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
          <span className="ml-3 text-gray-600">グルメ情報を読み込み中...</span>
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
            onClick={getCurrentLocation}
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
          🍽️ {location?.city} グルメ & ショッピングおすすめ
        </h2>
        <p className="text-gray-600">
          半径2km以内のグルメとショッピングスポットをおすすめします
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {(showAll ? restaurants : restaurants.slice(0, 4)).map(restaurant => (
          <div
            key={restaurant.id}
            className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start space-x-3">
              <div className="text-3xl">{restaurant.image}</div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold text-gray-900">
                    {restaurant.name}
                  </h3>
                  <span className="text-sm text-gray-500">
                    {restaurant.distance}
                  </span>
                </div>

                <div className="flex items-center space-x-2 mb-2">
                  <span
                    className={`text-sm px-2 py-1 rounded ${
                      restaurant.category === "restaurant"
                        ? "bg-green-100 text-green-800"
                        : "bg-purple-100 text-purple-800"
                    }`}
                  >
                    {restaurant.category === "restaurant" ? "🍽️" : "🛍️"}{" "}
                    {restaurant.type}
                  </span>
                  <div className="flex items-center">
                    <span className="text-yellow-500">⭐</span>
                    <span className="text-sm text-gray-600 ml-1">
                      {restaurant.rating}
                    </span>
                  </div>
                  <span className="text-sm text-gray-500">
                    {restaurant.price}
                  </span>
                </div>

                <p className="text-sm text-gray-600 mb-2">
                  {restaurant.address}
                </p>
                <p className="text-sm text-gray-500">
                  {restaurant.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {restaurants.length === 0 && (
        <div className="text-center py-8">
          <p className="text-gray-500">該当地域のグルメ情報がありません。</p>
        </div>
      )}

      {/* 더보기 버튼 */}
      {restaurants.length > 4 && (
        <div className="mt-6 text-center">
          <button
            onClick={() => setShowAll(!showAll)}
            className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-medium"
          >
            {showAll ? "閉じる" : `もっと見る (${restaurants.length - 4}件)`}
          </button>
        </div>
      )}

      {/* 통계 정보 */}
      <div className="mt-6 grid grid-cols-2 gap-4 text-center">
        <div className="bg-green-50 rounded-lg p-4">
          <div className="text-2xl font-bold text-green-600">
            {restaurants.filter(r => r.category === "restaurant").length}
          </div>
          <div className="text-sm text-green-700">グルメ</div>
        </div>
        <div className="bg-purple-50 rounded-lg p-4">
          <div className="text-2xl font-bold text-purple-600">
            {restaurants.filter(r => r.category === "shopping").length}
          </div>
          <div className="text-sm text-purple-700">ショッピング</div>
        </div>
      </div>
    </div>
  );
}
