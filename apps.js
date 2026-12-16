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
  "saved": "2026-12-16T08:18:12.200Z",
  "groups": ["施工","計画","積載"],
  "categories": [
    {"id":"cad","name":"図面・CAD","color":"#0068B7"},
    {"id":"site","name":"現場・写真","color":"#FFD100"},
    {"id":"view3d","name":"3D・ビューア","color":"#00A651"},
    {"id":"work","name":"業務・フォーム","color":"#E60012"},
    {"id":"doc","name":"資料・マニュアル","color":"#E4007F"}
  ],
  "apps": [
    {"id":"SANEI_現場NOTE","name":"SANEI_現場NOTE","file":"https://takagid-creator.github.io/photo_pin_09/photo_pin_09.html","group":"施工","cat":"cad","icon":"generic","img":"https://takagid-creator.github.io/photo_pin_09/icon-512.png","proto":"web+photopin","status":"運用中","platform":["PC"],"added":"2026-12-16"},
    {"id":"施工グループ 売上・労務管理APP","name":"施工グループ 売上・労務管理APP","file":"https://takagid-creator.github.io/sekou-uriage-roumu/","group":"施工","cat":"cad","icon":"generic","img":"https://takagid-creator.github.io/sekou-uriage-roumu/icon-512.png","proto":"web+sekouuriageroumu","status":"運用中","platform":["PC"],"desc":"施工グループ44期の売上・労務をまとめて管理するアプリ","added":"2026-12-16"},
    {"id":"個人用工程請求管理","name":"個人用工程請求管理","file":"https://takagid-creator.github.io/kozinnkanri/","group":"施工","cat":"cad","icon":"generic","img":"https://takagid-creator.github.io/kozinnkanri/icon-512.png","proto":"web+kozinnkanri","status":"運用中","platform":["PC"],"desc":"見積・工程・請求を個人で管理するアプリ","added":"2026-12-16"},
    {"id":"全体用工程・請求台帳","name":"全体用工程・請求台帳","file":"https://takagid-creator.github.io/zentaikanri/","group":"施工","cat":"cad","icon":"generic","img":"https://takagid-creator.github.io/zentaikanri/icon-512.png","proto":"web+zentaikanri","status":"運用中","platform":["PC"],"desc":"全員の案件の見積・工程・請求を閲覧する台帳アプリ（閲覧専用）","added":"2026-12-16"},
    {"id":"基礎図 作図ツール","name":"基礎図 作図ツール","file":"https://takagid-creator.github.io/kiso-tool/","group":"施工","cat":"cad","icon":"generic","img":"https://takagid-creator.github.io/kiso-tool/icon-512.png","proto":"web+kisotool","status":"運用中","platform":["PC"],"desc":"RC機械基礎図を作図し、IJCAD用のAutoLISPを出力するツール","added":"2026-12-16"},
    {"id":"基礎ボルト据付図 作図ツール","name":"基礎ボルト据付図 作図ツール","file":"https://takagid-creator.github.io/kbolt/","group":"施工","cat":"cad","icon":"generic","img":"https://takagid-creator.github.io/kbolt/icon-512.png","proto":"web+kbolt","status":"運用中","platform":["PC"],"desc":"機械基礎ボルトの据付図を描く AutoLISP を作るツール","added":"2026-12-16"}
  ]
};
