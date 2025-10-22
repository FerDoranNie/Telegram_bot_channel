
import React from 'react';
import { Message, Sender } from '../types';
import { UserIcon, BotIcon, LinkIcon } from './Icons';

interface ChatMessageProps {
  message: Message;
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const isUser = message.sender === Sender.USER;

  const messageContainerClasses = isUser
    ? 'flex items-end justify-end'
    : 'flex items-end';

  const messageBubbleClasses = isUser
    ? 'bg-blue-500 text-white rounded-lg rounded-br-none'
    : 'bg-white text-gray-800 rounded-lg rounded-bl-none';

  return (
    <div className={messageContainerClasses}>
      {!isUser && (
        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center mr-3">
          <BotIcon />
        </div>
      )}
      <div className={`max-w-md p-3 shadow ${messageBubbleClasses}`}>
        <p className="text-sm whitespace-pre-wrap">{message.text}</p>
        {message.sources && message.sources.length > 0 && (
          <div className="mt-3 pt-2 border-t border-white/20">
            <h4 className={`text-xs font-semibold mb-1 ${isUser ? 'text-blue-100' : 'text-gray-500'}`}>Fuentes:</h4>
            <ul className="space-y-1">
              {message.sources.map((source, index) => (
                <li key={index} className="flex items-start">
                  <span className={`flex-shrink-0 mr-2 mt-1 w-4 h-4 ${isUser ? 'text-blue-200' : 'text-gray-400'}`}>
                     <LinkIcon />
                  </span>
                  <a
                    href={source.uri}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`text-xs break-all hover:underline ${isUser ? 'text-blue-100' : 'text-blue-600'}`}
                  >
                    {source.title || source.uri}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
      {isUser && (
        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center ml-3">
          <UserIcon />
        </div>
      )}
    </div>
  );
};

export default ChatMessage;
