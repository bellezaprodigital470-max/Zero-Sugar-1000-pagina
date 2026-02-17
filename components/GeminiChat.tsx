
import React, { useState } from 'react';
import { GoogleGenAI } from "@google/genai";
import { Send, User, Bot, Loader2 } from 'lucide-react';

const GeminiChat: React.FC = () => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<{role: 'user' | 'bot', text: string}[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleSendMessage = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input;
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setInput('');
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Actúa como el asistente oficial de ventas del programa "REINICIO DE CERO AZÚCAR 1000". Tu objetivo es convencer amablemente al usuario de que este programa es ideal para ellos.
        Información clave:
        - 1000 recetas keto/sin azúcar.
        - Plan semanal inteligente.
        - Guía de postres permitidos.
        - Bono detox 7 días.
        - Bono lista de compras.
        - Bono snacks anti-ansiedad.
        - Precio especial: $6.99 (pago único).
        - Dirigido a: personas de 30 a 55 años.
        - Beneficios: Más energía, menos inflamación, bajar de peso sin hambre.
        Responde brevemente y en tono español latino amigable. Responde a esta duda: ${userMessage}`,
      });

      const botText = response.text || "Lo siento, tuve un pequeño inconveniente. ¿Podrías repetirme tu duda?";
      setMessages(prev => [...prev, { role: 'bot', text: botText }]);
    } catch (error) {
      console.error("Gemini Error:", error);
      setMessages(prev => [...prev, { role: 'bot', text: "¡Hola! Estoy recibiendo muchas consultas en este momento. Solo puedo decirte que la oferta de $6.99 es por tiempo limitado. ¡No te la pierdas!" }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-200 text-left">
      <div className="bg-slate-900 p-4 text-white flex items-center gap-3">
        <div className="bg-emerald-500 p-2 rounded-full">
          <Bot size={20} />
        </div>
        <div>
          <h3 className="font-bold text-sm">Asistente Virtual Reinicio</h3>
          <p className="text-[10px] text-slate-400">En línea ahora</p>
        </div>
      </div>
      
      <div className="h-64 overflow-y-auto p-6 space-y-4 bg-slate-50">
        {messages.length === 0 && (
          <p className="text-slate-400 text-center text-sm py-10">
            Pregunta cualquier cosa sobre el programa: "¿Cómo recibo las recetas?", "¿Sirve para mayores de 50?", etc.
          </p>
        )}
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] p-3 rounded-2xl text-sm ${
              msg.role === 'user' 
                ? 'bg-emerald-600 text-white rounded-tr-none' 
                : 'bg-white border border-slate-200 text-slate-700 shadow-sm rounded-tl-none'
            }`}>
              {msg.text}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white border border-slate-200 p-3 rounded-2xl rounded-tl-none flex items-center gap-2">
              <Loader2 className="animate-spin text-emerald-600" size={16} />
              <span className="text-xs text-slate-400 italic">Escribiendo...</span>
            </div>
          </div>
        )}
      </div>

      <div className="p-4 bg-white border-t border-slate-100 flex gap-2">
        <input 
          type="text" 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
          placeholder="Escribe tu duda aquí..."
          className="flex-1 bg-slate-100 rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
        />
        <button 
          onClick={handleSendMessage}
          className="bg-emerald-600 text-white p-2 rounded-xl hover:bg-emerald-700 transition-colors"
        >
          <Send size={18} />
        </button>
      </div>
    </div>
  );
};

export default GeminiChat;
