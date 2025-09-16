import Header from "./components/Header";
import Image from "next/image";
import RestaurantRecommendation from "./components/RestaurantRecommendation";
import LocationTracker from "./components/LocationTracker";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* 헤더를 절대 위치로 오버레이 */}
      <div className="absolute top-0 left-0 right-0 z-50">
        <Header />
      </div>

      <main className="w-full">
        {/* 메인 히어로 이미지 - 숲속 */}
        <div className="relative w-full h-screen overflow-hidden">
          {/* 숲 이미지 배경 */}
          <div className="absolute inset-0">
            <Image
              src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
              alt="아름다운 숲속 풍경"
              fill
              className="object-cover"
              priority
            />
            {/* 어두운 오버레이 */}
            <div className="absolute inset-0 bg-black bg-opacity-40"></div>
          </div>

          {/* 텍스트 콘텐츠 */}
          <div className="relative z-10 h-full flex items-center justify-center">
            <div className="text-center text-white px-4">
              <h1
                className="text-5xl md:text-7xl font-black mb-6 drop-shadow-lg tracking-wider"
                style={{
                  fontFamily: "Inter, system-ui, -apple-system, sans-serif",
                  letterSpacing: "0.15em",
                }}
              >
                YUJI
              </h1>
              <p className="text-xl md:text-2xl opacity-90 drop-shadow-md">
                ライフスタイルを変えてみましょう
              </p>
            </div>
          </div>
        </div>

        {/* 위치 추적 섹션 */}
        <div className="mt-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <LocationTracker />
          </div>
        </div>

        {/* 맛집 추천 섹션 */}
        <div className="mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <RestaurantRecommendation />
          </div>
        </div>
      </main>
    </div>
  );
}
