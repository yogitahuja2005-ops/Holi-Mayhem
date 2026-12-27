export class AudioSystem {
  constructor(){this.ctx=null;const s=JSON.parse(localStorage.getItem('holi-settings')||'{}');this.music=s.music??.35;this.sfx=s.sfx??.55;this.musicOn=s.musicOn??true;this.musicPlaying=false;this.musicTimer=0;this.musicStep=0;addEventListener('keydown',e=>{if(e.key==='Escape'&&this.musicPlaying){if(this.ctx?.state==='running')this.pauseMusic();else this.resumeMusic()}})}
  save(){localStorage.setItem('holi-settings',JSON.stringify({music:this.music,sfx:this.sfx,musicOn:this.musicOn}))}
  context(){try{this.ctx??=new AudioContext();return this.ctx}catch{return null}}
  sound(freq,dur=.12,type='sine',vol=1,slide=0,bus='sfx'){const level=bus==='music'?this.music:this.sfx;if(!level)return;const ctx=this.context();if(!ctx)return;const o=ctx.createOscillator(),g=ctx.createGain();o.type=type;o.frequency.setValueAtTime(freq,ctx.currentTime);o.frequency.linearRampToValueAtTime(Math.max(30,freq+slide),ctx.currentTime+dur);g.gain.setValueAtTime(.001,ctx.currentTime);g.gain.exponentialRampToValueAtTime(Math.max(.002,level*(bus==='music'?.025:.08)*vol),ctx.currentTime+.015);g.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+dur);o.connect(g).connect(ctx.destination);o.start();o.stop(ctx.currentTime+dur+.02)}
  tone(freq,dur=.12,type='sine',vol=1,slide=0){this.sound(freq,dur,type,vol,slide,'sfx')}
  shoot(){this.tone(330,.09,'square',1,260)} splash(){this.tone(180,.16,'sine',1,90)} alert(){this.tone(700,.18,'sawtooth',.8,-260)} caught(){this.tone(120,.5,'sawtooth',1,-60)} success(){[440,550,660].forEach((f,i)=>setTimeout(()=>this.tone(f,.17,'triangle',1),i*100))}
  startMusic(mode='mission'){if(!this.musicOn)return;const ctx=this.context();if(!ctx)return;this.musicPlaying=true;this.musicMode=mode;ctx.resume().catch(()=>{})}
  pauseMusic(){if(this.ctx&&this.musicPlaying)this.ctx.suspend().catch(()=>{})}
  resumeMusic(){if(this.ctx&&this.musicPlaying)this.ctx.resume().catch(()=>{})}
  stopMusic(){this.musicPlaying=false;this.musicTimer=0}
  update(dt,celebrate=false){if(!this.musicOn)return;if(!this.musicPlaying)this.startMusic(celebrate?'celebrate':'mission');if(!this.musicPlaying)return;this.musicTimer-=dt;if(this.musicTimer>0)return;const mission=[262,330,392,330,294,349,440,349],finale=[262,392,440,523,392,440,349,330],notes=celebrate?finale:mission,note=notes[this.musicStep%notes.length];this.sound(note,.22,'triangle',.72,0,'music');if(this.musicStep%4===0)this.sound(note/2,.12,'sine',.55,20,'music');if(this.musicStep%4===2)this.sound(note*1.5,.1,'square',.25,0,'music');this.musicStep++;this.musicTimer=celebrate?.22:.27}
}
