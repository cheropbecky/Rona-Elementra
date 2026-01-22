import React from 'react';
import useScrollReveal from '../hooks/useScrollReveal';

const Reveal = ({ children, className = '', delay = 0, direction = 'up' }) => {
    const [ref, isVisible] = useScrollReveal();

    const getDirectionClass = () => {
        switch (direction) {
            case 'up': return 'translate-y-10';
            case 'down': return '-translate-y-10';
            case 'left': return 'translate-x-10';
            case 'right': return '-translate-x-10';
            default: return 'translate-y-10';
        }
    };

    return (
        <div
            ref={ref}
            className={`transition-all duration-700 ease-out ${isVisible
                    ? 'opacity-100 translate-y-0 translate-x-0'
                    : `opacity-0 ${getDirectionClass()}`
                } ${className}`}
            style={{ transitionDelay: `${delay}ms` }}
        >
            {children}
        </div>
    );
};

export default Reveal;
