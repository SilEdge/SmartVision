import { LicensePlateSample, CameraStream, SoftwarePackage, SafetyIncident } from '../types';

export const BELARUSIAN_REGIONS: Record<string, string> = {
  '1': 'Брестская область',
  '2': 'Витебская область',
  '3': 'Гомельская область (Центральный офис Белоруснефть)',
  '4': 'Гродненская область',
  '5': 'Минская область',
  '6': 'Могилевская область',
  '7': 'г. Минск',
};

export const SAMPLE_PLATES: LicensePlateSample[] = [
  {
    id: 'plate-1',
    plateNumber: '7214 MI-7',
    region: 'г. Минск (7)',
    type: 'standard',
    vehicleModel: 'Geely Atlas Pro (2023)',
    color: 'Серебристый металлик',
    confidence: 0.994,
    fuelType: 'АИ-95',
    isDrivePayUser: true,
    drivePayBalance: 142.50,
  },
  {
    id: 'plate-2',
    plateNumber: 'E042 AA-7',
    region: 'г. Минск (Зеленый / Электромобиль)',
    type: 'electric',
    vehicleModel: 'BYD Song Plus EV (2024)',
    color: 'Изумрудно-зеленый',
    confidence: 0.998,
    fuelType: 'Malanka 120kW',
    isDrivePayUser: true,
    drivePayBalance: 320.00,
  },
  {
    id: 'plate-3',
    plateNumber: '1234 AB-7',
    region: 'г. Минск (7)',
    type: 'standard',
    vehicleModel: 'Volkswagen Tiguan 2.0 TDI',
    color: 'Черный',
    confidence: 0.991,
    fuelType: 'ДТ-Евро',
    isDrivePayUser: true,
    drivePayBalance: 88.20,
  },
  {
    id: 'plate-4',
    plateNumber: '5501 KB-3',
    region: 'Гомельская обл. (3)',
    type: 'standard',
    vehicleModel: 'Belgee X50 (2024)',
    color: 'Белый перламутр',
    confidence: 0.996,
    fuelType: 'АИ-92',
    isDrivePayUser: true,
    drivePayBalance: 210.00,
  },
  {
    id: 'plate-5',
    plateNumber: '7777 MI-7',
    region: 'г. Минск (Спецсерия)',
    type: 'standard',
    vehicleModel: 'BMW X5 xDrive40i',
    color: 'Синий карбон',
    confidence: 0.999,
    fuelType: 'АИ-98',
    isDrivePayUser: true,
    drivePayBalance: 650.00,
  },
  {
    id: 'plate-6',
    plateNumber: 'TAX-1892-7',
    region: 'г. Минск (Такси)',
    type: 'taxi',
    vehicleModel: 'Geely Emgrand',
    color: 'Желтый (Яндекс)',
    confidence: 0.989,
    fuelType: 'LPG (Газ)',
    isDrivePayUser: true,
    drivePayBalance: 45.80,
  }
];

