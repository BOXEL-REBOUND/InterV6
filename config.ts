import type { Config } from "@/types/config";

const config: Config = {
    server: {
        port: 8080,
    },

    auth: {
        challenge: false,

        users: {
            interstellar: "password",
        },
    },
};

export default config;