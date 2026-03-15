import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useContext, useEffect, useState } from 'react';

export const BACKEND_URL = 'http://10.10.7.85:8000';

const TARIFS = [
  { id: 'gold_6', label: 'Tarif gold + 6 oylik', months: 6 },
  { id: 'gold_3', label: 'Tarif gold 3 oylik', months: 3 },
  { id: 'gold_plus_12', label: 'Gold plus 12 oylik', months: 12 },
];

function generatePaymentSchedule(productSum, initialPayment, months, startDate) {
  const monthly = Math.round((productSum - initialPayment) / months);
  const schedule = [];
  const base = startDate ? new Date(startDate) : new Date();
  for (let i = 1; i <= months; i++) {
    const d = new Date(base);
    d.setMonth(d.getMonth() + i);
    schedule.push({
      num: i,
      date: d.toLocaleDateString('ru-RU'),
      amount: monthly,
    });
  }
  return schedule;
}

const initialApplications = [
  {
    id: 1,
    firstName: 'Aniqlanmagan',
    lastName: 'Mijoz',
    middleName: '',
    fullName: 'ANIQLANMAGAN MIJOZ',
    status: 'identifikatsiya',
    passportSeries: 'AB',
    passportNumber: '4190697',
    birthDate: '01.01.1990',
    phone1: '+998901234567',
    phone2: '+998901234568',
    phone3: '',
    tarif: 'gold_6',
    productSum: 5000000,
    paymentPeriod: 6,
    initialPayment: 800000,
    productName: 'Metan',
    hasPlasticCard: true,
    productImage: null,
    passportImage: null,
    note: 'Suvarchik bolip ishlidi',
    devices: [],
    createdAt: '26.02.2026, 11:13',
    citizenship: "O'zbekiston",
    passportValidUntil: '2030-01-01',
    passportGivenDate: '2020-01-01',
    passportGivenPlace: 'Toshkent shahar',
    gender: 'Erkak',
    birthPlace: 'Toshkent',
    jshshir: '12345678901234',
    contractNumber: null,
    cancelReason: '',
    signature: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8/5+hHgAHggJ/PchI7wAAAABJRU5ErkJggg==',
  },
  {
    id: 2,
    firstName: 'Tojiboy',
    lastName: 'Matqurbonov',
    middleName: 'Xasan o\'g\'li',
    fullName: 'MATQURBONOV TOJIBOY',
    status: 'tasdiqlandi',
    passportSeries: 'AA',
    passportNumber: '7654321',
    birthDate: '15.03.1988',
    phone1: '+998911234567',
    phone2: '+998931234567',
    phone3: '+998941234567',
    tarif: 'gold_plus_12',
    productSum: 12000000,
    paymentPeriod: 12,
    initialPayment: 2000000,
    productName: 'Samsung Galaxy S24',
    hasPlasticCard: true,
    productImage: null,
    passportImage: null,
    note: 'Suvarchik bolip ishlidi',
    devices: [{ id: 1, name: 'Trekerli qurilma A' }],
    createdAt: '20.02.2026, 09:45',
    citizenship: "O'zbekiston",
    passportValidUntil: '2029-06-15',
    passportGivenDate: '2019-06-15',
    passportGivenPlace: 'Samarqand viloyati',
    gender: 'Erkak',
    birthPlace: 'Samarqand',
    jshshir: '98765432101234',
    contractNumber: 64189,
    cancelReason: '',
  },
  {
    id: 3,
    firstName: 'Asadbek',
    lastName: 'Toxirov',
    middleName: "Marks o'g'li",
    fullName: 'TOXIROV ASADBEK',
    status: 'tasdiqlandi',
    passportSeries: 'AC',
    passportNumber: '3456789',
    birthDate: '22.07.1995',
    phone1: '+998901111111',
    phone2: '',
    phone3: '',
    tarif: 'gold_6',
    productSum: 9360000,
    paymentPeriod: 6,
    initialPayment: 1560000,
    productName: 'Metan',
    hasPlasticCard: false,
    productImage: null,
    passportImage: null,
    note: 'Treker mashin uzin odinda',
    devices: [],
    createdAt: '18.02.2026, 14:20',
    citizenship: "O'zbekiston",
    passportValidUntil: '2031-07-22',
    passportGivenDate: '2021-07-22',
    passportGivenPlace: 'Andijon viloyati',
    gender: 'Erkak',
    birthPlace: 'Andijon',
    jshshir: '45678901234567',
    contractNumber: 64190,
    cancelReason: '',
  },
  {
    id: 4,
    firstName: 'Jamshidbek',
    lastName: 'Jumaniyizov',
    middleName: "Alisher o'g'li",
    fullName: 'JUMANIYIZOV JAMSHIDBEK',
    status: 'tasdiqlandi',
    passportSeries: 'AB',
    passportNumber: '2345678',
    birthDate: '10.11.1992',
    phone1: '+998902222222',
    phone2: '+998912222222',
    phone3: '',
    tarif: 'gold_3',
    productSum: 6000000,
    paymentPeriod: 3,
    initialPayment: 1500000,
    productName: 'LG TV 55"',
    hasPlasticCard: true,
    productImage: null,
    passportImage: null,
    note: "Mashin odinda",
    devices: [],
    createdAt: '15.02.2026, 10:00',
    citizenship: "O'zbekiston",
    passportValidUntil: '2028-11-10',
    passportGivenDate: '2018-11-10',
    passportGivenPlace: 'Farg\'ona viloyati',
    gender: 'Erkak',
    birthPlace: "Farg'ona",
    jshshir: '10987654321098',
    contractNumber: 64191,
    cancelReason: '',
  },
  {
    id: 5,
    firstName: 'Suhrobbek',
    lastName: 'Safarov',
    middleName: "Mansur o'g'li",
    fullName: 'SAFAROV SUHROBBEK',
    status: 'tasdiqlandi',
    passportSeries: 'AD',
    passportNumber: '9876543',
    birthDate: '05.05.1993',
    phone1: '+998903333333',
    phone2: '',
    phone3: '',
    tarif: 'gold_plus_12',
    productSum: 18000000,
    paymentPeriod: 12,
    initialPayment: 3000000,
    productName: 'iPhone 16 Pro',
    hasPlasticCard: true,
    productImage: null,
    passportImage: null,
    note: '',
    devices: [{ id: 1, name: 'GPS Tracker B' }],
    createdAt: '12.02.2026, 16:30',
    citizenship: "O'zbekiston",
    passportValidUntil: '2029-05-05',
    passportGivenDate: '2019-05-05',
    passportGivenPlace: 'Namangan viloyati',
    gender: 'Erkak',
    birthPlace: 'Namangan',
    jshshir: '55443322110099',
    contractNumber: 64192,
    cancelReason: '',
  },
  {
    id: 6,
    firstName: 'Anvar',
    lastName: 'Abduraxmanov',
    middleName: "Sobit o'g'li",
    fullName: 'ABDURAXMANOV ANVAR',
    status: 'tasdiqlandi',
    passportSeries: 'BA',
    passportNumber: '1122334',
    birthDate: '18.09.1985',
    phone1: '+998904444444',
    phone2: '+998914444444',
    phone3: '',
    tarif: 'gold_6',
    productSum: 7500000,
    paymentPeriod: 6,
    initialPayment: 1000000,
    productName: 'Kir yuvish mashinasi',
    hasPlasticCard: false,
    productImage: null,
    passportImage: null,
    note: 'Mashin uzini odinda',
    devices: [],
    createdAt: '10.02.2026, 08:15',
    citizenship: "O'zbekiston",
    passportValidUntil: '2027-09-18',
    passportGivenDate: '2017-09-18',
    passportGivenPlace: 'Xorazm viloyati',
    gender: 'Erkak',
    birthPlace: 'Xorazm',
    jshshir: '99887766554433',
    contractNumber: 64193,
    cancelReason: '',
  },
  {
    id: 7,
    firstName: 'Hamza',
    lastName: 'Matchanov',
    middleName: "Bekhzod o'g'li",
    fullName: 'MATCHANOV HAMZA',
    status: 'identifikatsiya',
    passportSeries: 'BB',
    passportNumber: '5566778',
    birthDate: '30.12.1997',
    phone1: '+998905555555',
    phone2: '',
    phone3: '',
    tarif: 'gold_3',
    productSum: 4000000,
    paymentPeriod: 3,
    initialPayment: 500000,
    productName: 'Muzlatgich',
    hasPlasticCard: true,
    productImage: null,
    passportImage: null,
    note: '',
    devices: [],
    createdAt: '28.02.2026, 11:00',
    citizenship: "O'zbekiston",
    passportValidUntil: '2033-12-30',
    passportGivenDate: '2023-12-30',
    passportGivenPlace: 'Surxondaryo viloyati',
    gender: 'Erkak',
    birthPlace: 'Surxondaryo',
    jshshir: '77665544332211',
    contractNumber: null,
    cancelReason: '',
  },
  {
    id: 8,
    firstName: 'Dilnoza',
    lastName: 'Yusupova',
    middleName: "Akbar qizi",
    fullName: 'YUSUPOVA DILNOZA',
    status: 'bekor',
    passportSeries: 'AC',
    passportNumber: '8877665',
    birthDate: '14.06.1994',
    phone1: '+998906666666',
    phone2: '',
    phone3: '',
    tarif: 'gold_6',
    productSum: 6000000,
    paymentPeriod: 6,
    initialPayment: 800000,
    productName: 'Konditsioner',
    hasPlasticCard: false,
    productImage: null,
    passportImage: null,
    note: '',
    devices: [],
    createdAt: '05.02.2026, 13:45',
    citizenship: "O'zbekiston",
    passportValidUntil: '2030-06-14',
    passportGivenDate: '2020-06-14',
    passportGivenPlace: 'Buxoro viloyati',
    gender: 'Ayol',
    birthPlace: 'Buxoro',
    jshshir: '11223344556677',
    contractNumber: null,
    cancelReason: 'Daromad manbai tasdiqlanmadi',
  },
  {
    id: 9,
    firstName: 'Zafar',
    lastName: 'Rahimov',
    middleName: "Ismoil o'g'li",
    fullName: 'RAHIMOV ZAFAR',
    status: 'identifikatsiya',
    passportSeries: 'AD',
    passportNumber: '3344556',
    birthDate: '20.04.1991',
    phone1: '+998907777777',
    phone2: '',
    phone3: '',
    tarif: 'gold_plus_12',
    productSum: 15000000,
    paymentPeriod: 12,
    initialPayment: 2500000,
    productName: 'MacBook Air M2',
    hasPlasticCard: true,
    productImage: null,
    passportImage: null,
    note: '',
    devices: [],
    createdAt: '01.03.2026, 09:30',
    citizenship: "O'zbekiston",
    passportValidUntil: '2032-04-20',
    passportGivenDate: '2022-04-20',
    passportGivenPlace: 'Toshkent shahri',
    gender: 'Erkak',
    birthPlace: 'Toshkent',
    jshshir: '33445566778899',
    contractNumber: null,
    cancelReason: '',
    plasticCardNumber: '',
    plasticCardHolder: '',
    plasticCardExpiry: '',
  },
];

