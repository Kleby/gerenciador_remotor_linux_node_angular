import { verify } from "@node-rs/argon2";
import type { UserRepository } from "../../user/repositories/users.repository.js";

interface JwtSigner {
    sign(payload: object): string
};


export function createAuthService(userRepository: UserRepository, jwt: JwtSigner){
    return {
        async login(username: string, password: string){
            
            const user = userRepository.findByUsername(username);            
            if(!user || user.status !== 'active'){
                return null;
            }           

            const passwordIsValid = await verify(user.password_hash, password);
            if (!passwordIsValid) return null;

            userRepository.updateLastLogin(user.id);            
            const token = jwt.sign({
                "sub": String(user.id),
                "username": user.username,
                "role": user.role,
                "iss": "rainha_system_shell"
            });

            return {
                "accessToken": token,
                "user": {
                    "id": user.id,
                    "username": user.username,
                    "fullName": user.full_name,
                    "role": user.role 
                }
            }
        },
    };

}

