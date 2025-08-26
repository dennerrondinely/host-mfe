
    export type RemoteKeys = 'MiniApp/MiniApp';
    type PackageType<T> = T extends 'MiniApp/MiniApp' ? typeof import('MiniApp/MiniApp') :any;