// ============================================================
//  SANEI App Hub ― アプリ一覧
//  HUBの管理モードから保存すると、このファイルは自動で書き換わります。
//  手で直すときは、カンマ・括弧の付け忘れに注意してください。
//  icon … 線画アイコン名（fieldnote sorter pano trace measure diff library foundation support
//         birdseye cloud manual checklist idea valve pipe pump tank calc chart calendar
//         people camera folder generic）
//  img  … 画像アイコンのURL（あれば icon より優先）
//  added / updated … 日付を入れると NEW（14日間）／更新（7日間）の目印が付きます
// ============================================================
window.HUB_APPS = {
  "updated": "2026-12-16",
  "saved": "2026-12-16T07:59:10.837Z",
  "groups": ["施工","計画","積載"],
  "categories": [
    {"id":"cad","name":"図面・CAD","color":"#0068B7"},
    {"id":"site","name":"現場・写真","color":"#FFD100"},
    {"id":"view3d","name":"3D・ビューア","color":"#00A651"},
    {"id":"work","name":"業務・フォーム","color":"#E60012"},
    {"id":"doc","name":"資料・マニュアル","color":"#E4007F"}
  ],
  "apps": [
    {"id":"SANEI_現場NOTE","name":"SANEI_現場NOTE","file":"https://takagid-creator.github.io/photo_pin_09/photo_pin_09.html","group":"施工","cat":"cad","icon":"generic","img":"https://takagid-creator.github.io/photo_pin_09/icon-512.png","proto":"web+photopin","status":"運用中","platform":["PC"],"added":"2026-12-16"}
  ]
};
