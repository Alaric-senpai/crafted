'use server'

import { cookies } from 'next/headers'
import { Client, Account, Databases, Storage, Users, Teams } from 'node-appwrite'
import { APPWRITE_CONFIG } from '../appwrite';

export interface AppwriteClient {
    accounts: Account;
    databases: Databases;
    storage: Storage;
    users: Users;
    teams: Teams;
}

const CreateClientSession = async (): Promise<AppwriteClient> => {
    const cookiestore = await cookies();

    const sessionCookie = cookiestore.get('appwrite-session')?.value;

    if (!sessionCookie) {
        // return null;
        throw new Error("No session cookie found");
    }

    // import validateSession dynamically to avoid circular import at module load
    const { validateSession } = await import('../sessions');

    const sessionActive = await validateSession(sessionCookie);

    if (!sessionActive.valid) {
        // return null;
        throw new Error("Invalid session");
    }
    const client = new Client()
        .setEndpoint(process.env.NEXT_APPWRITE_ENDPOINT!)
        .setProject(process.env.NEXT_APPWRITE_PROJECT_ID!)
        .setSession(sessionCookie);

    return {
        get accounts() {
            return new Account(client);
        },

        get databases() {
            return new Databases(client);
        },

        get storage() {
            return new Storage(client);
        },
        get users() {
            return new Users(client);
        },
        get teams() {
            return new Teams(client);
        }

    }

}



const CreateAdminClient = async (): Promise<AppwriteClient> => {

    const client = new Client()
        .setEndpoint(APPWRITE_CONFIG.endpoint)
        .setProject(APPWRITE_CONFIG.projectId)
        .setKey(APPWRITE_CONFIG.apikey);

    return {

        get accounts() {
            return new Account(client);
        },
        // get tables(){
        //     return new TablesDB(client)
        // }

        get databases() {
            return new Databases(client);
        },

        get storage() {
            return new Storage(client);
        },
        get users() {
            return new Users(client);
        },
        get teams() {
            return new Teams(client);
        }
    }
}

export {
    CreateClientSession,
    CreateAdminClient
}