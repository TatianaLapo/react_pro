export interface ClickData {
  startTime: number | null;
  clickCount: number;
}

export interface FocusTrackerData {
  clickCount: number;
  actualInputTarget:
    (EventTarget & (HTMLInputElement | HTMLTextAreaElement)) | null;
}