export const CAMERA_STREAMS: CameraStream[] = [
  {
    id: 'cam-01',
    name: 'Камера 01 (Въездная / ANPR LPRNet)',
    location: 'Въездная группа АЗС №43 «Белоруснефть» (г. Минск)',
    fps: 30,
    resolution: '3840x2160 (4K RTSP)',
    status: 'active',
    currentVehicle: SAMPLE_PLATES[0],
    aiDetections: [
      {
        id: 'det-1',
        label: 'Номер РБ: 7214 MI-7 (99.4%)',
        confidence: 0.994,
        box: { x: 42, y: 55, width: 22, height: 12 },
        type: 'plate',
      },
      {
        id: 'det-2',
        label: 'Авто: Geely Atlas Pro (АИ-95)',
        confidence: 0.987,
        box: { x: 25, y: 30, width: 55, height: 50 },
        type: 'vehicle',
      },
      {
        id: 'det-3',
        label: 'Drive-Pay: Авторизован',
        confidence: 1.0,
        box: { x: 26, y: 15, width: 28, height: 10 },
        type: 'vehicle',
      }
    ],
  },
  {
    id: 'cam-02',
    name: 'Камера 02 (ТРК №3 — Бесконтактный налив)',
    location: 'Колонка №3 (АИ-95 / ДТ-Евро / АИ-92)',
    fps: 30,
    resolution: '2560x1440 (2K 60fps)',
    status: 'active',
    currentVehicle: SAMPLE_PLATES[2],
    aiDetections: [
      {
        id: 'det-4',
        label: 'Пистолет ТРК: В горловине (Активен налив 35.4 л)',
        confidence: 0.982,
        box: { x: 62, y: 48, width: 14, height: 18 },
        type: 'nozzle',
      },
      {
        id: 'det-5',
        label: 'Водитель: Зона безопасности соблюдена',
        confidence: 0.965,
        box: { x: 48, y: 35, width: 15, height: 35 },
        type: 'person',
      }
    ],
  },
  {
    id: 'cam-03',
    name: 'Камера 03 (Зона безопасности ТБ & Детекция инцидентов)',
    location: 'ТРК №1-4 Общий угол обзора (Safety AI Watcher)',
    fps: 25,
    resolution: '1920x1080 (FullHD 3D LiDAR Overlay)',
    status: 'warning',
    aiDetections: [
      {
        id: 'det-6',
        label: 'ВНИМАНИЕ: Детекция курения в опасной зоне!',
        confidence: 0.978,
        box: { x: 38, y: 40, width: 18, height: 32 },
        type: 'hazard',
        alert: true,
        alertMessage: 'Обнаружен открытый огонь / сигарета у ТРК №2. Сирена активирована.',
      },
      {
        id: 'det-7',
        label: 'ТРК №2: Насос временно заблокирован',
        confidence: 0.999,
        box: { x: 60, y: 38, width: 25, height: 45 },
        type: 'hazard',
        alert: true,
      }
    ],
  },
  {
    id: 'cam-04',
    name: 'Камера 04 (ЭЗС «Malanka» / Зарядный хаб)',
    location: 'Сектор зарядки электромобилей (120-180 кВт)',
    fps: 30,
    resolution: '2560x1440 (2K RTSP)',
    status: 'active',
    currentVehicle: SAMPLE_PLATES[1],
    aiDetections: [
      {
        id: 'det-8',
        label: 'Зеленый номер: E042 AA-7 (Электрокар)',
        confidence: 0.998,
        box: { x: 40, y: 52, width: 20, height: 11 },
        type: 'plate',
      },
      {
        id: 'det-9',
        label: 'CCS Combo 2: Подключен (Зарядка 82 кВт)',
        confidence: 0.991,
        box: { x: 62, y: 45, width: 12, height: 16 },
        type: 'ev_plug',
      }
    ],
  }
];

