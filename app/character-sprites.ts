import runtime from './character-motion.json';
import wardrobeHair from './wardrobe-hair-motion.json';
import wardrobeOutfits from './wardrobe-outfit-motion.json';
import closetPreviewFrames from './closet-preview-frames.json';
import type { CharacterPose } from './character';

export type SpriteFrame = { x:number; y:number; w:number; h:number; face?:{x:number;y:number;angle:number} };
type SpriteState = { frames:SpriteFrame[]; fps:number; durations:number[]; loop:boolean };
export type CharacterAtlas = { src:string; width:number; height:number; states:Record<CharacterPose,SpriteState> };
export type SpriteViewport = { atlas:Pick<CharacterAtlas,'src'|'width'|'height'>; frame:SpriteFrame; scale:number };
const atlases=runtime.atlases as Record<string,CharacterAtlas>;

type WardrobeHairAtlas = CharacterAtlas & { walk?:SpriteFrame[] };
const hairAtlases:Record<number,Record<number,WardrobeHairAtlas>>=wardrobeHair;

export function getWardrobeHairAtlas(hair:number,outfit=0):WardrobeHairAtlas|undefined {
  const variants=hairAtlases[hair];
  return variants?.[outfit]??variants?.[0];
}

const outfitAtlases:Record<number,Record<number,WardrobeHairAtlas>>=wardrobeOutfits;
export function getWardrobeOutfitAtlas(outfit:number,hair=0):WardrobeHairAtlas|undefined {
  const variants=outfitAtlases[outfit];
  return variants?.[hair]??variants?.[0];
}

export function getCharacterAtlas(outfit:number,hair=0):CharacterAtlas {
  // Keep the same fallback as the original avatar renderer for unfinished wardrobe entries.
  return getWardrobeOutfitAtlas(outfit,hair)??getWardrobeHairAtlas(hair,outfit)??atlases[outfit]??atlases[0];
}

const previewFrames:Record<string,SpriteFrame>=closetPreviewFrames;
const previewAtlas={src:'./art/wardrobe/closet-avatars.webp',width:1792,height:2240};

export function getClosetPreview(outfit:number,hair:number):SpriteViewport {
 return {atlas:previewAtlas,frame:previewFrames[outfit+':'+hair]??previewFrames['0:0'],scale:1};
}

export const poseDisplayScale:Record<CharacterPose,number>={idle:1,read:.9,sit:.9,dance:1};
