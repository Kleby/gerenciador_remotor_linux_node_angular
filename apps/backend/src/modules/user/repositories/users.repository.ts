import Database from "better-sqlite3";

export interface UserRecord {
  id: number;
  username: string;
  password_hash: string;
  full_name: string;
  role: "admin" | "operator" | "viewer";
  status: "active" | "inactive" | "locked";
  created_at: string;
  updated_at: string;
  last_login_at: string | null;
}

export interface CreateUserData {
  username: string;
  password_hash: string;
  full_name: string;
  role: "admin" | "operator" | "viewer";
}

export function createUserRepository(db: Database.Database) {
  const selectUsers = "SELECT * FROM users";

  const findByUsername = db.prepare(`${selectUsers} WHERE username = ?`);
  const findById = db.prepare(`${selectUsers} WHERE id = ?`);
  const createUser = db.prepare(`
            INSERT INTO users ( username, password_hash, full_name, role )
                    VALUES (@username, @password_hash, @full_name, @role)
        `);
  const updateLastLogin = db.prepare(`
            UPDATE users SET last_login_at = CURRENT_TIMESTAMP
            WHERE id = ?
        `);
  const updateStatus = db.prepare(` UPDATE users SET status = ? WHERE id = ?`);

  return {
    findByUsername(username: string){
        return findByUsername.get(username) as UserRecord | undefined;
    },

    findById(id: number){
        return findById.get(id) as UserRecord | undefined;
    },

    create(data: CreateUserData){
        return createUser.run(data);
    },

    updateLastLogin(id: number){
        return updateLastLogin.run(id);
    },

    updateStatus(id: number, status: string){
        return updateStatus.run(id, status)
    }
  }
}


export type UserRepository = ReturnType<typeof createUserRepository>;