"use client";

import { useState } from "react";
import { Eye, Maximize2, X } from "lucide-react";

export default function VRTourSection() {
  const [isFullscreen, setIsFullscreen] = useState(false);

  return (
    <>
      <section className="relative py-20 bg-gradient-to-b from-black via-gray-950 to-black overflow-hidden">
        {/* 배경 장식 */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-yellow-500/5 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* 섹션 헤더 */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-yellow-500/10 border border-yellow-500/20 backdrop-blur-sm mb-6">
              <Eye className="w-4 h-4 text-yellow-400" />
              <span className="text-yellow-300 text-sm font-medium">360° VR 투어</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
              사무실을{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-200">
                직접 둘러보세요
              </span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              마우스로 드래그하여 360도 파노라마 뷰를 체험해보세요.
              <br className="hidden sm:block" />
              방문 전 사무실 환경을 미리 확인하실 수 있습니다.
            </p>
          </div>

          {/* VR 뷰어 */}
          <div className="relative group">
            {/* 글로우 효과 */}
            <div className="absolute -inset-1 bg-gradient-to-r from-yellow-500/20 via-yellow-400/10 to-yellow-500/20 rounded-3xl blur-xl opacity-60 group-hover:opacity-100 transition-opacity duration-500" />

            <div className="relative rounded-2xl overflow-hidden border border-yellow-500/20 bg-black shadow-2xl shadow-yellow-500/5">
              {/* 상단 바 */}
              <div className="flex items-center justify-between px-5 py-3 bg-gradient-to-r from-gray-900 to-gray-950 border-b border-yellow-500/10">
                <div className="flex items-center gap-3">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                  </div>
                  <span className="text-gray-400 text-sm font-medium">병점역광장부동산 VR 투어</span>
                </div>
                <button
                  onClick={() => setIsFullscreen(true)}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-yellow-500/10 border border-yellow-500/20 text-yellow-300 text-sm hover:bg-yellow-500/20 transition-colors"
                >
                  <Maximize2 className="w-4 h-4" />
                  <span className="hidden sm:inline">전체화면</span>
                </button>
              </div>

              {/* iframe */}
              <iframe
                src="/vr-tour/bu.html"
                className="w-full border-0"
                style={{ height: "70vh", minHeight: "500px" }}
                allow="fullscreen; gyroscope; accelerometer"
                title="병점역광장부동산 VR 투어"
              />
            </div>
          </div>

          {/* 하단 안내 */}
          <div className="flex flex-wrap items-center justify-center gap-6 mt-8 text-gray-500 text-sm">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-yellow-500/60 rounded-full" />
              마우스 드래그: 시점 이동
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-yellow-500/60 rounded-full" />
              스크롤: 확대/축소
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-yellow-500/60 rounded-full" />
              모바일: 터치 & 기울기 지원
            </div>
          </div>
        </div>
      </section>

      {/* 전체화면 모달 */}
      {isFullscreen && (
        <div className="fixed inset-0 z-[9999] bg-black">
          <button
            onClick={() => setIsFullscreen(false)}
            className="absolute top-4 right-4 z-[10000] p-3 rounded-full bg-black/60 border border-white/20 text-white hover:bg-black/80 transition-colors backdrop-blur-sm"
          >
            <X className="w-6 h-6" />
          </button>
          <iframe
            src="/vr-tour/bu.html"
            className="w-full h-full border-0"
            allow="fullscreen; gyroscope; accelerometer"
            title="병점역광장부동산 VR 투어 전체화면"
          />
        </div>
      )}
    </>
  );
}
