// Convert React Native StyleSheet objects to CSS classes
export const createStyles = (styles) => {
  const styleMap = {};
  const styleSheet = document.createElement('style');
  let cssText = '';
  
  Object.keys(styles).forEach((key, index) => {
    const className = `rn-style-${index}-${key}`;
    styleMap[key] = className;
    const rules = styles[key];
    let cssRules = '';
    
    Object.keys(rules).forEach(prop => {
      const value = rules[prop];
      const webProp = prop.replace(/[A-Z]/g, m => `-${m.toLowerCase()}`);
      
      // Convert React Native specific props
      if (prop === 'flexDirection' && value === 'row') {
        cssRules += 'display: flex;flex-direction: row;';}
      else if (prop === 'flexDirection' && value === 'column') {
        cssRules += 'display: flex;flex-direction: column;'}
      else if (prop === 'justifyContent') {
        cssRules += `justify-content: ${value};`}
      else if (prop === 'alignItems') {
        cssRules += `align-items: ${value};`}
      else if (prop === 'flexWrap') {
        cssRules += `flex-wrap: ${value};`}
      else if (prop === 'backgroundColor') {
        cssRules += `background-color: ${value};`}
      else if (prop === 'borderRadius') {
        cssRules += `border-radius: ${typeof value === 'number' ? value + 'px' : value};`}
      else if (prop === 'padding' || prop === 'paddingVertical' || prop === 'paddingHorizontal' || prop === 'paddingTop' || prop === 'paddingBottom' || prop === 'paddingLeft' || prop === 'paddingRight') {
        if (prop === 'paddingVertical') {
          cssRules += `padding-top: ${typeof value === 'number' ? value + 'px' : value};padding-bottom: ${typeof value === 'number' ? value + 'px' : value};`}
        else if (prop === 'paddingHorizontal') {
          cssRules += `padding-left: ${typeof value === 'number' ? value + 'px' : value};padding-right: ${typeof value === 'number' ? value + 'px' : value};`}
        else cssRules += `${webProp}: ${typeof value === 'number' ? value + 'px' : value};`}
      else if (prop === 'margin' || prop === 'marginVertical' || prop === 'marginHorizontal' || prop === 'marginTop' || prop === 'marginBottom' || prop === 'marginLeft' || prop === 'marginRight') {
        if (prop === 'marginVertical') {
          cssRules += `margin-top: ${typeof value === 'number' ? value + 'px' : value};margin-bottom: ${typeof value === 'number' ? value + 'px' : value};`}
        else if (prop === 'marginHorizontal') {
          cssRules += `margin-left: ${typeof value === 'number' ? value + 'px' : value};margin-right: ${typeof value === 'number' ? value + 'px' : value};`}
        else cssRules += `${webProp}: ${typeof value === 'number' ? value + 'px' : value};`}
      else if (prop === 'width' || prop === 'height' || prop === 'top' || prop === 'left' || prop === 'bottom' || prop === 'right') {
        cssRules += `${webProp}: ${typeof value === 'number' ? value + 'px' : value};`}
      else if (prop === 'position') {
        cssRules += `position: ${value};`}
      else if (prop === 'shadowColor') {
        cssRules += `box-shadow: 0 0 0 0 ${value};`;}
      else if (prop === 'shadowOffset') {
        const offsetX = (rules.shadowOffset && rules.shadowOffset.width) || 0;
        const offsetY = (rules.shadowOffset && rules.shadowOffset.height) || 0;
        const radius = rules.shadowRadius || 0;
        const opacity = rules.shadowOpacity || 0;
        const color = rules.shadowColor || '#000';
        cssRules += `box-shadow: ${offsetX}px ${offsetY}px ${radius}px ${color}${opacity ? Math.round(opacity * 255).toString(16) : '33'};`;}
      else if (prop === 'elevation') {
        cssRules += `box-shadow: 0 ${Math.round(value / 2)}px ${value}px rgba(0,0,0,0.1);`;}
      else if (prop === 'color') {
        cssRules += `color: ${value};`}
      else if (prop === 'fontSize') {
        cssRules += `font-size: ${typeof value === 'number' ? value + 'px' : value};`}
      else if (prop === 'fontWeight') {
        cssRules += `font-weight: ${value};`}
      else if (prop === 'textAlign') {
        cssRules += `text-align: ${value};`}
      else if (prop === 'borderWidth') {
        cssRules += `border-width: ${typeof value === 'number' ? value + 'px' : value};`}
      else if (prop === 'borderColor') {
        cssRules += `border-color: ${value};`}
      else if (prop === 'borderTopWidth') {
        cssRules += `border-top-width: ${typeof value === 'number' ? value + 'px' : value};`}
      else if (prop === 'borderLeftWidth') {
        cssRules += `border-left-width: ${typeof value === 'number' ? value + 'px' : value};`}
      else if (prop === 'borderLeftColor') {
        cssRules += `border-left-color: ${value};`}
      else {
        cssRules += `${webProp}: ${typeof value === 'number' && !prop.includes('opacity') && !prop.includes('zIndex') ? value + 'px' : value};`}
    });
    
    cssText += `.${className} { ${cssRules} }\n`;
  });
  
  styleSheet.textContent = cssText;
  document.head.appendChild(styleSheet);
  
  return styleMap;
};
