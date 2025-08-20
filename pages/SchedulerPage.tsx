import React, { useState, useEffect, useMemo } from 'react';
import { ScheduledPost, InstagramPost } from '../types';
import { PlusIcon, EditIcon, TrashIcon, CloseIcon, ClockIcon } from '../components/icons';

// Media Selector Modal Component
const MediaSelector: React.FC<{ onSelect: (post: InstagramPost) => void; onClose: () => void; existingPosts: InstagramPost[] }> = ({ onSelect, onClose, existingPosts }) => {
  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center p-4 z-30">
      <div className="bg-gray-800 rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] flex flex-col border border-gray-700">
        <div className="flex justify-between items-center p-4 border-b border-gray-700">
          <h3 className="text-xl font-semibold">Selecione uma Mídia</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-white"><CloseIcon /></button>
        </div>
        <div className="p-6 overflow-y-auto">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {existingPosts.map(post => (
              <div key={post.id} className="cursor-pointer group relative" onClick={() => onSelect(post)}>
                <img src={post.mediaUrl} alt={post.caption} className="w-full h-full object-cover rounded-md aspect-square" />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-2">
                  <p className="text-white text-xs text-center line-clamp-4">{post.caption}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};


// Schedule Post Modal Component
const SchedulePostModal: React.FC<{
    post: ScheduledPost | null;
    onClose: () => void;
    onSave: (post: ScheduledPost) => void;
    existingPosts: InstagramPost[];
}> = ({ post, onClose, onSave, existingPosts }) => {
    const [editedPost, setEditedPost] = useState<Partial<ScheduledPost>>(
        post || { id: '', mediaUrl: '', caption: '', scheduledAt: '' }
    );
    const [isMediaSelectorOpen, setMediaSelectorOpen] = useState(false);

    const handleSelectMedia = (selectedPost: InstagramPost) => {
        setEditedPost({ ...editedPost, mediaUrl: selectedPost.mediaUrl });
        setMediaSelectorOpen(false);
    };

    const handleSave = () => {
        if (editedPost.mediaUrl && editedPost.caption && editedPost.scheduledAt) {
            onSave({
                id: editedPost.id || `sch_${Date.now()}`,
                mediaUrl: editedPost.mediaUrl,
                caption: editedPost.caption,
                scheduledAt: editedPost.scheduledAt
            });
        }
    };
    
    // Format date for datetime-local input
    const formatDateTimeForInput = (isoString?: string) => {
        if (!isoString) return '';
        const date = new Date(isoString);
        // Adjust for timezone offset
        const timezoneOffset = date.getTimezoneOffset() * 60000;
        const localDate = new Date(date.getTime() - timezoneOffset);
        return localDate.toISOString().slice(0, 16);
    };

    return (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-20">
            {isMediaSelectorOpen && <MediaSelector onSelect={handleSelectMedia} onClose={() => setMediaSelectorOpen(false)} existingPosts={existingPosts}/>}
            <div className="bg-gray-800 rounded-lg shadow-xl w-full max-w-2xl border border-gray-700">
                <div className="flex justify-between items-center p-4 border-b border-gray-700">
                    <h3 className="text-xl font-semibold">{post ? 'Editar Post Agendado' : 'Agendar Novo Post'}</h3>
                    <button onClick={onClose} className="text-gray-400 hover:text-white"><CloseIcon /></button>
                </div>
                <div className="p-6 space-y-4">
                     <div className="flex gap-6 items-start">
                        {editedPost.mediaUrl ? (
                             <img src={editedPost.mediaUrl} alt="Mídia selecionada" className="w-32 h-32 object-cover rounded-lg" />
                        ) : (
                            <div className="w-32 h-32 bg-gray-700 rounded-lg flex items-center justify-center text-gray-500 text-sm text-center p-2">
                                Nenhuma mídia selecionada
                            </div>
                        )}
                        <div className="flex-1 space-y-4">
                           <button onClick={() => setMediaSelectorOpen(true)} className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg">
                                {editedPost.mediaUrl ? 'Alterar Mídia' : 'Selecionar Mídia'}
                            </button>
                            <div>
                               <label className="block text-sm font-medium text-gray-300 mb-1">Data e Hora</label>
                               <input type="datetime-local" value={formatDateTimeForInput(editedPost.scheduledAt)} onChange={e => setEditedPost({...editedPost, scheduledAt: new Date(e.target.value).toISOString()})} className="w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-sm focus:ring-blue-500 focus:border-blue-500" />
                            </div>
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1">Legenda</label>
                        <textarea rows={5} value={editedPost.caption} onChange={e => setEditedPost({ ...editedPost, caption: e.target.value })} className="w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-sm focus:ring-blue-500 focus:border-blue-500" placeholder="Escreva a legenda aqui..."></textarea>
                    </div>
                </div>
                <div className="p-4 bg-gray-900/50 border-t border-gray-700 flex justify-end gap-3">
                    <button onClick={onClose} className="bg-gray-600 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded-lg">Cancelar</button>
                    <button onClick={handleSave} className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg" disabled={!editedPost.mediaUrl || !editedPost.caption || !editedPost.scheduledAt}>Salvar Agendamento</button>
                </div>
            </div>
        </div>
    );
};

// Feed Preview Component
const FeedPreview: React.FC<{ scheduledPosts: ScheduledPost[], existingPosts: InstagramPost[] }> = ({ scheduledPosts, existingPosts }) => {
    const feedItems = useMemo(() => {
        const scheduledItems = scheduledPosts.map(p => ({ ...p, isScheduled: true, date: new Date(p.scheduledAt) }));
        const existingItems = existingPosts.map(p => ({ ...p, isScheduled: false, date: new Date() })); // Mock date for sorting
        
        // Simple merge: show scheduled items first, then existing ones.
        return [...scheduledItems.sort((a,b) => a.date.getTime() - b.date.getTime()), ...existingItems];

    }, [scheduledPosts, existingPosts]);

    return (
        <div className="w-full lg:w-1/3 lg:max-w-sm sticky top-8">
            <div className="bg-gray-900/50 p-4 rounded-lg border border-gray-700">
                <h3 className="text-lg font-semibold mb-4 text-center">Pré-visualização do Feed</h3>
                <div className="grid grid-cols-3 gap-1">
                    {feedItems.map((item, index) => (
                        <div key={item.id + '-' + index} className="relative aspect-square group">
                            <img src={item.mediaUrl} alt="Feed item" className="w-full h-full object-cover" />
                             {item.isScheduled && (
                                <div className="absolute inset-0 bg-black/70 flex flex-col items-center justify-center text-white p-1">
                                    <ClockIcon />
                                    <p className="text-xs font-bold text-center mt-1">{item.date.toLocaleDateString('pt-BR', {day: '2-digit', month: '2-digit'})}</p>
                                    <p className="text-[10px] text-center">{item.date.toLocaleTimeString('pt-BR', {hour: '2-digit', minute: '2-digit'})}</p>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

// Main Scheduler Page Component
export default function SchedulerPage({ scheduledPosts, setScheduledPosts, existingPosts }: { scheduledPosts: ScheduledPost[], setScheduledPosts: React.Dispatch<React.SetStateAction<ScheduledPost[]>>, existingPosts: InstagramPost[] }) {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingPost, setEditingPost] = useState<ScheduledPost | null>(null);

    const openModal = (post: ScheduledPost | null = null) => {
        setEditingPost(post);
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setEditingPost(null);
    };

    const handleSavePost = (postToSave: ScheduledPost) => {
        if (scheduledPosts.some(p => p.id === postToSave.id)) {
            setScheduledPosts(scheduledPosts.map(p => p.id === postToSave.id ? postToSave : p));
        } else {
            setScheduledPosts([...scheduledPosts, postToSave]);
        }
        closeModal();
    };

    const deletePost = (id: string) => {
        if (window.confirm("Tem certeza que deseja excluir este agendamento?")) {
            setScheduledPosts(scheduledPosts.filter(p => p.id !== id));
        }
    };
    
    const sortedScheduledPosts = useMemo(() => {
        return [...scheduledPosts].sort((a, b) => new Date(a.scheduledAt).getTime() - new Date(b.scheduledAt).getTime());
    }, [scheduledPosts]);

    return (
        <div className="space-y-8">
            {isModalOpen && <SchedulePostModal post={editingPost} onClose={closeModal} onSave={handleSavePost} existingPosts={existingPosts} />}
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-white">Agendador de Posts</h1>
                    <p className="text-gray-400 mt-1">Planeje e visualize seu feed com antecedência.</p>
                </div>
                <button onClick={() => openModal()} className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg shadow-lg">
                    <PlusIcon /> Agendar Novo Post
                </button>
            </div>
            
            <div className="flex flex-col lg:flex-row gap-8">
                <div className="flex-grow space-y-4">
                    {sortedScheduledPosts.map(post => (
                        <div key={post.id} className="bg-gray-800 rounded-lg shadow-lg border border-gray-700 flex items-start p-4 gap-4">
                             <img src={post.mediaUrl} alt={post.caption} className="w-24 h-24 object-cover rounded-md flex-shrink-0" />
                             <div className="flex-grow">
                                <p className="text-sm text-gray-400 line-clamp-3">{post.caption}</p>
                             </div>
                             <div className="text-right flex-shrink-0 w-40">
                                <p className="font-semibold">{new Date(post.scheduledAt).toLocaleString('pt-BR', { dateStyle: 'medium', timeStyle: 'short' })}</p>
                                <div className="flex justify-end gap-3 mt-4">
                                    <button onClick={() => openModal(post)} className="text-blue-400 hover:text-blue-300"><EditIcon /></button>
                                    <button onClick={() => deletePost(post.id)} className="text-red-400 hover:text-red-300"><TrashIcon /></button>
                                </div>
                             </div>
                        </div>
                    ))}
                     {sortedScheduledPosts.length === 0 && (
                        <div className="text-center py-12 px-6 bg-gray-800 rounded-lg border-2 border-dashed border-gray-700">
                            <h3 className="text-lg font-semibold text-gray-300">Nenhum post agendado</h3>
                            <p className="text-gray-500 mt-1">Clique em "Agendar Novo Post" para começar.</p>
                        </div>
                    )}
                </div>
                <FeedPreview scheduledPosts={scheduledPosts} existingPosts={existingPosts} />
            </div>
        </div>
    );
}