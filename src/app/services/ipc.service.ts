import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class IpcService {

  async invoke<T>(
    channel: string,
    data?: any
  ): Promise<T> {

    return await window
      .electronAPI
      .invoke<T>(
        channel,
        data
      );
  }
}