export const SOFTWARE_PACKAGES: SoftwarePackage[] = [
  {
    id: 'pkg-server',
    name: 'SmartVision Server Core',
    codeName: 'smartvision-server-core_2.4.2_amd64.deb',
    version: '2.4.2 LTS',
    releaseDate: '12 августа 2026',
    category: 'server',
    fileSize: '1.42 GB',
    os: 'Linux (Astra Linux SE 1.7 / Ubuntu Server 22.04/24.04 LTS)',
    architecture: 'x86_64, ARM64 (NVIDIA Jetson AGX Orin)',
    sha256: '9f83a4c8e71b2d039485f7a1c9e823b490a12d83f47e62b1a9c80d4e6f2178ab',
    downloadUrl: '#download-server',
    description: 'Основной высокопроизводительный сервер инференса нейросетей (ANPR, Safety Vision, Zero-Click Engine). Поддержка до 32 RTSP 4K видеопотоков на 1 GPU.',
    features: [
      'Детекция белорусских номеров СТБ 914-99 со скоростью 12 мс/кадр (TensorRT 10.x)',
      'Интеграция с АСУ АЗС «Белоруснефть» (протокол Топаз, AutoStac, PosMaster)',
      'Шлюз Zero-Click с биллингом Drive-Pay и картами «Заправка»',
      'Локальное хранение логов по ГОСТ РБ и защищенный gRPC/MQTT канал',
      'Отказоустойчивый кластерный режим High Availability (Keepalived / Raft)'
    ],
    systemRequirements: {
      cpu: 'Intel Xeon Gold / AMD EPYC 8+ cores (3.0 GHz+)',
      ram: '32 GB DDR4/DDR5 ECC',
      gpu: 'NVIDIA RTX 4080 / RTX A4000 (16GB+ VRAM) или Jetson Orin 64GB',
      storage: '512 GB NVMe SSD (Gen4)',
      os: 'Astra Linux Special Edition 1.7+ / Ubuntu 22.04 LTS / RedOS 7.3'
    },
    recommendedFor: 'Серверные шкафы АЗС Белоруснефть (Edge AI Box) и ЦОД РУП «ПО «Белоруснефть»',
    isLTS: true,
  },
  {
    id: 'pkg-client',
    name: 'SmartVision Operator Workstation (АРМ Оператора)',
    codeName: 'SmartVision_Operator_Setup_v2.4.2.exe',
    version: '2.4.2',
    releaseDate: '10 августа 2026',
    category: 'client',
    fileSize: '184 MB',
    os: 'Windows 10/11 x64, Astra Linux Desktop',
    architecture: 'x86_64',
    sha256: '3d8a1c90f42b8e7651a029c3f4e85d1b7a6c9e0f342a1b8c7e9d0a2f1b4c6e80',
    downloadUrl: '#download-client',
    description: 'Интуитивный графический клиент для операторов и начальников АЗС «Белоруснефть». Интерактивная карта ТРК, журнал автономеров, видеостена и управление тревогой.',
    features: [
      'Мгновенное отображение карточки подъехавшего автомобиля (марка, номер, объем, Drive-Pay)',
      'Ручное подтверждение/коррекция номеров за 1 клик',
      'Звуковые и визуальные алерты нарушений ТБ (курение, телефон, неснятый пистолет)',
      'Экспорт отчетов по пропускной способности в Excel / PDF / 1C Бухгалтерия РБ',
      'Синхронизация с кассовым терминалом Belorusneft POS'
    ],
    systemRequirements: {
      cpu: 'Intel Core i5-10400 / AMD Ryzen 5 3600 или выше',
      ram: '8 GB RAM (рекомендуется 16 GB)',
      gpu: 'Встроенная Intel UHD 630 или дискретная',
      storage: '2 GB свободного места на SSD',
      os: 'Windows 10/11 x64 (22H2+) / Astra Linux 1.7.4+'
    },
    recommendedFor: 'Рабочие места кассиров-операторов в торговом зале АЗС',
    isLTS: true,
  },
  {
    id: 'pkg-hardware',
    name: 'SmartVision Hardware Gateway (Шлюз ТРК)',
    codeName: 'smartvision-gateway-fw-1.9.0.bin',
    version: '1.9.0',
    releaseDate: '05 августа 2026',
    category: 'hardware',
    fileSize: '42.5 MB',
    os: 'Embedded Linux (Yocto / RTOS)',
    architecture: 'ARMv7 / ARMv8 / ESP32-Ethernet',
    sha256: 'a1b2c3d4e5f60718293a4b5c6d7e8f90123456789abcdef0123456789abcdef0',
    downloadUrl: '#download-hardware',
    description: 'Микропрограммное обеспечение промышленного шлюза для прямого управления клапанами ТРК, датчиками съема пистолетов и светодиодными табло очередей.',
    features: [
      'Поддержка интерфейсов RS-485, CAN-bus, Current Loop, Ethernet TCP/IP',
      'Прямой опрос состояния герконов пистолетов с задержкой менее 2 мс',
      'Аппаратный аварийный расцепитель (Stop-Driveaway Emergency Cut-Off)',
      'Управление многоцветными LED-табло распределения очередей над ТРК'
    ],
    systemRequirements: {
      cpu: 'ARM Cortex-A7 / Cortex-A53 1.0 GHz',
      ram: '512 MB - 1 GB RAM',
      gpu: 'Не требуется',
      storage: '4 GB eMMC Flash',
      os: 'SmartVision RTOS 1.9 Embedded'
    },
    recommendedFor: 'Монтажный шкаф автоматики ТРК на островке АЗС',
    isLTS: false,
  },
  {
    id: 'pkg-sdk',
    name: 'SmartVision Enterprise API & SDK Pack',
    codeName: 'smartvision-sdk-enterprise-2.4.zip',
    version: '2.4.0',
    releaseDate: '15 августа 2026',
    category: 'sdk',
    fileSize: '18.2 MB',
    os: 'Cross-platform (Python, C++, Go, C# .NET, Node.js)',
    architecture: 'Any',
    sha256: '88e99a01f23b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7b8c9d',
    downloadUrl: '#download-sdk',
    description: 'Полный комплект библиотек, OpenAPI/Swagger схем, gRPC Proto-файлов и примеров кода для интеграции в корпоративные системы РУП «ПО «Белоруснефть».',
    features: [
      'Клиентские библиотеки для Python 3.10+, C++17, .NET 8.0, Go 1.22',
      'Спецификации вебхуков событий заправки, ANPR и тревог ТБ',
      'Эмулятор ТРК и видеопотоков для тестирования в изолированной среде',
      'Подробная документация на русском языке в соответствии с ГОСТ'
    ],
    systemRequirements: {
      cpu: 'Любой современный процессор',
      ram: '4 GB',
      gpu: 'Не требуется',
      storage: '100 MB',
      os: 'Windows, Linux, macOS'
    },
    recommendedFor: 'Разработчики управления информационных технологий РУП «ПО «Белоруснефть»',
    isLTS: false,
  }
];

