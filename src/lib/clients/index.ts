'use server'

import { cookies } from 'next/headers'
import { Client, Account, Databases, Storage, Users, Teams } from 'node-appwrite'
import { APPWRITE_CONFIG } from '../appwrite';
import { getSession } from '../cookies/cookies';
import chalk from 'chalk';

export interface AppwriteClient {
    accounts: Account;
    databases: Databases;
    storage: Storage;
    users: Users;
    teams: Teams;
}

const CreateClientSession = async (): Promise<AppwriteClient> => {
    const session = await getSession()

    console.log(chalk.blue("Session variable", chalk.green(session)))

    if(!session){
        throw new Error("Sesssion not available")
    }


    const client = new Client()
        .setEndpoint(APPWRITE_CONFIG.endpoint)
        .setProject(APPWRITE_CONFIG.projectId)
        .setSession(session);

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