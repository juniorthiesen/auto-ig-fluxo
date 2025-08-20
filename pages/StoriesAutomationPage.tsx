
import React, { useState } from 'react';
import { StoriesAutomation, StoryReplyRule, InstagramStory } from '../types';
import { MOCK_ACTIVE_STORIES } from '../constants';
import { CloseIcon, EditIcon, PlusIcon, StoryIcon, TrashIcon } from '../components/icons';


const ToggleSwitch: React.FC<{ enabled: boolean; onChange: (enabled: boolean) => void; }> = ({ enabled, onChange }) => (
    <label className="relative inline-flex items-center cursor-pointer">
        <input type="checkbox" checked={enabled} onChange={(e) => onChange(e.target.checked)} className="sr-only peer" />
        <div className="w-11 h-6 bg-gray-600 rounded-full peer peer-focus:ring-4 peer-focus:ring-blue-800 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
    </label>
);

const StoryRuleModal: React.FC<{
    rule: StoryReplyRule | null;
    onClose: () => void;
    onSave: (rule: StoryReplyRule) => void;
}> = ({ rule, onClose, onSave }) => {
    const [editedRule, setEditedRule] = useState<StoryReplyRule>(
        rule || {
            id: '',
            type: 'global',
            keywords: '',
            message: ''
        }
    );

    const handleSelectStory = (story: InstagramStory) => {
        setEditedRule({ ...editedRule, storyId: story.id, storyMediaUrl: story.mediaUrl });
    };

    const handleSetType = (type: 'global' | 'story') => {
        if (type === 'global') {
            const { storyId, storyMediaUrl, ...rest } = editedRule;
            setEditedRule({ ...rest, type });
        } else {
            setEditedRule({ ...editedRule, type });
        }
    };

    const handleSave = () => {
        onSave({ ...editedRule, id: editedRule.id || `rule_${Date.now()}` });
    };

    const canSave = editedRule.message.trim() !== '' && (editedRule.type === 'global' || (editedRule.type === 'story' && !!editedRule.storyId));
    
    return (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-20">
            <div className="bg-gray-800 rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] flex flex-col border border-gray-700">
                <div className="flex justify-between items-center p-4 border-b border-gray-700">
                    <h3 className="text-xl font-semibold">{rule ? 'Editar Regra' : 'Nova Regra de Resposta'}</h3>
                    <button onClick={onClose} className="text-gray-400 hover:text-white"><CloseIcon /></button>
                </div>

                <div className="p-6 overflow-y-auto space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Tipo de Automação</label>
                        <div className="flex gap-4">
                            <button onClick={() => handleSetType('global')} className={`flex-1 p-3 rounded-lg border-2 text-center transition-colors ${editedRule.type === 'global' ? 'border-blue-500 bg-blue-500/20' : 'border-gray-600 hover:border-gray-500'}`}>
                                Genérica (para todos os stories)
                            </button>
                             <button onClick={() => handleSetType('story')} className={`flex-1 p-3 rounded-lg border-2 text-center transition-colors ${editedRule.type === 'story' ? 'border-blue-500 bg-blue-500/20' : 'border-gray-600 hover:border-gray-500'}`}>
                                Para um Story Específico
                            </button>
                        </div>
                    </div>

                    {editedRule.type === 'story' && (
                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-2">Selecione o Story Ativo</label>
                            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3">
                                {MOCK_ACTIVE_STORIES.map(story => (
                                    <div key={story.id} onClick={() => handleSelectStory(story)} className={`cursor-pointer rounded-lg overflow-hidden relative border-4 transition-colors ${editedRule.storyId === story.id ? 'border-blue-500' : 'border-transparent hover:border-gray-600'}`}>
                                        <img src={story.mediaUrl} alt="Story" className="w-full h-full object-cover aspect-[9/16]" />
                                        <div className="absolute bottom-0 left-0 right-0 bg-black/50 text-white text-xs text-center p-1">
                                            {story.expiresAt}
                                        </div>
                                    </div>
                                ))}
                            </div>
                             {MOCK_ACTIVE_STORIES.length === 0 && <p className="text-gray-400 text-sm text-center p-4 bg-gray-700/50 rounded-lg">Nenhum story ativo no momento.</p>}
                        </div>
                    )}
                    
                     <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Ativar por Palavras-chave</label>
                        <input
                            type="text"
                            value={editedRule.keywords}
                            onChange={e => setEditedRule({ ...editedRule, keywords: e.target.value.toUpperCase() })}
                            className="w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-sm focus:ring-blue-500 focus:border-blue-500"
                            placeholder="Ex: AJUDA, SUPORTE, INFO"
                        />
                        <p className="text-xs text-gray-500 mt-1">Separadas por vírgula. Deixe em branco para ativar com qualquer resposta.</p>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Mensagem de Resposta</label>
                        <textarea
                            rows={4}
                            value={editedRule.message}
                            onChange={e => setEditedRule({ ...editedRule, message: e.target.value })}
                            className="w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-sm focus:ring-blue-500 focus:border-blue-500"
                            placeholder="Escreva a mensagem que será enviada..."
                        />
                    </div>
                </div>

                 <div className="p-4 bg-gray-900/50 border-t border-gray-700 flex justify-end gap-3">
                    <button onClick={onClose} className="bg-gray-600 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded-lg">Cancelar</button>
                    <button onClick={handleSave} disabled={!canSave} className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg disabled:bg-gray-500 disabled:cursor-not-allowed">Salvar Regra</button>
                </div>
            </div>
        </div>
    );
};


