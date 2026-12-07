/// <reference types="vite/client" />

// .env dosyalarındaki değişkenlerimizin tipleri.
// Vite'ın kendi ImportMetaEnv tanımıyla birleşir (declaration merging).
interface ImportMetaEnv {
  readonly VITE_API_BASE_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
