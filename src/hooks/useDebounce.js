import { useState, useEffect } from 'react';

/**
 * 디바운스 훅
 * @param {*} value 
 * @param {*} delay 
 * @returns 
 * 
 * value가 변경되고 delay 시간동안 추가적인 변경이 없을 때 debounceValue를 업데이트
 */
export const useDebounce = (value, delay) => {
    const [debounceValue, setDebounceValue] = useState(value);

    /**
     * value, delay가 변경될 때마다 타이머를 설정
     * 타이머가 완료되면 debounceValue를 업데이트
     */
    useEffect(() => {

        const handler = setTimeout(() => {
            setDebounceValue(value);
        }, delay);

        /**
         * value, delay가 변경될 때마다 타이머를 클리어
         */
        return () => {
            clearTimeout(handler);
        }
    }, [value, delay])


    return debounceValue;
}