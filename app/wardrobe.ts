import type { HomeState } from './data';

const dalliPreset={hair:4,outfit:5,accessory:4,face:1};

export function isDalliPreset(avatar:HomeState['avatar']) {
 return avatar.hair===dalliPreset.hair&&avatar.outfit===dalliPreset.outfit&&
  avatar.accessory===dalliPreset.accessory&&avatar.face===dalliPreset.face;
}

export const tasteLooks: {name:string;avatar:HomeState['avatar']}[] = [
 {name:'나루',avatar:{hair:6,outfit:4,accessory:1,face:0}},
 {name:'달리',avatar:dalliPreset},
 {name:'모래',avatar:{hair:5,outfit:6,accessory:0,face:2}},
 {name:'휴식 · 민트',avatar:{hair:0,outfit:3,accessory:0,face:0}},
];

export function visibleAccessory(accessory:number) {
 return accessory===1||accessory===4?accessory:0;
}

export const wardrobeGroups = [
 {key:'face',title:'얼굴',labels:['나루의 미소','달리의 시크함','모래의 설렘'],colors:['#e5f4fa','#f4dce6','#fff4cf']},
 {key:'hair',title:'헤어',labels:['블루 장발','밀크티 장발','피치 장발','라일락 장발','달리의 로즈 장발','모래의 사이드 포니','나루의 웨이브 단발'],colors:['#c2e4f6','#d8c6bd','#f6d9e3','#e4d8f3','#e3b0c2','#fff0b4','#c6e5f5']},
 {key:'outfit',title:'옷',labels:['기본','핑크 원피스','라일락 가디건','캐주얼 티셔츠 & 데님','바다 원피스','니트 & 숏팬츠','가디건 & 플리츠 스커트'],colors:['#fffdf5','#ffd7f2','#ecd7ff','#d2fad3','#daedf8','#f0cfdf','#fff3d8']},
 {key:'accessory',title:'액세서리',labels:['가볍게, 없이','파도 머리핀',null,null,'블랙 안경'],colors:['#faf6ef','#d2e9f5',null,null,'#e6e1e8']},
] as const;
