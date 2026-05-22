export {};

declare global {

  interface Window {

    electronAPI: {

      invoke: <T = any>(
        channel: string,
        data?: any
      ) => Promise<T>;

      exportPdf: (
        payload: {
          html: string;
          variant:
            | 'print'
            | 'ebook';
        }
      ) => Promise<void>;
    };
  }
}