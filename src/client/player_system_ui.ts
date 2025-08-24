import { playerSystemManager } from './player_system_manager';
import { engine } from 'glov/client/engine';

function playerSystemTick(dt: number) {
  playerSystemManager.update(dt);
  // Posição do painel: canto superior esquerdo
  playerSystemManager.drawUI(20, 20, 10);
}

engine.addTickFunc(playerSystemTick);