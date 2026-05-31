export function toBinary(str) {
  return str.toUpperCase().split('').map(c => ({
    char: c,
    bits: c.charCodeAt(0).toString(2).padStart(8, '0'),
  }));
}

export function xorEncrypt(rows, key = '10101010') {
  return rows.map(r => ({
    ...r,
    encrypted: r.bits.split('').map((b, i) =>
      (parseInt(b) ^ parseInt(key[i % key.length])).toString()
    ).join(''),
  }));
}

export function calcSignalQuality({ frequency, distance, angle, lighting }) {
  let q = 100;
  q -= (distance / 200) * 30;
  q -= frequency === 'high' ? 20 : frequency === 'low' ? 5 : 0;
  q -= (Math.abs(angle) / 90) * 25;
  q -= (lighting / 100) * 20;
  q = Math.max(5, Math.min(100, q));
  const errorRate = Math.max(0, Math.min(30, (100 - q) * 0.3));
  const status = q < 40 ? 'სუსტი სიგნალი' : q < 70 ? 'ხმაურიანი' : 'სტაბილური';
  return { quality: Math.round(q), errorRate: Math.round(errorRate * 10) / 10, status };
}

export const ENCRYPTION_KEY = '10101010';

export const STAGE_LABELS = [
  'ბინარულ კოდად გარდაქმნა',
  'დაშიფვრა',
  'სინათლის იმპულსებით გადაცემა',
  'მიმღების მიერ სიგნალის აღქმა',
  'გაშიფვრა',
  'შეტყობინება მიღებულია',
];
