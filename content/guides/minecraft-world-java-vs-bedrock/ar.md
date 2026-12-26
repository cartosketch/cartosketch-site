---
title: استيراد ملف World المضغوط إلى Minecraft Java Edition
description: ينشئ World V3 ملفات حفظ لإصدار Java Edition 1.20.4 فقط. تعرّف على مجلد الحفظ وكيفية إظهار عالم مفقود وفتح الملفات القديمة.
category: دليل العوالم
date: '2026-07-15'
updated: '2026-12-26'
author: Jack Pan
ctaHref: /dash/worlds/new
coverImage: /content-examples/2026-12/world/lucerne.webp
---

## Minecraft Java Edition 1.20.4

احتفظ بملف ZIP الأصلي كنسخة احتياطية. إذا وجدت مجلدًا باسم `Cartosketch` فغيّر اسم المجلد الجديد. جرّب الإصدارات الأخرى على نسخة.

استخرج مجلد Cartosketch إلى مجلد saves ثم افتح العالم في الوضع الإبداعي في Minecraft Java Edition 1.20.4.

**Java:** فك ضغط ZIP. انسخ مجلد العالم الذي يحتوي مباشرة على `level.dat` و`region/` إلى مجلد `saves` في تثبيت اللعبة المستخدم. المسارات الافتراضية هي `%appdata%\.minecraft\saves` على Windows، و`~/Library/Application Support/minecraft/saves` على macOS، و`~/.minecraft/saves` على Linux. قد تستخدم برامج التشغيل الأخرى مجلدات مختلفة. افتح اللعب الفردي؛ إن لم يظهر العالم، فتحقق من أنك لم تنسخ مجلدًا خارجيًا إضافيًا.

## Bedrock / Luanti

**استيراد ملفات الحفظ القديمة فقط**

تخص الخطوات التالية الملفات التي نزّلتها سابقًا. لا يصدّر World V3 أيًا من هاتين الصيغتين.

**Bedrock:** افتح ملف `.mcworld` المنزّل باستخدام Minecraft على Windows. على الهاتف، استخدم «فتح باستخدام» أو «مشاركة» من مدير الملفات إن كانت متاحة. انتظر تأكيد الاستيراد ثم راجع قائمة العوالم. إذا فتح برنامج ضغط الملفات، فاختر Minecraft بدلًا منه. تغيير امتداد ZIP الخاص بـ Java لا يحوّل صيغته. أجهزة الألعاب المنزلية لا توفر طريقة الاستيراد المباشر نفسها؛ قد يتاح النقل عبر Realm بعد الاستيراد على جهاز Windows أو هاتف مدعوم، وفق شروط الحساب والاشتراك والمنصة، وليس بنقرة مباشرة على جهاز الألعاب.

**Luanti:** ثبّت Mineclonia، وفك ضغط التنزيل، ثم ضع مجلد العالم الذي يحتوي على `world.mt` و`map.sqlite` داخل `worlds/` في دليل بيانات مستخدم Luanti. أعد التشغيل أو حدّث القائمة ثم اختر العالم. إذا لم يظهر، فتحقق من تداخل المجلدات ومسار البيانات؛ وإذا كانت اللعبة مفقودة، فتحقق من تثبيت Mineclonia.

- [أنشئ عالم Minecraft من مكان حقيقي](/guides/turn-any-location-into-a-minecraft-world)
- [أي حجم يناسب عالمك في Minecraft؟](/guides/choose-the-right-area-for-your-minecraft-world)
