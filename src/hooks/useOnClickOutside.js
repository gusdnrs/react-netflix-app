import { useEffect } from 'react';

/**
 * Hook to handle clicks outside of a specified element.
 * @param {*} ref - The ref of the element to detect outside clicks for.
 * @param {*} handler - The function to call when an outside click occurs.
 */
export const useOnClickOutside = (ref, handler) => {
    useEffect(() => {
        const listener = (event) => {
            // ref.current 또는 그 자식 요소를 클릭하면 아무것도 하지 않음
            if (!ref.current || ref.current.contains(event.target)) {
                return;
            }
            // ref.current가 아니면 handler 함수를 호출
            handler(event);
        };

        document.addEventListener("mousedown", listener);
        document.addEventListener("touchstart", listener);

        return () => {
            document.removeEventListener("mousedown", listener);
            document.removeEventListener("touchstart", listener);
        };
    }, [ref, handler]);
};