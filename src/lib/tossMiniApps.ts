import type { Product } from "@/sanity/lib/types";

export function isMiniApp(product: Product) {
  return product.name === "whentogo" || product.name === "calllist";
}

function miniApp(name: string, ko: string, en: string, description: string, english: string, sortOrder: number): Product {
  return {
    _id: "catalogue-" + name, name, displayName: ko, displayNameI18n: { ko, en },
    description, descriptionI18n: { ko: description, en: english },
    status: "published", sortOrder,
    localImage: "/apps-art/" + name + "/logu.png",
    platforms: [{ _key: "toss", platform: "toss", status: "planned" }],
    videos: [{
      _key: name + "-guide", titleI18n: { ko: "사용 가이드", en: "Guide (Korean)" },
      url: "/apps-art/" + name + "/guide.mp4", aspect: "landscape", duration: "0:30",
    }],
  };
}

export const tossMiniApps = [
  miniApp("whentogo", "언제나가", "When to Go", "약속 시각에서 거꾸로 계산해 준비할 때와 나갈 때를 알려줘요.", "Work back from your appointment to see when to get ready and leave.", 6),
  miniApp("calllist", "콜리스트", "Call List", "전화할 곳을 모아 한 곳씩 걸고 통화 결과를 남겨요.", "Make a list, call each number and record the results.", 7),
];