function buildApplications(apps) {
  return apps.map((app) => ({
    ...app,
    paymentSchedule: generatePaymentSchedule(
      app.productSum,
      app.initialPayment,
      app.paymentPeriod,
      new Date()
    ),
  }));
}

const initialPayments = [
  {
    id: 101,
    applicationId: 2,
    contractNumber: 64189,
    date: '01.03.2026',
    amount: 833334,
    note: '',
  },
];

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [applications, setApplications] = useState(buildApplications(initialApplications));
  const [payments, setPayments] = useState(initialPayments);
  const [nextId, setNextId] = useState(10);
  const [user, setUser] = useState<{ username: string; token: string; ican_pass: string } | null>(null);
  const [isAuthLoading, setIsAuthLoading] = useState(true);

  // Restore saved session on app start
  useEffect(() => {
    AsyncStorage.getItem('auth_user').then((raw) => {
      if (raw) {
        try {
          const parsed = JSON.parse(raw);
          // Validate session has required fields (ican_pass added in newer version)
          if (parsed?.username && parsed?.token && parsed?.ican_pass) {
            setUser(parsed);
          } else {
            // Old session — clear it so user re-logs in and gets full session
            AsyncStorage.removeItem('auth_user');
          }
        } catch { }
      }
    }).finally(() => setIsAuthLoading(false));
  }, []);

  async function login(username: string, password: string) {
    const resp = await fetch(`${BACKEND_URL}/external/ican/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    });
    const data = await resp.json();
    if (!resp.ok) throw new Error(data.detail || data.message || "Login yoki parol noto'g'ri");
    if (!data.token) throw new Error("Login yoki parol noto'g'ri");
    // Store password too so we can pass it as X-Ican-Pass header for proxy calls
    const userData = { username, token: data.token, ican_pass: password };
    setUser(userData);
    await AsyncStorage.setItem('auth_user', JSON.stringify(userData));
    return userData;
  }

  async function logout() {
    setUser(null);
    await AsyncStorage.removeItem('auth_user');
  }

  async function addApplication(data) {
    const id = nextId;
    setNextId((n) => n + 1);
    const now = new Date();
    const dateStr = `${now.getDate().toString().padStart(2, '0')}.${(now.getMonth() + 1).toString().padStart(2, '0')}.${now.getFullYear()}, ${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;

    const newApp = {
      ...data,
      id,
      status: 'identifikatsiya',
      fullName: data.fullName || `${data.lastName.toUpperCase()} ${data.firstName.toUpperCase()}`,
      createdAt: dateStr,
      contractNumber: null,
      cancelReason: '',
      paymentSchedule: generatePaymentSchedule(
        data.productSum,
        data.initialPayment,
        data.paymentPeriod,
        new Date()
      ),
    };

    // Simplified error translator for ICAN
    const icanErrorMap: Record<string, string> = {
      'Значение поля Сумма контракта должно быть не меньше 1000.': 'Summa miqdori 1000 dan kam bo\'lmasligi kerak',
      'Значение поля ПИНФЛ неверно.': 'JSHSHIR (PINFL) noto\'g\'ri kiritilgan',
      'Выбранная компания не найдена.': 'Kompaniya topilmadi',
      'Поле должно содержать только латинские заглавные буквы': 'Faqat lotin bosh harflari bilan kiriting',
    };

    function translateError(msg: string) {
      for (const [key, val] of Object.entries(icanErrorMap)) {
        if (msg.includes(key)) return val;
      }
      return msg;
    }

    // Proxy request to backend
    try {
      const resp = await fetch(`${BACKEND_URL}/external/ican/ican-credits/create`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (!resp.ok) {
        const errData = await resp.json();
        if (resp.status === 422 && errData.errors) {
          const firstError = Object.values(errData.errors)[0];
          const rawMsg = Array.isArray(firstError) ? firstError[0] : JSON.stringify(firstError);
          throw new Error(translateError(rawMsg));
        }
        throw new Error(errData.detail || "Ariza yaratishda xato yuz berdi");
      }

      // Update local state only if backend call succeeds
      setApplications((prev) => [newApp, ...prev]);
      return id;
    } catch (error: any) {
      // Changed to warn so it doesn't show Red Screen in development
      console.warn("Add application error:", error.message);
      throw error;
    }
  }

  function updateApplicationStatus(id, status, extra = {}) {
    setApplications((prev) =>
      prev.map((a) => {
        if (a.id !== id) return a;
        const updated = { ...a, status, ...extra };
        if (status === 'tasdiqlandi' && !a.contractNumber) {
          updated.contractNumber = 64000 + id;
        }
        return updated;
      })
    );
  }

  function updateApplicationData(id, data) {
    setApplications((prev) =>
      prev.map((a) => (a.id === id ? { ...a, ...data } : a))
    );
  }

  function addDeviceToApplication(id, device) {
    setApplications((prev) =>
      prev.map((a) => {
        if (a.id !== id) return a;
        return { ...a, devices: [...a.devices, device] };
      })
    );
  }

  function removeDeviceFromApplication(appId, deviceId) {
    setApplications((prev) =>
      prev.map((a) => {
        if (a.id !== appId) return a;
        return { ...a, devices: a.devices.filter((d) => d.id !== deviceId) };
      })
    );
  }

  function addPayment(applicationId, amount) {
    const app = applications.find((a) => a.id === applicationId);
    if (!app) return;
    const now = new Date();
    const dateStr = `${now.getDate().toString().padStart(2, '0')}.${(now.getMonth() + 1).toString().padStart(2, '0')}.${now.getFullYear()}`;
    setPayments((prev) => [
      ...prev,
      {
        id: Date.now(),
        applicationId,
        contractNumber: app.contractNumber,
        date: dateStr,
        amount,
        note: '',
      },
    ]);
    return amount;
  }

  function getDebt(applicationId) {
    const app = applications.find((a) => a.id === applicationId);
    if (!app) return 0;
    const paid = payments.filter((p) => p.applicationId === applicationId).reduce((s, p) => s + p.amount, 0);
    const total = app.productSum - app.initialPayment;
    return total - paid; // negative = surplus/credit
  }

  function getContractApplications() {
    return applications.filter((a) => a.status === 'tasdiqlandi');
  }

  return (
    <AppContext.Provider
      value={{
        applications, payments, TARIFS,
        user, login, logout, isAuthLoading,
        addApplication, updateApplicationStatus, updateApplicationData,
        addDeviceToApplication, removeDeviceFromApplication,
        addPayment, getDebt, getContractApplications,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  return useContext(AppContext);
}

export { TARIFS };

