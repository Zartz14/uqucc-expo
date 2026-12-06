/* ───────────────────────────────────────────────────────────────
   بيانات المعرض: الملف الوحيد اللي تعدّله.

   لكل مشروع تحت المعسكر الفرعي اللي ينتمي له:
     name   اسم المشروع                                   (لازم)
     team   اسم الفريق                                    (لازم)
     link   رابط المشروع. رمز QR في البطاقة يفتحه مباشرة   (اتركه '' لو ما جهز)
     desc   وصف في سطر واحد، يظهر تحت الاسم في البطاقة     (اختياري)
     winner ترتيب الفائز: 1 أو 2 أو 3 (اتركه فاضي لو المشروع مو فائز). الفائزون يظهرون في الممر
     img    صورة معاينة من مجلد img/ مثل 'img/nabd.png'    (اختياري، تحل مكان مفتاح الكيبورد في الملصق)

   انسخ هذا القالب وعبّه تحت المعسكر الفرعي المناسب:
     { name: '', team: '', link: '', desc: '' },

   الرقم والملصق والألوان ورمز QR تتسوى لحالها. الملصق فيه مفتاح المعسكر الفرعي من لوحة الهوية،
   فـ icon لازم يكون واحد من: activity, sparkles, cursor, chart, briefcase, crosshair, key
   الأسماء الحالية تجريبية: امسحها وحط مشاريعكم. أسماء المعسكرات من لوحة الهوية.
   لما تخلص: غيّر sample إلى false عشان تختفي شارة «بيانات تجريبية».

   siteUrl  رابط الموقع بعد النشر. اتركه '' وراح يستخدم رابط الصفحة نفسها لو كانت على الإنترنت.
            (على جهازك المحلي localhost ما يظهر الرمز عشان ما يوجّه الزوار لعنوان ما يفتح عندهم.)
   partner  شعار نادي طويق: logo للخلفيات الداكنة (أبيض)، وlogoLight للخلفيات الفاتحة (بنفسجي). الملفات من هوية Cyber Week
   ─────────────────────────────────────────────────────────────── */
