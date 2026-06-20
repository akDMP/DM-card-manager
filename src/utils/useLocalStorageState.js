import { useEffect, useState } from "react";

// localStorage と同期する useState。
// 初回マウント時に保存済みの値を読み込み、以後は変更ごとに書き込む。
export function useLocalStorageState(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const raw = localStorage.getItem(key);
      return raw !== null ? JSON.parse(raw) : initialValue;
    } catch (err) {
      console.warn(`localStorage の読み込みに失敗しました (key: ${key})`, err);
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (err) {
      console.warn(`localStorage の書き込みに失敗しました (key: ${key})`, err);
    }
  }, [key, value]);

  return [value, setValue];
}