export default function StoriesAutomationPage({ storiesAutomation, setStoriesAutomation }: { storiesAutomation: StoriesAutomation; setStoriesAutomation: React.Dispatch<React.SetStateAction<StoriesAutomation>>;}) {
    const [automation, setAutomation] = useState<StoriesAutomation>(storiesAutomation);
    const [saved, setSaved] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingRule, setEditingRule] = useState<StoryReplyRule | null>(null);

    const openModal = (rule: StoryReplyRule | null = null) => {
        setEditingRule(rule);
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setEditingRule(null);
    };

    const handleSaveRule = (ruleToSave: StoryReplyRule) => {
        const rules = automation.replies.rules;
        if (rules.some(r => r.id === ruleToSave.id)) {
            // Update
            setAutomation(prev => ({ ...prev, replies: { ...prev.replies, rules: rules.map(r => r.id === ruleToSave.id ? ruleToSave : r) } }));
        } else {
            // Add
            setAutomation(prev => ({ ...prev, replies: { ...prev.replies, rules: [...rules, ruleToSave] } }));
        }
        closeModal();
    };

    const deleteRule = (ruleId: string) => {
        if (window.confirm("Tem certeza que deseja excluir esta regra?")) {
           setAutomation(prev => ({...prev, replies: { ...prev.replies, rules: prev.replies.rules.filter(r => r.id !== ruleId) }}));
        }
    };


    const handleSave = () => {
        setStoriesAutomation(automation);
        setSaved(true);
        setTimeout(() => setSaved(false), 2000);
    };

    return (
        <div className="space-y-8 max-w-4xl mx-auto">
            {isModalOpen && <StoryRuleModal rule={editingRule} onClose={closeModal} onSave={handleSaveRule} />}
            <div>
                <h1 className="text-3xl font-bold text-white">Automação de Stories</h1>
                <p className="text-gray-400 mt-1">Configure respostas automáticas para menções e respostas aos seus Stories.</p>
            </div>

            <div className="bg-gray-800 p-8 rounded-lg shadow-lg border border-gray-700 space-y-8">
                {/* Resposta a Menções */}
                <div className="border-b border-gray-700 pb-8">
                    <div className="flex justify-between items-center mb-4">
                        <div>
                           <h2 className="text-xl font-semibold">Resposta a Menções</h2>
                           <p className="text-sm text-gray-400">Envie uma DM quando alguém mencionar seu perfil em um Story.</p>
                        </div>
                        <ToggleSwitch
                            enabled={automation.mentions.enabled}
                            onChange={(enabled) => setAutomation(prev => ({...prev, mentions: {...prev.mentions, enabled}}))}
                        />
                    </div>
                    {automation.mentions.enabled && (
                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-2">Mensagem de Agradecimento</label>
                            <textarea 
                                rows={4}
                                value={automation.mentions.message}
                                onChange={e => setAutomation(prev => ({ ...prev, mentions: { ...prev.mentions, message: e.target.value }}))}
                                className="w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-sm focus:ring-blue-500 focus:border-blue-500"
                                placeholder="Ex: Eba! Adorei a menção! Muito obrigado por compartilhar. 🚀"
                            />
                        </div>
                    )}
                </div>

                {/* Resposta a Respostas */}
                <div>
                    <div className="flex justify-between items-center mb-4">
                        <div>
                            <h2 className="text-xl font-semibold">Resposta a Respostas de Stories</h2>
                            <p className="text-sm text-gray-400">Crie regras para enviar DMs quando alguém responder a um de seus Stories.</p>
                        </div>
                        <ToggleSwitch
                            enabled={automation.replies.enabled}
                            onChange={(enabled) => setAutomation(prev => ({...prev, replies: {...prev.replies, enabled}}))}
                        />
                    </div>
                    {automation.replies.enabled && (
                        <div className="space-y-4">
                            {automation.replies.rules.map(rule => (
                                <div key={rule.id} className="bg-gray-900/50 p-4 rounded-lg border border-gray-700 flex items-start gap-4">
                                    <div className="flex-shrink-0">
                                        {rule.type === 'story' && rule.storyMediaUrl ? (
                                            <img src={rule.storyMediaUrl} alt="Story" className="w-12 h-20 object-cover rounded-md" />
                                        ) : (
                                            <div className="w-12 h-20 bg-gray-700 rounded-md flex items-center justify-center text-purple-400">
                                               <StoryIcon />
                                            </div>
                                        )}
                                    </div>
                                    <div className="flex-grow">
                                        <div className="flex justify-between items-center">
                                            <p className="text-sm font-semibold">{rule.type === 'story' ? 'Story Específico' : 'Regra Genérica'}</p>
                                            <div className="flex gap-3">
                                                <button onClick={() => openModal(rule)} className="text-blue-400 hover:text-blue-300 p-1 rounded-full hover:bg-blue-500/10"><EditIcon/></button>
                                                <button onClick={() => deleteRule(rule.id)} className="text-red-400 hover:text-red-300 p-1 rounded-full hover:bg-red-500/10"><TrashIcon/></button>
                                            </div>
                                        </div>
                                        
                                        <div className="text-xs text-gray-400 mt-1">
                                            <span className="font-semibold">Palavras-chave: </span>
                                            {rule.keywords ? rule.keywords.split(',').map(k => <span key={k} className="bg-gray-700 px-1.5 py-0.5 rounded-sm mr-1">{k.trim()}</span>) : <span className="italic">Qualquer resposta</span>}
                                        </div>
                                        <p className="text-sm text-gray-300 mt-2 line-clamp-2">{rule.message}</p>
                                    </div>
                                </div>
                            ))}
                            <button onClick={() => openModal()} className="w-full flex items-center justify-center gap-2 border-2 border-dashed border-gray-600 hover:border-blue-500 hover:text-blue-400 text-gray-400 font-semibold py-3 px-4 rounded-lg transition-colors">
                                <PlusIcon /> Adicionar Nova Regra
                            </button>
                        </div>
                    )}
                </div>
            </div>

            <div className="flex justify-end items-center gap-4">
                {saved && <span className="text-green-400 transition-opacity duration-300">Configurações salvas com sucesso!</span>}
                <button 
                    onClick={handleSave}
                    className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-lg shadow-lg">
                    Salvar Alterações
                </button>
            </div>
        </div>
    );
}
