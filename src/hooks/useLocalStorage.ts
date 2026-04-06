import { useState, useEffect } from 'react';

export function useLocalStorage<T>(key: string, initialValue: T) {
  // rerender-lazy-state-init 적용: 함수형 업데이트로 초기 렌더링 최적화
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key);
      // 데이터가 있으면 파싱해서 쓰고, 없으면 초기값 반환
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      // JSON.parse 에러 등이 날 경우 안전하게 초기값 반환
      console.error("로컬 스토리지 읽기 에러:", error);
      return initialValue;
    }
  });

    useEffect(() => {
        try {
            window.localStorage.setItem(key, JSON.stringify(storedValue));
        } catch (error) {
            console.error("로컬 스토리지 쓰기 에러:", error);
        }
    }, [key, storedValue]); // key나 storedValue가 바뀔 때마다 로컬 스토리지 업데이트

    return [storedValue, setStoredValue] as const; // 튜플 형태로 반환

}