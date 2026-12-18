# خريطة ملفات التشغيل

| الملف | الوظيفة | الأثر الخارجي |
|---|---|---|
| `refresh/gen.py` | تجميع بيانات الصفحات والأخبار وتوليد JSON للوحة | قراءة مستودع البيانات وموقع الأخبار وكتابة مصدر اللوحة |
| `refresh/memsync.sh` | تحديث مستودع الذاكرة والتحقق منه | commit/push إلى مستودع آخر |
| `refresh/enc.py` | بناء بيانات مختارة وتشفيرها | إنشاء ملف مشفر محلي |
| `refresh/encsync.sh` | توليد الملف المشفر ودفعه | commit/push إلى `mersad-command` |
| `refresh/price_watch.py` | استخراج أسعار منشورة في الأخبار | قراءة شبكة أو Cache محلي |
| `refresh/alerts.py` | إدارة التنبيهات وصندوق الصادر | كتابة حالة وملفات محلية |
| `refresh/vidsync.sh` | مزامنة ملف الفيديو | commit/push إلى مستودع آخر |
| `refresh.sh` | بناء ونشر File | نشر لوحة خاصة |

## تسلسل الاعتماد

```text
Mersad-page-data/data/*
        |
        v
refresh/gen.py <---- Mirsad Pages news.json
        |
        v
tooling/mersad-src/*.json
        |
        +----> File build + File publish (refresh.sh)
        |
        +----> enc.py -> encsync.sh -> mersad-command/data/enc.json

memsync.sh ----------------------> Mersad-new-memory
vidsync.sh ----------------------> mersad-command/data/videos.json
```

## نقاط تستحق التحقق

1. المسارات المطلقة تجعل السكربتات مرتبطة ببيئة تشغيل بعينها.
2. حالة نجاح build يجب التحقق منها قبل publish؛ السكربت الحالي يفعل ذلك.
3. سكربتات المزامنة الخارجية تنفذ push إلى `main` في مستودعات مختلفة؛ يلزم التحقق من الفرع والفرق قبل تشغيلها.
4. حالة التنبيهات محلية في `price_alerts_state.json`، بينما `alerts.py` ينشئ صندوقًا صادرًا فقط؛ قناة الإرسال ليست جزءًا من هذا السكربت.
5. `enc.py` يعتمد على `cryptography`، ولا يوجد ملف متطلبات Python موحد في المستودع.
