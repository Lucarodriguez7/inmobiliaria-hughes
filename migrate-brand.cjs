/**
 * Script de migración de marca: Puntos Cardinales → Inmobiliaria Hughes
 * Ejecutar con: node migrate-brand.cjs
 */
const fs = require('fs');
const path = require('path');

const FILES = [
  'src/components/Footer/Footer.jsx',
  'src/components/Preloader/Preloader.jsx',
  'src/pages/Home.jsx',
  'src/pages/Contacto.jsx',
  'src/pages/Nosotros.jsx',
  'src/pages/Tasaciones.jsx',
  'src/pages/PropertyDetail.jsx',
  'src/pages/Catalog.jsx',
  'src/pages/AdminPanel.jsx',
];

// Orden importa: reemplazos más específicos primero
const REPLACEMENTS = [
  // ═══════════════════════════════════════════
  // 1. COLORES DORADOS → VERDE OLIVA
  // ═══════════════════════════════════════════
  
  // Tonos dorados del gradiente (de más claro a más oscuro)
  ['#FDEAA8', '#D4E36A'],       // Gold light → Green light
  ['#E8D48B', '#D4E36A'],       // Gold light alt → Green light  
  ['#C9A84C', '#C2D24B'],       // Gold main → Green main
  ['#C5A044', '#C2D24B'],       // Gold alt → Green main
  ['#8B6914', '#8FA622'],       // Gold dark → Green dark
  
  // rgba con valores gold (201,168,76) → green (194,210,75)
  ['rgba(201,168,76,', 'rgba(194,210,75,'],
  ['rgba(201, 168, 76,', 'rgba(194, 210, 75,'],
  
  // ═══════════════════════════════════════════
  // 2. NOMBRE DE MARCA
  // ═══════════════════════════════════════════
  
  // Textos completos primero  
  ['Puntos Cardinales Bienes Raíces', 'Inmobiliaria Hughes'],
  ['Puntos Cardinales Bienes Raices', 'Inmobiliaria Hughes'],
  ['Puntos Cardinalespropiedades', 'inmobiliariahughes'],
  ['Puntos Cardinales', 'Inmobiliaria Hughes'],
  ['puntoscardinalesbienesraices', 'inmobiliariahughes'],
  ['puntoscardinales', 'inmobiliariahughes'],
  ['PuntosCardinalesBienesRaices', 'InmobiliariaHughes'],
  ['@puntoscardinalesbienesraices', '@inmobiliariahughes'],
  ['puntoscardinales-css', 'inmobiliariahughes-css'],
  
  // ═══════════════════════════════════════════
  // 3. DATOS DE CONTACTO
  // ═══════════════════════════════════════════
  
  // WhatsApp / Teléfono
  ['https://wa.me/5492945441507', 'https://wa.me/5492473505470'],
  ['+54 9 2945 441507', '+54 9 2473 50-5470'],
  ['+5492945441507', '+5492473505470'],
  ['tel:+5492945441507', 'tel:+5492473505470'],
  
  // Instagram
  ['https://www.instagram.com/inmobiliariahughes', 'https://www.instagram.com/inmobiliariahughes'],
  ['@inmobiliariahughes', '@inmobiliariahughes'],
  
  // Linktree (eliminar referencia vieja)
  ['https://linktr.ee/InmobiliariaHughesBienesRaices', 'https://www.instagram.com/inmobiliariahughes'],
  ['linktr.ee/InmobiliariaHughesBienesRaices', '@inmobiliariahughes'],
  
  // Ubicación
  ['Gandhi 3800, Parque Camet', 'Rivadavia 180'],
  ['Av. Jara 599 esq. Ituzaingó', 'Rivadavia 180'],
  ['la Patagonia Argentina, Argentina', 'Hughes, Santa Fe, Argentina'],
  ['la Patagonia Argentina', 'Hughes, Santa Fe'],
  ['Patagonia Argentina', 'Hughes, Santa Fe'],
  ['Mar del Plata', 'Hughes, Santa Fe'],
  
  // Gmail
  ['inmobiliariahughes@gmail.com', 'inmobiliariahughes@gmail.com'],
  
  // Google Maps (actualizar a Hughes, Santa Fe)
  ['https://maps.google.com/maps?q=Gandhi+3800,+Mar+del+Plata,+Argentina', 'https://maps.google.com/maps?q=Rivadavia+180,+Hughes,+Santa+Fe,+Argentina'],
  ['Gandhi 3800, la Patagonia Argentina, Argentina', 'Rivadavia 180, Hughes, Santa Fe, Argentina'],
  
  // ═══════════════════════════════════════════
  // 4. TEXTOS HERO
  // ═══════════════════════════════════════════
  
  // Keyframe names (cosmético)
  ['goldShift', 'greenShift'],
  ['goldShift', 'greenShift'],
  ['preGoldShift', 'preGreenShift'],
  ['goldShift', 'greenShift'],
  ['GoldShift', 'GreenShift'],
  
  // CSS variable names
  ['--gold-1', '--green-1'],
  ['--gold-2', '--green-2'],
  ['--gold-3', '--green-3'],
];

let totalChanges = 0;

FILES.forEach(file => {
  const fullPath = path.join(__dirname, file);
  if (!fs.existsSync(fullPath)) {
    console.log(`⚠ Archivo no encontrado: ${file}`);
    return;
  }
  
  let content = fs.readFileSync(fullPath, 'utf-8');
  let fileChanges = 0;
  
  REPLACEMENTS.forEach(([from, to]) => {
    const count = content.split(from).length - 1;
    if (count > 0) {
      content = content.split(from).join(to);
      fileChanges += count;
    }
  });
  
  if (fileChanges > 0) {
    fs.writeFileSync(fullPath, content, 'utf-8');
    console.log(`✓ ${file}: ${fileChanges} reemplazos`);
    totalChanges += fileChanges;
  } else {
    console.log(`- ${file}: sin cambios`);
  }
});

console.log(`\n═══════════════════════════════════`);
console.log(`Total: ${totalChanges} reemplazos aplicados`);
console.log(`═══════════════════════════════════`);