window.EXPO_DATA = {
  "siteUrl": "https://ctrlaltcyberweek.online/",
  "sample": false,
  "event": "الحفل الختامي للمعسكرات",
  "partner": {
    "name": "نادي طويق",
    "logo": "",
    "logoLight": ""
  },
  "camps": [
    {
      "id": "ctrla",
      "name": "معسكرات Ctrl + A",
      "short": "Ctrl + A",
      "theme": "cc",
      "glyph": "",
      "subs": [
        {
          "name": "مراقبة الأنظمة وتحليل الأحداث",
          "icon": "activity",
          "glyph": "",
          "projects": [
            {
              "name": "Abdulrazaq Musleh Alharbi",
              "team": "Abdulrazaq Musleh Alharbi",
              "link": "",
              "desc": "",
              "winner": 1,
              "kind": "solo"
            },
            {
              "name": "غيداء سالم الزهراني",
              "team": "غيداء سالم الزهراني",
              "link": "",
              "desc": "",
              "winner": 2,
              "kind": "solo"
            },
            {
              "name": "جنى محمد القرني",
              "team": "جنى محمد القرني",
              "link": "",
              "desc": "",
              "winner": 3,
              "kind": "solo"
            }
          ]
        },
        {
          "name": "صناعة الذكاء",
          "icon": "sparkles",
          "glyph": "",
          "projects": [
            {
              "name": "MAYAR RAWAS",
              "team": "MAYAR RAWAS",
              "link": "https://colab.research.google.com/drive/13ejcXeUDhVHkYH5MF_KhlSj0q5YYWEM0?usp=sharing",
              "desc": "",
              "winner": 0,
              "kind": "solo"
            },
            {
              "name": "روى ياسر البتيان",
              "team": "روى ياسر البتيان",
              "link": "https://colab.research.google.com/drive/1_IpsBzxP_G18l008n8vd47v75c7upQnj",
              "desc": "",
              "winner": 0,
              "kind": "solo"
            },
            {
              "name": "رنا العوفي",
              "team": "رنا العوفي",
              "link": "https://colab.research.google.com/drive/1PFIYg2c_NadtfiFRGMVDXkeFIHKrjqKS?usp=sharing",
              "desc": "",
              "winner": 1,
              "kind": "solo"
            },
            {
              "name": "hala Alharthi",
              "team": "hala Alharthi",
              "link": "https://colab.research.google.com/drive/1ZbarxE_D5pb-OfHxoR8W2qrNWkv8HvJJ?usp=sharing",
              "desc": "",
              "winner": 0,
              "kind": "solo"
            },
            {
              "name": "ليان مازن مكاوي",
              "team": "ليان مازن مكاوي",
              "link": "https://colab.research.google.com/drive/1hVpUc1Uvu7KER2X0OZovoC5veIiOzw9O?usp=sharing",
              "desc": "",
              "winner": 3,
              "kind": "solo"
            },
            {
              "name": "Renad Ahmed",
              "team": "Renad Ahmed",
              "link": "https://colab.research.google.com/drive/1EwfR1uNYO-OA2NF8rymbsya-OqOURv7y?usp=sharing",
              "desc": "",
              "winner": 0,
              "kind": "solo"
            },
            {
              "name": "احمد المالكي",
              "team": "احمد المالكي",
              "link": "https://colab.research.google.com/drive/1s0MX6jVsfIW59-OWIDLW9ox_gKjht5jO?usp=sharing",
              "desc": "",
              "winner": 0,
              "kind": "solo"
            },
            {
              "name": "Randa Makkawi",
              "team": "Randa Makkawi",
              "link": "https://colab.research.google.com/drive/1T7zlVIzYtSdwSKKczgsQ0kPTc-eahQ1V",
              "desc": "",
              "winner": 0,
              "kind": "solo"
            },
            {
              "name": "انوار مستور عواض الحارثي",
              "team": "انوار مستور عواض الحارثي",
              "link": "https://colab.research.google.com/drive/13QhumyQAWLz8-uyduY0Ja-Pq8dDlfuiI?usp=sharing",
              "desc": "",
              "winner": 0,
              "kind": "solo"
            },
            {
              "name": "رغد علي المسعودي",
              "team": "رغد علي المسعودي",
              "link": "https://colab.research.google.com/drive/1rh_56L5PPwxAbT-SiUZuNwDzKWZHrKm6?usp=sharing",
              "desc": "",
              "winner": 2,
              "kind": "solo"
            },
            {
              "name": "Hattansulami",
              "team": "Hattansulami",
              "link": "https://colab.research.google.com/drive/1zUXI-dICWY6x1eSLSudHDwE3hV_vEcFX?usp=sharing",
              "desc": "",
              "winner": 0,
              "kind": "solo"
            },
            {
              "name": "Fahad Lafi Almajnoni",
              "team": "Fahad Lafi Almajnoni",
              "link": "https://colab.research.google.com/drive/1WfxMaXavJNNbSt0mVpczoDKabCPRQOtT?usp=sharing",
              "desc": "",
              "winner": 0,
              "kind": "solo"
            },
            {
              "name": "Raghad Alsuwayhi",
              "team": "Raghad Alsuwayhi",
              "link": "https://colab.research.google.com/drive/1V2mk0pRnI29Y0wya-5BPRqaYwa1i-pmT?usp=sharing",
              "desc": "",
              "winner": 0,
              "kind": "solo"
            },
            {
              "name": "لبنى",
              "team": "لبنى",
              "link": "https://colab.research.google.com/drive/1U6bExX3xAdTAQxF4pXdm55Erz2aWRevl?usp=sharing",
              "desc": "",
              "winner": 0,
              "kind": "solo"
            },
            {
              "name": "سارة خالد الزهراني",
              "team": "سارة خالد الزهراني",
              "link": "https://colab.research.google.com/drive/1LsNo7BafvjXIfBmVBoSPQTHzHD5Dj2OK?usp=sharing",
              "desc": "",
              "winner": 0,
              "kind": "solo"
            },
            {
              "name": "layan",
              "team": "layan",
              "link": "https://colab.research.google.com/drive/1r9Dykx_PMp-mmvAFI8AHsSPexBskndXR?usp=sharing",
              "desc": "",
              "winner": 0,
              "kind": "solo"
            },
            {
              "name": "عبدالله شنيف السلمي",
              "team": "عبدالله شنيف السلمي",
              "link": "https://colab.research.google.com/drive/1UNM9w-NpiEUNXWloMJG0RXSvs8WFIU9W",
              "desc": "",
              "winner": 0,
              "kind": "solo"
            }
          ]
        },
        {
          "name": "تصميم واجهات المستخدم",
          "icon": "cursor",
          "glyph": "",
          "projects": [
            {
              "name": "Raghad",
              "team": "Raghad",
              "link": "https://www.figma.com/design/iv77F90A90sqOTFzK13EsA/Raghad-Alrabie?node-id=81-42&t=fFFMTDCDab6ytybE-1",
              "desc": "",
              "winner": 0,
              "kind": "solo"
            },
            {
              "name": "غرسة",
              "team": "Ritaj shami",
              "link": "https://www.figma.com/design/xXTQLu0Z5NLtWoNlXqQQwX/Ritaj-shami-Gharsa?node-id=5-31&t=CSKynXgls5g8o66o-1",
              "desc": "",
              "winner": 0,
              "kind": "solo"
            },
            {
              "name": "سهيل",
              "team": "أحمد",
              "link": "https://www.figma.com/design/HrKmvxmUhq5bCY9Xs6jHgu/Ahmed-Basharaf-%C2%B7-%D8%B3%D9%87%D9%8A%D9%84?node-id=22-116&t=CwJL2HfzF6lfGQKM-1",
              "desc": "",
              "winner": 3,
              "kind": "solo"
            },
            {
              "name": "Doaa Sarhan",
              "team": "Doaa Sarhan",
              "link": "https://www.figma.com/design/ZgurFxAG6ZuBXhOUTn4uz1/Untitled?node-id=20-41&t=cO4TuLcim1uCAmeK-1",
              "desc": "",
              "winner": 1,
              "kind": "solo"
            },
            {
              "name": "مها نور الحق",
              "team": "مها نور الحق",
              "link": "https://www.figma.com/design/wmEbwMcY8LQdRIT954b0qb/%D9%85%D9%87%D8%A7-%D9%86%D9%88%D8%B1-%D8%A7%D9%84%D8%AD%D9%82---CST?node-id=1-3&p=f&t=2z3boxwrZpomJbGr-0",
              "desc": "",
              "winner": 0,
              "kind": "solo"
            },
            {
              "name": "درب | DRB",
              "team": "Remas Almalki",
              "link": "https://www.figma.com/file/DkXL521AchVsgVQSNJdPOT?type=design",
              "desc": "",
              "winner": 0,
              "kind": "solo"
            },
            {
              "name": "دِيرة | DEERAH",
              "team": "اريام فارس الحارثي",
              "link": "https://www.figma.com/file/9BnILC6TlIaZKhEYrRQufC?node-id=1:60&locale=en&type=design",
              "desc": "",
              "winner": 0,
              "kind": "solo"
            },
            {
              "name": "AL-WAFA",
              "team": "ريهام فيض الله خان",
              "link": "https://www.figma.com/design/pizy74GNzh1HKbHqF1Oyjz/AL-WAFA-UI-UX-Design?node-id=1-4&t=q6pFXeOIqXx7M4PJ-1",
              "desc": "",
              "winner": 0,
              "kind": "solo"
            },
            {
              "name": "تركيب | Tarkeeb",
              "team": "Abdulaziz Al-Matrafi",
              "link": "https://www.figma.com/design/tWRUkZWkLKjZUwaZyHxpng/Untitled?node-id=21-124&t=W81P3XDu7KFDTY4K-1",
              "desc": "",
              "winner": 0,
              "kind": "solo"
            },
            {
              "name": "رونق",
              "team": "ريناد الزهراني",
              "link": "https://www.figma.com/design/vKJzCvNy4LCk4XOTVz8Tir/%D8%B1%D9%8A%D9%86%D8%A7%D8%AF-%D8%B1%D9%88%D9%86%D9%82?node-id=11-651&t=4nHtIH8YwKlQb8sz-1",
              "desc": "",
              "winner": 0,
              "kind": "solo"
            },
            {
              "name": "وردة",
              "team": "أحمد كالوفا",
              "link": "https://www.figma.com/design/NuNnuZnAQ7HoWJcXCMf0HI/Ahmad-Kaloopa?node-id=283-4062&sublayer-id=I283-4062%3B370-914&t=iebceSf7JhPJ2uNG-1",
              "desc": "",
              "winner": 0,
              "kind": "solo"
            },
            {
              "name": "Khulood",
              "team": "Khulood",
              "link": "https://www.figma.com/design/mlxPzzWcDD3Ojv2BTy72d9/Khulood-Alkhuzaee?node-id=3-2&t=atoXaOzAJGfq5ZJz-1",
              "desc": "",
              "winner": 0,
              "kind": "solo"
            },
            {
              "name": "TABAYYUN AI",
              "team": "فاطمة أحمد العبادي",
              "link": "https://www.figma.com/design/aeNwPK0cyDjDbzooCcIHRM/Fatim-TABAYYUN-AI?node-id=0-1&t=uqkuAXOJlGnyihoH-1",
              "desc": "",
              "winner": 0,
              "kind": "solo"
            },
            {
              "name": "مرجان",
              "team": "لمار غازي الصبحي",
              "link": "https://www.figma.com/design/2r0evlQH5jAjvPhxqfbK3d/%D9%85%D8%B1%D8%AC%D8%A7%D9%86---%D9%84%D9%85%D8%A7%D8%B1-%D8%A7%D9%84%D8%B5%D8%A8%D8%AD%D9%8A?node-id=181-371&t=a80YNzEVOrMTE87G-1",
              "desc": "",
              "winner": 0,
              "kind": "solo"
            },
            {
              "name": "داليا خ",
              "team": "داليا خ",
              "link": "https://www.figma.com/design/jF38tfCKZFyGuUdmY4zord/Dalia-Alkhuzaee?node-id=0-1&t=60SE5yLVWwvoGSeQ-1",
              "desc": "",
              "winner": 0,
              "kind": "solo"
            },
            {
              "name": "أثر | ATHAR",
              "team": "ميار",
              "link": "https://www.figma.com/design/BAkIUXTXhnZtZ4dtRslzkV/%D9%85%D9%8A%D8%A7%D8%B1-%D8%A7%D9%84%D9%85%D8%B7%D8%B1%D9%81%D9%8A--ATHAR?node-id=1-3&t=ugi01CuMOgrEyvwA-1",
              "desc": "",
              "winner": 0,
              "kind": "solo"
            },
            {
              "name": "غرسة",
              "team": "وعد المالكي",
              "link": "https://www.figma.com/design/o024cinvLnG3vv3fVH94uD/%D9%88%D8%B9%D8%AF-%D8%A7%D9%84%D9%85%D8%A7%D9%84%D9%83%D9%8A--%D8%BA%D8%B1%D8%B3%D8%A9?node-id=96-462&t=kL5ulsWByieZ7ROK-1",
              "desc": "",
              "winner": 0,
              "kind": "solo"
            },
            {
              "name": "لمار الشريف",
              "team": "لمار الشريف",
              "link": "https://www.figma.com/design/ir9FTTetD7NnJVrHxRbh2T/Lamar-Al-Sharif-1?node-id=17-22&t=fYcsz5ffiAC2D6Mh-1",
              "desc": "",
              "winner": 0,
              "kind": "solo"
            },
            {
              "name": "Inshirah",
              "team": "Inshirah",
              "link": "https://www.figma.com/design/JlgH3MI4X3fHQ6ocANZ8au/Inshirah?node-id=0-1&t=eGhw6hd5YzRBa9Gz-1",
              "desc": "",
              "winner": 0,
              "kind": "solo"
            },
            {
              "name": "أثر",
              "team": "جمانه هشام فلمبان",
              "link": "https://www.figma.com/design/h6xOBoEWgyi4LD9kEces8E/Jumanah-Felemban---%D8%A3%D8%AB%D8%B1?node-id=6-259&t=JgI7BmHSfq9uDz04-1",
              "desc": "",
              "winner": 0,
              "kind": "solo"
            },
            {
              "name": "Yuki",
              "team": "REHAB",
              "link": "https://www.figma.com/design/fGjBPLuihiTkWMMIKw9hwe/Rehab-Almasoudi-Yuki?node-id=1-2&t=6rpxTs0Na2TpU5sN-1",
              "desc": "",
              "winner": 0,
              "kind": "solo"
            },
            {
              "name": "رحّال | RAHHAL",
              "team": "ريتال ياسر محمد حجي",
              "link": "https://www.figma.com/design/teNcayNLQBoX2Nn2Y8E4Ml/Rital-Hijji?node-id=0-1&t=YmrYXYo3RhLBgWSx-1",
              "desc": "",
              "winner": 0,
              "kind": "solo"
            },
            {
              "name": "متحف الأزهار",
              "team": "حبيبه الاسطى",
              "link": "https://www.figma.com/design/shEGAnTQigZWC3ceOnpdwg/%D8%AD%D8%A8%D9%8A%D8%A8%D9%87-%D8%A7%D9%84%D8%A7%D8%B3%D8%B7%D9%89---%D8%AA%D8%B7%D8%A8%D9%8A%D9%82-%D9%85%D8%AA%D8%AD%D9%81-%D8%A7%D9%84%D8%A3%D8%B2%D9%87%D8%A7%D8%B1?node-id=17-2&t=XkO9PX5RtAjkm5qx-1",
              "desc": "",
              "winner": 0,
              "kind": "solo"
            },
            {
              "name": "fai",
              "team": "fai",
              "link": "https://www.figma.com/design/TtKad1qxEUahFdROHjCsVC/Untitled?node-id=15-40&t=HWyHZvd3EogBDMzA-1",
              "desc": "",
              "winner": 0,
              "kind": "solo"
            },
            {
              "name": "Yara Sukkar",
              "team": "Yara Sukkar",
              "link": "https://www.figma.com/design/0FXVUkEI04Qr95JXOaAtUY/Yara?node-id=0-1&t=hQHpzBTbN0rgxOZN-1",
              "desc": "",
              "winner": 0,
              "kind": "solo"
            },
            {
              "name": "رحلة",
              "team": "sawsan omar",
              "link": "https://www.figma.com/design/L7JHcDRnH0f5d66pVjiokH/%D8%B3%D9%88%D8%B3%D9%86-%D8%B9%D9%85%D8%B1-%D8%B1%D8%AD%D9%84%D8%A9?node-id=2-3&t=BZ1Ep5ef3GqOhcvs-1",
              "desc": "",
              "winner": 0,
              "kind": "solo"
            },
            {
              "name": "RIHAL",
              "team": "جنى الفهمي",
              "link": "https://www.figma.com/design/mplZxcwL46lnN5BhwcELvk/JANA-AL-FAHMI---RIHAL?node-id=1-4&t=hcnem3NG5peZ93xW-1",
              "desc": "",
              "winner": 0,
              "kind": "solo"
            },
            {
              "name": "مها",
              "team": "مها",
              "link": "https://www.figma.com/design/DFllh1fSJlZyySQY8k3OPl/%D9%85%D9%87%D8%A7?node-id=13-17&p=f&t=tSMfaIKZD9qymPDm-0",
              "desc": "",
              "winner": 0,
              "kind": "solo"
            },
            {
              "name": "Amani Khubrani",
              "team": "Amani Khubrani",
              "link": "https://www.figma.com/design/qWbwRZOJrN0wIrSUbfSwYD/Amani-Khbrani-day1?node-id=2081-994&t=Rae1uk7CPVLEgdhb-1",
              "desc": "",
              "winner": 0,
              "kind": "solo"
            },
            {
              "name": "خطوة",
              "team": "سديم",
              "link": "https://www.figma.com/design/oJGrW6T4KKobUGtaWS9jf6/%D8%AE%D8%B7%D9%88%D8%A9?node-id=19-2&t=YvtbnrTPoToo3G5Q-1",
              "desc": "",
              "winner": 0,
              "kind": "solo"
            },
            {
              "name": "Ufuq",
              "team": "ريماس الزهراني",
              "link": "https://www.figma.com/design/1DgVjgmCOfwlBoGKFDpgwe/Ufuq-Remas-Alzhrani?node-id=1-3&t=whBgSWDIN9HJU7r3-1",
              "desc": "",
              "winner": 0,
              "kind": "solo"
            },
            {
              "name": "رِحَاب",
              "team": "اسما محمد صادق كاشغرلي",
              "link": "https://www.figma.com/design/DX3xrJyQccW5CKUbkCxYpU/%D8%A7%D8%B3%D9%85%D8%A7-%D9%83%D8%A7%D8%B4%D8%BA%D8%B1%D9%84%D9%8A---%D8%B1%D9%8D%D8%AD%D9%8E%D8%A7%D8%A8?node-id=7-646&t=pu6VVB10QjIzT0yB-1",
              "desc": "",
              "winner": 2,
              "kind": "solo"
            },
            {
              "name": "وِجهة",
              "team": "Abdulrahman",
              "link": "https://www.figma.com/design/so8dWHvPaPxS0CtKpLRln6/%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D8%B1%D8%AD%D9%85%D9%86-%D9%81%D8%A4%D8%A7%D8%AF-%D9%85%D9%86%D9%8A%D9%81---%D9%88%D9%90%D8%AC%D9%87%D8%A9?node-id=6-2&t=UO7scvkk3qRKumGE-1",
              "desc": "",
              "winner": 0,
              "kind": "solo"
            },
            {
              "name": "ركن",
              "team": "Juri Albeshri",
              "link": "https://www.figma.com/design/ZuOOp18CjoZuMTrmS1tmNk/Juri-Albeshri-Std-1?node-id=12-3&t=oJHEEEoUUk3JoU6c-1",
              "desc": "",
              "winner": 0,
              "kind": "solo"
            },
            {
              "name": "SUPER ACTIV8",
              "team": "Lama Aljawi",
              "link": "https://www.figma.com/design/u28ybjrSzg0ruKid6s9FY3/LAMA-ALJAWI?node-id=1-2&t=40siafI6WfXv0FON-1",
              "desc": "",
              "winner": 0,
              "kind": "solo"
            },
            {
              "name": "وفرة",
              "team": "Lamar Alharbi",
              "link": "https://www.figma.com/design/wdfpi0aWVadOepb1RVMuQ2/%D9%88%D9%81%D8%B1%D8%A9-%C2%B7-Design-System?node-id=37-275&t=F08ZoBYpN71xhM2b-1",
              "desc": "",
              "winner": 0,
              "kind": "solo"
            },
            {
              "name": "دلّني",
              "team": "عبدالرحمن بن ضيف الله العميري",
              "link": "https://www.figma.com/design/byzW376XSKZ28xZUUlnlyM/%D8%B9%D8%A8%D8%AF%D8%A7%D9%84%D8%B1%D8%AD%D9%85%D9%86-%C2%B7-%D8%AF%D9%84%D9%91%D9%86%D9%8A?node-id=2-3&t=0jdxMC6oxz2Pv6zU-1",
              "desc": "",
              "winner": 0,
              "kind": "solo"
            },
            {
              "name": "عبدالله شنيف السلمي",
              "team": "عبدالله شنيف السلمي",
              "link": "https://www.figma.com/design/XmuurTsJfSjf7yRZt3S2M7/The-project?node-id=0-1&t=RR136EzGLTAD2lJm-1",
              "desc": "",
              "winner": 0,
              "kind": "solo"
            },
            {
              "name": "لين عائض القحطاني",
              "team": "لين عائض القحطاني",
              "link": "https://www.figma.com/design/QuxQgUf11Jb7Bb8nv7SgUG/Leen-Alqahtani--Copy-?node-id=3-2&t=H2d8EJ72ImQjBxy8-1",
              "desc": "",
              "winner": 0,
              "kind": "solo"
            },
            {
              "name": "Lama",
              "team": "Lama",
              "link": "https://www.figma.com/design/vUswNpHxPh4YpUGqGfQM7d/Untitled?node-id=35-376&t=0PnzPjgoczHecVNX-1",
              "desc": "",
              "winner": 0,
              "kind": "solo"
            },
            {
              "name": "مَسعى | MASAA",
              "team": "Rawdah Alzuwayhiri",
              "link": "https://www.figma.com/design/Pob44sWBcUzbC82QUMTgqr/%D8%B1%D9%88%D8%B6%D9%87---%D8%AA%D8%B7%D8%A8%D9%8A%D9%82-%D9%85%D9%8E%D8%B3%D8%B9%D9%89-MASAA?node-id=1-3&t=6t0oKeG6NEXZH8Rx-1",
              "desc": "",
              "winner": 0,
              "kind": "solo"
            },
            {
              "name": "مسك | Musk",
              "team": "Retaj Abdullah",
              "link": "https://www.figma.com/design/N29IFeTpn1poRL4sDhiQU1/Retaj-Retaj-Abdullah---Musk?node-id=1-2&t=zErhUXBAXWgVRfKm-1",
              "desc": "",
              "winner": 0,
              "kind": "solo"
            },
            {
              "name": "محمد عنقاوي",
              "team": "محمد عنقاوي",
              "link": "https://www.figma.com/design/41R2s8PX675J6rAR97ouEW/Mohammad_%D9%90Angawi_project?node-id=0-1&t=QnMiRty2cHq4Gyml-1",
              "desc": "",
              "winner": 0,
              "kind": "solo"
            },
            {
              "name": "LoReto",
              "team": "Lama Alshareef",
              "link": "https://www.figma.com/design/pQzEcF8NKp70KKoXiXeOov/Lama-LoReto?node-id=1-844&t=1D6QaoZfNw6MZf8X-1",
              "desc": "",
              "winner": 0,
              "kind": "solo"
            },
            {
              "name": "رشفة",
              "team": "Randah Alshehabi",
              "link": "https://www.figma.com/design/KHZlEzpZ4n4r7kjlvfF0vB/Randah_%D9%90rashfah?node-id=3320-107&t=YuwO8OAAlr3dMP9R-1",
              "desc": "",
              "winner": 0,
              "kind": "solo"
            },
            {
              "name": "aseel",
              "team": "aseel",
              "link": "https://www.figma.com/design/ZilYM4kwhkDzdWPcikRXA9/aseel-almuqati-std1?node-id=70-1000&t=I5tJIrowhmJAXVF4-1",
              "desc": "",
              "winner": 0,
              "kind": "solo"
            },
            {
              "name": "mawaddah alhazmi",
              "team": "mawaddah alhazmi",
              "link": "https://www.figma.com/design/4QPPzSErEwyKPps7FekHQZ/Mawaddah-Alhazmi-Std-101?node-id=4-2&t=fqboApxlRqFXulig-1",
              "desc": "",
              "winner": 0,
              "kind": "solo"
            },
            {
              "name": "ebtisam",
              "team": "ebtisam",
              "link": "https://www.figma.com/design/fkF17ozPBVNMhX0LhwZu90/%D8%A7%D8%A8%D8%AA%D8%B3%D8%A7%D9%85-.-%D9%81%D9%8A%D8%A7?node-id=1-2&t=dpJPX7Pl2JCFpKeo-1",
              "desc": "",
              "winner": 0,
              "kind": "solo"
            },
            {
              "name": "Gold Time",
              "team": "عبد الله هاشم",
              "link": "https://www.figma.com/design/MhochRTsYtdRcQMDNDCmXH",
              "desc": "",
              "winner": 0,
              "kind": "solo"
            }
          ]
        },
        {
          "name": "تحليل البيانات",
          "icon": "chart",
          "glyph": "",
          "projects": [
            {
              "name": "Group B Q L M",
              "team": "Group B Q L M",
              "link": "",
              "desc": "الأعضاء: بتول النفيعي، قمر العتيبي، لمى العتيبي، مياسم الحربي",
              "winner": 0,
              "kind": "team"
            },
            {
              "name": "ريما أحمد المالكي",
              "team": "ريما أحمد المالكي، راما وسام الشريف، رفيف فهد العتيبي",
              "link": "",
              "desc": "الأعضاء: ريما أحمد المالكي، راما وسام الشريف، رفيف فهد العتيبي",
              "winner": 0,
              "kind": "team"
            },
            {
              "name": "هيا محمد",
              "team": "هيا محمد",
              "link": "",
              "desc": "",
              "winner": 0,
              "kind": "solo"
            },
            {
              "name": "B&R",
              "team": "B&R",
              "link": "",
              "desc": "الأعضاء: ريماس أحمد بن حسان، بيان علي الزهراني",
              "winner": 0,
              "kind": "team"
            },
            {
              "name": "لمار محمد الحربي",
              "team": "لمار محمد الحربي",
              "link": "",
              "desc": "",
              "winner": 0,
              "kind": "solo"
            },
            {
              "name": "لمار أحمد الحربي",
              "team": "لمار أحمد الحربي، هند مشاري السويري، مها النفيعي",
              "link": "",
              "desc": "الأعضاء: لمار أحمد الحربي، هند مشاري السويري، مها النفيعي",
              "winner": 0,
              "kind": "team"
            },
            {
              "name": "GameScope",
              "team": "GameScope",
              "link": "",
              "desc": "الأعضاء: لمار الصبحي، شهد الفلاحي، أريام الحارثي",
              "winner": 0,
              "kind": "team"
            },
            {
              "name": "LRK",
              "team": "LRK",
              "link": "",
              "desc": "الأعضاء: ريهاف دهلوي، لينا الثمالي، ليان شوبق، خلود الخزاعي",
              "winner": 0,
              "kind": "team"
            },
            {
              "name": "الفرق (AlFarq)",
              "team": "الفرق (AlFarq)",
              "link": "",
              "desc": "الأعضاء: عبدالعزيز المطرفي، أنس شقدار، عبدالملك خياط",
              "winner": 0,
              "kind": "team"
            },
            {
              "name": "جوانا الزهراني",
              "team": "جوانا الزهراني",
              "link": "",
              "desc": "",
              "winner": 0,
              "kind": "solo"
            },
            {
              "name": "DataPulse",
              "team": "DataPulse",
              "link": "",
              "desc": "الأعضاء: حنين المالكي، أسماء عبيد، ريم السويهري، حلا محسن جان",
              "winner": 0,
              "kind": "team"
            },
            {
              "name": "إيمان المولد",
              "team": "إيمان المولد",
              "link": "",
              "desc": "",
              "winner": 0,
              "kind": "solo"
            },
            {
              "name": "Abdullah²",
              "team": "Abdullah²",
              "link": "",
              "desc": "الأعضاء: عبدالله خضر الغامدي، عبدالله محمد باوزير",
              "winner": 2,
              "kind": "team"
            },
            {
              "name": "نحو القمة",
              "team": "نحو القمة",
              "link": "",
              "desc": "",
              "winner": 3,
              "kind": "solo"
            },
            {
              "name": "دعاء أيمن سرحان",
              "team": "دعاء أيمن سرحان",
              "link": "",
              "desc": "",
              "winner": 0,
              "kind": "solo"
            },
            {
              "name": "انشراح ادريس هوساوي",
              "team": "انشراح ادريس هوساوي",
              "link": "",
              "desc": "",
              "winner": 0,
              "kind": "solo"
            },
            {
              "name": "IntelliData",
              "team": "IntelliData",
              "link": "",
              "desc": "الأعضاء: حنين الحارثي، ريهام وان دار مان",
              "winner": 0,
              "kind": "team"
            },
            {
              "name": "Fireflies",
              "team": "Fireflies",
              "link": "",
              "desc": "الأعضاء: نوره محمد الزنبحي، وريف فهد الشهري",
              "winner": 0,
              "kind": "team"
            },
            {
              "name": "نبض البيانات (DataPulse)",
              "team": "نبض البيانات (DataPulse)",
              "link": "",
              "desc": "الأعضاء: ليلى صلوي، رنا باحطاب، داليا السحار، رغد فقيه",
              "winner": 0,
              "kind": "team"
            },
            {
              "name": "مآثر إبراهيم الحارثي",
              "team": "مآثر إبراهيم الحارثي",
              "link": "",
              "desc": "",
              "winner": 0,
              "kind": "solo"
            },
            {
              "name": "Spark",
              "team": "Spark",
              "link": "",
              "desc": "الأعضاء: عهود خضر الغامدي، مريم عبد الرؤوف الشنقيطي، حميدة عالك عبدالغني أختر، أثير مرعي الاسمري",
              "winner": 1,
              "kind": "team"
            },
            {
              "name": "هلا الحارثي",
              "team": "هلا الحارثي",
              "link": "",
              "desc": "",
              "winner": 0,
              "kind": "solo"
            },
            {
              "name": "ممدوح هدي القرشي",
              "team": "ممدوح هدي القرشي",
              "link": "",
              "desc": "",
              "winner": 0,
              "kind": "solo"
            },
            {
              "name": "خولة خالد الزهراني",
              "team": "خولة خالد الزهراني",
              "link": "",
              "desc": "",
              "winner": 0,
              "kind": "solo"
            },
            {
              "name": "عمر الشيخي",
              "team": "عمر الشيخي",
              "link": "",
              "desc": "",
              "winner": 0,
              "kind": "solo"
            },
            {
              "name": "شهد عبدالله",
              "team": "شهد عبدالله",
              "link": "",
              "desc": "",
              "winner": 0,
              "kind": "solo"
            },
            {
              "name": "عبدالرحمن العميري",
              "team": "عبدالرحمن العميري",
              "link": "",
              "desc": "",
              "winner": 0,
              "kind": "solo"
            },
            {
              "name": "غالي معن",
              "team": "غالي معن",
              "link": "",
              "desc": "",
              "winner": 0,
              "kind": "solo"
            },
            {
              "name": "تالا الغامدي",
              "team": "تالا الغامدي",
              "link": "",
              "desc": "",
              "winner": 0,
              "kind": "solo"
            },
            {
              "name": "روى ياسر البتيان",
              "team": "روى ياسر البتيان",
              "link": "",
              "desc": "",
              "winner": 0,
              "kind": "solo"
            }
          ]
        },
        {
          "name": "من الصفر إلى البورتفوليو",
          "icon": "briefcase",
          "glyph": "",
          "projects": [
            {
              "name": "فجر فيصل",
              "team": "فجر فيصل",
              "link": "https://fajer2-collab.github.io/portfolio/",
              "desc": "",
              "winner": 0,
              "kind": "solo"
            },
            {
              "name": "مآثر اللحياني",
              "team": "مآثر اللحياني",
              "link": "https://mather52.github.io/portfolio/",
              "desc": "",
              "winner": 3,
              "kind": "solo"
            },
            {
              "name": "ريناد الحجيلي",
              "team": "ريناد الحجيلي",
              "link": "https://renad0alhejaili.github.io/portfolio/",
              "desc": "",
              "winner": 1,
              "kind": "solo"
            },
            {
              "name": "Gamar",
              "team": "Gamar",
              "link": "https://gamarturki.github.io/portfolio/",
              "desc": "",
              "winner": 0,
              "kind": "solo"
            },
            {
              "name": "Lamar Alharbi",
              "team": "Lamar Alharbi",
              "link": "https://lamarmgh.github.io/portfolio/#contact",
              "desc": "",
              "winner": 0,
              "kind": "solo"
            },
            {
              "name": "Inshirah",
              "team": "Inshirah",
              "link": "https://shod87660.github.io/Portfolio/",
              "desc": "",
              "winner": 0,
              "kind": "solo"
            },
            {
              "name": "Taleen Ayman",
              "team": "Taleen Ayman",
              "link": "https://taleenayman254-dev.github.io/taleen-portfolio/",
              "desc": "",
              "winner": 0,
              "kind": "solo"
            },
            {
              "name": "Rawdah Alzuwayhiri",
              "team": "Rawdah Alzuwayhiri",
              "link": "https://rawdah97.github.io/portfolio/",
              "desc": "",
              "winner": 0,
              "kind": "solo"
            },
            {
              "name": "ايمان المولد",
              "team": "ايمان المولد",
              "link": "https://e1-8n.github.io/portfolio/?v=2",
              "desc": "",
              "winner": 0,
              "kind": "solo"
            },
            {
              "name": "مشاعل الذبياني",
              "team": "مشاعل الذبياني",
              "link": "https://mushaeil63-source.github.io/Portfolio/",
              "desc": "",
              "winner": 2,
              "kind": "solo"
            },
            {
              "name": "Wedyan Turki Nouri",
              "team": "Wedyan Turki Nouri",
              "link": "https://wexorasec.github.io/portfolio/",
              "desc": "",
              "winner": 0,
              "kind": "solo"
            },
            {
              "name": "فاطمة محمد حمدي",
              "team": "فاطمة محمد حمدي",
              "link": "https://fatima-homdi.github.io/portfolio/",
              "desc": "",
              "winner": 0,
              "kind": "solo"
            },
            {
              "name": "Juri Albeshri",
              "team": "Juri Albeshri",
              "link": "https://eng1juri.github.io/portfolio/",
              "desc": "",
              "winner": 0,
              "kind": "solo"
            },
            {
              "name": "فايز حسن العامري",
              "team": "فايز حسن العامري",
              "link": "https://fayez-alamiri.github.io/Portfolio/",
              "desc": "",
              "winner": 0,
              "kind": "solo"
            },
            {
              "name": "Anwar",
              "team": "Anwar",
              "link": "https://anwarmik.github.io/Portfolio/",
              "desc": "",
              "winner": 0,
              "kind": "solo"
            },
            {
              "name": "داليا",
              "team": "داليا",
              "link": "https://dalia-eng.github.io/portfolio/",
              "desc": "",
              "winner": 0,
              "kind": "solo"
            },
            {
              "name": "Abdulaziz Mohammed Ghabrah",
              "team": "Abdulaziz Mohammed Ghabrah",
              "link": "https://abdulaziz-ghabrah.github.io/portfolio/",
              "desc": "",
              "winner": 0,
              "kind": "solo"
            },
            {
              "name": "Lama Alshareef",
              "team": "Lama Alshareef",
              "link": "https://lama20-cs.github.io/portfolio/",
              "desc": "",
              "winner": 0,
              "kind": "solo"
            },
            {
              "name": "عبدالرحمن بن ضيف الله العميري",
              "team": "عبدالرحمن بن ضيف الله العميري",
              "link": "https://alomiry.github.io/portfolio/",
              "desc": "",
              "winner": 0,
              "kind": "solo"
            },
            {
              "name": "لامير الحربي",
              "team": "لامير الحربي",
              "link": "https://lameeralharbi8.github.io/portfolio/",
              "desc": "",
              "winner": 0,
              "kind": "solo"
            },
            {
              "name": "غالي معن",
              "team": "غالي معن",
              "link": "https://ghalim08.github.io/portfolio/",
              "desc": "",
              "winner": 0,
              "kind": "solo"
            },
            {
              "name": "شموخ المالكي",
              "team": "شموخ المالكي",
              "link": "https://cs-cs26.github.io/portfolio/",
              "desc": "",
              "winner": 0,
              "kind": "solo"
            }
          ]
        }
      ]
    },
    {
      "id": "cyber",
      "name": "أسبوع الأمن السيبراني",
      "short": "الأمن السيبراني",
      "theme": "tw",
      "glyph": "",
      "subs": [
        {
          "name": "Anatomy of a Cyber Attack",
          "icon": "crosshair",
          "glyph": "",
          "projects": [
            {
              "name": "أرجوان علي حميده",
              "team": "أرجوان علي حميده",
              "link": "",
              "desc": "",
              "winner": 1,
              "kind": "solo"
            },
            {
              "name": "فارس مسفر الخثعمي",
              "team": "فارس مسفر الخثعمي",
              "link": "",
              "desc": "",
              "winner": 2,
              "kind": "solo"
            },
            {
              "name": "عبدالعزيز تركي المطرفي",
              "team": "عبدالعزيز تركي المطرفي",
              "link": "",
              "desc": "",
              "winner": 3,
              "kind": "solo"
            }
          ]
        },
        {
          "name": "معسكر التشفير",
          "icon": "key",
          "glyph": "",
          "projects": [
            {
              "name": "XShift",
              "team": "Cipher X",
              "link": "https://drive.google.com/file/d/1UZSU2wIbUnxyS9_SttzZH7DWjoo7k-Ic/view?usp=sharing",
              "desc": "الأعضاء: وديان تركي نوري (القائدة) – جودي عاطف الوذيناني – ريتاج خالد الزهراني – ميمونه عبدالله فلاته – رغد عبدربه السلمي",
              "winner": 0,
              "kind": "team"
            },
            {
              "name": "أَمْن",
              "team": "فكاك",
              "link": "https://drive.google.com/file/d/1Sij23SP283qtP-ZrY1Xt37Afwz-xgEmV/view?usp=sharing",
              "desc": "الأعضاء: جنى محمد القرني – عهود عيد الشنبري – ريتال مازن مكاوي – ضي فائز المغامسي",
              "winner": 0,
              "kind": "team"
            },
            {
              "name": "The Stolen Message of AlUla (رموز الخط الداداني)",
              "team": "LJAR",
              "link": "https://drive.google.com/file/d/1kAnEj84R6ojgaP1HEqjdkXJeaWm7yPRW/view?usp=sharing",
              "desc": "الأعضاء: جواهر النفيعي (القائدة) – لمار الطلحي – ريناد جميل الهذلي – عروب خالد اللحياني",
              "winner": 0,
              "kind": "team"
            },
            {
              "name": "شفرة الخمس",
              "team": "المُعمّى",
              "link": "https://drive.google.com/file/d/1moQokbx3DCCHtrGI8aG7XJ0N7P0455vH/view?usp=sharing",
              "desc": "الأعضاء: ابتسام هتان الصبحي (القائدة) – راما وسام الشريف – غلا ياسر النمري – ندى عطاالله الهذلي – سارة خالد الزهراني",
              "winner": 0,
              "kind": "team"
            },
            {
              "name": "رقيم (RAQEEM)",
              "team": "ENIGMA",
              "link": "https://drive.google.com/file/d/1afdDV9JO-F9cvsOOAT4S1qnBEvNIUT7b/view?usp=sharing",
              "desc": "الأعضاء: وريف ماجد الجعيد – راما علاء بابكور – فرح مشهور اللحياني",
              "winner": 0,
              "kind": "team"
            },
            {
              "name": "شفرة المصفوفة الثنائية",
              "team": "مصفوفة",
              "link": "https://drive.google.com/file/d/1-vrPhd2-lCKAxAmHjI84P-GMhxazpFFY/view?usp=sharing",
              "desc": "الأعضاء: شموخ خالد المالكي (القائدة) – جنى وجدي مغربي – غلا محمد القرني – رهف فيصل العصيمي – يارا غسان سكر",
              "winner": 0,
              "kind": "team"
            },
            {
              "name": "SIX SEVEN",
              "team": "CRYPTOS",
              "link": "https://drive.google.com/file/d/1zy1BZdgtkYUbtdFgM2gXaCBhCylIIN3U/view?usp=sharing",
              "desc": "الأعضاء: أرجوان علي حميده (القائدة) – مؤمن محمد هجرس – فيصل احمد الصحفي – بدر موسى إلياسي – عبدالرحمن فؤاد منيف",
              "winner": 0,
              "kind": "team"
            },
            {
              "name": "مجرّة QWERTY",
              "team": "cryptX",
              "link": "https://drive.google.com/file/d/1kveXi2JFFcCHEi1GgcwFJTC49S6Qyiog/view?usp=sharing",
              "desc": "الأعضاء: رانيا الشريف (القائدة) – لميس الزايدي – ليان الخالدي – سميره خبراني",
              "winner": 0,
              "kind": "team"
            },
            {
              "name": "شفرة رحّال (RAHHAL Cipher)",
              "team": "رحّاله",
              "link": "https://drive.google.com/file/d/1uUvBlAkfmpZhm4eAxPC-eu6aaOUZo7um/view?usp=sharing",
              "desc": "الأعضاء: ريماس احمد الجهني (القائدة) – سيرين محمد الحربي – سارة محمد السبيعي",
              "winner": 3,
              "kind": "team"
            },
            {
              "name": "VEXORA Cipher",
              "team": "فيكسورا (VEXORA)",
              "link": "https://drive.google.com/file/d/1ZS7C-fqxUZVI7Kd__ba28eCcLzaNiK5E/view?usp=sharing",
              "desc": "الأعضاء: اصايل بدر المطيري – جود خالد المطيري",
              "winner": 0,
              "kind": "team"
            },
            {
              "name": "DXS 2.0 – Dynamic XOR Shift",
              "team": "XOR",
              "link": "https://drive.google.com/file/d/1P0LUzeTd8hxilpRqB2IoI_N2uSu5OJPs/view?usp=sharing",
              "desc": "الأعضاء: ريتاج علي الزهراني (القائدة) – جُوانا أحمد الزهراني – رنيم سلمان بت – مريم محمد البشير – جوانا علي الشهري",
              "winner": 0,
              "kind": "team"
            },
            {
              "name": "البند (مستوحاة من Vigenère)",
              "team": "Zero Day",
              "link": "https://drive.google.com/file/d/12kivhMeI2e0wNw4TXnFPUMGg8P1NlkSf/view?usp=sharing",
              "desc": "الأعضاء: محمد سامي الغامدي – جواد هاني مليباري – خلاد عيسى العمري – ريان أحمد بيفاري",
              "winner": 0,
              "kind": "team"
            },
            {
              "name": "شفرة مسار الأثر (Masar Al-Athar)",
              "team": "قُصّاص الأثر (Qussas AlAthar)",
              "link": "https://drive.google.com/file/d/1GeEn5DsaXMps-SVbyK-XtPke3osZZsks/view?usp=sharing",
              "desc": "الأعضاء: محمد حسن السيالي (القائد) – عنايةالله عبدالرحمن أنديجاني – فايز حسن العامري – عبدالله شنيف السلمي – سلطان عبدالله المطرفي",
              "winner": 1,
              "kind": "team"
            },
            {
              "name": "TGC-54",
              "team": "Crypto Queens",
              "link": "https://drive.google.com/file/d/1Y8p5VhIfH_AZLRA_lE3Lq1RJKV37NZNN/view?usp=sharing",
              "desc": "الأعضاء: نوره الشهري (القائدة) – غيداء الزبيدي – نوف الحربي – حنين العتيبي – روان الحربي",
              "winner": 0,
              "kind": "team"
            },
            {
              "name": "شفرة الشطرنج",
              "team": "Cipher Breakers",
              "link": "https://drive.google.com/file/d/1JPD0f2lb_RcKyf8QKdxWZjP3gNa1PFv4/view?usp=sharing",
              "desc": "الأعضاء: أمل سعيد عبد الخالق (القائدة) – ليان مازن مكاوي – ليان طلال العنزي – فجر العصيمي – شذا العتيبي",
              "winner": 2,
              "kind": "team"
            }
          ]
        }
      ]
    }
  ]
};
