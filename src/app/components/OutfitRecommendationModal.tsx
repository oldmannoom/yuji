"use client";

import { useState, useEffect } from "react";
import { XMarkIcon } from "@heroicons/react/24/outline";

interface OutfitRecommendationModalProps {
  isOpen: boolean;
  onClose: () => void;
  temperature: number;
  weatherDescription: string;
}

interface OutfitRecommendation {
  top: string[];
  bottom: string[];
  outerwear: string[];
  shoes: string[];
  accessories: string[];
  tips: string[];
}

export default function OutfitRecommendationModal({
  isOpen,
  onClose,
  temperature,
  weatherDescription,
}: OutfitRecommendationModalProps) {
  const [recommendation, setRecommendation] =
    useState<OutfitRecommendation | null>(null);

  useEffect(() => {
    if (isOpen) {
      const outfit = getOutfitRecommendation(temperature, weatherDescription);
      setRecommendation(outfit);
    }
  }, [isOpen, temperature, weatherDescription]);

  const getOutfitRecommendation = (
    temp: number,
    description: string
  ): OutfitRecommendation => {
    // 온도별 기본 추천
    let baseRecommendation: OutfitRecommendation;

    if (temp >= 25) {
      // 여름 (25°C 이상)
      baseRecommendation = {
        top: ["半袖Tシャツ", "ノースリーブ", "キャミソール", "リネンシャツ"],
        bottom: ["半ズボン", "スカート", "リネンパンツ"],
        outerwear: ["軽いカーディガン", "リネンジャケット"],
        shoes: ["サンダル", "スリッパ", "ホワイトスニーカー"],
        accessories: ["サングラス", "帽子", "軽いスカーフ"],
        tips: [
          "日焼け止め必須！",
          "通気性の良い素材選択",
          "明るい色で涼しさ演出",
        ],
      };
    } else if (temp >= 15) {
      // 봄/가을 (15-24°C)
      baseRecommendation = {
        top: ["長袖Tシャツ", "ブラウス", "カーディガン", "ニット"],
        bottom: ["ジーンズ", "スラックス", "スカート", "コットンパンツ"],
        outerwear: ["ジャケット", "カーディガン", "トレンチコート"],
        shoes: ["スニーカー", "ローファー", "ブーツ"],
        accessories: ["スカーフ", "ネックレス", "バッグ"],
        tips: ["レイヤリングで体温調節", "快適な靴選択", "活動しやすい服装"],
      };
    } else {
      // 겨울 (15°C 미만)
      baseRecommendation = {
        top: ["タートルネック", "ニット", "フーディー", "シャツ"],
        bottom: ["ジーンズ", "スラックス", "起毛パンツ"],
        outerwear: ["コート", "パーカー", "ジャケット", "カーディガン"],
        shoes: ["ブーツ", "スニーカー", "ローファー"],
        accessories: ["マフラー", "手袋", "帽子", "スカーフ"],
        tips: ["保温に注意", "暖かい下着着用", "防水素材考慮"],
      };
    }

    // 天気状態別追加おすすめ
    if (description.includes("雨") || description.includes("にわか雨")) {
      baseRecommendation.outerwear = [
        "レインコート",
        "防水ジャケット",
        ...baseRecommendation.outerwear,
      ];
      baseRecommendation.shoes = [
        "レインブーツ",
        "防水靴",
        ...baseRecommendation.shoes,
      ];
      baseRecommendation.tips = [
        "傘必須！",
        "防水素材選択",
        ...baseRecommendation.tips,
      ];
    }

    if (description.includes("雪")) {
      baseRecommendation.shoes = [
        "防寒ブーツ",
        "スノーブーツ",
        ...baseRecommendation.shoes,
      ];
      baseRecommendation.accessories = [
        "防寒手袋",
        "マフラー",
        ...baseRecommendation.accessories,
      ];
      baseRecommendation.tips = [
        "滑り止め靴",
        "暖かい服装",
        ...baseRecommendation.tips,
      ];
    }

    if (description.includes("風")) {
      baseRecommendation.outerwear = [
        "ウィンドブレーカー",
        "風除け",
        ...baseRecommendation.outerwear,
      ];
      baseRecommendation.tips = [
        "風除け必須！",
        "軽い服装",
        ...baseRecommendation.tips,
      ];
    }

    return baseRecommendation;
  };

  if (!isOpen || !recommendation) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* 헤더 */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              今日の服装おすすめ
            </h2>
            <p className="text-sm text-gray-600 mt-1">
              {temperature}°C, {weatherDescription}
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <XMarkIcon className="h-6 w-6" />
          </button>
        </div>

        {/* 추천 내용 */}
        <div className="p-6 space-y-6">
          {/* 상의 */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
              👕 トップス
            </h3>
            <div className="flex flex-wrap gap-2">
              {recommendation.top.map((item, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* 하의 */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
              👖 ボトムス
            </h3>
            <div className="flex flex-wrap gap-2">
              {recommendation.bottom.map((item, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-green-100 text-green-800 text-sm rounded-full"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* 아우터 */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
              🧥 アウター
            </h3>
            <div className="flex flex-wrap gap-2">
              {recommendation.outerwear.map((item, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-purple-100 text-purple-800 text-sm rounded-full"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* 신발 */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
              👟 靴
            </h3>
            <div className="flex flex-wrap gap-2">
              {recommendation.shoes.map((item, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-orange-100 text-orange-800 text-sm rounded-full"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* 액세서리 */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
              🎒 アクセサリー
            </h3>
            <div className="flex flex-wrap gap-2">
              {recommendation.accessories.map((item, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-pink-100 text-pink-800 text-sm rounded-full"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* 팁 */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
              💡 今日のコツ
            </h3>
            <div className="space-y-2">
              {recommendation.tips.map((tip, index) => (
                <div
                  key={index}
                  className="flex items-start space-x-2 p-3 bg-yellow-50 rounded-lg"
                >
                  <span className="text-yellow-500 mt-0.5">💡</span>
                  <span className="text-sm text-gray-700">{tip}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 푸터 */}
        <div className="p-6 border-t border-gray-200 bg-gray-50">
          <p className="text-sm text-gray-600 text-center">
            天気に合ったスタイルで素敵な一日を過ごしてください！ ✨
          </p>
        </div>
      </div>
    </div>
  );
}
