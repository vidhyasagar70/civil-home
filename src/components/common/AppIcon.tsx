import React from 'react';
import {
    SiAdobephotoshop,
    SiAdobeillustrator,
    SiAdobeindesign,
    SiAdobepremierepro,
    SiAdobeaftereffects,
    SiAdobexd,
    SiAdobelightroom,
    SiAdobe
} from 'react-icons/si';
import { MdBrush, MdMovie, MdVideoLibrary, MdAudiotrack } from 'react-icons/md';

interface AppIconProps {
    name: string;
    label: string;
    bgColor: string;
    textColor?: string;
    /** optional size classes to control icon square size, defaults to w-20 h-20 */
    sizeClass?: string;
}

// Icon mapping for Adobe apps
const iconMap: { [key: string]: React.ElementType } = {
    'Ps': SiAdobephotoshop,
    'Ai': SiAdobeillustrator,
    'Id': SiAdobeindesign,
    'Pr': SiAdobepremierepro,
    'Ae': SiAdobeaftereffects,
    'Xd': SiAdobexd,
    'Lr': SiAdobelightroom,
    'Ac': SiAdobe,
    'An': MdMovie,
    'Dn': MdBrush,
    'Dw': SiAdobe,
    'Au': MdAudiotrack,
    'Br': MdVideoLibrary,
};

export const AppIcon: React.FC<AppIconProps> = ({
    name,
    label,
    bgColor,
    textColor = 'text-white',
    sizeClass = 'w-20 h-20'
}) => {
    const Icon = iconMap[name];

    return (
        <div className="flex flex-col items-center gap-3">
            <div className={`${bgColor} ${sizeClass} rounded-2xl flex items-center justify-center shadow-lg hover:scale-105 transition-transform`}>
                {Icon ? (
                    <Icon className={`${textColor} w-3/5 h-3/5`} />
                ) : (
                    <span className={`${textColor} font-bold text-2xl`}>{name}</span>
                )}
            </div>
            <span className="text-gray-900 text-sm font-medium">{label}</span>
        </div>
    );
};