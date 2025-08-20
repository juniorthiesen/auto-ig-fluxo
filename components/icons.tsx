
import React from 'react';
import {
    ChartBarIcon,
    MegaphoneIcon,
    RectangleStackIcon,
    DocumentDuplicateIcon,
    CalendarDaysIcon,
    Cog6ToothIcon,
    PlusIcon as PlusIconHero,
    TrashIcon as TrashIconHero,
    PencilSquareIcon,
    XMarkIcon,
    ChevronDownIcon as ChevronDownIconHero,
    ClockIcon as ClockIconHero
} from '@heroicons/react/24/outline';


export const DashboardIcon = () => <ChartBarIcon className="w-6 h-6" strokeWidth={1.5} />;
export const CampaignIcon = () => <MegaphoneIcon className="w-6 h-6" strokeWidth={1.5} />;
export const StoryIcon = () => <RectangleStackIcon className="w-6 h-6" strokeWidth={1.5} />;
export const TemplateIcon = () => <DocumentDuplicateIcon className="w-6 h-6" strokeWidth={1.5} />;
export const CalendarIcon = () => <CalendarDaysIcon className="w-6 h-6" strokeWidth={1.5} />;
export const SettingsIcon = () => <Cog6ToothIcon className="w-6 h-6" strokeWidth={1.5} />;

export const PlusIcon = () => <PlusIconHero className="w-5 h-5" strokeWidth={2} />;
export const TrashIcon = () => <TrashIconHero className="w-5 h-5" strokeWidth={2} />;
export const EditIcon = () => <PencilSquareIcon className="w-5 h-5" strokeWidth={2} />;
export const CloseIcon = () => <XMarkIcon className="w-6 h-6" strokeWidth={2} />;
export const ChevronDownIcon = () => <ChevronDownIconHero className="w-5 h-5" strokeWidth={2} />;
export const ClockIcon = () => <ClockIconHero className="w-8 h-8" strokeWidth={1.5} />;