export interface IDesktopHost {

    initialize(): Promise<void>;

    start(): Promise<void>;

    stop(): Promise<void>;

}
