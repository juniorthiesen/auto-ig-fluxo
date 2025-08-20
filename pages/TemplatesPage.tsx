
import React, { useState } from 'react';
import { Template, TemplateType } from '../types';
import { PlusIcon, EditIcon, TrashIcon, CloseIcon } from '../components/icons';

const TemplateModal: React.FC<{
    template: Template | null;
    onClose: () => void;
    onSave: (template: Template) => void;
}> = ({ template, onClose, onSave }) => {
    const [editedTemplate, setEditedTemplate] = useState<Template>(
        template || {
            id: '',
            name: '',
            type: TemplateType.COMMENT,
            content: '',
        }
    );

    const handleSave = () => {
        onSave({ ...editedTemplate, id: editedTemplate.id || `tpl_${Date.now()}` });
    };

    return (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-20">
            <div className="bg-gray-800 rounded-lg shadow-xl w-full max-w-lg border border-gray-700">
                <div className="flex justify-between items-center p-4 border-b border-gray-700">
                    <h3 className="text-xl font-semibold">{template ? 'Editar Template' : 'Novo Template'}</h3>
                    <button onClick={onClose} className="text-gray-400 hover:text-white"><CloseIcon /></button>
                </div>
                <div className="p-6 space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1">Nome do Template</label>
                        <input type="text" value={editedTemplate.name} onChange={e => setEditedTemplate({ ...editedTemplate, name: e.target.value })} className="w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-sm focus:ring-blue-500 focus:border-blue-500" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1">Tipo de Template</label>
                        <select value={editedTemplate.type} onChange={e => setEditedTemplate({ ...editedTemplate, type: e.target.value as TemplateType })} className="w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-sm focus:ring-blue-500 focus:border-blue-500">
                            {Object.values(TemplateType).map(type => (
                                <option key={type} value={type}>{type}</option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1">Conteúdo da Mensagem</label>
                        <textarea rows={5} value={editedTemplate.content} onChange={e => setEditedTemplate({ ...editedTemplate, content: e.target.value })} className="w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-sm focus:ring-blue-500 focus:border-blue-500" placeholder="Escreva sua mensagem aqui..."></textarea>
                    </div>
                </div>
                <div className="p-4 bg-gray-900/50 border-t border-gray-700 flex justify-end gap-3">
                    <button onClick={onClose} className="bg-gray-600 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded-lg">Cancelar</button>
                    <button onClick={handleSave} className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg">Salvar Template</button>
                </div>
            </div>
        </div>
    );
};


export default function TemplatesPage({ templates, setTemplates }: { templates: Template[], setTemplates: React.Dispatch<React.SetStateAction<Template[]>> }) {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingTemplate, setEditingTemplate] = useState<Template | null>(null);

    const openModal = (template: Template | null = null) => {
        setEditingTemplate(template);
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setEditingTemplate(null);
    };

    const handleSaveTemplate = (templateToSave: Template) => {
        if (templates.some(t => t.id === templateToSave.id)) {
            setTemplates(templates.map(t => t.id === templateToSave.id ? templateToSave : t));
        } else {
            setTemplates([...templates, templateToSave]);
        }
        closeModal();
    };

    const deleteTemplate = (id: string) => {
        if (window.confirm("Tem certeza que deseja excluir este template? Ele pode estar em uso em alguma campanha.")) {
            setTemplates(templates.filter(t => t.id !== id));
        }
    };

    return (
        <div className="space-y-8">
            {isModalOpen && <TemplateModal template={editingTemplate} onClose={closeModal} onSave={handleSaveTemplate} />}
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-white">Biblioteca de Templates</h1>
                    <p className="text-gray-400 mt-1">Crie e gerencie seus modelos de mensagens reutilizáveis.</p>
                </div>
                <button onClick={() => openModal()} className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg shadow-lg">
                    <PlusIcon /> Criar Novo Template
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {templates.map(template => (
                    <div key={template.id} className="bg-gray-800 rounded-lg shadow-lg border border-gray-700 flex flex-col">
                        <div className="p-6 flex-grow">
                            <div className="flex justify-between items-start">
                                <h3 className="text-lg font-semibold">{template.name}</h3>
                                <span className="text-xs font-medium bg-purple-600/50 text-purple-300 px-2 py-1 rounded">{template.type}</span>
                            </div>
                            <p className="text-gray-300 mt-4 text-sm whitespace-pre-wrap">{template.content}</p>
                        </div>
                        <div className="p-4 bg-gray-900/50 border-t border-gray-700 flex justify-end gap-3">
                            <button onClick={() => openModal(template)} className="text-blue-400 hover:text-blue-300"><EditIcon /></button>
                            <button onClick={() => deleteTemplate(template.id)} className="text-red-400 hover:text-red-300"><TrashIcon /></button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
