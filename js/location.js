(function () {
  const container = document.getElementById("daumRoughmapContainer1788483977955");
  if (!container) return;
  if (window.daum && window.daum.roughmap && typeof window.daum.roughmap.Lander === "function") {
    try {
      new window.daum.roughmap.Lander({ timestamp: "1788483977955", key: "2ibzo7ztns3o" }).render();
      return;
    } catch (error) {
      console.warn("Map could not be loaded.", error);
    }
  }
  const link = document.createElement("a");
  link.href =
    "https://map.kakao.com/link/search/" +
    encodeURIComponent("부산 부산진구 백양대로 227 한국신발관");
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.textContent = "카카오맵에서 위치 보기";
  container.appendChild(link);
})();
