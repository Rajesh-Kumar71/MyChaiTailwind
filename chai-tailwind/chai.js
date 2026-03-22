const ChaiEngine = (() => {
    
    const styleMap = {
        
        'p': 'padding', 'pt': 'paddingTop', 'pb': 'paddingBottom', 'pl': 'paddingLeft', 'pr': 'paddingRight',
        'm': 'margin', 'mt': 'marginTop', 'mb': 'marginBottom', 'ml': 'marginLeft', 'mr': 'marginRight',
        
       
        'bg': 'backgroundColor', 'color': 'color', 'fs': 'fontSize', 'fw': 'fontWeight', 'ta': 'textAlign', 'lh': 'lineHeight',
        
                
        'br': 'borderRadius', 'bw': 'borderWidth', 'bs': 'borderStyle', 'bc': 'borderColor', 'b': 'border',
        
       
        'd': 'display', 'w': 'width', 'h': 'height', 'op': 'opacity', 'v': 'visibility',
        'jc': 'justifyContent', 'ai': 'alignItems', 'fd': 'flexDirection', 'gap': 'gap',
        'pos': 'position', 't': 'top', 'l': 'left', 'r': 'right', 'btm': 'bottom', 'z': 'zIndex'
    };

    const parseClass = (className) => {
        const parts = className.split('-');
        if (parts.length < 3) return null;
        
        const shortProp = parts[1];
        
        const value = parts.slice(2).join(' '); 
        
        return {
            property: styleMap[shortProp] || shortProp,
            value: value
        };
    };

    return {
        apply: (selector = '[class*="chai-"]') => {
            document.querySelectorAll(selector).forEach(el => {
                if (!el.dataset.chaiOriginal) el.dataset.chaiOriginal = el.className;

                Array.from(el.classList).forEach(cls => {
                    if (cls.startsWith('chai-')) {
                        const style = parseClass(cls);
                        if (style) {
                            el.style[style.property] = style.value;
                            el.classList.remove(cls);
                        }
                    }
                });
            });
        },
        reset: () => {
            document.querySelectorAll('[data-chai-original]').forEach(el => {
                el.className = el.dataset.chaiOriginal;
                Object.values(styleMap).forEach(prop => el.style[prop] = '');
                delete el.dataset.chaiOriginal;
            });
        }
    };
})();
