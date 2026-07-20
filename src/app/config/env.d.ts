interface EnvConfig {
    PORT: number;
    DB_URL: string;
    NODE_ENV: "development" | "production";
    JWT_ACCES_SECRET: string;
    JWT_ACCES_EXPIRE: string;
    BCRYPT_SALT_ROUNDE: string;
    CLOUDINARY: {
        CLOUDINARY_CLOUD_NAME: string;
        CLOUDINARY_API_KEY: string;
        CLOUDINARY_API_SECRET: string;
    };
    GOOGLE_CLIENT_SECRET: string;
    GOOGLE_CLIENT_ID: string;
    EXPRESS_SESSION_SECRECT: string;
    GOOGLE_CALL_BACK_URL: string;
    FRONT_END_URL: string;
    REDIS_HOST: string;
    REDIS_PORT: string;
    REDIS_USERNAME: string;
    REDIS_PASSWORD: string;
    EMAIL_SENDER: {
        SMTP_PASS: string;
        SMTP_PORT: string;
        SMTP_HOST: string;
        SMTP_USER: string;
        SMTP_FORM: string;
    };
}
export declare const envVarse: EnvConfig;
export {};
//# sourceMappingURL=env.d.ts.map