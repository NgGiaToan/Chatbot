import { Component } from "@angular/core";
import { Message } from "./message.interface";
import { ChatService } from "./chat.service";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';



@Component({
  selector: 'app-chat',
  imports: [CommonModule, FormsModule],
  templateUrl: './chat.component.html',
})
export class ChatComponent {
  darkMode = true;

  changMode(){
    console.log(this.darkMode)
    this.darkMode = !this.darkMode;
  }

  userMessage = '';
  messages: { sender: string, text: string }[] = [];

  constructor(private chatService: ChatService) {}

  send() {
    const msg = this.userMessage.trim();
    if (!msg) return;

    this.messages.push({ sender: 'user', text: msg });
    this.userMessage = '';

    console.log('question: ',msg);

    this.chatService.sendMessage(msg).subscribe((res: any) => {
      const reply = res.candidates?.[0]?.content?.parts?.[0]?.text ?? '(No reply)';
      console.log("res: ",res)
      this.messages.push({ sender: 'bot', text: reply });
    });
  }
}