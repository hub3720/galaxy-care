// Gerenciador do sistema solar do jogador
import { SolarSystem, solarSystemCreate } from './solar_system';
import { ui } from 'glov/client/ui';
import { vec4 } from 'glov/common/vmath';

type PlanetState = 'habitavel' | 'inabitavel' | 'quente' | 'frio' | 'gasoso' | 'rochoso';

export class PlayerSystemManager {
  system: SolarSystem | null = null;
  main_planet_state: PlanetState = 'inabitavel';
  last_orbit_change: number = 0;
  mark_color = vec4(0,1,0,1); // Verde

  constructor() {}

  selectSystem(system: SolarSystem) {
    this.system = system;
    this.main_planet_state = 'inabitavel';
    this.last_orbit_change = Date.now();
  }

  update(dt: number) {
    if (!this.system) return;
    // Mudança de órbita a cada 1-2 minutos
    if (Date.now() - this.last_orbit_change > 60_000 + Math.random()*60_000) {
      this.last_orbit_change = Date.now();
      // alterna entre estados
      const states: PlanetState[] = ['habitavel', 'inabitavel', 'quente', 'frio', 'gasoso', 'rochoso'];
      this.main_planet_state = states[Math.floor(Math.random()*states.length)];
    }
  }

  drawUI(x: number, y: number, z: number) {
    if (!this.system) return;
    ui.panel({ x, y, z, w: 340, h: 150, color: this.mark_color });
    ui.font.drawSizedAligned(null, x+20, y+20, z+1, 24, 0, 300, 30, 
      `Parabéns! Você tem um sistema solar. Cuide dele!`);
    ui.font.drawSizedAligned(null, x+20, y+60, z+1, 16, 0, 300, 30, 
      `Estado do planeta principal: ${this.main_planet_state}`);
  }
}

export const playerSystemManager = new PlayerSystemManager();