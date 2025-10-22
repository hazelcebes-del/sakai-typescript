import apiClient from "./apiClient";
import { createApiService } from "./serviceFactory";

export interface Auth {
    email : string;
    password : string;
}

class AuthService {
    async login (option: string, parameters?: any)  {
        const dealers = await createApiService<any>('MasterData');
        const result = await dealers.customGet<Auth>(option, parameters);
        return result.data ?? [];
    }
}

export default new AuthService();