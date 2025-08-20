
import React, { useState } from 'react';
import { InstagramAccount } from '../types';
import { MOCK_INSTAGRAM_ACCOUNT } from '../constants';

const LoadingSpinner: React.FC = () => (
    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
);


export default function SettingsPage({ instagramAccount, setInstagramAccount }: { instagramAccount: InstagramAccount | null; setInstagramAccount: React.Dispatch<React.SetStateAction<InstagramAccount | null>>; }) {
    const [isConnecting, setIsConnecting] = useState(false);

    const handleConnect = () => {
        setIsConnecting(true);
        setTimeout(() => {
            setInstagramAccount(MOCK_INSTAGRAM_ACCOUNT);
            setIsConnecting(false);
        }, 2000); // Simulate OAuth flow
    };

    const handleDisconnect = () => {
        if (window.confirm("Tem certeza que deseja desconectar sua conta do Instagram?")) {
            setInstagramAccount(null);
        }
    };

    return (
        <div className="space-y-8 max-w-4xl mx-auto">
            <div>
                <h1 className="text-3xl font-bold text-white">Configurações</h1>
                <p className="text-gray-400 mt-1">Gerencie as configurações e integrações da sua conta.</p>
            </div>

            <div className="bg-gray-800 p-8 rounded-lg shadow-lg border border-gray-700">
                <h2 className="text-xl font-semibold border-b border-gray-700 pb-4">Integração com Instagram</h2>
                
                <div className="mt-6">
                    {instagramAccount ? (
                        <div className="flex items-center justify-between bg-gray-900/50 p-4 rounded-lg">
                            <div className="flex items-center gap-4">
                                <img src={instagramAccount.profilePic} alt="Profile" className="w-12 h-12 rounded-full" />
                                <div>
                                    <p className="font-semibold">{instagramAccount.username}</p>
                                    <span className="text-xs font-semibold rounded-full bg-green-500/20 text-green-300 px-2 py-0.5">
                                        Conectado
                                    </span>
                                </div>
                            </div>
                            <button 
                                onClick={handleDisconnect}
                                className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-lg text-sm"
                            >
                                Desconectar
                            </button>
                        </div>
                    ) : (
                        <div className="flex items-center justify-between bg-gray-900/50 p-4 rounded-lg">
                            <div>
                                <p className="font-semibold">Nenhuma conta conectada</p>
                                <p className="text-sm text-gray-400">Conecte sua conta para começar a automatizar.</p>
                            </div>
                             <button
                                onClick={handleConnect}
                                disabled={isConnecting}
                                className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-800 disabled:cursor-not-allowed text-white font-bold py-2 px-4 rounded-lg text-sm flex items-center justify-center min-w-[120px]"
                            >
                                {isConnecting ? <LoadingSpinner /> : 'Conectar'}
                            </button>
                        </div>
                    )}
                </div>
                 <p className="text-xs text-gray-500 mt-4">A conexão é feita de forma segura através do processo oficial da Meta (OAuth 2.0) para garantir a segurança dos seus dados.</p>
            </div>
        </div>
    );
}