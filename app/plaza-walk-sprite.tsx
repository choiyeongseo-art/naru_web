import { useEffect, useId, useState } from 'react';
import defaultAtlas from './plaza-walk-atlas.json';
import { getWardrobeHairAtlas, getWardrobeOutfitAtlas } from './character-sprites';
import type { HomeState } from './data';
import type { PlazaWalkDirection } from './plaza-model';

const outfitTints = [
  null, [.99,.81,.91], [.89,.83,.99], [.83,.96,.84],
] as const;
const hairTints = [
  null, [.84,.72,.64], [1,.80,.87], [.87,.77,.98],
] as const;

export function PlazaWalkSprite({appearance,direction}:{
  appearance:HomeState['avatar'];
  direction:PlazaWalkDirection;
}){
  const filter = useId();
  const outfitAtlas=getWardrobeOutfitAtlas(appearance.outfit,appearance.hair);
  const wardrobeAtlas=outfitAtlas??getWardrobeHairAtlas(appearance.hair);
  const frames=wardrobeAtlas?.walk??defaultAtlas.frames;
  const atlas=wardrobeAtlas??defaultAtlas;
  const src=wardrobeAtlas?.src??'./art/motions/plaza-walk-right.webp';
  const [frameIndex,setFrameIndex] = useState(0);
  const hairTint = outfitAtlas?null:hairTints[appearance.hair];
  const outfitTint = outfitTints[appearance.outfit];

  useEffect(()=>{
    const preference=window.matchMedia('(prefers-reduced-motion: reduce)');
    let timer:number|undefined;
    const update=()=>{
      window.clearInterval(timer);
      if(preference.matches){setFrameIndex(0);return;}
      timer=window.setInterval(()=>setFrameIndex(frame=>(frame+1)%frames.length),1000/defaultAtlas.fps);
    };
    update();
    preference.addEventListener('change',update);
    return ()=>{window.clearInterval(timer);preference.removeEventListener('change',update);};
  },[frames.length]);

  const frame=frames[frameIndex%frames.length];
  return <g data-walk-facing={direction} data-walk-frame={frameIndex} transform={direction==='left'?'scale(-1 1)':undefined} aria-hidden='true'>
    {(hairTint||outfitTint)&&<defs>
      <filter id={filter} colorInterpolationFilters='sRGB'>
        {hairTint&&<>
          <feColorMatrix in='SourceGraphic' values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -8 0 8 0 -.28' result='hair-mask'/>
          <feColorMatrix in='SourceGraphic' values={`0 0 ${hairTint[0]} 0 .04 0 0 ${hairTint[1]} 0 .04 0 0 ${hairTint[2]} 0 .04 0 0 0 1 0`} result='hair-tint'/>
          <feComposite in='hair-tint' in2='hair-mask' operator='in' result='hair-layer'/>
        </>}
        {outfitTint&&<>
          <feColorMatrix in='SourceGraphic' values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 4 0 -2.5' result='bright-mask'/>
          <feColorMatrix in='SourceGraphic' values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -8 0 8 0 1' result='low-red-mask'/>
          <feColorMatrix in='SourceGraphic' values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 8 0 -8 0 1' result='low-blue-mask'/>
          <feComposite in='bright-mask' in2='low-red-mask' operator='in' result='neutral-light'/>
          <feComposite in='neutral-light' in2='low-blue-mask' operator='in' result='outfit-mask'/>
          <feColorMatrix in='SourceGraphic' values={`${outfitTint[0]} 0 0 0 0 0 ${outfitTint[1]} 0 0 0 0 0 ${outfitTint[2]} 0 0 0 0 0 1 0`} result='outfit-tint'/>
          <feComposite in='outfit-tint' in2='outfit-mask' operator='in' result='outfit-layer'/>
        </>}
        <feMerge>
          <feMergeNode in='SourceGraphic'/>
          {hairTint&&<feMergeNode in='hair-layer'/>}
          {outfitTint&&<feMergeNode in='outfit-layer'/>}
        </feMerge>
      </filter>
    </defs>}
    <svg x='-60' y='-143' width='120' height='150' viewBox={`${frame.x} ${frame.y} ${frame.w} ${frame.h}`} overflow='hidden'>
      <image href={src} width={atlas.width} height={atlas.height} filter={hairTint||outfitTint?`url(#${filter})`:undefined}/>
    </svg>
  </g>;
}
