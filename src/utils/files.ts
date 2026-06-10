/**
 * Карта файла:
 * - fileToAttachment — конвертирует File в base64 для API
 * - filesToAttachments — конвертирует массив файлов
 */

export interface FileAttachment {
  name: string;
  type: string;
  data: string;
}

const MAX_FILE_SIZE = 5 * 1024 * 1024;

/** Конвертирует File в base64-вложение для отправки на сервер */
export async function fileToAttachment(file: File): Promise<FileAttachment> {
  if (file.size > MAX_FILE_SIZE) {
    throw new Error(`Файл «${file.name}» слишком большой (макс. 5 МБ)`);
  }

  const buffer = await file.arrayBuffer();
  const bytes = new Uint8Array(buffer);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }

  return {
    name: file.name,
    type: file.type || 'application/octet-stream',
    data: btoa(binary),
  };
}

/** Конвертирует массив File в вложения для API */
export async function filesToAttachments(files: File[]): Promise<FileAttachment[]> {
  return Promise.all(files.map(fileToAttachment));
}
