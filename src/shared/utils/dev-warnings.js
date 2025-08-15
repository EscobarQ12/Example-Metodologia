/**
 * Utilidades para validaciones de desarrollo y SEO
 * Cambiar IS_DEVELOPMENT a false para producción
 */

// Constante de desarrollo - cambiar a false en producción
const IS_DEVELOPMENT = true;

/**
 * Muestra advertencia solo en desarrollo
 * @param {boolean} condition - Condición que debe cumplirse para mostrar warning
 * @param {string} message - Mensaje de advertencia
 */
export const devWarn = (condition, message) => {
  if (IS_DEVELOPMENT && condition) {
    console.warn(`🚨 [Dev Warning]: ${message}`);
  }
};

/**
 * Validaciones específicas para accesibilidad
 */
export const a11yWarn = {
  missingLabel: (componentName, hasLabel) => 
    devWarn(!hasLabel, `${componentName} requiere un label o aria-label para accesibilidad.`),
    
  iconOnlyButton: (hasIcon, hasLabel) =>
    devWarn(hasIcon && !hasLabel, "Botón con solo icono requiere 'aria-label' para lectores de pantalla."),
    
  missingAlt: (componentName, hasAlt) =>
    devWarn(!hasAlt, `${componentName} requiere 'alt' para accesibilidad.`),
    
  emptyContent: (componentName, hasContent) =>
    devWarn(!hasContent, `${componentName} está vacío, considera agregar contenido o aria-label.`)
};

/**
 * Validaciones específicas para SEO
 */
export const seoWarn = {
  missingHeading: (level, hasContent) =>
    devWarn(!hasContent, `Heading h${level} está vacío - importante para SEO.`),
    
  longTitle: (title, maxLength = 60) =>
    devWarn(title && title.length > maxLength, `Título muy largo (${title.length} chars). SEO recomienda menos de ${maxLength}.`),
    
  noMetaDescription: (hasDescription) =>
    devWarn(!hasDescription, "Falta meta description - importante para SEO.")
};
