import tapioImg from '@assets/generated_images/Tapio_forest_spirit_c814a7ae.png';
import leshyImg from '@assets/generated_images/Leshy_forest_guardian_23c138b2.png';
import nueitImg from '@assets/generated_images/Nueit_ghostly_archer_1f22cf92.png';
import volkhvImg from '@assets/generated_images/Volkhv_Slavic_mage_028f8d7d.png';
import danaImg from '@assets/generated_images/Dana_Celtic_goddess_c98a51c0.png';
import blacksmithImg from '@assets/generated_images/Blacksmith_with_armor_b672cac5.png';
import elfArcherImg from '@assets/generated_images/Elf_archer_Norse_dda745d6.png';
import elfHealerImg from '@assets/generated_images/Elf_healer_light_d3d2d04e.png';

interface CharacterIconProps {
  cardName: string;
  size?: number;
}

export function CharacterIcon({ cardName, size = 56 }: CharacterIconProps) {
  const imageMap: { [key: string]: string } = {
    'Тапио': tapioImg,
    'Леший': leshyImg,
    'Нуэйт': nueitImg,
    'Волхв': volkhvImg,
    'Дана': danaImg,
    'Кузнец': blacksmithImg,
    'Альв-лучник': elfArcherImg,
    'Альв-лекарь': elfHealerImg
  };

  const imageSrc = imageMap[cardName];

  if (imageSrc) {
    return (
      <img 
        src={imageSrc} 
        alt={cardName}
        style={{ width: size, height: size, objectFit: 'cover', borderRadius: '8px' }}
      />
    );
  }

  const icons: { [key: string]: JSX.Element} = {
    'Fallback': (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="32" cy="26" r="10" fill="#3D5A3D" stroke="#2F4F2F" strokeWidth="2.5"/>
        <path d="M22 20 L18 12 M42 20 L46 12 M32 16 L32 8" stroke="#5A8C6B" strokeWidth="2.5"/>
        <path d="M28 24 L24 22 M36 24 L40 22" stroke="#6B8E6B" strokeWidth="2"/>
        <circle cx="28" cy="25" r="2" fill="#8B7355" opacity="0.8"/>
        <circle cx="36" cy="25" r="2" fill="#8B7355" opacity="0.8"/>
        <path d="M32 36 L32 48" stroke="#5D4E37" strokeWidth="3"/>
        <path d="M24 44 L20 50 M40 44 L44 50" stroke="#5D4E37" strokeWidth="2"/>
      </svg>
    ),
    'Леший': (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="32" cy="26" r="11" fill="#3D5A3D" stroke="#2F4F2F" strokeWidth="2.5"/>
        <path d="M22 18 L16 10 M42 18 L48 10 M28 14 L24 6 M36 14 L40 6" stroke="#2F4F2F" strokeWidth="2.5"/>
        <circle cx="27" cy="24" r="2.5" fill="#6B8E6B" opacity="0.9"/>
        <circle cx="37" cy="24" r="2.5" fill="#6B8E6B" opacity="0.9"/>
        <path d="M32 38 L32 54" stroke="#5D4E37" strokeWidth="4"/>
        <path d="M24 48 L18 52 M40 48 L46 52" stroke="#5D4E37" strokeWidth="2.5"/>
      </svg>
    ),
    'Нуэйт': (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="32" cy="22" r="8" fill="#7A9EA9" stroke="#5F7C85" strokeWidth="2" opacity="0.85"/>
        <path d="M24 20 L20 16 M40 20 L44 16" stroke="#5F7C85" strokeWidth="2" opacity="0.7"/>
        <circle cx="29" cy="21" r="1.5" fill="#4A5F6F" opacity="0.8"/>
        <circle cx="35" cy="21" r="1.5" fill="#4A5F6F" opacity="0.8"/>
        <path d="M16 34 L48 34 M18 38 L46 38" stroke="#7A9EA9" strokeWidth="2.5" opacity="0.6"/>
        <path d="M32 30 L48 42 L44 44 L32 34 Z" fill="#5F7C85" stroke="#4A5F6F" strokeWidth="1.5" opacity="0.85"/>
        <path d="M48 42 L52 40" stroke="#4A5F6F" strokeWidth="2"/>
      </svg>
    ),
    'Волхв': (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="32" cy="24" r="9" fill="#8B7355" stroke="#5D4E37" strokeWidth="2"/>
        <path d="M24 18 L20 10 M40 18 L44 10 M32 14 L32 6" stroke="#B8860B" strokeWidth="2.5"/>
        <circle cx="28" cy="23" r="2" fill="#5D4E37"/>
        <circle cx="36" cy="23" r="2" fill="#5D4E37"/>
        <path d="M32 33 L32 48" stroke="#5D4E37" strokeWidth="3"/>
        <path d="M20 40 L32 36 L44 40" fill="#8B7355" stroke="#5D4E37" strokeWidth="2"/>
        <path d="M28 46 L24 54 M36 46 L40 54" stroke="#5D4E37" strokeWidth="2.5"/>
      </svg>
    ),
    'Дана': (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="32" cy="24" r="9" fill="#8B4789" stroke="#6A3570" strokeWidth="2"/>
        <path d="M24 18 L20 10 M40 18 L44 10" stroke="#A855F7" strokeWidth="2.5"/>
        <circle cx="28" cy="23" r="2" fill="#6A3570"/>
        <circle cx="36" cy="23" r="2" fill="#6A3570"/>
        <path d="M32 33 L32 50" stroke="#6A3570" strokeWidth="3"/>
        <path d="M22 42 L32 38 L42 42" fill="#8B4789" stroke="#6A3570" strokeWidth="2"/>
        <path d="M24 50 L20 56 M40 50 L44 56" stroke="#6A3570" strokeWidth="2"/>
        <path d="M18 28 L14 24 M46 28 L50 24" stroke="#A855F7" strokeWidth="2" opacity="0.7"/>
      </svg>
    ),
    'Кузнец': (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="20" y="22" width="24" height="22" rx="3" fill="#6C5F5F" stroke="#4E4444" strokeWidth="2.5"/>
        <circle cx="32" cy="20" r="7" fill="#8B7355" stroke="#5D4E37" strokeWidth="2"/>
        <circle cx="29" cy="19" r="1.5" fill="#4E4444"/>
        <circle cx="35" cy="19" r="1.5" fill="#4E4444"/>
        <path d="M26 44 L22 54 M38 44 L42 54" stroke="#4E4444" strokeWidth="3"/>
        <rect x="16" y="26" width="32" height="6" fill="#A9A9A9" stroke="#696969" strokeWidth="2" opacity="0.8"/>
        <path d="M20 32 L44 32" stroke="#DAA520" strokeWidth="1.5" opacity="0.6"/>
      </svg>
    ),
    'Альв-лучник': (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="32" cy="22" r="8" fill="#C4A7E7" stroke="#9370DB" strokeWidth="2"/>
        <path d="M26 16 L22 8 M38 16 L42 8" stroke="#9370DB" strokeWidth="2"/>
        <circle cx="29" cy="21" r="1.5" fill="#6A5ACD"/>
        <circle cx="35" cy="21" r="1.5" fill="#6A5ACD"/>
        <path d="M32 30 L32 46" stroke="#9370DB" strokeWidth="2.5"/>
        <path d="M18 36 L32 32 L46 36" stroke="#C4A7E7" strokeWidth="2.5" fill="none"/>
        <path d="M46 36 L50 34" stroke="#9370DB" strokeWidth="2"/>
        <path d="M28 46 L26 52 M36 46 L38 52" stroke="#9370DB" strokeWidth="2"/>
      </svg>
    ),
    'Альв-лекарь': (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="32" cy="22" r="8" fill="#98D8C8" stroke="#6B8E8E" strokeWidth="2"/>
        <path d="M26 16 L22 8 M38 16 L42 8" stroke="#6B8E8E" strokeWidth="2"/>
        <circle cx="29" cy="21" r="1.5" fill="#4A6B6B"/>
        <circle cx="35" cy="21" r="1.5" fill="#4A6B6B"/>
        <path d="M32 30 L32 48" stroke="#6B8E8E" strokeWidth="2.5"/>
        <path d="M32 36 L24 36 M32 36 L40 36 M32 32 L32 40" stroke="#98D8C8" strokeWidth="3" opacity="0.8"/>
        <circle cx="32" cy="36" r="6" stroke="#6B8E8E" strokeWidth="2" fill="none" opacity="0.6"/>
        <path d="M28 48 L26 54 M36 48 L38 54" stroke="#6B8E8E" strokeWidth="2"/>
      </svg>
    ),
    'Один': (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="32" cy="24" r="10" fill="#8B7355" stroke="#5D4E37" strokeWidth="2.5"/>
        <circle cx="32" cy="24" r="4" fill="#3E2723" opacity="0.8"/>
        <path d="M24 14 L20 6 M40 14 L44 6 M32 12 L32 4" stroke="#B8860B" strokeWidth="2.5"/>
        <path d="M32 34 L32 52" stroke="#5D4E37" strokeWidth="3.5"/>
        <path d="M18 44 L46 44" stroke="#8B7355" strokeWidth="3"/>
        <path d="M32 50 L26 56 M32 50 L38 56" stroke="#5D4E37" strokeWidth="2.5"/>
        <path d="M12 28 L52 28" stroke="#B8860B" strokeWidth="2" opacity="0.5"/>
      </svg>
    ),
    'Тор': (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="24" y="38" width="16" height="18" rx="2" fill="#8B4513" stroke="#5D4E37" strokeWidth="2"/>
        <rect x="18" y="24" width="28" height="14" rx="3" fill="#A9A9A9" stroke="#696969" strokeWidth="2.5"/>
        <path d="M16 30 L48 30" stroke="#FFD700" strokeWidth="2.5"/>
        <path d="M28 14 L36 14 L38 24 L26 24 Z" fill="#FFD700" stroke="#B8860B" strokeWidth="2"/>
        <path d="M28 8 L32 2 L36 8" stroke="#87CEEB" strokeWidth="3.5"/>
        <path d="M22 30 L22 34 M42 30 L42 34" stroke="#696969" strokeWidth="2"/>
      </svg>
    ),
    'Валькирия': (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M32 10 L38 26 L46 26 L34 36 L38 50 L32 44 L26 50 L30 36 L18 26 L26 26 Z" fill="#C0C0C0" stroke="#808080" strokeWidth="2"/>
        <circle cx="32" cy="20" r="7" fill="#B8860B" stroke="#8B6914" strokeWidth="2"/>
        <path d="M26 18 L22 10 M38 18 L42 10" stroke="#DAA520" strokeWidth="2.5"/>
        <circle cx="29" cy="19" r="1.5" fill="#5D4E37"/>
        <circle cx="35" cy="19" r="1.5" fill="#5D4E37"/>
      </svg>
    ),
    'Фенрир': (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="32" cy="32" rx="15" ry="13" fill="#696969" stroke="#2F4F4F" strokeWidth="2.5"/>
        <path d="M20 18 L16 8 M44 18 L48 8" fill="#696969" stroke="#2F4F4F" strokeWidth="2.5"/>
        <circle cx="26" cy="28" r="3.5" fill="#DC143C"/>
        <circle cx="38" cy="28" r="3.5" fill="#DC143C"/>
        <path d="M24 38 L28 44 L32 40 L36 44 L40 38" fill="#2F4F4F" stroke="#000" strokeWidth="2.5"/>
        <path d="M22 44 L18 50 M42 44 L46 50" stroke="#2F4F4F" strokeWidth="2.5"/>
        <path d="M28 24 L24 22 M36 24 L40 22" stroke="#2F4F4F" strokeWidth="2"/>
      </svg>
    ),
    'Драугр': (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="32" cy="26" r="12" fill="#D8D8D8" stroke="#A0A0A0" strokeWidth="2.5"/>
        <circle cx="26" cy="24" r="3" fill="#1A1A1A"/>
        <circle cx="38" cy="24" r="3" fill="#1A1A1A"/>
        <path d="M27 32 L30 35 L34 35 L37 32" stroke="#1A1A1A" strokeWidth="2.5" fill="none"/>
        <path d="M20 34 L18 40 M44 34 L46 40" stroke="#A0A0A0" strokeWidth="2"/>
        <path d="M26 38 L26 48 M32 38 L32 52 M38 38 L38 48" stroke="#A0A0A0" strokeWidth="2.5"/>
        <path d="M22 18 L18 14 M42 18 L46 14" stroke="#A0A0A0" strokeWidth="2"/>
      </svg>
    ),
    'Змей Горыныч': (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M32 50 Q18 42 14 30 Q18 18 28 16 L32 24 L36 16 Q46 18 50 30 Q46 42 32 50 Z" fill="#228B22" stroke="#006400" strokeWidth="2.5"/>
        <circle cx="24" cy="24" r="4.5" fill="#DC143C" stroke="#8B0000" strokeWidth="2"/>
        <circle cx="40" cy="24" r="4.5" fill="#DC143C" stroke="#8B0000" strokeWidth="2"/>
        <path d="M26 10 L22 4 M32 8 L32 2 M38 10 L42 4" stroke="#8B0000" strokeWidth="2.5"/>
        <path d="M32 36 L28 40 L32 38 L36 40 Z" fill="#FF4500" stroke="#DC143C" strokeWidth="2"/>
        <path d="M28 40 L24 44 M36 40 L40 44" stroke="#FF4500" strokeWidth="2"/>
      </svg>
    ),
    'Кикимора': (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="32" cy="28" rx="11" ry="13" fill="#8B7355" stroke="#5D4E37" strokeWidth="2.5"/>
        <circle cx="28" cy="26" r="2.5" fill="#1A1A1A"/>
        <circle cx="36" cy="26" r="2.5" fill="#1A1A1A"/>
        <path d="M30 34 Q32 36 34 34" stroke="#5D4E37" strokeWidth="2.5" fill="none"/>
        <path d="M20 24 L14 18 M44 24 L50 18" stroke="#5D4E37" strokeWidth="2.5"/>
        <ellipse cx="26" cy="48" rx="5" ry="7" fill="#B8860B" stroke="#8B6914" strokeWidth="2"/>
        <ellipse cx="38" cy="48" rx="5" ry="7" fill="#B8860B" stroke="#8B6914" strokeWidth="2"/>
        <path d="M18 40 L14 44 M46 40 L50 44" stroke="#5D4E37" strokeWidth="2"/>
      </svg>
    ),
    'Локи': (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M18 18 Q16 28 18 38 L28 42 L28 32 Q32 26 36 32 L36 42 L46 38 Q48 28 46 18 Z" fill="#9370DB" stroke="#6A5ACD" strokeWidth="2.5"/>
        <ellipse cx="26" cy="26" rx="3" ry="4.5" fill="#1A1A1A"/>
        <ellipse cx="38" cy="26" rx="3" ry="4.5" fill="#1A1A1A"/>
        <path d="M28 34 Q32 36 36 34" stroke="#6A5ACD" strokeWidth="2.5" fill="none"/>
        <path d="M14 16 L18 10 M50 16 L46 10" stroke="#A855F7" strokeWidth="2.5"/>
        <path d="M22 48 L18 54 M42 48 L46 54" stroke="#6A5ACD" strokeWidth="2.5"/>
      </svg>
    ),
    'Берсерк': (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M26 44 L22 56 M38 44 L42 56" stroke="#8B4513" strokeWidth="3.5"/>
        <rect x="18" y="22" width="28" height="22" rx="3" fill="#DC143C" stroke="#8B0000" strokeWidth="2.5"/>
        <path d="M24 26 L26 32 L24 38 M40 26 L38 32 L40 38" stroke="#FFD700" strokeWidth="2.5"/>
        <path d="M28 14 L36 14 L38 22 L26 22 Z" fill="#8B4513" stroke="#5D4E37" strokeWidth="2"/>
        <path d="M20 32 L18 28 M44 32 L46 28" stroke="#8B0000" strokeWidth="2"/>
        <path d="M28 18 L24 16 M36 18 L40 16" stroke="#5D4E37" strokeWidth="2"/>
      </svg>
    ),
    'Банник': (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M14 42 Q18 38 22 42 Q26 46 30 42 Q34 38 38 42 Q42 46 46 42 Q50 38 54 42" stroke="#87CEEB" strokeWidth="2.5" fill="none" opacity="0.75"/>
        <path d="M16 34 Q20 30 24 34 Q28 38 32 34 Q36 30 40 34 Q44 38 48 34 Q52 30 56 34" stroke="#B0E0E6" strokeWidth="2.5" fill="none" opacity="0.65"/>
        <path d="M18 26 Q22 22 26 26 Q30 30 34 26 Q38 22 42 26 Q46 30 50 26 Q54 22 58 26" stroke="#ADD8E6" strokeWidth="2.5" fill="none" opacity="0.55"/>
        <circle cx="32" cy="36" r="7" fill="#E0FFFF" stroke="#87CEEB" strokeWidth="2.5" opacity="0.85"/>
        <circle cx="30" cy="34" r="2" fill="#87CEEB" opacity="0.7"/>
        <circle cx="34" cy="34" r="2" fill="#87CEEB" opacity="0.7"/>
      </svg>
    ),
    'Тролль': (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M18 38 L14 50 L18 56 L28 54 L32 48 L36 54 L46 56 L50 50 L46 38 L44 30 L38 26 L26 26 L20 30 Z" fill="#708090" stroke="#2F4F4F" strokeWidth="2.5"/>
        <circle cx="26" cy="35" r="3.5" fill="#B8860B" opacity="0.9"/>
        <circle cx="38" cy="35" r="3.5" fill="#B8860B" opacity="0.9"/>
        <path d="M29 44 Q32 47 35 44" stroke="#2F4F4F" strokeWidth="2.5" fill="none"/>
        <path d="M20 24 L16 16 M44 24 L48 16" stroke="#2F4F4F" strokeWidth="2.5"/>
        <path d="M24 30 L20 28 M40 30 L44 28" stroke="#2F4F4F" strokeWidth="2"/>
      </svg>
    )
  };

  return icons['Fallback'];
}
