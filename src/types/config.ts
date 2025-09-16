export interface Config {
    server?: {
        port?: number;
    };

    auth?: Auth;
};

export interface Auth {
    challenge?: boolean;
    users?: Record<string, string>;
};