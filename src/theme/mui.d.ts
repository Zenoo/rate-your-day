import '@mui/material/styles';

interface AlternatePalette {
  main: string;
  dark: string;
}

declare module '@mui/material/styles' {
  interface Theme {
    themeToggler: () => void;
  }

  interface ThemeOptions {
    themeToggler?: () => void;
  }

  interface Palette {
    alternate: AlternatePalette;
    cardShadow: string;
  }

  interface PaletteOptions {
    alternate?: AlternatePalette;
    cardShadow?: string;
  }

  interface TypeBackground {
    level1?: string;
    level2?: string;
  }
}