export const SAFETY_INCIDENTS: SafetyIncident[] = [
  {
    id: 'inc-1',
    title: 'Предотвращение обрыва пистолета (Anti-Driveaway)',
    category: 'nozzle_driveaway',
    severity: 'critical',
    description: 'Водитель сел в автомобиль и начал движение, забыв вернуть пистолет ТРК в гнездо. Нейросеть детектирует движение авто с пистолетом в баке за 80 миллисекунд.',
    reactionTime: '80 мс',
    automatedAction: 'Мгновенное перекрытие аварийного электромагнитного клапана ТРК, сирена на колонке и красный световой сигнал водителю.',
    preventedDamage: 'Экономия от 1 200 до 8 500 BYN на замене разрывной муфты, рукава ТРК и простое колонки.',
  },
  {
    id: 'inc-2',
    title: 'Детекция курения и открытого огня',
    category: 'smoking',
    severity: 'critical',
    description: 'Система компьютерного зрения обнаруживает сигарету, зажигалку, дым или вейп у водителя или пассажира в пределах взрывоопасной зоны 15м от ТРК.',
    reactionTime: '120 мс',
    automatedAction: 'Блокировка пуска топлива на соседних колонках, голосовое предупреждение через громкоговоритель АЗС, пуш-уведомление оператору.',
    preventedDamage: 'Предотвращение техногенной аварии, взрыва паров бензина и штрафов МЧС Республики Беларусь.',
  },
  {
    id: 'inc-3',
    title: 'Использование смартфона возле наливного люка',
    category: 'phone_usage',
    severity: 'medium',
    description: 'Распознавание позы человека (Pose Estimation): поднесение телефона к уху или набор текста в непосредственной близости от наливного пистолета.',
    reactionTime: '200 мс',
    automatedAction: 'Информационный сигнал на дисплее ТРК с напоминанием правил пожарной безопасности Белоруснефть.',
    preventedDamage: 'Соблюдение норм ПТЭ и ППБ АЗС Республики Беларусь.',
  },
  {
    id: 'inc-4',
    title: 'Блокировка проезда и оставленный транспорт',
    category: 'blockage',
    severity: 'high',
    description: 'Автомобиль заправлен, но водитель оставил машину на ТРК и ушел на длительное время, создавая затор в час-пик.',
    reactionTime: '180 сек (таймаут)',
    automatedAction: 'Уведомление в приложение «Заправка» владельцу, перемаршрутизация очереди на другие ТРК через LED-стелу.',
    preventedDamage: 'Повышение пропускной способности АЗС в час-пик на 18.4%.',
  }
];

export const BELORUSNEFT_NETWORK_STATS = {
  totalStations: 570,
  oilRegions: 6,
  dailyTransactions: 380000,
  drivePayUsers: 1250000,
  electricChargersMalanka: 680,
  anprAccuracyRate: 99.84,
  zeroClickTimeSavedSec: 45,
};
