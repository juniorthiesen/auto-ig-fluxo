
import React, { useState, useEffect } from 'react';
import { Campaign, InstagramPost, KeywordRule, Template, TemplateType } from '../types';
import { MOCK_POSTS } from '../constants';
import { PlusIcon, EditIcon, TrashIcon, CloseIcon, ChevronDownIcon } from '../components/icons';

const PostSelector: React.FC<{ onSelect: (post: InstagramPost) => void; onClose: () => void; }> = ({ onSelect, onClose }) => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1000); // Simulate API call
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-30">
      <div className="bg-gray-800 rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] flex flex-col border border-gray-700">
        <div className="flex justify-between items-center p-4 border-b border-gray-700">
          <h3 className="text-xl font-semibold">Selecione um Post</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-white"><CloseIcon /></button>
        </div>
        <div className="p-6 overflow-y-auto">
          {loading ? (
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-blue-500"></div>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {MOCK_POSTS.map(post => (
                <div key={post.id} className="cursor-pointer group relative" onClick={() => onSelect(post)}>
                  <img src={post.mediaUrl} alt={post.caption} className="w-full h-full object-cover rounded-md aspect-square" />
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-2">
                    <p className="text-white text-xs text-center line-clamp-4">{post.caption}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const CampaignModal: React.FC<{ 
    campaign: Campaign | null; 
    onClose: () => void;
    onSave: (campaign: Campaign) => void;
    templates: Template[];
}> = ({ campaign, onClose, onSave, templates }) => {
    const [isPostSelectorOpen, setPostSelectorOpen] = useState(false);
    const [editedCampaign, setEditedCampaign] = useState<Campaign>(
        campaign || {
            id: '',
            name: '',
            postId: '',
            postCaption: '',
            postImageUrl: '',
            comments: 0,
            dms: 0,
            linkClicks: 0,
            isActive: true,
            rules: [],
        }
    );

    const handleSelectPost = (post: InstagramPost) => {
        setEditedCampaign({
            ...editedCampaign,
            postId: post.id,
            postImageUrl: post.mediaUrl,
            postCaption: post.caption,
            name: `Campanha: ${post.caption.substring(0, 30)}...`
        });
        setPostSelectorOpen(false);
    };

    const addRule = () => {
        const newRule: KeywordRule = { id: `rule_${Date.now()}`, keyword: '', commentResponseTemplateId: null, initialDmTemplateId: null, finalDmTemplateId: null };
        setEditedCampaign({...editedCampaign, rules: [...editedCampaign.rules, newRule]});
    };
    
    const updateRule = <K extends keyof KeywordRule,>(ruleId: string, field: K, value: KeywordRule[K]) => {
        setEditedCampaign({
            ...editedCampaign,
            rules: editedCampaign.rules.map(r => r.id === ruleId ? {...r, [field]: value} : r)
        });
    };

    const removeRule = (ruleId: string) => {
        setEditedCampaign({...editedCampaign, rules: editedCampaign.rules.filter(r => r.id !== ruleId)});
    };
    
    const handleSave = () => {
        onSave({ ...editedCampaign, id: editedCampaign.id || `camp_${Date.now()}` });
    };

    const renderTemplateDropdown = (type: TemplateType, selectedId: string | null, onChange: (id: string) => void) => {
        const filteredTemplates = templates.filter(t => t.type === type);
        return (
            <select
                value={selectedId || ''}
                onChange={(e) => onChange(e.target.value)}
                className="w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-sm focus:ring-blue-500 focus:border-blue-500"
            >
                <option value="">Selecionar Template</option>
                {filteredTemplates.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
            </select>
        );
    };

    return (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-20">
            {isPostSelectorOpen && <PostSelector onSelect={handleSelectPost} onClose={() => setPostSelectorOpen(false)} />}
            <div className="bg-gray-800 rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] flex flex-col border border-gray-700">
                <div className="flex justify-between items-center p-4 border-b border-gray-700">
                    <h3 className="text-xl font-semibold">{campaign ? 'Editar Campanha' : 'Criar Nova Campanha'}</h3>
                    <button onClick={onClose} className="text-gray-400 hover:text-white"><CloseIcon /></button>
                </div>
                <div className="p-6 overflow-y-auto space-y-6">
                    <div className="flex gap-6 items-start">
                        {editedCampaign.postImageUrl ? (
                             <img src={editedCampaign.postImageUrl} alt="Post selecionado" className="w-40 h-40 object-cover rounded-lg" />
                        ) : (
                            <div className="w-40 h-40 bg-gray-700 rounded-lg flex items-center justify-center text-gray-500 text-sm text-center p-2">
                                Nenhum post selecionado
                            </div>
                        )}
                        <div className="flex-1 space-y-4">
                            <button onClick={() => setPostSelectorOpen(true)} className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg">
                                {editedCampaign.postId ? 'Alterar Post' : 'Selecionar Post'}
                            </button>
                            <div>
                               <label className="block text-sm font-medium text-gray-300 mb-1">Nome da Campanha</label>
                               <input type="text" value={editedCampaign.name} onChange={e => setEditedCampaign({...editedCampaign, name: e.target.value})} className="w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-sm focus:ring-blue-500 focus:border-blue-500"/>
                            </div>
                        </div>
                    </div>
                    <div>
                        <h4 className="text-lg font-semibold mb-3">Regras de Palavras-chave</h4>
                        <div className="space-y-4">
                            {editedCampaign.rules.map(rule => (
                                <div key={rule.id} className="bg-gray-900/50 p-4 rounded-lg border border-gray-700">
                                    <div className="flex gap-4 items-end">
                                        <div className="flex-1">
                                            <label className="block text-sm font-medium text-gray-300 mb-1">Palavra-chave</label>
                                            <input type="text" value={rule.keyword} onChange={e => updateRule(rule.id, 'keyword', e.target.value.toUpperCase())} className="w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-sm focus:ring-blue-500 focus:border-blue-500" placeholder="Ex: QUERO" />
                                        </div>
                                        <button onClick={() => removeRule(rule.id)} className="text-red-400 hover:text-red-300 p-2"><TrashIcon/></button>
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                                        <div>
                                            <label className="block text-xs text-gray-400 mb-1">Resposta no Comentário</label>
                                            {renderTemplateDropdown(TemplateType.COMMENT, rule.commentResponseTemplateId, (id) => updateRule(rule.id, 'commentResponseTemplateId', id))}
                                        </div>
                                        <div>
                                            <label className="block text-xs text-gray-400 mb-1">DM Inicial</label>
                                            {renderTemplateDropdown(TemplateType.INITIAL_DM, rule.initialDmTemplateId, (id) => updateRule(rule.id, 'initialDmTemplateId', id))}
                                        </div>
                                        <div>
                                            <label className="block text-xs text-gray-400 mb-1">DM Final (com link)</label>
                                            {renderTemplateDropdown(TemplateType.FINAL_DM, rule.finalDmTemplateId, (id) => updateRule(rule.id, 'finalDmTemplateId', id))}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <button onClick={addRule} className="mt-4 flex items-center gap-2 text-blue-400 hover:text-blue-300 font-semibold text-sm">
                            <PlusIcon /> Adicionar Nova Regra
                        </button>
                    </div>
                </div>
                <div className="p-4 bg-gray-900/50 border-t border-gray-700 flex justify-end gap-3">
                    <button onClick={onClose} className="bg-gray-600 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded-lg">Cancelar</button>
                    <button onClick={handleSave} className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg" disabled={!editedCampaign.postId}>Salvar Campanha</button>
                </div>
            </div>
        </div>
    );
};

export default function CampaignsPage({ campaigns, setCampaigns, templates }: { campaigns: Campaign[], setCampaigns: React.Dispatch<React.SetStateAction<Campaign[]>>, templates: Template[] }) {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingCampaign, setEditingCampaign] = useState<Campaign | null>(null);

    const openModal = (campaign: Campaign | null = null) => {
        setEditingCampaign(campaign);
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setEditingCampaign(null);
    };

    const handleSaveCampaign = (campaignToSave: Campaign) => {
        if (campaigns.some(c => c.id === campaignToSave.id)) {
            setCampaigns(campaigns.map(c => c.id === campaignToSave.id ? campaignToSave : c));
        } else {
            setCampaigns([...campaigns, campaignToSave]);
        }
        closeModal();
    };

    const deleteCampaign = (id: string) => {
        if (window.confirm("Tem certeza que deseja excluir esta campanha?")) {
            setCampaigns(campaigns.filter(c => c.id !== id));
        }
    };
    
    const toggleCampaignStatus = (id: string) => {
      setCampaigns(campaigns.map(c => c.id === id ? { ...c, isActive: !c.isActive } : c));
    };

    return (
        <div className="space-y-8">
            {isModalOpen && <CampaignModal campaign={editingCampaign} onClose={closeModal} onSave={handleSaveCampaign} templates={templates} />}
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-white">Gerenciador de Campanhas</h1>
                    <p className="text-gray-400 mt-1">Crie e gerencie suas automações para posts.</p>
                </div>
                <button onClick={() => openModal()} className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg shadow-lg">
                    <PlusIcon /> Criar Nova Campanha
                </button>
            </div>
            
            <div className="bg-gray-800 rounded-lg shadow-lg border border-gray-700 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-gray-900/50">
                            <tr className="border-b border-gray-700">
                                <th className="p-4">Post</th>
                                <th className="p-4">Campanha</th>
                                <th className="p-4 text-center">Status</th>
                                <th className="p-4 text-center">Ações</th>
                            </tr>
                        </thead>
                        <tbody>
                            {campaigns.map((campaign) => (
                                <tr key={campaign.id} className="border-b border-gray-700 hover:bg-gray-700/50">
                                    <td className="p-4">
                                        <img src={campaign.postImageUrl} alt={campaign.postCaption} className="w-16 h-16 object-cover rounded-md"/>
                                    </td>
                                    <td className="p-4">
                                        <p className="font-semibold">{campaign.name}</p>
                                        <p className="text-sm text-gray-400 line-clamp-2">{campaign.postCaption}</p>
                                    </td>
                                    <td className="p-4 text-center">
                                        <label className="relative inline-flex items-center cursor-pointer">
                                          <input type="checkbox" checked={campaign.isActive} onChange={() => toggleCampaignStatus(campaign.id)} className="sr-only peer" />
                                          <div className="w-11 h-6 bg-gray-600 rounded-full peer peer-focus:ring-4 peer-focus:ring-blue-800 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                                        </label>
                                    </td>
                                    <td className="p-4 text-center">
                                        <div className="flex justify-center gap-4">
                                            <button onClick={() => openModal(campaign)} className="text-blue-400 hover:text-blue-300"><EditIcon /></button>
                                            <button onClick={() => deleteCampaign(campaign.id)} className="text-red-400 hover:text-red-300"><TrashIcon /></button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
