
import React, { useState, useEffect, useRef } from 'react';
import { Message, Sender, Source } from './types';
import { getTransportInfo } from './services/geminiService';
import MessageList from './components/MessageList';
import MessageInput from './components/MessageInput';
import { BotIcon } from './components/Icons';

const App: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: Date.now(),
      text: '¡Hola! Soy tu asistente para el transporte de la CDMX. Pregúntame sobre el estado del Metro o Metrobús para obtener información reciente de Twitter.',
      sender: Sender.BOT,
      sources: [],
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);

  const handleSendMessage = async (text: string) => {
    const userMessage: Message = {
      id: Date.now(),
      text,
      sender: Sender.USER,
      sources: [],
    };
    setMessages((prevMessages) => [...prevMessages, userMessage]);
    setIsLoading(true);

    try {
      const botResponse = await getTransportInfo(text);
      const botMessage: Message = {
        id: Date.now() + 1,
        text: botResponse.text,
        sender: Sender.BOT,
        sources: botResponse.sources,
      };
      setMessages((prevMessages) => [...prevMessages, botMessage]);
    } catch (error) {
      console.error('Error fetching transport info:', error);
      const errorMessage: Message = {
        id: Date.now() + 1,
        text: 'Lo siento, ocurrió un error al buscar la información. Por favor, intenta de nuevo.',
        sender: Sender.BOT,
        sources: [],
      };
      setMessages((prevMessages) => [...prevMessages, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-screen max-w-2xl mx-auto bg-gray-100 shadow-2xl">
      <header className="flex items-center p-4 bg-white border-b border-gray-200 shadow-sm">
        <div className="flex items-center justify-center w-10 h-10 bg-blue-500 rounded-full text-white">
          <BotIcon />
        </div>
        <div className="ml-4">
          <h1 className="text-lg font-semibold text-gray-800">CDMX Transport Bot</h1>
          <p className="text-sm text-green-500">Online</p>
        </div>
      </header>
      <MessageList messages={messages} isLoading={isLoading} />
      <MessageInput onSendMessage={handleSendMessage} isLoading={isLoading} />
    </div>
  );
};

export default App;
