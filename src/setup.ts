import { Script, ScriptManager } from '@callstack/repack/client';

// Inicializa ScriptManager
ScriptManager.init();

// Adiciona resolver dinâmico baseado no ID do script
ScriptManager.shared.addResolver(async scriptId => {
  console.log('_____scriptId_____', scriptId);
  if (scriptId.includes('miniapp')) {
    return {
      url: Script.getRemoteURL(
        `http://127.0.0.1:9999/android/${scriptId}.container.js.bundle`,
        {
          excludeExtension: true,
        },
      ),
    };
  }

  if (scriptId.includes('__federation_expose_MiniApp')) {
    return {
      url: Script.getRemoteURL(
        `http://127.0.0.1:9999/android/${scriptId}.chunk.bundle`,
        {
          excludeExtension: true,
        },
      ),
    };
  }

  if (__DEV__) {
    return {
      url: Script.getDevServerURL(scriptId),
      cache: false,
    };
  }

  if (scriptId.includes('local')) {
    return {
      url: Script.getFileSystemURL(scriptId),
      cache: false,
    };
  }

  return {
    url: Script.getRemoteURL(`http://localhost:9999/${scriptId}`),
  };
});

// Pré-carrega script
ScriptManager.shared.prefetchScript('miniapp');

// Carrega script quando necessário
ScriptManager.shared.loadScript('miniapp');

ScriptManager.shared.hooks.resolve(async (args) => {
  // console.log("ScriptManager.shared.hooks.resolve", args);
  const { scriptId, caller, referenceUrl, webpackContext } = args.options;
  for (const [, , resolve] of args.resolvers) {
    const locator = await resolve(scriptId, caller, referenceUrl);

    console.log('locator', webpackContext)
    if (locator) return locator;
  }
});
