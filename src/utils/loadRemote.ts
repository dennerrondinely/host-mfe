type RemoteModule<T = any> = () => Promise<T>;

/**
 * Carrega um módulo remoto via Module Federation.
 * @param scope - Nome do container remoto
 * @param module - Nome do módulo a importar
 * @returns O módulo importado
 */

type Factory = () => any;
interface Container {
  init(shareScope: unknown): Promise<void>;
  get(module: string): Promise<Factory>;
}

const loadContainer = async (
  scope: string,
  timeout: number,
): Promise<Container> => {
  let count = 0;
  const container: Container = (global.window as any)[scope];
  const error = new Error(
    `Timed out waiting for ${scope} container to initialize.`,
  );

  return new Promise((resolve, rejects) => {
    const intervalId = setInterval(() => {
      clearInterval(intervalId);
      // console.log(container);
      if (container) {
        resolve(container);
      } else if (count >= timeout) {
        rejects(error);
      } else {
        count += 100;
      }
    }, 100);
  });
};

export async function loadRemote<T = any>(
  scope: string,
  module: string,
  timeout = 1000,
): Promise<T> {
  // Inicializa o compartilhamento do webpack
  console.log('__webpack_init_sharing__', __webpack_init_sharing__);
  await (__webpack_init_sharing__ as any)('default');
  console.log('Object.keys(global)', Object.keys(global));


  const container = await loadContainer(scope, timeout);

  const factory = await container.get(module);


  if (!factory) throw new Error(`Module ${module} not available`);

 
  const comp = await factory();
  
  return comp;
}
