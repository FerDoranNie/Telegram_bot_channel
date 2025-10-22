
export enum Sender {
  USER = 'user',
  BOT = 'bot',
}

export interface Source {
  uri: string;
  title: string;
}

export interface Message {
  id: number;
  text: string;
  sender: Sender;
  sources: Source[];
}
