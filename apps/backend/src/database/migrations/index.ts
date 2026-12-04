import type Database from "better-sqlite3";

interface Migration {
    version: number;
    name: string;
    up: string;
}

const migrations: Migration[] = [
    {
        'version': 1,
        'name': 'create_users_table',
        'up': `
            CREATE TABLE users (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                username TEXT NOT NULL UNIQUE COLLATE NOCASE,
                password_hash TEXT NOT NULL,
                full_name TEXT NOT NULL,
                role TEXT NOT NULL DEFAULT 'operator' 
                    CHECK (role IN ('admin', 'operator', 'view')),
                status TEXT NOT NULL DEFAULT 'active'
                    CHECK (status IN ('active', 'inactive', 'locked')),
                created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
                updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
                last_login_at TEXT
            );

            CREATE INDEX idx_users_status ON users(status);
            CREATE INDEX idx_users_role ON users(role);
        `
    },
    {
        "version": 2,
        "name": "create_host_table",
        "up" : `
            CREATE TABLE hosts (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                hostname TEXT NOT NULL,
                description TEXT,
                ssh_port INTEGER NOT NULL DEFAULT 22
                    CHECK (ssh_port BETWEEN 1 AND 65535),
                ssh_username TEXT NOT NULL,
                auth_method TEXT NOT NULL DEFAULT 'private_key'
                    CHECK (
                        auth_method IN ('private_key', 'password', 'agent')    
                    ),
                os_type TEXT,
                status TEXT NOT NULL DEFAULT 'unknown'
                    CHECK( status IN ('online', 'offline', 'connecting', 'unknown')),
                last_seen_at TEXT,
                create_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
                updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
            );
            
            CREATE INDEX idx_host_status ON hosts (status);
            CREATE INDEX idx_hosts_name ON hosts (name);
            `
    }
];


export function runMigrations(db: Database.Database): void {
    db.exec(`
        CREATE TABLE IF NOT EXISTS schema_migrations (
            version INTEGER PRIMARY KEY,
            name TEXT NOT NULL,
            applied_at  TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
        );
    `);

    const getApplied = db.prepare( `
            SELECT version from schema_migrations WHERE version = ? ;    
        `);
    
    const insertMigrations = db.prepare(`
        INSERT INTO schema_migrations ( version, name) VALUES(?, ?);
        `); 

    for ( const migration of migrations){
        const exists = getApplied.get(migration.version);

        if(exists){
            continue;
        }

        const executeMigration = db.transaction(() => {
            db.exec(migration.up);
            insertMigrations.run(migration.version, migration.name);
        });

        executeMigration();

        console.log(`Migration ${migration.version} aplicada: ${migration.name}`);
    }
}