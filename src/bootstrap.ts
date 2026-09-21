import {loadingStage,loadingFailed} from './loading';

async function start() {
  try {
    await loadingStage(4,'正在打开积木盒',0);
    await import('./main');
  } catch(error) {
    loadingFailed(error);
  }
}
void start();
