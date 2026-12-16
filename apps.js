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
  "saved": "",
  "groups": ["施工","計画","積載"],
  "categories": [
    {"id":"cad","name":"図面・CAD","color":"#0068B7"},
    {"id":"site","name":"現場・写真","color":"#FFD100"},
    {"id":"view3d","name":"3D・ビューア","color":"#00A651"},
    {"id":"work","name":"業務・フォーム","color":"#E60012"},
    {"id":"doc","name":"資料・マニュアル","color":"#E4007F"}
  ],
  "apps": [
    {"id":"SANEI_現場NOTE","name":"SANEI_現場NOTE","file":"https://takagid-creator.github.io/photo_pin_09/photo_pin_09.html","group":"施工","cat":"site","icon":"fieldnote","status":"運用中","platform":["PC","iPad"],"desc":"PDF配管図に、写真の撮影位置と向きをピン留め。写真にも書き込めて、完全オフラインで動きます。","tags":["フォトピン","photo_pin","iPad"]},
    {"id":"手書き判定 振り分け","name":"手書き判定 振り分け","file":"./handwriting_sorter_01.html","group":"施工","cat":"site","icon":"sorter","status":"開発中","platform":["PC"],"desc":"iPadで書き込んだ現場写真を、手書きあり／なしでフォルダに振り分けます。","tags":["写真","handwriting"]},
    {"id":"360度写真ビューア","name":"360度写真ビューア","file":"./viewer360_01.html","group":"施工","cat":"site","icon":"pano","status":"開発中","platform":["PC"],"desc":"現場で撮った360度写真をPCで見回せます。","tags":["viewer360","パノラマ"]},
    {"id":"PDF trace LISP","name":"PDF trace LISP","file":"./pdf_trace_lisp_01.html","group":"施工","cat":"cad","icon":"trace","status":"開発中","platform":["PC"],"desc":"PDF図面を自動トレースして手で修正し、IJCAD用のトレースLISPを書き出します。寸法測定・定規つき。","tags":["トレース","LISP","IJCAD"]},
    {"id":"PDF寸法測定","name":"PDF寸法測定","file":"./zumen_measure_01.html","group":"施工","cat":"cad","icon":"measure","status":"運用中","platform":["PC"],"desc":"2点と実寸で縮尺を合わせ、図面上の線の長さや間隔を測ります。","tags":["zumen_measure","縮尺"]},
    {"id":"PDF checker","name":"PDF checker","file":"./pdf-diff-tool.html","group":"施工","cat":"cad","icon":"diff","status":"開発中","platform":["PC"],"desc":"2つのPDFを比べて違いを表示。図面モードと文書モードを切り替えられます。","tags":["比較","差分"]},
    {"id":"AutoLISPライブラリ","name":"AutoLISPライブラリ","file":"./autolisp_library.html","group":"施工","cat":"cad","icon":"library","status":"運用中","platform":["PC"],"desc":"社内のAutoLISPを探して、そのまま使えます。","tags":["LISP","LSP","IJCAD"]},
    {"id":"RC機械基礎ツール","name":"RC機械基礎ツール","file":"./kiso_tool.html","group":"施工","cat":"cad","icon":"foundation","status":"開発中","platform":["PC"],"desc":"寸法を入れるとRC機械基礎の作図LISPをつくります。正八角形の基礎にも対応。","tags":["基礎","kiso"]},
    {"id":"配管サポート製作図","name":"配管サポート製作図","file":"./support_tool_01.html","group":"施工","cat":"cad","icon":"support","status":"開発中","platform":["PC"],"desc":"門型サポートなどの製作図を、形状を選んで作図します。","tags":["サポート","架台","門型"]},
    {"id":"燃料電池棟 鳥瞰図","name":"燃料電池棟 鳥瞰図","file":"./fuelcell_birdseye_01.html","group":"施工","cat":"view3d","icon":"birdseye","status":"開発中","platform":["PC"],"desc":"配置配管図から起こした3Dの鳥瞰図を、回して確認できます。","tags":["3D","鳥瞰"]},
    {"id":"点群ビューア","name":"点群ビューア","file":"./matterport_viewer_01.html","group":"施工","cat":"view3d","icon":"cloud","status":"開発中","platform":["PC"],"desc":"客先提供のMatterport点群をブラウザで3D表示します。","tags":["Matterport","マーターポート","3D"]},
    {"id":"3DCAD取説ビルダー","name":"3DCAD取説ビルダー","file":"./manual_builder_01.html","group":"施工","cat":"doc","icon":"manual","status":"開発中","platform":["PC"],"desc":"AutoCAD Plant 3D系の社内取説をつくるためのツールです。","tags":["取説","マニュアル","Plant 3D"]},
    {"id":"提出前チェックリスト","name":"提出前チェックリスト","file":"./checklist.html","group":"施工","cat":"work","icon":"checklist","status":"運用中","platform":["PC"],"desc":"図面・書類を提出する前に、確認項目をひとつずつチェックします。","tags":["チェック","提出"]},
    {"id":"AI・DX意見フォーム","name":"AI・DX意見フォーム","file":"./ai_dx_form.html","group":"全体","cat":"work","icon":"idea","status":"運用中","platform":["PC"],"desc":"自動化ツールの依頼やNotebookLM・AutoLISPへの要望を、AI/DX推進委員会へ送れます。","tags":["意見","要望","NotebookLM"]},
    {"id":"AI・DX定例会","name":"AI・DX定例会","file":"https://takagid-creator.github.io/aidx-teireikai/","group":"全体","cat":"work","icon":"calendar","img":"https://takagid-creator.github.io/aidx-teireikai/icon-192.png","proto":"web+aidxteireikai","status":"運用中","platform":["PC","iPad"],"desc":"AI・DX推進委員会の定例会の日程調整・議事録・資料・AI業務時間をまとめて管理します。","tags":["定例会","AI・DX","日程調整","議事録","GitHub"]},
    {"id":"個人用工程請求管理","name":"個人用工程請求管理","file":"https://takagid-creator.github.io/kozinnkanri/","group":"施工","cat":"work","icon":"chart","img":"https://takagid-creator.github.io/kozinnkanri/icon-192.png","proto":"web+kozinnkanri","status":"運用中","platform":["PC"],"desc":"見積・工程・請求を、自分の担当案件ごとに管理する台帳です。","tags":["工程","請求","見積","GitHub"]}
  ]
};
