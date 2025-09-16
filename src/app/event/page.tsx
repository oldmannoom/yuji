"use client";

import { useState, useEffect } from "react";
import Header from "../components/Header";

interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  category: string;
  maxParticipants: number | null;
  price: number;
  contactEmail: string;
  contactPhone: string | null;
  createdAt: string;
}

export default function EventPage() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const response = await fetch("/api/events");
      if (response.ok) {
        const data = await response.json();
        setEvents(data.events || []);
      } else {
        console.error("API 응답 오류:", response.status);
      }
    } catch (error) {
      console.error("이벤트 가져오기 오류:", error);
    } finally {
      setLoading(false);
    }
  };

  const getCategoryColor = (category: string) => {
    const colors: { [key: string]: string } = {
      technology: "from-blue-500 to-cyan-500",
      business: "from-purple-500 to-violet-500",
      education: "from-green-500 to-emerald-500",
      entertainment: "from-pink-500 to-rose-500",
      sports: "from-orange-500 to-red-500",
      food: "from-yellow-500 to-orange-500",
      art: "from-indigo-500 to-purple-500",
      music: "from-teal-500 to-blue-500",
      other: "from-gray-500 to-slate-500",
    };
    return colors[category] || "from-gray-500 to-slate-500";
  };

  const getCategoryLabel = (category: string) => {
    const labels: { [key: string]: string } = {
      technology: "テクノロジー",
      business: "ビジネス",
      education: "教育",
      entertainment: "エンターテイメント",
      sports: "スポーツ",
      food: "フード",
      art: "アート",
      music: "音楽",
      other: "その他",
    };
    return labels[category] || "その他";
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("ja-JP", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="w-full">
        {/* 히어로 섹션 */}
        <div className="relative w-full h-[60vh] min-h-[400px] overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-800">
            <div className="absolute inset-0 bg-black bg-opacity-30"></div>
          </div>

          <div className="relative z-10 h-full flex items-center justify-center">
            <div className="text-center text-white px-4">
              <h1
                className="text-4xl md:text-6xl font-black mb-6 drop-shadow-lg tracking-wider"
                style={{
                  fontFamily: "Inter, system-ui, -apple-system, sans-serif",
                  letterSpacing: "0.1em",
                }}
              >
                EVENT
              </h1>
              <p className="text-xl md:text-2xl opacity-90 drop-shadow-md">
                特別なイベントをお楽しみください
              </p>
            </div>
          </div>
        </div>

        {/* 이벤트 개최 & 참여 섹션 */}
        <div className="py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                イベントサービス
              </h2>
              <p className="text-lg text-gray-600">
                イベントの開催と参加を簡単に
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* 이벤트 개최 */}
              <div className="bg-white rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-shadow">
                <div className="text-center mb-8">
                  <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-3xl">🎪</span>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    イベント開催
                  </h3>
                  <p className="text-gray-600">
                    あなたのイベントを簡単に開催できます
                  </p>
                </div>

                <div className="space-y-4 mb-8">
                  <div className="flex items-center space-x-3">
                    <span className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-bold">
                      ✓
                    </span>
                    <span className="text-gray-700">イベント情報の登録</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-bold">
                      ✓
                    </span>
                    <span className="text-gray-700">参加者募集・管理</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-bold">
                      ✓
                    </span>
                    <span className="text-gray-700">チケット販売</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-bold">
                      ✓
                    </span>
                    <span className="text-gray-700">イベント運営サポート</span>
                  </div>
                </div>

                <a
                  href="/event/create"
                  className="block w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-4 rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-300 font-medium text-lg text-center"
                >
                  イベントを開催する
                </a>
              </div>

              {/* 이벤트 참여 */}
              <div className="bg-white rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-shadow">
                <div className="text-center mb-8">
                  <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-teal-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-3xl">🎫</span>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    イベント参加
                  </h3>
                  <p className="text-gray-600">
                    興味深いイベントを見つけて参加しましょう
                  </p>
                </div>

                <div className="space-y-4 mb-8">
                  <div className="flex items-center space-x-3">
                    <span className="w-6 h-6 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-sm font-bold">
                      ✓
                    </span>
                    <span className="text-gray-700">イベント検索・発見</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="w-6 h-6 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-sm font-bold">
                      ✓
                    </span>
                    <span className="text-gray-700">簡単な参加申し込み</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="w-6 h-6 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-sm font-bold">
                      ✓
                    </span>
                    <span className="text-gray-700">チケット購入</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="w-6 h-6 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-sm font-bold">
                      ✓
                    </span>
                    <span className="text-gray-700">参加履歴管理</span>
                  </div>
                </div>

                <button className="w-full bg-gradient-to-r from-green-500 to-teal-600 text-white py-4 rounded-lg hover:from-green-600 hover:to-teal-700 transition-all duration-300 font-medium text-lg">
                  イベントに参加する
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 실제 이벤트 목록 섹션 */}
        <div className="py-16 bg-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                開催中のイベント
              </h2>
              <p className="text-lg text-gray-600">
                現在開催されているイベント一覧
              </p>
            </div>

            {loading ? (
              <div className="text-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
                <p className="mt-4 text-gray-600">イベントを読み込み中...</p>
              </div>
            ) : events.length === 0 ? (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">🎪</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  まだイベントがありません
                </h3>
                <p className="text-gray-600">
                  最初のイベントを作成してみましょう！
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {events.map(event => (
                  <div
                    key={event.id}
                    className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
                  >
                    <div
                      className={`h-48 bg-gradient-to-r ${getCategoryColor(event.category)}`}
                    ></div>
                    <div className="p-6">
                      <div className="flex items-center mb-2">
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            event.category === "technology"
                              ? "bg-blue-100 text-blue-800"
                              : event.category === "business"
                                ? "bg-purple-100 text-purple-800"
                                : event.category === "education"
                                  ? "bg-green-100 text-green-800"
                                  : event.category === "entertainment"
                                    ? "bg-pink-100 text-pink-800"
                                    : event.category === "sports"
                                      ? "bg-orange-100 text-orange-800"
                                      : event.category === "food"
                                        ? "bg-yellow-100 text-yellow-800"
                                        : event.category === "art"
                                          ? "bg-indigo-100 text-indigo-800"
                                          : event.category === "music"
                                            ? "bg-teal-100 text-teal-800"
                                            : "bg-gray-100 text-gray-800"
                          }`}
                        >
                          {getCategoryLabel(event.category)}
                        </span>
                        <span className="ml-2 text-sm text-gray-500">
                          {formatDate(event.date)}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">
                        {event.title}
                      </h3>
                      <p className="text-gray-600 mb-4 line-clamp-3">
                        {event.description}
                      </p>
                      <div className="space-y-2 mb-4">
                        <div className="flex items-center text-sm text-gray-500">
                          <span className="mr-2">🕐</span>
                          <span>{event.time}</span>
                        </div>
                        <div className="flex items-center text-sm text-gray-500">
                          <span className="mr-2">📍</span>
                          <span>{event.location}</span>
                        </div>
                        {event.maxParticipants && (
                          <div className="flex items-center text-sm text-gray-500">
                            <span className="mr-2">👥</span>
                            <span>最大 {event.maxParticipants}名</span>
                          </div>
                        )}
                        <div className="flex items-center text-sm text-gray-500">
                          <span className="mr-2">💰</span>
                          <span>
                            {event.price === 0
                              ? "無料"
                              : `¥${event.price.toLocaleString()}`}
                          </span>
                        </div>
                      </div>
                      <button className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition-colors">
                        詳細を見る
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
