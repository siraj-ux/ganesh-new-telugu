/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_GTM_ID?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

declare module "react-gtm-module" {
  export interface TagManagerArgs {
    gtmId: string;
    events?: Record<string, unknown>;
    dataLayer?: Record<string, unknown>;
    dataLayerName?: string;
    auth?: string;
    preview?: string;
  }

  const TagManager: {
    initialize: (args: TagManagerArgs) => void;
    dataLayer: (args: { dataLayer: Record<string, unknown>; dataLayerName?: string }) => void;
  };

  export default TagManager;
}
