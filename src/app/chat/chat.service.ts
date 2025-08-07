import { HttpClient, HttpHeaders } from "@angular/common/http";
import { Injectable } from "@angular/core";

@Injectable({ providedIn: 'root' })
export class ChatService {
  private apiKey = "AIzaSyCtH0olUsLPYTi5tZ5PXmPsr_n8NYY0tDg";
  private url = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent';

  constructor(private http: HttpClient) {}

  sendMessage(prompt: string) {
    const body = {
      contents: [
        {
          role: 'user',
          parts: [{ text: prompt }]
        }
      ]
    };

    const headers = new HttpHeaders({
      'Content-Type': 'application/json'
    });

    return this.http.post<any>(`${this.url}?key=${this.apiKey}`, body, { headers });
  }
}