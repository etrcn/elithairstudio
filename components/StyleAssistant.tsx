
import React, { useState, useRef } from 'react';
import { getStyleAdvice } from '../services/geminiService';

const StyleAssistant: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [response, setResponse] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [image, setImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt && !image) return;

    setIsLoading(true);
    setResponse('');
    
    const base64Image = image ? image.split(',')[1] : undefined;
    
    const advice = await getStyleAdvice(prompt || "Welcher Haarschnitt passt zu mir?", base64Image);
    setResponse(advice);
    setIsLoading(false);
  };

  return (
    <section id="ai-assistant" className="py-24 bg-white overflow-hidden border-t border-stone-100">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-start">
        <div>
          <span className="inline-block px-4 py-1 bg-blue-50 rounded-full text-blue-700 text-xs font-bold uppercase tracking-widest mb-4">
            KI-Innovation
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6 text-blue-950">Dein persönlicher Style-Berater</h2>
          <p className="text-stone-500 text-lg mb-8 leading-relaxed">
            Unsicher beim nächsten Look? Unsere künstliche Intelligenz analysiert deine Wünsche und gibt dir eine professionelle Empfehlung, bevor du auf dem Stuhl Platz nimmst.
          </p>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="relative">
              <label className="block text-xs font-bold uppercase tracking-widest text-stone-400 mb-2">Deine Vorstellungen</label>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="z.B. Ich möchte etwas Modernes, das mein Gesicht schmaler wirken lässt..."
                className="w-full bg-stone-50 border border-stone-200 rounded-2xl p-4 text-blue-950 placeholder-stone-300 focus:outline-none focus:ring-2 focus:ring-blue-950/5 focus:border-blue-950 transition-all resize-none h-32"
              />
            </div>
            
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="flex items-center space-x-2 bg-stone-100 hover:bg-stone-200 text-stone-700 px-5 py-3 rounded-xl transition-all font-medium"
              >
                <i className="fas fa-camera"></i>
                <span>Foto hochladen</span>
              </button>
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleImageUpload} 
                className="hidden" 
                accept="image/*"
              />
              
              <button
                type="submit"
                disabled={isLoading}
                className="flex-1 bg-blue-950 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-900 transition-all flex items-center justify-center space-x-2 shadow-lg shadow-blue-950/10"
              >
                {isLoading ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                ) : (
                  <>
                    <span>Beratung anfordern</span>
                    <i className="fas fa-sparkles"></i>
                  </>
                )}
              </button>
            </div>
            
            {image && (
              <div className="mt-4 flex items-center p-3 bg-stone-50 rounded-xl border border-stone-100">
                <img src={image} alt="Preview" className="w-16 h-16 object-cover rounded-lg border border-stone-200" />
                <div className="ml-4 flex-1">
                  <p className="text-xs font-bold text-blue-950">Foto ausgewählt</p>
                  <p className="text-xs text-stone-400">Wird für die Analyse verwendet</p>
                </div>
                <button 
                  onClick={() => setImage(null)}
                  className="bg-stone-200 text-stone-500 w-8 h-8 rounded-full hover:bg-red-100 hover:text-red-500 transition-colors"
                >
                  <i className="fas fa-times"></i>
                </button>
              </div>
            )}
          </form>
        </div>

        <div className="relative sticky top-32">
          <div className="absolute -inset-4 bg-blue-50/50 rounded-[2rem] blur-2xl -z-10"></div>
          <div className="bg-white p-8 rounded-3xl border border-stone-100 shadow-xl min-h-[400px] flex flex-col">
            {response ? (
              <div className="animate-fade-in">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-10 h-10 bg-blue-950 rounded-full flex items-center justify-center text-white">
                    <i className="fas fa-magic text-sm"></i>
                  </div>
                  <div>
                    <h4 className="text-blue-950 font-bold leading-tight">KI-Empfehlung</h4>
                    <p className="text-[10px] text-stone-400 uppercase tracking-widest">Exklusiv für dich erstellt</p>
                  </div>
                </div>
                <div className="text-stone-600 whitespace-pre-wrap leading-relaxed italic text-lg font-serif">
                  "{response}"
                </div>
                <div className="mt-8 pt-6 border-t border-stone-50">
                  <p className="text-xs text-stone-400">
                    Hinweis: Dies ist eine KI-gestützte Empfehlung. Unsere Stylisten besprechen die finale Umsetzung gerne persönlich mit dir vor Ort.
                  </p>
                </div>
              </div>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center text-center space-y-4 py-12">
                <div className="w-20 h-20 bg-stone-50 rounded-full flex items-center justify-center text-3xl text-stone-200">
                  <i className="fas fa-wand-magic-sparkles"></i>
                </div>
                <div>
                  <h4 className="text-stone-400 font-serif text-xl">Warten auf deine Anfrage</h4>
                  <p className="text-stone-300 max-w-[200px] mx-auto mt-2">
                    Beschreibe deinen Wunsch oder lade ein Foto hoch.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default StyleAssistant;
