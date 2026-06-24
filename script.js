document.getElementById('mainButton').addEventListener('click', function() {
    alert('مرحباً بك! شكراً لضغطك على الزر.');
});// src/app/page.tsx

"use client";

export default function MissionPlanner() {
  return (
    <div className="h-screen bg-black text-white flex flex-col">

      {/* Top Bar */}
      <div className="h-16 bg-[#10151f] border-b border-gray-700 flex items-center px-4 gap-4">

        <button className="bg-lime-500 text-black px-6 py-2 font-bold">
          CONNECT
        </button>

        <select className="bg-black px-4 py-2 border border-gray-600">
          <option>115200</option>
        </select>

        <select className="bg-black px-4 py-2 border border-gray-600">
          <option>COM1</option>
        </select>

        <div className="flex-1 text-center text-4xl font-bold text-yellow-400">
          ARDUPILOT
        </div>

      </div>

      {/* Main */}
      <div className="flex flex-1">

        {/* Left Panel */}
        <div className="w-[420px] bg-[#0e1320] border-r border-gray-700 flex flex-col">

          {/* HUD */}
          <div className="h-[320px] bg-gradient-to-b from-sky-400 to-green-500 relative">

            <div className="absolute top-4 left-1/2 -translate-x-1/2 text-white">
              N
            </div>

            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-48 h-48 rounded-full border-4 border-white">
              </div>
            </div>

          </div>

          {/* Telemetry */}
          <div className="grid grid-cols-2 gap-2 p-2">

            <TelemetryCard title="Altitude" value="0.00" />
            <TelemetryCard title="GroundSpeed" value="0.00" />

            <TelemetryCard title="Vertical Speed" value="0.00" />
            <TelemetryCard title="Yaw" value="0.00" />

            <TelemetryCard title="GPS" value="12" />
            <TelemetryCard title="Battery" value="12.6" />

          </div>

        </div>

        {/* Map Area */}
        <div className="flex-1 bg-[#111827] relative">

          <div className="absolute top-4 left-4 flex gap-2">

            <button className="bg-lime-500 text-black px-4 py-2">
              خريطة
            </button>

            <button className="bg-black px-4 py-2">
              أقمار
            </button>

            <button className="bg-black px-4 py-2">
              تضاريس
            </button>

          </div>

          <div className="absolute inset-0 flex items-center justify-center text-5xl text-gray-700">
            MAP
          </div>

        </div>

      </div>

      {/* Bottom Status Bar */}
      <div className="h-10 bg-[#10151f] border-t border-gray-700 flex items-center px-4 justify-between">

        <span>GPS FIX : 12 SATS</span>

        <span>MAVLINK V2.0</span>

        <span>MODE : STABILIZE</span>

      </div>

    </div>
  );
}

function TelemetryCard({
  title,
  value,
}: {
  title: string;
  value: string;
}) {
  return (
    <div className="bg-[#1a2332] p-4 border border-gray-700">

      <div className="text-gray-400 text-sm">
        {title}
      </div>

      <div className="text-3xl text-cyan-400 mt-2">
        {value}
      </div>

    </div>
  );
}┌────────────────────────────────────────────┐
│ Top Toolbar                                │
├───────┬────────────────────────────────────┤
│       │                                    │
│ HUD   │             MAP                    │
│       │                                    │
├───────┼────────────────────────────────────┤
│Telemetry│ Mission Planner Controls         │
└────────────────────────────────────────────┘https://9000-firebase-zenith-echoes-1781615945507.cluster-fbfjltn375c6wqxlhoehbz44sk.cloudworkstations.devأوقف التصميم الحالي بالكامل.

احذف جميع بطاقات Dashboard الحديثة.

أعد بناء الواجهة لتكون نسخة مطابقة تقريباً لبرنامج Mission Planner Desktop.

التقسيم الإجباري:

- عمود أيسر بعرض 320px يحتوي HUD للطائرة.
- خريطة تملأ منتصف الشاشة.
- شريط أدوات علوي مطابق لـ Mission Planner.
- شريط حالة سفلي.
- تبويبات:
  Flight Data
  Flight Plan
  Initial Setup
  Config/Tuning
  Parameters

لا أريد تصميم ويب حديث.
لا أريد Cards.
لا أريد Dashboard.

أريد واجهة Ground Control Station تشبه Mission Planner بنسبة 90%.

استخدم Split Panels مثل البرنامج الأصلي.src/
├── components/
│   ├── HUD/
│   │   ├── ArtificialHorizon.tsx
│   │   ├── Compass.tsx
│   │   └── TelemetryPanel.tsx
│   │
│   ├── Map/
│   │   ├── MissionMap.tsx
│   │   ├── WaypointEditor.tsx
│   │   └── MapToolbar.tsx
│   │
│   ├── Connection/
│   │   ├── SerialConnect.tsx
│   │   └── MavlinkBridge.tsx
│   │
│   └── Parameters/
│       ├── ParameterTable.tsx
│       └── ParameterSearch.tsx
│
├── store/
├── services/
├── hooks/
└── types/أعد تصميم الواجهة بالكامل لتكون نسخة مطابقة تقريباً لبرنامج Mission Planner Desktop.

المطلوب:

1- شريط علوي أسود يحتوي:
- شعار ArduPilot في الوسط.
- زر اتصال COM Port.
- Baud Rate Selector.
- أزرار الأدوات كما في Mission Planner.

2- لوحة يسار الشاشة:
- Artificial Horizon (HUD).
- مؤشر الاتجاه.
- السرعة.
- الارتفاع.
- حالة GPS.
- بيانات الطيران المباشرة.

3- وسط الشاشة:
- خريطة كاملة باستخدام Leaflet أو Mapbox.
- دعم Satellite و Hybrid و Terrain.
- إمكانية إضافة Waypoints.

4- تبويبات:
- Flight Data
- Flight Plan
- Initial Setup
- Config/Tuning
- Parameters

5- شريط سفلي:
- GPS Status
- Armed Status
- Flight Mode
- Telemetry
- Battery

6- الألوان:
- خلفية سوداء.
- ألوان Mission Planner الأصلية.
- خطوط مشابهة للبرنامج الأصلي.

7- التصميم Desktop First.
- لا تستخدم تصميم لوحات Dashboard الحديثة.
- اجعل الشكل مطابقاً لبرنامج Mission Planner الكلاسيكي.

8- استخدم React + TypeScript + Tailwind.